import React, { useEffect, useState } from "react";
import {
  Download,
  Heart,
  Maximize2,
  RefreshCw,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import { BUDGET_OPTIONS } from "../data/interiorData";
import { GenerationProject } from "../types/interior";
import { AIAnalysis } from "./AIAnalysis";
import { BeforeAfterComparison } from "./BeforeAfterComparison";

interface ResultViewerProps {
  project: GenerationProject;
  isRegenerating: boolean;
  isRetryingAnalysis: boolean;
  onCreateAnotherVariant: () => void;
  onEditParameters: () => void;
  onStartOver: () => void;
  onToggleFavorite: (projectId: string) => void;
  onRetryAnalysis: () => void;
}

type ViewMode = "result" | "compare" | "original" | "side-by-side";

export const ResultViewer: React.FC<ResultViewerProps> = ({
  project,
  isRegenerating,
  isRetryingAnalysis,
  onCreateAnotherVariant,
  onEditParameters,
  onStartOver,
  onToggleFavorite,
  onRetryAnalysis,
}) => {
  const [viewMode, setViewMode] = useState<ViewMode>("result");
  const [zoomedImageUrl, setZoomedImageUrl] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setZoomedImageUrl(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const budgetLabel =
    BUDGET_OPTIONS.find((b) => b.id === project.budget)?.title ?? "Умеренный бюджет";

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = project.generatedImageDataUrl;
    const safeStyle = project.style.name.toLowerCase().replace(/\s+/g, "-");
    link.download = `interiorvision-${safeStyle}-v${project.variationSeed}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="result"
      className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
    >
      <div className="rounded-3xl bg-[#FAF9F5] border border-[#33343A]/12 p-6 sm:p-8 lg:p-10 space-y-8 shadow-sm">
        {/* Header Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-[#33343A]/10">
          <div>
            <p className="text-xs font-medium text-[#33343A]/65 mb-1.5">
              {project.roomType.name} · {project.style.name} · {budgetLabel} · Вариант{" "}
              <span className="tabular-nums">#{project.variationSeed}</span>
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#33343A]">
              Ваш новый интерьер
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onToggleFavorite(project.id)}
              aria-pressed={project.isFavorite}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[42px] ${
                project.isFavorite
                  ? "bg-[#EAE3F5] border-[#33343A] text-[#33343A]"
                  : "bg-[#FAF9F5] border-[#33343A]/15 text-[#33343A] hover:bg-[#EAE3F5]/50"
              }`}
            >
              <Heart
                className={`w-4 h-4 ${
                  project.isFavorite ? "fill-[#33343A] text-[#33343A]" : ""
                }`}
              />
              <span>{project.isFavorite ? "В избранном" : "В избранное"}</span>
            </button>

            <button
              type="button"
              onClick={() => setZoomedImageUrl(project.generatedImageDataUrl)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#DCE9DF]/70 hover:bg-[#B8D6C1]/80 text-[#33343A] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[42px]"
            >
              <Maximize2 className="w-4 h-4" />
              <span>Увеличить</span>
            </button>

            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#33343A] text-[#FAF9F5] text-sm font-semibold hover:bg-[#33343A]/90 transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[42px]"
            >
              <Download className="w-4 h-4" />
              <span>Скачать изображение</span>
            </button>
          </div>
        </div>

        {/* View Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Режим просмотра изображения"
            className="inline-flex flex-wrap gap-1 p-1.5 rounded-2xl bg-[#DCE9DF]/55 border border-[#33343A]/8"
          >
            {(
              [
                { id: "result", label: "Готовый интерьер" },
                { id: "compare", label: "Сравнение До / После" },
                { id: "original", label: "Исходное фото" },
                { id: "side-by-side", label: "Оба рядом" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={viewMode === tab.id}
                onClick={() => setViewMode(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  viewMode === tab.id
                    ? "bg-[#FAF9F5] text-[#33343A] shadow-sm"
                    : "text-[#33343A]/75 hover:text-[#33343A]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Canvas */}
        <div>
          {viewMode === "result" && (
            <div className="relative rounded-3xl overflow-hidden bg-[#DCE9DF]/25 border border-[#33343A]/10">
              <img
                src={project.generatedImageDataUrl}
                alt={`Сгенерированный интерьер: ${project.roomType.name} в стиле ${project.style.name}`}
                className="w-full max-h-[680px] object-contain mx-auto cursor-zoom-in"
                onClick={() => setZoomedImageUrl(project.generatedImageDataUrl)}
              />
            </div>
          )}

          {viewMode === "compare" && (
            <BeforeAfterComparison
              beforeSrc={project.originalImageDataUrl}
              afterSrc={project.generatedImageDataUrl}
              beforeLabel="Исходная комната"
              afterLabel={`Результат · ${project.style.name}`}
            />
          )}

          {viewMode === "original" && (
            <div className="relative rounded-3xl overflow-hidden bg-[#EAE3F5]/25 border border-[#33343A]/10">
              <img
                src={project.originalImageDataUrl}
                alt="Исходная фотография комнаты"
                className="w-full max-h-[680px] object-contain mx-auto cursor-zoom-in"
                onClick={() => setZoomedImageUrl(project.originalImageDataUrl)}
              />
            </div>
          )}

          {viewMode === "side-by-side" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden border border-[#33343A]/10 bg-[#FAF9F5]">
                <p className="px-4 py-2.5 text-xs font-semibold text-[#33343A]/70 border-b border-[#33343A]/8">
                  До — исходная фотография
                </p>
                <img
                  src={project.originalImageDataUrl}
                  alt="Исходная комната"
                  className="w-full aspect-[4/3] object-cover cursor-zoom-in"
                  onClick={() => setZoomedImageUrl(project.originalImageDataUrl)}
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-[#33343A]/10 bg-[#FAF9F5]">
                <p className="px-4 py-2.5 text-xs font-semibold text-[#33343A] border-b border-[#33343A]/8">
                  После — {project.style.name}
                </p>
                <img
                  src={project.generatedImageDataUrl}
                  alt={`Результат в стиле ${project.style.name}`}
                  className="w-full aspect-[4/3] object-cover cursor-zoom-in"
                  onClick={() => setZoomedImageUrl(project.generatedImageDataUrl)}
                />
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons Row */}
        <div className="flex flex-wrap items-center gap-3 pt-2 pb-6 border-b border-[#33343A]/10">
          <button
            type="button"
            onClick={onCreateAnotherVariant}
            disabled={isRegenerating}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#EAE3F5] hover:bg-[#C9B9E8]/75 text-[#33343A] text-sm font-bold transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0 min-h-[46px]"
          >
            {isRegenerating ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            <span>
              {isRegenerating ? "Создаём новый вариант..." : "Создать другой вариант"}
            </span>
          </button>

          <button
            type="button"
            onClick={onEditParameters}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#DCE9DF]/70 hover:bg-[#B8D6C1]/75 text-[#33343A] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[46px]"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Изменить параметры</span>
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#FAF9F5] border border-[#33343A]/15 hover:border-[#33343A]/40 text-[#33343A] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[46px]"
          >
            <Download className="w-4 h-4" />
            <span>Скачать изображение</span>
          </button>

          <button
            type="button"
            onClick={onStartOver}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#FAF9F5] border border-[#33343A]/15 hover:bg-red-50 hover:text-red-700 hover:border-red-200 text-[#33343A] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[46px] ml-auto"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Начать заново</span>
          </button>
        </div>

        {/* AI Detailed 7-Section Analysis */}
        <AIAnalysis
          analysis={project.analysis}
          analysisError={project.analysisError}
          isRetryingAnalysis={isRetryingAnalysis}
          onRetryAnalysis={onRetryAnalysis}
        />
      </div>

      {/* Fullscreen Lightbox Modal */}
      {zoomedImageUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Увеличенный просмотр интерьера"
          onClick={() => setZoomedImageUrl(null)}
          className="fixed inset-0 z-50 bg-[#33343A]/88 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
        >
          <button
            type="button"
            onClick={() => setZoomedImageUrl(null)}
            aria-label="Закрыть увеличенный просмотр"
            className="fixed top-5 right-5 w-11 h-11 rounded-full bg-[#FAF9F5] text-[#33343A] flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={zoomedImageUrl}
            alt="Увеличенная визуализация интерьера"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[88vh] rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}
    </section>
  );
};
