import React from "react";
import { Check, Cpu, Info } from "lucide-react";
import { AiEngine, ProviderStatusInfo } from "../types/interior";

interface ProviderSelectorProps {
  providers: ProviderStatusInfo[];
  selectedEngine: AiEngine;
  onSelectEngine: (engine: AiEngine) => void;
}

const FALLBACK_PROVIDERS: ProviderStatusInfo[] = [
  {
    id: "pollinations-kontext",
    name: "Pollinations.ai · FLUX.1 Kontext Pro",
    modelLabel: "black-forest-labs/flux.1-kontext-pro",
    isFreeTier: true,
    supportsImg2Img: true,
    configured: false,
    freeTierSummary: "Бесплатные Pollen-кредиты · максимум сходства с фото",
    setupHint:
      "Получите бесплатный ключ на enter.pollinations.ai/keys и добавьте POLLINATIONS_API_KEY в Settings → Secrets.",
  },
  {
    id: "pollinations-klein",
    name: "Pollinations.ai · FLUX.2 Klein 4B",
    modelLabel: "black-forest-labs/flux.2-klein-4b",
    isFreeTier: true,
    supportsImg2Img: true,
    configured: false,
    freeTierSummary: "Бесплатные Pollen-кредиты · быстрый режим (0.005 pollen)",
    setupHint:
      "Получите бесплатный ключ на enter.pollinations.ai/keys и добавьте POLLINATIONS_API_KEY в Settings → Secrets.",
  },
  {
    id: "cloudflare-flux2",
    name: "Cloudflare Workers AI · FLUX.2 Klein",
    modelLabel: "@cf/black-forest-labs/flux-2-klein-4b",
    isFreeTier: true,
    supportsImg2Img: true,
    configured: false,
    freeTierSummary: "Бесплатный тариф: 10 000 Neurons/день (без карты)",
    setupHint:
      "Добавьте CLOUDFLARE_ACCOUNT_ID и CLOUDFLARE_API_TOKEN в Settings → Secrets.",
  },
];

export const ProviderSelector: React.FC<ProviderSelectorProps> = ({
  providers,
  selectedEngine,
  onSelectEngine,
}) => {
  const list = providers.length > 0 ? providers : FALLBACK_PROVIDERS;
  const activeProvider =
    list.find((p) => p.id === selectedEngine) ?? list[0];

  return (
    <div className="space-y-4 pt-2">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#33343A]">
            6. Бесплатный AI-провайдер (image-to-image)
          </h3>
          <p className="text-sm text-[#33343A]/70">
            Все модели редактируют именно вашу загруженную фотографию комнаты с
            сохранением стен, окон и перспективы.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#33343A]/70 whitespace-nowrap shrink-0">
          <Cpu className="w-3.5 h-3.5" />
          <span>Только Pollinations.ai и Cloudflare</span>
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {list.map((provider) => {
          const isSelected = provider.id === selectedEngine;
          return (
            <button
              key={provider.id}
              type="button"
              onClick={() => onSelectEngine(provider.id)}
              aria-pressed={isSelected}
              className={`relative text-left rounded-2xl p-4 border transition-all cursor-pointer flex flex-col justify-between gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#33343A] ${
                isSelected
                  ? "bg-[#DCE9DF]/85 border-[#33343A] ring-2 ring-[#33343A]/75 shadow-sm"
                  : "bg-[#FAF9F5] border-[#33343A]/12 hover:border-[#33343A]/35 hover:bg-[#DCE9DF]/25"
              }`}
            >
              {isSelected && (
                <span className="absolute top-3.5 right-3.5 w-5 h-5 rounded-full bg-[#33343A] text-[#FAF9F5] flex items-center justify-center">
                  <Check className="w-3 h-3" />
                </span>
              )}

              <div>
                <p className="text-[11px] font-medium text-[#33343A]/60 mb-1 pr-6">
                  {provider.configured ? "Готов к работе" : "Требует ключ в Secrets"}
                </p>
                <h4 className="font-display text-sm sm:text-base font-bold text-[#33343A] leading-snug mb-1.5">
                  {provider.name}
                </h4>
                <p className="text-xs text-[#33343A]/80 leading-relaxed">
                  {provider.freeTierSummary}
                </p>
              </div>

              <p className="text-[11px] font-mono text-[#33343A]/55 truncate pt-2 border-t border-[#33343A]/8">
                {provider.modelLabel}
              </p>
            </button>
          );
        })}
      </div>

      {activeProvider && !activeProvider.configured && (
        <div className="rounded-2xl bg-[#EAE3F5]/60 border border-[#33343A]/12 p-4 flex items-start gap-3 text-xs sm:text-sm text-[#33343A]">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#33343A]" />
          <div>
            <p className="font-semibold mb-0.5">
              Для запуска «{activeProvider.name}» требуется настройка окружения
            </p>
            <p className="text-[#33343A]/80 leading-relaxed">
              {activeProvider.setupHint}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
