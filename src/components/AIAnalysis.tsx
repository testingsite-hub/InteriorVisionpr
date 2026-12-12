import React from "react";
import {
  Armchair,
  Compass,
  Flower2,
  LampCeiling,
  Layers,
  Palette,
  Wallet,
} from "lucide-react";
import { InteriorAnalysis, StructuredError } from "../types/interior";
import { ErrorHandler } from "./ErrorHandler";

interface AIAnalysisProps {
  analysis: InteriorAnalysis | null;
  analysisError?: StructuredError | null;
  isRetryingAnalysis?: boolean;
  onRetryAnalysis?: () => void;
}

export const AIAnalysis: React.FC<AIAnalysisProps> = ({
  analysis,
  analysisError,
  isRetryingAnalysis = false,
  onRetryAnalysis,
}) => {
  if (analysisError) {
    return (
      <div className="space-y-3">
        <h3 className="font-display text-xl font-bold text-[#33343A]">
          Текстовый анализ AI
        </h3>
        <ErrorHandler
          error={analysisError}
          onRetry={onRetryAnalysis}
          retryLabel={
            isRetryingAnalysis ? "Повторяем анализ..." : "Повторить анализ"
          }
        />
      </div>
    );
  }

  if (!analysis) {
    return null;
  }

  const sections = [
    {
      id: "concept",
      title: "1. Концепция дизайна",
      content: analysis.concept,
      Icon: Compass,
      bg: "bg-[#DCE9DF]/50",
    },
    {
      id: "furniture",
      title: "3. Мебель",
      content: analysis.furniture,
      Icon: Armchair,
      bg: "bg-[#FAF9F5]",
    },
    {
      id: "materials",
      title: "4. Материалы и отделка",
      content: analysis.materials,
      Icon: Layers,
      bg: "bg-[#EAE3F5]/45",
    },
    {
      id: "lighting",
      title: "5. Освещение",
      content: analysis.lighting,
      Icon: LampCeiling,
      bg: "bg-[#FAF9F5]",
    },
    {
      id: "decor",
      title: "6. Декор",
      content: analysis.decor,
      Icon: Flower2,
      bg: "bg-[#DCE9DF]/40",
    },
    {
      id: "budget",
      title: "7. Бюджетные решения",
      content: analysis.budgetSolutions,
      Icon: Wallet,
      bg: "bg-[#EAE3F5]/55",
    },
  ];

  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-medium text-[#33343A]/60 mb-1">
          Персональный разбор созданной визуализации
        </p>
        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#33343A]">
          Подробный анализ интерьера от AI
        </h3>
      </div>

      {/* Dedicated Palette Section (2. Цветовая палитра) */}
      <div className="rounded-3xl bg-[#FAF9F5] border border-[#33343A]/10 p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#EAE3F5] flex items-center justify-center text-[#33343A]">
            <Palette className="w-4 h-4" />
          </div>
          <h4 className="font-display text-base sm:text-lg font-bold text-[#33343A]">
            2. Цветовая палитра
          </h4>
        </div>

        <p className="text-sm sm:text-base text-[#33343A]/85 leading-relaxed">
          {analysis.paletteSummary}
        </p>

        {analysis.paletteColors?.length > 0 && (
          <div className="flex flex-wrap gap-3 pt-1">
            {analysis.paletteColors.map((swatch, idx) => (
              <div
                key={`${swatch.hex}-${idx}`}
                className="flex items-center gap-2.5 rounded-2xl bg-[#FAF9F5] border border-[#33343A]/10 px-3 py-2"
              >
                <span
                  className="w-6 h-6 rounded-lg border border-[#33343A]/15 shrink-0"
                  style={{ backgroundColor: swatch.hex }}
                />
                <div className="leading-tight">
                  <p className="text-xs font-semibold text-[#33343A]">
                    {swatch.name}
                  </p>
                  <p className="text-[11px] font-mono text-[#33343A]/60 uppercase">
                    {swatch.hex}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Remaining 6 Structured Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sections.map((section) => {
          const SectionIcon = section.Icon;
          return (
            <div
              key={section.id}
              className={`rounded-3xl ${section.bg} border border-[#33343A]/10 p-5 sm:p-6 space-y-2.5`}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#FAF9F5] border border-[#33343A]/10 flex items-center justify-center text-[#33343A] shrink-0">
                  <SectionIcon className="w-4 h-4" />
                </div>
                <h4 className="font-display text-base font-bold text-[#33343A]">
                  {section.title}
                </h4>
              </div>
              <p className="text-sm text-[#33343A]/85 leading-relaxed">
                {section.content}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
