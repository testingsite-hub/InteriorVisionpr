import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandLogoMark } from "./InteriorIllustrations";

interface HeaderProps {
  onNavigateStudio: () => void;
  onNavigateSection: (sectionId: string) => void;
  historyCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onNavigateStudio,
  onNavigateSection,
  historyCount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F5]/92 backdrop-blur-md border-b border-[#33343A]/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#33343A] rounded-lg"
        >
          <BrandLogoMark className="w-8 h-8 shrink-0" />
          <span className="font-display text-lg font-bold tracking-tight text-[#33343A]">
            InteriorVision
          </span>
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Основная навигация"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#33343A]/75"
        >
          <button
            type="button"
            onClick={() => handleLinkClick("how-it-works")}
            className="hover:text-[#33343A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Как это работает
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick("examples")}
            className="hover:text-[#33343A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            До и после
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick("style-gallery")}
            className="hover:text-[#33343A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Галерея стилей
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick("history")}
            className="hover:text-[#33343A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
          >
            История ({historyCount})
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigateStudio();
            }}
            className="px-4 py-2.5 rounded-xl bg-[#33343A] text-[#FAF9F5] text-sm font-semibold hover:bg-[#33343A]/90 active:scale-[0.99] transition-all whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            Создать интерьер
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Закрыть меню" : "Открыть меню"}
            className="md:hidden p-2 rounded-lg text-[#33343A] hover:bg-[#DCE9DF]/60 transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#33343A]/10 bg-[#FAF9F5] px-4 py-3 flex flex-col gap-1">
          <button
            type="button"
            onClick={() => handleLinkClick("how-it-works")}
            className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#33343A] hover:bg-[#DCE9DF]/50"
          >
            Как это работает
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick("examples")}
            className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#33343A] hover:bg-[#DCE9DF]/50"
          >
            До и после
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick("style-gallery")}
            className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#33343A] hover:bg-[#DCE9DF]/50"
          >
            Галерея стилей
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick("history")}
            className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#33343A] hover:bg-[#DCE9DF]/50 tabular-nums"
          >
            История ({historyCount})
          </button>
        </div>
      )}
    </header>
  );
};
