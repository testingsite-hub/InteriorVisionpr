import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";
import {
  getBudgetFinishDirectives,
  getRoomSpec,
  getStyleVisualDna,
} from "./promptDictionary.ts";
import { CloudflareProvider } from "./providers/cloudflareProvider.ts";
import { PollinationsProvider } from "./providers/pollinationsProvider.ts";
import type {
  AiProviderId,
  GenerateInteriorRequest,
  GenerateInteriorResult,
  InteriorImageProvider,
  ProviderStatusInfo,
} from "./types.ts";

const PROVIDER_REGISTRY: Record<AiProviderId, InteriorImageProvider> = {
  "pollinations-kontext": new PollinationsProvider("kontext"),
  "pollinations-klein": new PollinationsProvider("klein"),
  "cloudflare-flux2": new CloudflareProvider(),
};

function getGeminiApiKey(): string | null {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key || key === "MY_GEMINI_API_KEY") return null;
  return key;
}

function getPollinationsApiKey(): string | null {
  const key = process.env.POLLINATIONS_API_KEY?.trim();
  if (!key || key === "MY_POLLINATIONS_API_KEY") return null;
  return key;
}

function getCloudflareCredentials(): {
  accountId: string;
  apiToken: string;
} | null {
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

export function getAllProvidersStatus(): ProviderStatusInfo[] {
  return [
    PROVIDER_REGISTRY["pollinations-kontext"].getStatus(),
    PROVIDER_REGISTRY["pollinations-klein"].getStatus(),
    PROVIDER_REGISTRY["cloudflare-flux2"].getStatus(),
  ];
}

async function uploadToPollinationsMedia(
  base64: string,
  mimeType: string
): Promise<string | null> {
  const key = getPollinationsApiKey();
  if (!key) return null;
  try {
    const resp = await fetch("https://media.pollinations.ai/upload", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ file: `data:${mimeType};base64,${base64}` }),
    });
    if (!resp.ok) return null;
    const data = await resp.json();
    return (
      data?.url || (data?.id ? `https://media.pollinations.ai/${data.id}` : null)
    );
  } catch {
    return null;
  }
}

/**
 * Extracts ONLY room-agnostic geometric landmarks (walls, windows, doors, camera angle)
 * AND translates any Russian user preferences into crisp English for image models.
 * Strictly avoids naming any room function (like "living room") so it never biases the target room!
 */
export async function prepareVisualContext(params: {
  base64: string;
  mimeType: string;
  preferences: string;
}): Promise<{ geometryAnchor: string; englishPreferences: string }> {
  const hasPrefs = Boolean(params.preferences?.trim());
  const prompt = `Look at this empty or existing room photo.
Return a strict JSON object with two string fields:
1. "geometryAnchor": Describe ONLY the physical geometry in 1-2 concise English sentences (wall angles, floor plane, ceiling, exact window position/size, doorway position, camera perspective). CRITICAL: NEVER guess or mention any room type (do NOT write "living room", "bedroom", "office", etc. — say only "the room" or "walls").
2. "englishPreferences": ${
    hasPrefs
      ? `Translate these user interior design wishes accurately into concise English keywords: "${params.preferences.trim()}"`
      : `Return empty string ""`
  }.`;

  const geminiKey = getGeminiApiKey();
  if (geminiKey) {
    const ai = new GoogleGenAI({
      apiKey: geminiKey,
      httpOptions: { headers: { "User-Agent": "aistudio-build" } },
    });
    for (const modelName of ["gemini-4-hydrogen", "gemini-3.5-flash-lite"] as const) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 14_000);
      try {
        const resp = await ai.models.generateContent({
          model: modelName,
          contents: {
            parts: [
              { inlineData: { data: params.base64, mimeType: params.mimeType } },
              { text: prompt },
            ],
          },
          config: {
            ...(modelName === "gemini-4-hydrogen"
              ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
              : {}),
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                geometryAnchor: { type: Type.STRING },
                englishPreferences: { type: Type.STRING },
              },
              required: ["geometryAnchor", "englishPreferences"],
            },
            abortSignal: controller.signal,
          },
        });
        const raw = (resp.text ?? "").trim();
        if (raw) {
          const parsed = JSON.parse(raw);
          return {
            geometryAnchor: String(parsed?.geometryAnchor || "").trim(),
            englishPreferences: String(
              parsed?.englishPreferences || params.preferences || ""
            ).trim(),
          };
        }
      } catch {
        // try next free model
      } finally {
        clearTimeout(timeout);
      }
    }
  }

  // Fallback via Pollinations vision
  const pollKey = getPollinationsApiKey();
  const mediaUrl = await uploadToPollinationsMedia(
    params.base64,
    params.mimeType
  );
  if (pollKey && mediaUrl) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 14_000);
    try {
      const r = await fetch("https://gen.pollinations.ai/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${pollKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openai",
          response_format: { type: "json_object" },
          messages: [
            {
              role: "user",
              content: [
                { type: "text", text: prompt },
                { type: "image_url", image_url: { url: mediaUrl } },
              ],
            },
          ],
        }),
        signal: controller.signal,
      });
      if (r.ok) {
        const data = await r.json();
        const content = (data?.choices?.[0]?.message?.content ?? "").trim();
        const cleaned = content
          .replace(/^```json\s*/i, "")
          .replace(/```$/i, "")
          .trim();
        const parsed = JSON.parse(cleaned);
        return {
          geometryAnchor: String(parsed?.geometryAnchor || "").trim(),
          englishPreferences: String(
            parsed?.englishPreferences || params.preferences || ""
          ).trim(),
        };
      }
    } catch {
      // fall through
    } finally {
      clearTimeout(timeout);
    }
  }

  return {
    geometryAnchor: "",
    englishPreferences: params.preferences?.trim() || "",
  };
}

export function buildInteriorEditPrompt(params: {
  roomTypeId?: string;
  roomType: string;
  styleId?: string;
  styleName: string;
  budget: "low" | "medium" | "high";
  englishPreferences: string;
  variationSeed: number;
  geometryAnchor?: string;
}): string {
  const roomSpec = getRoomSpec(params.roomTypeId || params.roomType);
  const styleDna = getStyleVisualDna(params.styleId || "", params.styleName);
  const budgetDirectives = getBudgetFinishDirectives(params.budget);

  const variationNote =
    params.variationSeed > 1
      ? ` VARIATION #${params.variationSeed}: Use a distinctly different furniture placement, different accent colors, and different lighting fixture style than before.`
      : "";

  const prefsBlock = params.englishPreferences
    ? ` Specific user requirements: ${params.englishPreferences}.`
    : "";

  const geometryBlock = params.geometryAnchor
    ? ` Preserved room geometry: ${params.geometryAnchor}`
    : "";

  return [
    `Transform this space into a fully furnished, unmistakable ${roomSpec.englishTitle} designed in authentic ${params.styleName} style.`,
    `Replace all existing furniture, wall finishes, flooring, and lighting fixtures to fit a true ${roomSpec.englishTitle}: install ${roomSpec.mustInclude}.`,
    `Dominant visual style (${params.styleName}): ${styleDna}. Make the wall materials, color palette, textures, and lighting unmistakably ${params.styleName}.`,
    budgetDirectives,
    prefsBlock,
    `Keep only the room's architectural shell, camera angle, ceiling lines, and exact positions and sizes of existing windows and doorways from the input photo.${geometryBlock}`,
    variationNote,
    `Photorealistic architectural interior photography, natural daylight, sharp textures.`,
  ]
    .filter(Boolean)
    .join(" ");
}

export async function generateInteriorWithProvider(
  providerId: AiProviderId,
  request: GenerateInteriorRequest
): Promise<GenerateInteriorResult> {
  const provider =
    PROVIDER_REGISTRY[providerId] ?? PROVIDER_REGISTRY["pollinations-kontext"];
  return provider.generateImageToImage(request);
}

/**
 * Generates grounded 7-section interior design analysis using free vision/language models.
 */
export async function generateFreeInteriorAnalysis(params: {
  generatedBase64: string;
  generatedMimeType: string;
  roomType: string;
  styleName: string;
  styleDescription: string;
  budget: "low" | "medium" | "high";
  preferences: string;
}) {
  const budgetLabel =
    params.budget === "low"
      ? "Низкий бюджет (экономичные и практичные решения)"
      : params.budget === "medium"
        ? "Умеренный бюджет (баланс качества и эстетики)"
        : "Высокий бюджет (премиальные материалы и дизайнерские решения)";

  const analysisPrompt = `Ты — ведущий архитектор и дизайнер интерьеров. Внимательно изучи ПРИКРЕПЛЁННОЕ сгенерированное изображение интерьера и параметры проекта.

Параметры проекта:
- Тип помещения: ${params.roomType}
- Выбранный стиль: ${params.styleName} (${params.styleDescription})
- Бюджет: ${budgetLabel}
- Пожелания пользователя: ${params.preferences?.trim() ? params.preferences.trim() : "Не указаны"}

Твоя задача: составить подробный, живой, конкретный и понятный пользователю анализ ИМЕННО ЭТОГО изображения на русском языке. Описывай только то, что реально присутствует на картинке (конкретные предметы мебели, оттенки стен, текстиль, фактуры, светильники, декор), не используй шаблонные фразы.

Верни строго валидный JSON со следующими полями:
- concept: Концепция дизайна (2–4 предложения).
- paletteSummary: Цветовая палитра (2–3 предложения).
- paletteColors: Массив из 4–5 основных цветов (каждый элемент: { "name": "название", "hex": "#RRGGBB" }).
- furniture: Мебель (конкретные предметы на изображении и их расположение).
- materials: Материалы и отделка (стены, пол, потолок, текстуры).
- lighting: Освещение (естественный и искусственный свет на фото).
- decor: Декор (растения, зеркала, картины, аксессуары).
- budgetSolutions: Бюджетные решения (как «${budgetLabel}» повлиял на проект).`;

  const failureNotes: string[] = [];

  // 1. Free-tier Gemini models (Hydrogen -> Flash Lite fallback)
  const geminiKey = getGeminiApiKey();
  if (geminiKey) {
    const ai = new GoogleGenAI({
      apiKey: geminiKey,
      httpOptions: { headers: { "User-Agent": "aistudio-build" } },
    });
    for (const modelName of ["gemini-4-hydrogen", "gemini-3.5-flash-lite"] as const) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 30_000);
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: {
            parts: [
              {
                inlineData: {
                  data: params.generatedBase64,
                  mimeType: params.generatedMimeType,
                },
              },
              { text: analysisPrompt },
            ],
          },
          config: {
            ...(modelName === "gemini-4-hydrogen"
              ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
              : {}),
            systemInstruction:
              "Отвечай исключительно на грамотном русском языке. Описывай конкретный визуальный результат на приложенной фотографии интерьера.",
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                concept: { type: Type.STRING },
                paletteSummary: { type: Type.STRING },
                paletteColors: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      name: { type: Type.STRING },
                      hex: { type: Type.STRING },
                    },
                    required: ["name", "hex"],
                  },
                },
                furniture: { type: Type.STRING },
                materials: { type: Type.STRING },
                lighting: { type: Type.STRING },
                decor: { type: Type.STRING },
                budgetSolutions: { type: Type.STRING },
              },
              required: [
                "concept",
                "paletteSummary",
                "paletteColors",
                "furniture",
                "materials",
                "lighting",
                "decor",
                "budgetSolutions",
              ],
            },
            abortSignal: controller.signal,
          },
        });

        const rawText = (response.text ?? "").trim();
        if (rawText) {
          const parsed = JSON.parse(rawText);
          if (parsed?.concept && parsed?.furniture) {
            return parsed;
          }
        }
      } catch (e) {
        failureNotes.push(
          `${modelName}: ${e instanceof Error ? e.message.slice(0, 140) : String(e)}`
        );
      } finally {
        clearTimeout(timeout);
      }
    }
  }

  // 2. Pollinations Vision via media URL
  const pollKey = getPollinationsApiKey();
  if (pollKey) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25_000);
    try {
      const mediaUrl = await uploadToPollinationsMedia(
        params.generatedBase64,
        params.generatedMimeType
      );
      if (mediaUrl) {
        const pollResp = await fetch(
          "https://gen.pollinations.ai/v1/chat/completions",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${pollKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model: "openai",
              response_format: { type: "json_object" },
              messages: [
                {
                  role: "system",
                  content:
                    "Ты — дизайнер интерьеров. Возвращай строго валидный JSON без markdown-обёртки на русском языке.",
                },
                {
                  role: "user",
                  content: [
                    { type: "text", text: analysisPrompt },
                    { type: "image_url", image_url: { url: mediaUrl } },
                  ],
                },
              ],
            }),
            signal: controller.signal,
          }
        );

        if (pollResp.ok) {
          const pollJson = await pollResp.json();
          const content = (
            pollJson?.choices?.[0]?.message?.content ?? ""
          ).trim();
          const cleaned = content
            .replace(/^```json\s*/i, "")
            .replace(/```$/i, "")
            .trim();
          const parsed = JSON.parse(cleaned);
          if (parsed?.concept && parsed?.furniture) {
            return parsed;
          }
        } else {
          failureNotes.push(`pollinations-vision: HTTP ${pollResp.status}`);
        }
      }
    } catch (e) {
      failureNotes.push(
        `pollinations-vision: ${e instanceof Error ? e.message.slice(0, 120) : String(e)}`
      );
    } finally {
      clearTimeout(timeout);
    }
  }

  // 3. Cloudflare free Vision fallback (Gemma 3 12B / Llama 4 Scout / Llama 3.2 Vision)
  const cf = getCloudflareCredentials();
  if (cf) {
    for (const cfModel of [
      "@cf/google/gemma-3-12b-it",
      "@cf/meta/llama-4-scout-17b-16e-instruct",
    ]) {
      try {
        const cfResp = await fetch(
          `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(cf.accountId)}/ai/run/${cfModel}`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${cf.apiToken}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              messages: [
                {
                  role: "user",
                  content: [
                    {
                      type: "text",
                      text: `${analysisPrompt}\n\nВерни ТОЛЬКО валидный JSON без пояснений и без markdown.`,
                    },
                    {
                      type: "image_url",
                      image_url: {
                        url: `data:${params.generatedMimeType};base64,${params.generatedBase64}`,
                      },
                    },
                  ],
                },
              ],
              max_tokens: 1400,
            }),
          }
        );
        if (cfResp.ok) {
          const cfJson = await cfResp.json();
          const raw = (
            cfJson?.result?.response ??
            cfJson?.result?.choices?.[0]?.message?.content ??
            ""
          ).trim();
          const jsonMatch = raw.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            if (parsed?.concept && parsed?.furniture) {
              return parsed;
            }
          }
          failureNotes.push(`${cfModel}: invalid JSON (${raw.slice(0, 120)})`);
        } else {
          failureNotes.push(
            `${cfModel}: HTTP ${cfResp.status} ${(await cfResp.text()).slice(0, 140)}`
          );
        }
      } catch (e) {
        failureNotes.push(
          `${cfModel}: ${e instanceof Error ? e.message.slice(0, 120) : String(e)}`
        );
      }
    }

    try {
      const imageBytes = Array.from(
        Buffer.from(params.generatedBase64, "base64")
      );
      const cfResp = await fetch(
        `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(cf.accountId)}/ai/run/@cf/meta/llama-3.2-11b-vision-instruct`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${cf.apiToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            prompt: `${analysisPrompt}\n\nВерни ТОЛЬКО валидный JSON без пояснений и без markdown.`,
            image: imageBytes,
            max_tokens: 1200,
          }),
        }
      );
      if (cfResp.ok) {
        const cfJson = await cfResp.json();
        const raw = (cfJson?.result?.response ?? "").trim();
        const jsonMatch = raw.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          if (parsed?.concept && parsed?.furniture) {
            return parsed;
          }
        }
      } else {
        failureNotes.push(
          `llama-3.2-vision: HTTP ${cfResp.status} ${(await cfResp.text()).slice(0, 140)}`
        );
      }
    } catch (e) {
      failureNotes.push(
        `llama-3.2-vision: ${e instanceof Error ? e.message.slice(0, 120) : String(e)}`
      );
    }
  }

  console.warn("[InteriorVision] Free analysis failed:", failureNotes.join(" | "));
  throw new Error(`FREE_ANALYSIS_UNAVAILABLE: ${failureNotes.join(" | ")}`);
}
