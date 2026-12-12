import { UploadedImageData } from "../types/interior";

const ALLOWED_EXTENSIONS = new Set(["jpg", "jpeg", "png", "webp"]);
const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);

const MAX_FILE_SIZE_BYTES = 12 * 1024 * 1024; // 12 MB
const MAX_DIMENSION = 2048;

const SUPPORTED_RATIOS: Array<{ label: string; value: number }> = [
  { label: "1:1", value: 1 },
  { label: "4:3", value: 4 / 3 },
  { label: "3:4", value: 3 / 4 },
  { label: "3:2", value: 3 / 2 },
  { label: "2:3", value: 2 / 3 },
  { label: "5:4", value: 5 / 4 },
  { label: "4:5", value: 4 / 5 },
  { label: "16:9", value: 16 / 9 },
  { label: "9:16", value: 9 / 16 },
  { label: "21:9", value: 21 / 9 },
];

export function findClosestAspectRatio(width: number, height: number): string {
  if (!width || !height) return "4:3";
  const target = width / height;
  let best = SUPPORTED_RATIOS[1];
  let minDiff = Infinity;
  for (const r of SUPPORTED_RATIOS) {
    const diff = Math.abs(r.value - target);
    if (diff < minDiff) {
      minDiff = diff;
      best = r;
    }
  }
  return best.label;
}

export class ImageValidationError extends Error {
  code: string;
  title: string;
  causeText: string;
  explanation: string;
  recommendation: string;

  constructor(params: {
    code: string;
    title: string;
    causeText: string;
    explanation: string;
    recommendation: string;
  }) {
    super(params.title);
    this.code = params.code;
    this.title = params.title;
    this.causeText = params.causeText;
    this.explanation = params.explanation;
    this.recommendation = params.recommendation;
  }
}

export async function validateAndProcessImageFile(
  file: File
): Promise<UploadedImageData> {
  if (!file) {
    throw new ImageValidationError({
      code: "PHOTO_MISSING",
      title: "Фотография не выбрана",
      causeText: "Файл изображения не был передан.",
      explanation: "Для начала работы нужно загрузить снимок вашей комнаты.",
      recommendation: "Перетащите файл в зону загрузки или выберите его на устройстве.",
    });
  }

  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  const mime = file.type.toLowerCase();

  if (
    (!ALLOWED_MIME_TYPES.has(mime) && !ALLOWED_EXTENSIONS.has(ext)) ||
    (mime && !ALLOWED_MIME_TYPES.has(mime))
  ) {
    throw new ImageValidationError({
      code: "UNSUPPORTED_FORMAT",
      title: "Неподдерживаемый формат файла",
      causeText: `Файл «${file.name}» имеет формат «${mime || ext || "неизвестно"}».`,
      explanation:
        "Платформа принимает только стандартные изображения в форматах JPG, JPEG, PNG и WEBP.",
      recommendation:
        "Выберите фотографию в одном из поддерживаемых форматов (JPG, JPEG, PNG или WEBP).",
    });
  }

  if (file.size === 0) {
    throw new ImageValidationError({
      code: "CORRUPTED_IMAGE",
      title: "Файл пуст или повреждён",
      causeText: `Размер файла «${file.name}» составляет 0 байт.`,
      explanation: "Такой файл не содержит графических данных.",
      recommendation: "Выберите другую фотографию комнаты.",
    });
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
    throw new ImageValidationError({
      code: "FILE_TOO_LARGE",
      title: "Слишком большой размер файла",
      causeText: `Размер выбранной фотографии (${sizeMb} МБ) превышает максимум 12 МБ.`,
      explanation:
        "Слишком крупные файлы замедляют передачу и могут превысить лимит обработки AI.",
      recommendation:
        "Уменьшите размер изображения до 12 МБ или выберите другой снимок.",
    });
  }

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("READ_FAILED"));
      }
    };
    reader.onerror = () => reject(new Error("READ_FAILED"));
    reader.readAsDataURL(file);
  }).catch(() => {
    throw new ImageValidationError({
      code: "CORRUPTED_IMAGE",
      title: "Не удалось прочитать файл",
      causeText: `Браузер не смог считать содержимое файла «${file.name}».`,
      explanation: "Возможно, файл повреждён или защищён от чтения.",
      recommendation: "Проверьте файл и загрузите другую фотографию.",
    });
  });

  // Verify the browser can actually decode the image
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("DECODE_FAILED"));
    image.src = dataUrl;
  }).catch(() => {
    throw new ImageValidationError({
      code: "CORRUPTED_IMAGE",
      title: "Изображение повреждено или не читается",
      causeText: `Не удалось декодировать графику из файла «${file.name}».`,
      explanation:
        "Файл имеет расширение изображения, но его внутренняя структура повреждена или не соответствует формату.",
      recommendation:
        "Откройте снимок в редакторе, пересохраните в JPG/PNG и загрузите снова.",
    });
  });

  if (img.naturalWidth < 120 || img.naturalHeight < 120) {
    throw new ImageValidationError({
      code: "CORRUPTED_IMAGE",
      title: "Слишком маленькое разрешение фотографии",
      causeText: `Размер изображения ${img.naturalWidth}×${img.naturalHeight} px недостаточен для анализа.`,
      explanation:
        "На сверхмалых миниатюрах AI не сможет различить стены, окна и геометрию помещения.",
      recommendation:
        "Загрузите чёткую фотографию размером не менее 400×400 пикселей.",
    });
  }

  const targetMime: "image/jpeg" | "image/png" | "image/webp" =
    mime === "image/png"
      ? "image/png"
      : mime === "image/webp"
        ? "image/webp"
        : "image/jpeg";

  let finalDataUrl = dataUrl;
  let finalWidth = img.naturalWidth;
  let finalHeight = img.naturalHeight;

  // Downscale gently only if larger than 2048px so upload & Gemini editing remain fast and sharp
  if (img.naturalWidth > MAX_DIMENSION || img.naturalHeight > MAX_DIMENSION) {
    const scale = Math.min(
      MAX_DIMENSION / img.naturalWidth,
      MAX_DIMENSION / img.naturalHeight
    );
    finalWidth = Math.round(img.naturalWidth * scale);
    finalHeight = Math.round(img.naturalHeight * scale);
    const canvas = document.createElement("canvas");
    canvas.width = finalWidth;
    canvas.height = finalHeight;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(img, 0, 0, finalWidth, finalHeight);
      finalDataUrl = canvas.toDataURL(
        targetMime === "image/png" ? "image/png" : "image/jpeg",
        0.92
      );
    }
  }

  const commaIdx = finalDataUrl.indexOf(",");
  const base64 = commaIdx >= 0 ? finalDataUrl.slice(commaIdx + 1) : finalDataUrl;
  const resolvedMimeMatch = finalDataUrl.match(/^data:(image\/[a-zA-Z0-9+.-]+);/);
  const resolvedMime = (resolvedMimeMatch?.[1] || targetMime) as
    | "image/jpeg"
    | "image/png"
    | "image/webp";

  return {
    dataUrl: finalDataUrl,
    base64,
    mimeType: resolvedMime,
    fileName: file.name,
    fileSize: file.size,
    width: finalWidth,
    height: finalHeight,
    aspectRatio: findClosestAspectRatio(finalWidth, finalHeight),
  };
}
