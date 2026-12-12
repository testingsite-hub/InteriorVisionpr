import React, { useState } from "react";
import { ArrowRight, Camera, Palette, Sparkles } from "lucide-react";
import {
  EXAMPLE_AFTER_IMAGE,
  EXAMPLE_BEFORE_IMAGE,
  HERO_SHOWCASE_IMAGE,
} from "../data/interiorData";
import { HeroDecorVignette } from "./InteriorIllustrations";
import { BeforeAfterComparison } from "./BeforeAfterComparison";

interface HeroSectionProps {
  onStartCreate: () => void;
  onExploreStyles: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartCreate,
  onExploreStyles,
}) => {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <div id="top" className="relative overflow-hidden">
      {/* Subtle pastel geometric background accents */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#DCE9DF]/70 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-24 -right-24 w-96 h-96 rounded-full bg-[#EAE3F5]/80 blur-3xl"
        aria-hidden="true"
      />

      {/* Main Hero Split */}
      <section className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-14 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Value proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#33343A]/70 mb-4">
              Представьте пространство · Создайте свой интерьер
            </p>

            <h1 className="font-display text-[clamp(2.1rem,3.8vw,3.35rem)] font-bold leading-[1.15] tracking-tight text-[#33343A] text-balance mb-5">
              Ваш будущий интерьер начинается здесь
            </h1>

            <p className="text-base sm:text-lg text-[#33343A]/80 leading-relaxed max-w-xl mb-8">
              Загрузите фотографию комнаты, выберите стиль и позвольте
              искусственному интеллекту создать пространство вашей мечты — с
              сохранением реальных стен, окон и планировки.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-10">
              <button
                type="button"
                onClick={onStartCreate}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#33343A] text-[#FAF9F5] font-semibold text-base shadow-sm hover:bg-[#33343A]/90 active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap shrink-0 min-h-[48px]"
              >
                <span>Создать мой интерьер</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onExploreStyles}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-[#EAE3F5]/75 hover:bg-[#C9B9E8]/55 text-[#33343A] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[48px]"
              >
                <span>Смотреть 36 стилей</span>
              </button>
            </div>

            {/* Concise unboxed capability summary */}
            <div className="pt-6 border-t border-[#33343A]/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#33343A]/70">
              <span>Сохранение геометрии комнаты</span>
              <span aria-hidden="true">·</span>
              <span>Учёт вашего бюджета</span>
              <span aria-hidden="true">·</span>
              <span>Детальный анализ материалов</span>
            </div>
          </div>

          {/* Right column: Large photorealistic visualization */}
          <div className="lg:col-span-6 relative flex flex-col">
            <div className="relative flex-1 min-h-[320px] sm:min-h-[400px] lg:min-h-[460px] rounded-3xl overflow-hidden bg-gradient-to-br from-[#DCE9DF] via-[#FAF9F5] to-[#EAE3F5] border border-[#33343A]/10 shadow-sm">
              {!heroImgError ? (
                <img
                  src={HERO_SHOWCASE_IMAGE}
                  alt="Современная гостиная в пастельно-шалфейных тонах, созданная с помощью InteriorVision"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="w-full h-full object-cover lg:h-full"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <HeroDecorVignette className="w-64 h-36 mb-3" />
                  <p className="text-sm font-medium text-[#33343A]/80">
                    Визуализация современного интерьера
                  </p>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-[#33343A]/75 via-[#33343A]/30 to-transparent flex items-end justify-between gap-4">
                <div className="text-[#FAF9F5]">
                  <p className="text-xs text-[#FAF9F5]/80">
                    Пример визуализации · Organic Modern · Гостиная
                  </p>
                  <p className="text-sm font-semibold">
                    Шалфейная штукатурка, букле и тёплый дуб
                  </p>
                </div>
              </div>
            </div>

            {/* Subtle animated decorative interior furniture vignette */}
            <div
              className="hidden sm:block absolute -bottom-7 -left-6 w-44 rounded-2xl bg-[#FAF9F5]/95 border border-[#33343A]/10 p-2 shadow-sm animate-gentle-float"
              aria-hidden="true"
            >
              <HeroDecorVignette className="w-full h-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step "How It Works" Section */}
      <section
        id="how-it-works"
        className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
      >
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#33343A]/65 mb-1.5">
              Простой путь к обновлению дома
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#33343A]">
              Как это работает
            </h2>
          </div>
          <p className="text-sm text-[#33343A]/75 max-w-md">
            Экспериментируйте со стилями, цветами и расстановкой мебели по реальной
            фотографии без долгого поиска дизайнера.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-3xl bg-[#DCE9DF]/55 border border-[#33343A]/8 p-6 sm:p-7 flex flex-col gap-4">
            <div className="w-11 h-11 rounded-2xl bg-[#FAF9F5] border border-[#33343A]/10 flex items-center justify-center text-[#33343A]">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#33343A]/60 mb-1 tabular-nums">
                01. Первый шаг
              </p>
              <h3 className="font-display text-lg font-bold text-[#33343A] mb-2">
                Загрузите фотографию
              </h3>
              <p className="text-sm text-[#33343A]/80 leading-relaxed">
                Используйте снимок своей пустой или требующей обновления комнаты в
                формате JPG, PNG или WEBP.
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-[#EAE3F5]/65 border border-[#33343A]/8 p-6 sm:p-7 flex flex-col gap-4">
            <div className="w-11 h-11 rounded-2xl bg-[#FAF9F5] border border-[#33343A]/10 flex items-center justify-center text-[#33343A]">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#33343A]/60 mb-1 tabular-nums">
                02. Второй шаг
              </p>
              <h3 className="font-display text-lg font-bold text-[#33343A] mb-2">
                Выберите стиль и бюджет
              </h3>
              <p className="text-sm text-[#33343A]/80 leading-relaxed">
                Определите тип помещения, направление из 36 стилей, бюджет отделки и
                опишите свои пожелания.
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-[#B8D6C1]/45 border border-[#33343A]/8 p-6 sm:p-7 flex flex-col gap-4">
            <div className="w-11 h-11 rounded-2xl bg-[#FAF9F5] border border-[#33343A]/10 flex items-center justify-center text-[#33343A]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#33343A]/60 mb-1 tabular-nums">
                03. Третий шаг
              </p>
              <h3 className="font-display text-lg font-bold text-[#33343A] mb-2">
                Получите результат
              </h3>
              <p className="text-sm text-[#33343A]/80 leading-relaxed">
                Оцените фотореалистичную визуализацию «До / После» и прочитайте
                подробный разбор от AI.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Before / After Showcase */}
      <section
        id="examples"
        className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
      >
        <div className="rounded-3xl bg-gradient-to-br from-[#DCE9DF]/45 via-[#FAF9F5] to-[#EAE3F5]/55 border border-[#33343A]/10 p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#33343A]/65 mb-2">
                Интерактивное сравнение
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#33343A] mb-4 text-balance">
                Примеры интерьеров до и после AI-преобразования
              </h2>
              <p className="text-sm sm:text-base text-[#33343A]/80 leading-relaxed mb-6">
                Потяните разделитель вправо или влево, чтобы увидеть, как пустая
                квартира с голыми стенами превращается в обжитую гостиную в стиле
                Organic Modern с сохранением окна и напольного покрытия.
              </p>
              <div className="space-y-2.5 text-sm text-[#33343A]/80 mb-7">
                <p>Окно и геометрия стен остаются на своих местах</p>
                <p>Добавлена мебель букле, акцентное кресло, декор и свет</p>
                <p>Уровень отделки соответствует выбранному среднему бюджету</p>
              </div>
              <button
                type="button"
                onClick={onStartCreate}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#33343A] text-[#FAF9F5] text-sm font-semibold hover:bg-[#33343A]/90 transition-colors cursor-pointer"
              >
                <span>Преобразить свою комнату</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-7">
              <BeforeAfterComparison
                beforeSrc={EXAMPLE_BEFORE_IMAGE}
                afterSrc={EXAMPLE_AFTER_IMAGE}
                beforeLabel="До — пустая комната"
                afterLabel="После — Organic Modern"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
