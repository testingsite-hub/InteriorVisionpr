import { AiServiceError } from "../errors.ts";
import type {
  GenerateInteriorRequest,
  GenerateInteriorResult,
  InteriorImageProvider,
  ProviderStatusInfo,
} from "../types.ts";

export class PollinationsProvider implements InteriorImageProvider {
  readonly id: "pollinations-kontext" | "pollinations-klein";

  constructor(variant: "kontext" | "klein" = "kontext") {
    this.id = variant === "klein" ? "pollinations-klein" : "pollinations-kontext";
  }

  private getApiKey(): string | null {
    const key = process.env.POLLINATIONS_API_KEY?.trim();
    if (!key || key === "MY_POLLINATIONS_API_KEY") return null;
    return key;
  }

  getStatus(): ProviderStatusInfo {
    const isKlein = this.id === "pollinations-klein";
    return {
      id: this.id,
      name: isKlein
        ? "Pollinations.ai · FLUX.2 Klein 4B"
        : "Pollinations.ai · FLUX.1 Kontext Pro",
      modelLabel: isKlein
        ? "black-forest-labs/flux.2-klein-4b"
        : "black-forest-labs/flux.1-kontext-pro",
      isFreeTier: true,
      supportsImg2Img: true,
      configured: Boolean(this.getApiKey()),
      freeTierSummary: isKlein
        ? "Бесплатные Pollen-кредиты (0.005 pollen/кадр, быстрый режим)"
        : "Бесплатные Pollen-кредиты (0.03 pollen/кадр, макс. сходство с фото)",
      setupHint:
        "Получите бесплатный ключ (без карты) на enter.pollinations.ai/keys и добавьте в Settings → Secrets как POLLINATIONS_API_KEY.",
    };
  }

  async generateImageToImage(
    input: GenerateInteriorRequest
  ): Promise<GenerateInteriorResult> {
    const apiKey = this.getApiKey();
    if (!apiKey) {
      throw new AiServiceError(503, {
        code: "POLLINATIONS_KEY_MISSING",
        title: "Не задан бесплатный ключ Pollinations.ai",
        cause: "Переменная окружения POLLINATIONS_API_KEY не настроена на сервере.",
        explanation:
          "Модели редактирования изображений FLUX.1 Kontext Pro и FLUX.2 Klein на gen.pollinations.ai требуют бесплатный токен Pollinations. Анонимный классический эндпоинт Pollinations поддерживает только текстовую генерацию (sana) без сохранения исходного фото.",
        recommendation:
          "Получите бесплатный ключ на enter.pollinations.ai/keys, добавьте POLLINATIONS_API_KEY в Settings → Secrets или выберите другого настроенного провайдера.",
        technicalDetails:
          "ENV_MISSING: POLLINATIONS_API_KEY is required for Pollinations image-to-image editing",
      });
    }

    const modelAlias = this.id === "pollinations-klein" ? "klein" : "kontext";
    const seed = Math.floor(Date.now() % 100000) + input.variationSeed * 1337;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 110_000);

    try {
      // Method 1: OpenAI-compatible multipart image-editing endpoint
      const imageBuffer = Buffer.from(input.cleanBase64, "base64");
      const ext =
        input.mimeType === "image/png"
          ? "png"
          : input.mimeType === "image/webp"
            ? "webp"
            : "jpg";

      const form = new FormData();
      form.append(
        "image",
        new Blob([imageBuffer], { type: input.mimeType }),
        `room.${ext}`
      );
      form.append("model", modelAlias);
      form.append("prompt", input.prompt);
      form.append("response_format", "b64_json");
      form.append("size", `${input.width}x${input.height}`);
      form.append("seed", String(seed));

      const editResp = await fetch("https://gen.pollinations.ai/v1/images/edits", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
        body: form,
        signal: controller.signal,
      });

      if (editResp.ok) {
        const ct = editResp.headers.get("content-type") || "";
        if (ct.startsWith("image/")) {
          const buf = Buffer.from(await editResp.arrayBuffer());
          return {
            base64: buf.toString("base64"),
            mimeType: ct.split(";")[0],
            providerId: this.id,
            modelUsed: modelAlias,
          };
        }
        const data = await editResp.json();
        const first = data?.data?.[0];
        if (first?.b64_json) {
          return {
            base64: first.b64_json,
            mimeType: "image/png",
            providerId: this.id,
            modelUsed: modelAlias,
          };
        }
        if (first?.url) {
          const fetched = await fetch(first.url, { signal: controller.signal });
          if (fetched.ok) {
            const fct = fetched.headers.get("content-type") || "image/jpeg";
            const buf = Buffer.from(await fetched.arrayBuffer());
            return {
              base64: buf.toString("base64"),
              mimeType: fct.split(";")[0],
              providerId: this.id,
              modelUsed: modelAlias,
            };
          }
        }
      } else if (
        editResp.status === 401 ||
        editResp.status === 402 ||
        editResp.status === 403 ||
        editResp.status === 429
      ) {
        const errText = await editResp.text();
        throw new Error(`POLLINATIONS_${editResp.status}: ${errText}`);
      }

      // Method 2: Upload image to media.pollinations.ai/upload -> GET /image/{prompt}
      const uploadResp = await fetch("https://media.pollinations.ai/upload", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          file: `data:${input.mimeType};base64,${input.cleanBase64}`,
        }),
        signal: controller.signal,
      });

      if (!uploadResp.ok) {
        const txt = await uploadResp.text();
        throw new Error(`POLLINATIONS_UPLOAD_${uploadResp.status}: ${txt}`);
      }

      const uploadJson = await uploadResp.json();
      const mediaUrl =
        uploadJson?.url ||
        (uploadJson?.id ? `https://media.pollinations.ai/${uploadJson.id}` : "");

      if (!mediaUrl) {
        throw new Error("POLLINATIONS_UPLOAD_NO_URL");
      }

      const query = new URLSearchParams({
        model: modelAlias,
        image: mediaUrl,
        width: String(input.width),
        height: String(input.height),
        seed: String(seed),
        nologo: "true",
        enhance: "false",
      });

      const genUrl = `https://gen.pollinations.ai/image/${encodeURIComponent(input.prompt)}?${query.toString()}`;
      const genResp = await fetch(genUrl, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
        signal: controller.signal,
      });

      if (!genResp.ok) {
        const errText = await genResp.text();
        throw new Error(`POLLINATIONS_GEN_${genResp.status}: ${errText}`);
      }

      const genCt = genResp.headers.get("content-type") || "image/jpeg";
      if (!genCt.startsWith("image/")) {
        const txt = await genResp.text();
        throw new Error(`POLLINATIONS_NON_IMAGE: ${txt}`);
      }

      const buf = Buffer.from(await genResp.arrayBuffer());
      return {
        base64: buf.toString("base64"),
        mimeType: genCt.split(";")[0],
        providerId: this.id,
        modelUsed: modelAlias,
      };
    } finally {
      clearTimeout(timeout);
    }
  }
}
