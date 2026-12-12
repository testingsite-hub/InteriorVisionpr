import { AiServiceError } from "../errors.ts";
import type {
  GenerateInteriorRequest,
  GenerateInteriorResult,
  InteriorImageProvider,
  ProviderStatusInfo,
} from "../types.ts";

export class CloudflareProvider implements InteriorImageProvider {
  readonly id = "cloudflare-flux2" as const;
  private readonly model = "@cf/black-forest-labs/flux-2-klein-4b";

  private getCredentials(): { accountId: string; apiToken: string } | null {
    const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
    const apiToken = process.env.CLOUDFLARE_API_TOKEN?.trim();
    if (
      !accountId ||
      !apiToken ||
      accountId === "MY_CLOUDFLARE_ACCOUNT_ID" ||
      apiToken === "MY_CLOUDFLARE_API_TOKEN"
    ) {
      return null;
    }
    return { accountId, apiToken };
  }

  getStatus(): ProviderStatusInfo {
    return {
      id: this.id,
      name: "Cloudflare Workers AI · FLUX.2 Klein",
      modelLabel: this.model,
      isFreeTier: true,
      supportsImg2Img: true,
      configured: Boolean(this.getCredentials()),
      freeTierSummary:
        "Бесплатный тариф: 10 000 Neurons/день (без привязки карты)",
      setupHint:
        "Создайте бесплатный аккаунт Cloudflare и токен Workers AI, затем добавьте CLOUDFLARE_ACCOUNT_ID и CLOUDFLARE_API_TOKEN в Settings → Secrets.",
    };
  }

  async generateImageToImage(
    input: GenerateInteriorRequest
  ): Promise<GenerateInteriorResult> {
    const creds = this.getCredentials();
    if (!creds) {
      throw new AiServiceError(503, {
        code: "CLOUDFLARE_CREDENTIALS_MISSING",
        title: "Cloudflare Workers AI не настроен",
        cause:
          "Отсутствуют серверные переменные CLOUDFLARE_ACCOUNT_ID или CLOUDFLARE_API_TOKEN.",
        explanation:
          "Для работы бесплатной image-to-image модели @cf/black-forest-labs/flux-2-klein-4b (10 000 Neurons/день бесплатно) требуется идентификатор аккаунта и API-токен Cloudflare.",
        recommendation:
          "Добавьте CLOUDFLARE_ACCOUNT_ID и CLOUDFLARE_API_TOKEN в Settings → Secrets или выберите другого настроенного провайдера.",
        technicalDetails:
          "ENV_MISSING: CLOUDFLARE_ACCOUNT_ID / CLOUDFLARE_API_TOKEN",
      });
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 95_000);

    try {
      const imageBuffer = Buffer.from(input.cleanBase64, "base64");
      const ext =
        input.mimeType === "image/png"
          ? "png"
          : input.mimeType === "image/webp"
            ? "webp"
            : "jpg";

      // Cloudflare FLUX.2 expects multipart/form-data with input_image_0 for image-to-image editing
      const form = new FormData();
      form.append(
        "prompt",
        `Edit input_image_0 directly. ${input.prompt}`
      );
      form.append(
        "input_image_0",
        new Blob([imageBuffer], { type: input.mimeType }),
        `room.${ext}`
      );
      form.append("width", String(input.width));
      form.append("height", String(input.height));
      form.append("steps", "8");

      const endpoint = `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(
        creds.accountId
      )}/ai/run/${this.model}`;

      const resp = await fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${creds.apiToken}`,
        },
        body: form,
        signal: controller.signal,
      });

      if (!resp.ok) {
        const errText = await resp.text();
        throw new Error(`CLOUDFLARE_${resp.status}: ${errText}`);
      }

      const ct = resp.headers.get("content-type") || "";
      if (ct.startsWith("image/")) {
        const buf = Buffer.from(await resp.arrayBuffer());
        return {
          base64: buf.toString("base64"),
          mimeType: ct.split(";")[0],
          providerId: this.id,
          modelUsed: this.model,
        };
      }

      const json = await resp.json();
      if (json?.success === false) {
        const msg = JSON.stringify(json?.errors || json);
        throw new Error(`CLOUDFLARE_API_ERROR: ${msg}`);
      }

      const resultBase64 = json?.result?.image || json?.image;
      if (!resultBase64 || typeof resultBase64 !== "string") {
        throw new AiServiceError(502, {
          code: "EMPTY_SERVER_RESULT",
          title: "Cloudflare вернул пустой результат",
          cause: "Модель завершила запрос, но поле result.image отсутствует.",
          explanation: "Не удалось извлечь изображение из ответа Cloudflare Workers AI.",
          recommendation: "Нажмите «Попробовать снова».",
          technicalDetails: JSON.stringify(json),
        });
      }

      return {
        base64: resultBase64.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, ""),
        mimeType: "image/jpeg",
        providerId: this.id,
        modelUsed: this.model,
      };
    } finally {
      clearTimeout(timeout);
    }
  }
}
