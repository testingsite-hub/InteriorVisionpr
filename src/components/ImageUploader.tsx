import React, { useRef, useState } from "react";
import { ImagePlus, RefreshCw, Trash2, Upload, Sparkles } from "lucide-react";
import { UploadedImageData } from "../types/interior";
import {
  ImageValidationError,
  validateAndProcessImageFile,
} from "../utils/imageUtils";
import { EXAMPLE_BEFORE_IMAGE } from "../data/interiorData";

interface ImageUploaderProps {
  uploadedImage: UploadedImageData | null;
  onImageChange: (data: UploadedImageData | null) => void;
  onValidationError: (err: {
    code: string;
    title: string;
    cause: string;
    explanation: string;
    recommendation: string;
  }) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  uploadedImage,
  onImageChange,
  onValidationError,
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFile = async (file: File | undefined | null) => {
    if (!file) return;
    setIsProcessing(true);
    try {
      const processed = await validateAndProcessImageFile(file);
      onImageChange(processed);
    } catch (err) {
      if (err instanceof ImageValidationError) {
        onValidationError({
          code: err.code,
          title: err.title,
          cause: err.causeText,
          explanation: err.explanation,
          recommendation: err.recommendation,
        });
      } else {
        onValidationError({
          code: "CORRUPTED_IMAGE",
          title: "Не удалось загрузить изображение",
          cause: "Возникла ошибка при чтении файла.",
          explanation: "Файл мог быть повреждён или заблокирован браузером.",
          recommendation: "Выберите другой снимок в формате JPG, PNG или WEBP.",
        });
      }
    } finally {
      setIsProcessing(false);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  };

  const handleLoadSampleRoom = async () => {
    setIsProcessing(true);
    try {
      const res = await fetch(EXAMPLE_BEFORE_IMAGE);
      if (!res.ok) throw new Error("Sample fetch failed");
      const blob = await res.blob();
      const sampleFile = new File([blob], "empty_room_sample.jpg", {
        type: blob.type || "image/jpeg",
      });
      const processed = await validateAndProcessImageFile(sampleFile);
      onImageChange(processed);
    } catch {
      onValidationError({
        code: "CORRUPTED_IMAGE",
        title: "Не удалось загрузить тестовую фотографию",
        cause: "Образец комнаты временно недоступен.",
        explanation: "Попробуйте загрузить собственную фотографию с устройства.",
        recommendation: "Нажмите на область загрузки и выберите файл JPG, PNG или WEBP.",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const formatBytes = (bytes: number) => {
    if (bytes < 1024 * 1024) {
      return `${Math.max(1, Math.round(bytes / 1024))} КБ`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} МБ`;
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#33343A]">
            1. Загрузите фотографию комнаты
          </h3>
          <p className="text-sm text-[#33343A]/70">
            Поддерживаются JPG, JPEG, PNG и WEBP до 12 МБ
          </p>
        </div>
        {!uploadedImage && (
          <button
            type="button"
            onClick={handleLoadSampleRoom}
            disabled={isProcessing}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#33343A] bg-[#EAE3F5]/80 hover:bg-[#C9B9E8]/60 px-3.5 py-2 rounded-xl transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Тестовое фото пустой комнаты</span>
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      {!uploadedImage ? (
        <div
          role="button"
          tabIndex={0}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            handleFile(e.dataTransfer.files?.[0]);
          }}
          className={`relative rounded-3xl border-2 border-dashed p-8 sm:p-12 text-center transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#33343A] ${
            isDragging
              ? "border-[#33343A] bg-[#DCE9DF]/65 scale-[1.005]"
              : "border-[#33343A]/20 bg-[#FAF9F5] hover:border-[#33343A]/45 hover:bg-[#DCE9DF]/25"
          }`}
        >
          <div className="mx-auto w-14 h-14 rounded-2xl bg-[#EAE3F5] border border-[#33343A]/10 flex items-center justify-center mb-4 text-[#33343A]">
            {isProcessing ? (
              <RefreshCw className="w-6 h-6 animate-spin" />
            ) : (
              <ImagePlus className="w-6 h-6" />
            )}
          </div>

          <p className="font-display text-base sm:text-lg font-bold text-[#33343A] mb-1.5">
            {isProcessing
              ? "Проверяем и подготавливаем фотографию..."
              : "Перетащите фотографию сюда или нажмите для выбора"}
          </p>
          <p className="text-sm text-[#33343A]/70 max-w-md mx-auto mb-5">
            Для лучшего результата снимайте комнату от угла или на уровне глаз,
            чтобы были видны стены, пол и окна.
          </p>

          <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#DCE9DF] text-[#33343A] text-sm font-semibold">
            <Upload className="w-4 h-4" />
            <span>Выбрать файл с устройства</span>
          </span>
        </div>
      ) : (
        <div className="rounded-3xl bg-[#FAF9F5] border border-[#33343A]/12 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
            <div className="md:col-span-7 bg-[#DCE9DF]/25 relative min-h-[240px] max-h-[380px] flex items-center justify-center overflow-hidden">
              <img
                src={uploadedImage.dataUrl}
                alt={`Загруженная комната: ${uploadedImage.fileName}`}
                className="w-full h-full object-contain max-h-[380px]"
              />
            </div>

            <div className="md:col-span-5 p-6 flex flex-col justify-between gap-6 border-t md:border-t-0 md:border-l border-[#33343A]/10">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#33343A]/60">
                  Исходное помещение готово
                </p>
                <p className="font-display text-base font-bold text-[#33343A] break-all">
                  {uploadedImage.fileName}
                </p>

                <div className="text-xs text-[#33343A]/70 flex flex-wrap items-center gap-x-2 gap-y-1 tabular-nums">
                  <span>
                    {uploadedImage.width} × {uploadedImage.height} px
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{formatBytes(uploadedImage.fileSize)}</span>
                  <span aria-hidden="true">·</span>
                  <span>Пропорции {uploadedImage.aspectRatio}</span>
                </div>

                <p className="text-xs text-[#33343A]/75 leading-relaxed pt-2">
                  AI сохранит стены, окна, двери и перспективу именно этого снимка.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  disabled={isProcessing}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EAE3F5] hover:bg-[#C9B9E8]/70 text-[#33343A] text-sm font-semibold transition-colors cursor-pointer min-h-[42px]"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Заменить фото</span>
                </button>
                <button
                  type="button"
                  onClick={() => onImageChange(null)}
                  disabled={isProcessing}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FAF9F5] border border-[#33343A]/15 hover:bg-red-50 hover:text-red-700 hover:border-red-200 text-[#33343A] text-sm font-semibold transition-colors cursor-pointer min-h-[42px]"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Удалить</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
