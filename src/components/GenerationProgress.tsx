import React, { useEffect, useState } from "react";
import { Check, Compass, Layers, ScanEye, Sparkles } from "lucide-react";

const STAGES = [
  {
    id: 0,
    title: "Анализ фотографии",
    subtitle: "Определяем геометрию стен, окна, двери и перспективу помещения",
    Icon: ScanEye,
  },
  {
    id: 1,
    title: "Подбор концепции",
    subtitle: "Согласуем стиль, цветовую палитру и материалы под ваш бюджет",
    Icon: Compass,
  },
  {
    id: 2,
    title: "Создание интерьера",
    subtitle: "Размещаем мебель, текстуры, светильники и декоративные детали",
    Icon: Layers,
  },
  {
    id: 3,
    title: "Подготовка результата",
    subtitle: "Формируем финальную визуализацию и персональный разбор AI",
    Icon: Sparkles,
  },
];

interface GenerationProgressProps {
  styleName: string;
  roomName: string;
}

export const GenerationProgress: React.FC<GenerationProgressProps> = ({
  styleName,
  roomName,
}) => {
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setActiveStage(1), 2800),
      setTimeout(() => setActiveStage(2), 6800),
      setTimeout(() => setActiveStage(3), 13000),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const progressPercent = Math.min(94, (activeStage + 1) * 23);

  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-3xl bg-gradient-to-br from-[#DCE9DF]/60 via-[#FAF9F5] to-[#EAE3F5]/70 border border-[#33343A]/12 p-6 sm:p-8 space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#33343A]/65 mb-1">
            AI-визуализация в процессе
          </p>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#33343A]">
            Создаём {roomName.toLowerCase()} в стиле {styleName}
          </h3>
        </div>
        <span className="text-sm font-semibold text-[#33343A] tabular-nums">
          Этап {activeStage + 1} из {STAGES.length}
        </span>
      </div>

      {/* Progress Track */}
      <div className="h-2.5 w-full rounded-full bg-[#33343A]/10 overflow-hidden">
        <div
          className="h-full rounded-full bg-[#33343A] transition-transform duration-700 ease-out origin-left"
          style={{ transform: `scaleX(${progressPercent / 100})` }}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {STAGES.map((stage, idx) => {
          const isCompleted = idx < activeStage;
          const isCurrent = idx === activeStage;
          const StageIcon = stage.Icon;

          return (
            <div
              key={stage.id}
              className={`rounded-2xl p-4 border transition-all ${
                isCurrent
                  ? "bg-[#FAF9F5] border-[#33343A] shadow-sm"
                  : isCompleted
                    ? "bg-[#DCE9DF]/70 border-[#33343A]/15"
                    : "bg-[#FAF9F5]/55 border-[#33343A]/8 opacity-65"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                    isCurrent
                      ? "bg-[#33343A] text-[#FAF9F5]"
                      : isCompleted
                        ? "bg-[#B8D6C1] text-[#33343A]"
                        : "bg-[#EAE3F5]/70 text-[#33343A]/70"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <StageIcon className="w-4 h-4" />
                  )}
                </div>
                <span className="text-xs font-semibold text-[#33343A]/55 tabular-nums">
                  0{idx + 1}
                </span>
              </div>

              <p className="font-display text-sm font-bold text-[#33343A] mb-1">
                {stage.title}
              </p>
              <p className="text-xs text-[#33343A]/75 leading-relaxed">
                {stage.subtitle}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
