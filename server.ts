import express from "express";
import type { Request, Response } from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import {
  buildInteriorEditPrompt,
  generateFreeInteriorAnalysis,
  generateInteriorWithProvider,
  getAllProvidersStatus,
  prepareVisualContext,
} from "./server/ai/aiService.ts";
import { classifyProviderError } from "./server/ai/errors.ts";
import type { AiProviderId, StructuredApiError } from "./server/ai/types.ts";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === "production";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);

function computeTargetDimensions(
  sourceWidth?: number,
  sourceHeight?: number
): { width: number; height: number } {
  const w = Number(sourceWidth) || 1024;
  const h = Number(sourceHeight) || 768;
  const maxDim = 1024;
  const scale = Math.min(maxDim / Math.max(w, h), 1);
  const scaledW = Math.max(512, Math.round((w * scale) / 16) * 16);
  const scaledH = Math.max(512, Math.round((h * scale) / 16) * 16);
  return { width: scaledW, height: scaledH };
}

async function startServer() {
  const app = express();

  app.use(express.json({ limit: "25mb" }));

  app.get("/api/health", (_req: Request, res: Response) => {
    const providers = getAllProvidersStatus();
    res.json({
      ok: true,
      providers,
    });
  });

  app.get("/api/providers", (_req: Request, res: Response) => {
    res.json({ providers: getAllProvidersStatus() });
  });

  app.post("/api/interior/generate", async (req: Request, res: Response) => {
    try {
      const {
        imageBase64,
        mimeType,
        roomTypeId,
        roomType,
        style,
        budget,
        preferences,
        aspectRatio,
        imageWidth,
        imageHeight,
        variationSeed = 1,
        engine = "pollinations-kontext",
      } = req.body ?? {};

      // Validate source photo presence
      if (
        !imageBase64 ||
        typeof imageBase64 !== "string" ||
        imageBase64.trim().length < 50
      ) {
        return res.status(400).json({
          error: {
            code: "PHOTO_MISSING",
            title: "Не удалось создать изображение",
            cause: "Модель не получила исходную фотографию комнаты.",
            explanation:
              "Для преобразования интерьера обязательно требуется фотография реального помещения.",
            recommendation:
              "Загрузите фотографию комнаты в формате JPG, JPEG, PNG или WEBP и попробуйте снова.",
          } satisfies StructuredApiError,
        });
      }

      const normalizedMime =
        typeof mimeType === "string" ? mimeType.toLowerCase() : "";
      if (!ALLOWED_MIME_TYPES.has(normalizedMime)) {
        return res.status(400).json({
          error: {
            code: "UNSUPPORTED_FORMAT",
            title: "Неподдерживаемый формат файла",
            cause: `Получен формат «${mimeType || "неизвестно"}», который не поддерживается системой.`,
            explanation:
              "AI-модель работает только со стандартными растровыми изображениями JPG, JPEG, PNG и WEBP.",
            recommendation:
              "Конвертируйте фотографию в JPG или PNG и загрузите её повторно.",
          } satisfies StructuredApiError,
        });
      }

      const approxBytes = Math.floor((imageBase64.length * 3) / 4);
      if (approxBytes > 12 * 1024 * 1024) {
        return res.status(413).json({
          error: {
            code: "FILE_TOO_LARGE",
            title: "Слишком большой размер изображения",
            cause:
              "Размер переданного изображения превышает допустимый лимит в 12 МБ.",
            explanation:
              "Слишком тяжёлые файлы не могут быть обработаны на бесплатных тарифах.",
            recommendation:
              "Сожмите фотографию или выберите снимок размером до 10 МБ.",
          } satisfies StructuredApiError,
        });
      }

      const cleanBase64 = imageBase64.replace(/\s+/g, "");
      if (!/^[A-Za-z0-9+/=]+$/.test(cleanBase64)) {
        return res.status(400).json({
          error: {
            code: "CORRUPTED_IMAGE",
            title: "Изображение повреждено или не читается",
            cause: "Данные загруженного файла не являются корректным изображением.",
            explanation:
              "Файл мог быть повреждён при сохранении или передаче.",
            recommendation:
              "Откройте фотографию на устройстве, пересохраните её и загрузите заново.",
          } satisfies StructuredApiError,
        });
      }

      if (
        !roomType ||
        !style?.name ||
        !budget ||
        !["low", "medium", "high"].includes(budget)
      ) {
        return res.status(400).json({
          error: {
            code: "MISSING_PARAMETERS",
            title: "Не выбраны обязательные параметры",
            cause:
              "Отсутствует тип помещения, стиль интерьера или уровень бюджета.",
            explanation:
              "Чтобы AI создал точный проект, необходимо указать все ключевые параметры.",
            recommendation:
              "Проверьте, что выбраны тип комнаты, стиль оформления и бюджет, затем запустите генерацию.",
          } satisfies StructuredApiError,
        });
      }

      const finalMime =
        normalizedMime === "image/jpg" ? "image/jpeg" : normalizedMime;
      const styleFeatures: string[] = Array.isArray(style.features)
        ? style.features
        : [];
      const seedNum = Number(variationSeed) || 1;
      const dims = computeTargetDimensions(imageWidth, imageHeight);

      // Extract room-agnostic structural landmarks & translate Russian preferences to English
      const { geometryAnchor, englishPreferences } =
        await prepareVisualContext({
          base64: cleanBase64,
          mimeType: finalMime,
          preferences: preferences || "",
        });

      const prompt = buildInteriorEditPrompt({
        roomTypeId,
        roomType,
        styleId: style.id,
        styleName: style.name,
        budget,
        englishPreferences,
        variationSeed: seedNum,
        geometryAnchor,
      });

      const result = await generateInteriorWithProvider(
        engine as AiProviderId,
        {
          cleanBase64,
          mimeType: finalMime,
          roomTypeId,
          roomType,
          styleId: style.id,
          styleName: style.name,
          styleCategory: style.category || "",
          styleDescription: style.description || "",
          styleFeatures,
          budget,
          preferences: preferences || "",
          aspectRatio: aspectRatio || "4:3",
          width: dims.width,
          height: dims.height,
          variationSeed: seedNum,
          prompt,
        }
      );

      if (!result.base64) {
        return res.status(502).json({
          error: {
            code: "EMPTY_SERVER_RESULT",
            title: "Сервер вернул пустой результат",
            cause: "AI-модель не вернула изображение.",
            explanation: "Не удалось получить визуализацию от провайдера.",
            recommendation:
              "Нажмите «Попробовать снова» или выберите другого провайдера.",
          } satisfies StructuredApiError,
        });
      }

      let analysis = null;
      let analysisError: StructuredApiError | null = null;

      try {
        analysis = await generateFreeInteriorAnalysis({
          generatedBase64: result.base64,
          generatedMimeType: result.mimeType,
          roomType,
          styleName: style.name,
          styleDescription: style.description || "",
          budget,
          preferences: preferences || "",
        });
      } catch (err) {
        const classified = classifyProviderError(err, "analysis");
        analysisError = classified.payload;
      }

      return res.json({
        generatedImageDataUrl: `data:${result.mimeType};base64,${result.base64}`,
        generatedMimeType: result.mimeType,
        providerUsed: result.providerId,
        modelUsed: result.modelUsed,
        analysis,
        analysisError,
      });
    } catch (err) {
      const classified = classifyProviderError(err, "image");
      return res.status(classified.status).json({ error: classified.payload });
    }
  });

  app.post("/api/interior/analyze", async (req: Request, res: Response) => {
    try {
      const {
        generatedImageDataUrl,
        roomType,
        style,
        budget,
        preferences,
      } = req.body ?? {};

      if (
        !generatedImageDataUrl ||
        typeof generatedImageDataUrl !== "string" ||
        !generatedImageDataUrl.startsWith("data:image/")
      ) {
        return res.status(400).json({
          error: {
            code: "MISSING_PARAMETERS",
            title: "Не найдено изображение для анализа",
            cause: "Отсутствует сгенерированная визуализация интерьера.",
            explanation:
              "Текстовый анализ выполняется на основе готового изображения.",
            recommendation:
              "Сначала сгенерируйте интерьер, затем повторите анализ.",
          } satisfies StructuredApiError,
        });
      }

      const match = generatedImageDataUrl.match(
        /^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/
      );
      if (!match) {
        return res.status(400).json({
          error: {
            code: "CORRUPTED_IMAGE",
            title: "Изображение повреждено",
            cause: "Некорректный формат данных визуализации.",
            explanation:
              "Не удалось извлечь данные изображения для анализа.",
            recommendation: "Сгенерируйте интерьер повторно.",
          } satisfies StructuredApiError,
        });
      }

      const analysis = await generateFreeInteriorAnalysis({
        generatedBase64: match[2],
        generatedMimeType: match[1],
        roomType: roomType || "Помещение",
        styleName: style?.name || "Современный",
        styleDescription: style?.description || "",
        budget: budget || "medium",
        preferences: preferences || "",
      });

      return res.json({ analysis });
    } catch (err) {
      const classified = classifyProviderError(err, "analysis");
      return res.status(classified.status).json({ error: classified.payload });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`InteriorVision server running on http://localhost:${PORT}`);
  });
}

startServer();
