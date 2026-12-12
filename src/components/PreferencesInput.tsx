import React from "react";
import { Plus } from "lucide-react";

interface PreferencesInputProps {
  value: string;
  onChange: (value: string) => void;
}

const QUICK_PROMPTS = [
  "бежевый мягкий диван",
  "тёплые деревянные элементы",
  "больше живых растений",
  "тёплое многоуровневое освещение",
  "минимум декора",
  "без ярких контрастов",
];

export const PreferencesInput: React.FC<PreferencesInputProps> = ({
  value,
  onChange,
}) => {
  const handleAppend = (snippet: string) => {
    const trimmed = value.trim();
    if (!trimmed) {
      onChange(snippet.charAt(0).toUpperCase() + snippet.slice(1));
      return;
    }
    if (trimmed.toLowerCase().includes(snippet.toLowerCase())) return;
    const separator = trimmed.endsWith(",") || trimmed.endsWith(".") ? " " : ", ";
    onChange(`${trimmed}${separator}${snippet}`);
  };

  return (
    <div className="space-y-4">
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#33343A]">
            5. Расскажите, каким вы видите свой интерьер
          </h3>
          <span className="text-xs text-[#33343A]/60">Необязательное поле</span>
        </div>
        <p className="text-sm text-[#33343A]/70 mt-1">
          Укажите желаемые цвета, материалы, нужную мебель, что нельзя добавлять,
          особенности помещения и атмосферу.
        </p>
      </div>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        maxLength={800}
        placeholder="Например: хочу большие панорамные окна, бежевый диван, деревянные элементы, много растений, тёплое освещение и минимум декора..."
        aria-label="Дополнительные пожелания к интерьеру"
        className="w-full rounded-2xl bg-[#FAF9F5] border border-[#33343A]/15 p-4 text-sm sm:text-base text-[#33343A] placeholder:text-[#33343A]/45 focus:outline-none focus:border-[#33343A] transition-colors resize-y min-h-[120px]"
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-[#33343A]/60 mr-1">Быстрые подсказки:</span>
          {QUICK_PROMPTS.map((snippet) => (
            <button
              key={snippet}
              type="button"
              onClick={() => handleAppend(snippet)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#EAE3F5]/65 hover:bg-[#C9B9E8]/60 text-xs font-medium text-[#33343A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Plus className="w-3 h-3" />
              <span>{snippet}</span>
            </button>
          ))}
        </div>
        <span className="text-xs text-[#33343A]/55 tabular-nums">
          {value.length} / 800
        </span>
      </div>
    </div>
  );
};
