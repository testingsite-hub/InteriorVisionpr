import React, { useMemo, useState } from "react";
import { FolderOpen, Heart, Trash2 } from "lucide-react";
import { GenerationProject } from "../types/interior";

interface GenerationHistoryProps {
  projects: GenerationProject[];
  activeProjectId: string | null;
  onOpenProject: (project: GenerationProject) => void;
  onToggleFavorite: (projectId: string) => void;
  onDeleteProject: (projectId: string) => void;
  onScrollToStudio: () => void;
}

export const GenerationHistory: React.FC<GenerationHistoryProps> = ({
  projects,
  activeProjectId,
  onOpenProject,
  onToggleFavorite,
  onDeleteProject,
  onScrollToStudio,
}) => {
  const [filter, setFilter] = useState<"all" | "favorites">("all");

  const visibleProjects = useMemo(() => {
    if (filter === "favorites") {
      return projects.filter((p) => p.isFavorite);
    }
    return projects;
  }, [projects, filter]);

  const favoritesCount = useMemo(
    () => projects.filter((p) => p.isFavorite).length,
    [projects]
  );

  const formatDate = (ts: number) => {
    try {
      return new Intl.DateTimeFormat("ru-RU", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date(ts));
    } catch {
      return "";
    }
  };

  return (
    <section
      id="history"
      className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-medium text-[#33343A]/65 mb-1.5">
            Сохраняется локально в этом браузере
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#33343A]">
            История и избранные проекты
          </h2>
        </div>

        <div className="inline-flex items-center gap-1 p-1.5 rounded-2xl bg-[#EAE3F5]/60 border border-[#33343A]/8 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer tabular-nums whitespace-nowrap shrink-0 ${
              filter === "all"
                ? "bg-[#FAF9F5] text-[#33343A] shadow-sm"
                : "text-[#33343A]/75 hover:text-[#33343A]"
            }`}
          >
            Все ({projects.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter("favorites")}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer tabular-nums whitespace-nowrap shrink-0 ${
              filter === "favorites"
                ? "bg-[#FAF9F5] text-[#33343A] shadow-sm"
                : "text-[#33343A]/75 hover:text-[#33343A]"
            }`}
          >
            Избранное ({favoritesCount})
          </button>
        </div>
      </div>

      {visibleProjects.length === 0 ? (
        <div className="rounded-3xl bg-[#FAF9F5] border border-[#33343A]/10 p-8 sm:p-10 text-center space-y-3">
          <p className="font-display text-lg font-bold text-[#33343A]">
            {filter === "favorites"
              ? "В избранном пока нет проектов"
              : "История генераций пока пуста"}
          </p>
          <p className="text-sm text-[#33343A]/70 max-w-md mx-auto">
            {filter === "favorites"
              ? "Отметьте сердечком понравившийся вариант интерьера, чтобы быстро возвращаться к нему."
              : "Создайте свой первый дизайн-проект в студии выше — он автоматически появится здесь."}
          </p>
          {filter === "all" && (
            <div className="pt-2">
              <button
                type="button"
                onClick={onScrollToStudio}
                className="px-5 py-2.5 rounded-xl bg-[#DCE9DF] hover:bg-[#B8D6C1] text-sm font-semibold text-[#33343A] transition-colors cursor-pointer"
              >
                Перейти к созданию интерьера
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleProjects.map((project) => {
            const isActive = project.id === activeProjectId;
            return (
              <div
                key={project.id}
                className={`rounded-3xl overflow-hidden bg-[#FAF9F5] border transition-all flex flex-col ${
                  isActive
                    ? "border-[#33343A] ring-2 ring-[#33343A]/75"
                    : "border-[#33343A]/10 hover:border-[#33343A]/30"
                }`}
              >
                <div
                  className="relative h-48 bg-[#DCE9DF]/25 cursor-pointer overflow-hidden"
                  onClick={() => onOpenProject(project)}
                >
                  <img
                    src={project.generatedImageDataUrl}
                    alt={`${project.roomType.name} — ${project.style.name}`}
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#33343A]/60 mb-1 tabular-nums">
                      {formatDate(project.createdAt)} · Вариант #{project.variationSeed}
                    </p>
                    <h3 className="font-display text-base font-bold text-[#33343A]">
                      {project.roomType.name} · {project.style.name}
                    </h3>
                    {project.analysis?.concept && (
                      <p className="text-xs text-[#33343A]/75 mt-1.5 line-clamp-2 leading-relaxed">
                        {project.analysis.concept}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#33343A]/8">
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#DCE9DF]/70 hover:bg-[#B8D6C1] text-xs font-semibold text-[#33343A] transition-colors cursor-pointer min-h-[38px]"
                    >
                      <FolderOpen className="w-3.5 h-3.5" />
                      <span>Открыть</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(project.id)}
                        aria-label={
                          project.isFavorite
                            ? "Убрать из избранного"
                            : "Добавить в избранное"
                        }
                        className={`p-2 rounded-xl border transition-colors cursor-pointer min-w-[38px] min-h-[38px] flex items-center justify-center ${
                          project.isFavorite
                            ? "bg-[#EAE3F5] border-[#33343A] text-[#33343A]"
                            : "bg-[#FAF9F5] border-[#33343A]/12 text-[#33343A]/65 hover:text-[#33343A]"
                        }`}
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            project.isFavorite ? "fill-[#33343A]" : ""
                          }`}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeleteProject(project.id)}
                        aria-label="Удалить проект"
                        className="p-2 rounded-xl bg-[#FAF9F5] border border-[#33343A]/12 text-[#33343A]/65 hover:bg-red-50 hover:text-red-700 hover:border-red-200 transition-colors cursor-pointer min-w-[38px] min-h-[38px] flex items-center justify-center"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
