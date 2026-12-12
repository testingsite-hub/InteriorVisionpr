import type { StructuredApiError } from "./types.ts";

export class AiServiceError extends Error {
  readonly status: number;
  readonly payload: StructuredApiError;

  constructor(status: number, payload: StructuredApiError) {
    super(payload.title);
    this.status = status;
    this.payload = payload;
  }
}

export function classifyProviderError(
  err: unknown,
  context: "image" | "analysis"
): { status: number; payload: StructuredApiError } {
  if (err instanceof AiServiceError) {
    return { status: err.status, payload: err.payload };
  }

  if (
    typeof err === "object" &&
    err !== null &&
    "status" in err &&
    "payload" in err
  ) {
    return err as { status: number; payload: StructuredApiError };
  }

  const rawMessage =
    err instanceof Error
      ? err.message
      : typeof err === "string"
        ? err
        : JSON.stringify(err);
  const upper = rawMessage.toUpperCase();

  if (
    upper.includes("ABORT") ||
    upper.includes("TIMEOUT") ||
    upper.includes("DEADLINE_EXCEEDED") ||
    upper.includes("ETIMEDOUT")
  ) {
    return {
      status: 504,
      payload: {
        code: "GENERATION_TIMEOUT",
        title: "Генерация заняла слишком много времени",
        cause:
          "Выбранная модель не успела завершить обработку фотографии в отведённое время.",
        explanation:
          "На бесплатных тарифах возможны очереди запросов или таймаут при высоком разрешении снимка.",
        recommendation:
          "Нажмите «Попробовать снова» или переключитесь на более быструю модель (FLUX.2 Klein в Pollinations или Cloudflare).",
        technicalDetails: rawMessage,
      },
    };
  }

  if (
    upper.includes("API_KEY_INVALID") ||
    upper.includes("PERMISSION_DENIED") ||
    upper.includes("UNAUTHENTICATED") ||
    upper.includes("UNAUTHORIZED") ||
    upper.includes("INVALID TOKEN") ||
    upper.includes("401") ||
    upper.includes("403")
  ) {
    return {
      status: 403,
      payload: {
        code: "API_KEY_INVALID",
        title: "Ключ или токен провайдера недействителен",
        cause: "AI-сервис отклонил авторизацию запроса.",
        explanation:
          "Проверьте правильность токена в Settings → Secrets (POLLINATIONS_API_KEY или CLOUDFLARE_ACCOUNT_ID / CLOUDFLARE_API_TOKEN).",
        recommendation:
          "Обновите соответствующий секрет в Settings → Secrets или выберите другого настроенного провайдера.",
        technicalDetails: rawMessage,
      },
    };
  }

  if (
    upper.includes("RESOURCE_EXHAUSTED") ||
    upper.includes("429") ||
    upper.includes("402") ||
    upper.includes("QUOTA") ||
    upper.includes("RATE_LIMIT") ||
    upper.includes("NEURONS") ||
    upper.includes("POLLEN") ||
    upper.includes("CREDIT")
  ) {
    return {
      status: 429,
      payload: {
        code: "FREE_QUOTA_EXHAUSTED",
        title: "Исчерпана бесплатная квота провайдера",
        cause:
          "Закончился дневной лимит бесплатного тарифа у выбранного провайдера.",
        explanation:
          "Бесплатные тарифы ограничивают число запросов (10 000 Neurons/день у Cloudflare или баланс Pollen у Pollinations).",
        recommendation:
          "Переключитесь между Pollinations.ai и Cloudflare Workers AI в списке выше или дождитесь обновления суточного лимита.",
        technicalDetails: rawMessage,
      },
    };
  }

  if (
    upper.includes("ECONNREFUSED") ||
    upper.includes("ENOTFOUND") ||
    upper.includes("FETCH FAILED") ||
    upper.includes("NETWORK") ||
    upper.includes("UNAVAILABLE") ||
    upper.includes("503")
  ) {
    return {
      status: 502,
      payload: {
        code: "AI_CONNECTION_ERROR",
        title: "Ошибка подключения к AI-сервису",
        cause: "Не удалось установить соединение с сервером выбранного провайдера.",
        explanation: "Внешний AI-сервис кратковременно недоступен.",
        recommendation:
          "Проверьте соединение и нажмите «Попробовать снова» через несколько секунд.",
        technicalDetails: rawMessage,
      },
    };
  }

  if (context === "analysis") {
    return {
      status: 502,
      payload: {
        code: "ANALYSIS_FAILED",
        title: "Ошибка при создании текстового анализа",
        cause: "Языковая модель не смогла проанализировать полученное изображение.",
        explanation:
          "Визуализация интерьера создана, но разбор по 7 разделам завершился ошибкой.",
        recommendation:
          "Нажмите «Повторить анализ» ниже, чтобы получить описание для готового изображения.",
        technicalDetails: rawMessage,
      },
    };
  }

  return {
    status: 500,
    payload: {
      code: "AI_IMAGE_PROCESSING_FAILED",
      title: "Не удалось сгенерировать интерьер",
      cause: "Выбранная модель вернула ошибку при обработке фотографии.",
      explanation:
        "Сервер не получил корректную визуализацию от провайдера.",
      recommendation:
        "Нажмите «Попробовать снова» или переключитесь между Pollinations и Cloudflare.",
      technicalDetails: rawMessage,
    },
  };
}
