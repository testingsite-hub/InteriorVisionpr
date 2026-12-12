import React from "react";
import { Loader2 } from "lucide-react";

interface GenerateButtonProps {
  isLoading: boolean;
  onClick: () => void;
  summaryText: string;
}

export const GenerateButton: React.FC<GenerateButtonProps> = ({
  isLoading,
  onClick,
  summaryText,
}) => {
  return (
    <div className="pt-4 border-t border-[#33343A]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="text-sm text-[#33343A]/75">
        <p className="font-semibold text-[#33343A]">Выбранная конфигурация</p>
        <p className="text-xs sm:text-sm text-[#33343A]/70 mt-0.5">{summaryText}</p>
      </div>

      <button
        type="button"
        onClick={onClick}
        disabled={isLoading}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-[#33343A] text-[#FAF9F5] font-display font-bold text-base sm:text-lg shadow-sm hover:bg-[#33343A]/90 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed transition-all cursor-pointer whitespace-nowrap shrink-0 min-h-[56px]"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Создаём ваш интерьер...</span>
          </>
        ) : (
          <span>Сгенерировать мой интерьер ✨</span>
        )}
      </button>
    </div>
  );
};
