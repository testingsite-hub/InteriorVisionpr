import React, { useMemo, useState } from "react";
import { Check, Search, X } from "lucide-react";
import { INTERIOR_STYLES, STYLE_CATEGORIES } from "../data/interiorData";
import { InteriorStyle, StyleCategory } from "../types/interior";
import { StyleMoodboardIllustration } from "./InteriorIllustrations";

interface StyleSelectorProps {
  selectedStyleId: string;
  onSelectStyle: (style: InteriorStyle) => void;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({
  selectedStyleId,
  onSelectStyle,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<"all" | StyleCategory>("all");
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredStyles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INTERIOR_STYLES.filter((style) => {
      const matchesCategory =
        activeCategory === "all" || style.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        style.name.toLowerCase().includes(q) ||
        style.category.toLowerCase().includes(q) ||
        style.description.toLowerCase().includes(q) ||
        style.features.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, activeCategory]);

  const selectedStyle = useMemo(
    () => INTERIOR_STYLES.find((s) => s.id === selectedStyleId),
    [selectedStyleId]
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#33343A]">
            3. Выберите стиль интерьера
          </h3>
          <p className="text-sm text-[#33343A]/70">
            Каталог из {INTERIOR_STYLES.length} направлений · Выбран:{" "}
            <span className="font-semibold text-[#33343A]">
              {selectedStyle?.name}
            </span>
          </p>
        </div>

        {/* Search box */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#33343A]/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Поиск стиля или деталей..."
            aria-label="Поиск стиля интерьера"
            className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#FAF9F5] border border-[#33343A]/15 text-sm text-[#33343A] placeholder:text-[#33343A]/45 focus:outline-none focus:border-[#33343A] transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Очистить поиск"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#33343A]/50 hover:text-[#33343A] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Segmented Controls */}
      <div
        role="tablist"
        aria-label="Категории стилей"
        className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[#EAE3F5]/55 border border-[#33343A]/8"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === "all"}
          onClick={() => setActiveCategory("all")}
          className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
            activeCategory === "all"
              ? "bg-[#33343A] text-[#FAF9F5] shadow-sm"
              : "text-[#33343A]/75 hover:text-[#33343A] hover:bg-[#FAF9F5]/60"
          }`}
        >
          Все стили ({INTERIOR_STYLES.length})
        </button>
        {STYLE_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={activeCategory === category}
            onClick={() => setActiveCategory(category)}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeCategory === category
                ? "bg-[#33343A] text-[#FAF9F5] shadow-sm"
                : "text-[#33343A]/75 hover:text-[#33343A] hover:bg-[#FAF9F5]/60"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Style Cards Grid */}
      {filteredStyles.length === 0 ? (
        <div className="rounded-2xl bg-[#FAF9F5] border border-[#33343A]/10 p-8 text-center">
          <p className="font-display font-bold text-[#33343A] mb-1">
            Стили по запросу «{searchQuery}» не найдены
          </p>
          <p className="text-sm text-[#33343A]/70 mb-4">
            Попробуйте изменить поисковый запрос или сбросить фильтр категории.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setActiveCategory("all");
            }}
            className="px-4 py-2 rounded-xl bg-[#DCE9DF] text-sm font-semibold text-[#33343A] cursor-pointer"
          >
            Показать все стили
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-h-[560px] overflow-y-auto pr-1 pb-2">
          {filteredStyles.map((style) => {
            const isSelected = style.id === selectedStyleId;
            const showPhoto = Boolean(style.imageUrl && !failedImages[style.id]);

            return (
              <button
                key={style.id}
                type="button"
                onClick={() => onSelectStyle(style)}
                aria-pressed={isSelected}
                className={`group text-left rounded-2xl overflow-hidden border transition-all cursor-pointer flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#33343A] ${
                  isSelected
                    ? "bg-[#EAE3F5]/60 border-[#33343A] ring-2 ring-[#33343A]/85 shadow-sm"
                    : "bg-[#FAF9F5] border-[#33343A]/10 hover:border-[#33343A]/35 hover:bg-[#EAE3F5]/25"
                }`}
              >
                {/* Visual preview */}
                <div className="relative h-32 w-full overflow-hidden bg-[#DCE9DF]/30 border-b border-[#33343A]/8">
                  {showPhoto ? (
                    <img
                      src={style.imageUrl}
                      alt={`Пример интерьера в стиле ${style.name}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [style.id]: true }))
                      }
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  ) : (
                    <StyleMoodboardIllustration
                      motif={style.motif}
                      palette={style.palette}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  )}

                  {isSelected && (
                    <span className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-[#33343A] text-[#FAF9F5] flex items-center justify-center shadow-sm">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h4 className="font-display text-base font-bold text-[#33343A]">
                        {style.name}
                      </h4>
                      <div
                        className="flex items-center gap-1 shrink-0"
                        aria-hidden="true"
                      >
                        {style.palette.map((hex, i) => (
                          <span
                            key={`${style.id}-${i}`}
                            className="w-2.5 h-2.5 rounded-full border border-[#33343A]/20"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-[11px] font-medium text-[#33343A]/60 mb-2">
                      {style.category}
                    </p>

                    <p className="text-xs text-[#33343A]/80 leading-relaxed line-clamp-2">
                      {style.description}
                    </p>
                  </div>

                  {/* Unboxed clean metadata features */}
                  <p className="text-[11px] font-medium text-[#33343A]/70 pt-2 border-t border-[#33343A]/8 leading-snug">
                    {style.features.join(" · ")}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
