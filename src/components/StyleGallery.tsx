import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { GALLERY_EXAMPLES } from "../data/interiorData";
import { RoomTypeId } from "../types/interior";
import { StyleMoodboardIllustration } from "./InteriorIllustrations";

interface StyleGalleryProps {
  onSelectPreset: (styleId: string, roomTypeId: RoomTypeId) => void;
}

export const StyleGallery: React.FC<StyleGalleryProps> = ({
  onSelectPreset,
}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="style-gallery"
      className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
    >
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#33343A]/65 mb-1.5">
            Вдохновение и быстрый старт
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#33343A]">
            Найди свой стиль
          </h2>
        </div>
        <p className="text-sm text-[#33343A]/75 max-w-md">
          Нажмите на любой понравившийся интерьер, чтобы сразу перенести его стиль
          и тип помещения в студию генерации.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {GALLERY_EXAMPLES.map((item) => {
          const showPhoto = Boolean(item.imageUrl && !failedImages[item.id]);

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectPreset(item.styleId, item.roomTypeId)}
              className="group text-left rounded-3xl overflow-hidden bg-[#FAF9F5] border border-[#33343A]/10 hover:border-[#33343A]/40 hover:shadow-sm transition-all cursor-pointer flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#33343A]"
            >
              <div className="relative h-48 w-full overflow-hidden bg-[#DCE9DF]/30 border-b border-[#33343A]/8">
                {showPhoto ? (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                  />
                ) : (
                  <StyleMoodboardIllustration
                    motif={item.motif}
                    palette={item.palette}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <h3 className="font-display text-base font-bold text-[#33343A] leading-snug">
                      {item.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-[#33343A]/50 group-hover:text-[#33343A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 mt-0.5" />
                  </div>
                  <p className="text-xs sm:text-sm text-[#33343A]/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#33343A]/8">
                  <span className="text-xs font-semibold text-[#33343A]">
                    Применить в генераторе
                  </span>
                  <div className="flex items-center gap-1" aria-hidden="true">
                    {item.palette.map((hex, i) => (
                      <span
                        key={`${item.id}-${i}`}
                        className="w-2.5 h-2.5 rounded-full border border-[#33343A]/15"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
