import React from "react";
import { Check } from "lucide-react";
import { BUDGET_OPTIONS } from "../data/interiorData";
import { BudgetTierId } from "../types/interior";
import { BudgetIllustration } from "./InteriorIllustrations";

interface BudgetSelectorProps {
  selectedBudget: BudgetTierId;
  onSelectBudget: (tier: BudgetTierId) => void;
}

export const BudgetSelector: React.FC<BudgetSelectorProps> = ({
  selectedBudget,
  onSelectBudget,
}) => {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-display text-lg sm:text-xl font-bold text-[#33343A]">
          4. Выберите уровень бюджета
        </h3>
        <p className="text-sm text-[#33343A]/70">
          Бюджет напрямую влияет на подбор материалов, класс мебели и световые
          решения на визуализации
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {BUDGET_OPTIONS.map((option) => {
          const isSelected = option.id === selectedBudget;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onSelectBudget(option.id)}
              aria-pressed={isSelected}
              className={`relative text-left rounded-3xl p-5 border transition-all cursor-pointer flex flex-col gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#33343A] ${
                isSelected
                  ? "bg-[#DCE9DF]/85 border-[#33343A] ring-2 ring-[#33343A]/80 shadow-sm"
                  : "bg-[#FAF9F5] border-[#33343A]/10 hover:border-[#33343A]/35 hover:bg-[#DCE9DF]/30"
              }`}
            >
              {isSelected && (
                <span className="absolute top-4 right-4 w-6 h-6 rounded-full bg-[#33343A] text-[#FAF9F5] flex items-center justify-center">
                  <Check className="w-3.5 h-3.5" />
                </span>
              )}

              <div className="rounded-2xl overflow-hidden border border-[#33343A]/8">
                <BudgetIllustration tier={option.id} />
              </div>

              <div>
                <p className="text-xs font-medium text-[#33343A]/60 mb-0.5">
                  {option.subtitle}
                </p>
                <h4 className="font-display text-base font-bold text-[#33343A] mb-2">
                  {option.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#33343A]/80 leading-relaxed mb-3">
                  {option.description}
                </p>
                <p className="text-xs font-semibold text-[#33343A]/75 pt-2.5 border-t border-[#33343A]/10">
                  {option.materialsNote}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
