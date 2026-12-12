import { useEffect, useMemo, useRef, useState } from "react";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { ImageUploader } from "./components/ImageUploader";
import { RoomSelector } from "./components/RoomSelector";
import { StyleSelector } from "./components/StyleSelector";
import { BudgetSelector } from "./components/BudgetSelector";
import { PreferencesInput } from "./components/PreferencesInput";
import { GenerateButton } from "./components/GenerateButton";
import { GenerationProgress } from "./components/GenerationProgress";
import { ErrorHandler } from "./components/ErrorHandler";
import { ResultViewer } from "./components/ResultViewer";
import { StyleGallery } from "./components/StyleGallery";
import { GenerationHistory } from "./components/GenerationHistory";
import { BrandLogoMark } from "./components/InteriorIllustrations";
import {
  BUDGET_OPTIONS,
  INTERIOR_STYLES,
  ROOM_TYPES,
} from "./data/interiorData";
import { ProviderSelector } from "./components/ProviderSelector";
import {
  AiEngine,
  BudgetTierId,
  GenerationProject,
  InteriorStyle,
  ProviderStatusInfo,
  RoomTypeId,
  StructuredError,
  UploadedImageData,
} from "./types/interior";
import { findClosestAspectRatio } from "./utils/imageUtils";

const STORAGE_KEY = "interiorvision_projects_v1";

function loadSavedProjects(): GenerationProject[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persistProjectsSafely(projects: GenerationProject[]) {
  let candidate = projects.slice(0, 8);
  while (candidate.length > 0) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(candidate));
      return;
    } catch {
      // Remove oldest non-favorite item if storage quota is full
      const nonFavIdx = [...candidate]
        .reverse()
        .findIndex((p) => !p.isFavorite);
      if (nonFavIdx >= 0) {
        const removeIdx = candidate.length - 1 - nonFavIdx;
        candidate.splice(removeIdx, 1);
      } else {
        candidate.pop();
      }
    }
  }
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

export default function App() {
  const [uploadedImage, setUploadedImage] = useState<UploadedImageData | null>(
    null
  );
  const [selectedRoomId, setSelectedRoomId] =
    useState<RoomTypeId>("living_room");
  const [selectedStyleId, setSelectedStyleId] = useState<string>("organic-modern");
  const [selectedBudget, setSelectedBudget] = useState<BudgetTierId>("medium");
  const [selectedEngine, setSelectedEngine] = useState<AiEngine>(
    "pollinations-kontext"
  );
  const [providers, setProviders] = useState<ProviderStatusInfo[]>([]);
  const [preferences, setPreferences] = useState<string>("");

  const [isGenerating, setIsGenerating] = useState(false);
  const [isRetryingAnalysis, setIsRetryingAnalysis] = useState(false);
  const [error, setError] = useState<StructuredError | null>(null);

  const [projects, setProjects] = useState<GenerationProject[]>(() =>
    loadSavedProjects()
  );
  const [activeProject, setActiveProject] = useState<GenerationProject | null>(
    null
  );

  const studioRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    persistProjectsSafely(projects);
  }, [projects]);

  useEffect(() => {
    fetch("/api/providers")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data?.providers)) {
          const list = data.providers as ProviderStatusInfo[];
          setProviders(list);
          const firstConfiguredFree = list.find(
            (p) => p.configured && p.isFreeTier
          );
          if (firstConfiguredFree) {
            setSelectedEngine(firstConfiguredFree.id);
          }
        }
      })
      .catch(() => {
        // Keep default fallback list
      });
  }, []);

  const selectedRoom = useMemo(
    () => ROOM_TYPES.find((r) => r.id === selectedRoomId) ?? ROOM_TYPES[0],
    [selectedRoomId]
  );

  const selectedStyle = useMemo(
    () =>
      INTERIOR_STYLES.find((s) => s.id === selectedStyleId) ??
      INTERIOR_STYLES[0],
    [selectedStyleId]
  );

  const selectedBudgetObj = useMemo(
    () =>
      BUDGET_OPTIONS.find((b) => b.id === selectedBudget) ?? BUDGET_OPTIONS[1],
    [selectedBudget]
  );

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const runGeneration = async (params: {
    image: UploadedImageData;
    room: typeof selectedRoom;
    style: InteriorStyle;
    budget: BudgetTierId;
    prefs: string;
    variationSeed: number;
  }) => {
    setError(null);
    setIsGenerating(true);

    try {
      const response = await fetch("/api/interior/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: params.image.base64,
          mimeType: params.image.mimeType,
          roomTypeId: params.room.id,
          roomType: params.room.name,
          style: {
            id: params.style.id,
            name: params.style.name,
            category: params.style.category,
            description: params.style.description,
            features: params.style.features,
          },
          budget: params.budget,
          preferences: params.prefs,
          aspectRatio: params.image.aspectRatio,
          imageWidth: params.image.width,
          imageHeight: params.image.height,
          variationSeed: params.variationSeed,
          engine: selectedEngine,
        }),
      });

      let payload: Record<string, unknown> = {};
      try {
        payload = await response.json();
      } catch {
        throw {
          code: "EMPTY_SERVER_RESULT",
          title: "Сервер вернул некорректный ответ",
          cause: `Ответ сервера (HTTP ${response.status}) не содержит корректных данных.`,
          explanation:
            "Возник сбой при передаче ответа от AI-сервера или истекло время ожидания.",
          recommendation: "Нажмите «Попробовать снова» через несколько секунд.",
          technicalDetails: `HTTP ${response.status} ${response.statusText}`,
        } satisfies StructuredError;
      }

      if (!response.ok || payload.error) {
        const apiError = payload.error as StructuredError | undefined;
        throw (
          apiError ?? {
            code: "AI_CONNECTION_ERROR",
            title: "Не удалось создать интерьер",
            cause: `Сервер вернул ошибку со статусом ${response.status}.`,
            explanation: "Произошёл сбой при обращении к модели генерации.",
            recommendation: "Нажмите «Попробовать снова».",
            technicalDetails: JSON.stringify(payload),
          }
        );
      }

      const generatedImageDataUrl = payload.generatedImageDataUrl as
        | string
        | undefined;
      if (!generatedImageDataUrl) {
        throw {
          code: "EMPTY_SERVER_RESULT",
          title: "Сервер вернул пустой результат",
          cause: "В ответе сервера отсутствует сгенерированное изображение.",
          explanation:
            "AI-модель не смогла сформировать визуализацию по текущему запросу.",
          recommendation:
            "Нажмите «Попробовать снова» или попробуйте загрузить другую фотографию.",
        } satisfies StructuredError;
      }

      const newProject: GenerationProject = {
        id: `proj_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        createdAt: Date.now(),
        isFavorite: false,
        originalImageDataUrl: params.image.dataUrl,
        generatedImageDataUrl,
        roomType: params.room,
        style: params.style,
        budget: params.budget,
        preferences: params.prefs,
        variationSeed: params.variationSeed,
        analysis: (payload.analysis as GenerationProject["analysis"]) ?? null,
        analysisError:
          (payload.analysisError as StructuredError | null) ?? null,
      };

      setActiveProject(newProject);
      setProjects((prev) => [newProject, ...prev]);

      setTimeout(() => {
        scrollToElement("result");
      }, 120);
    } catch (err) {
      if (err && typeof err === "object" && "code" in err && "title" in err) {
        setError(err as StructuredError);
      } else if (err instanceof TypeError) {
        setError({
          code: "AI_CONNECTION_ERROR",
          title: "Ошибка подключения к серверу AI",
          cause: "Сетевой запрос к серверу приложения не выполнен.",
          explanation:
            "Возможно, отсутствует подключение к интернету или сервер генерации перезапускается.",
          recommendation:
            "Проверьте интернет-соединение и нажмите «Попробовать снова».",
          technicalDetails: err.message,
        });
      } else {
        setError({
          code: "AI_IMAGE_PROCESSING_FAILED",
          title: "Не удалось завершить генерацию",
          cause: "Непредвиденный сбой во время обработки запроса.",
          explanation: "Сервер не смог подготовить визуализацию интерьера.",
          recommendation: "Нажмите «Попробовать снова».",
          technicalDetails: err instanceof Error ? err.message : String(err),
        });
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateClick = async () => {
    if (!uploadedImage) {
      setError({
        code: "PHOTO_MISSING",
        title: "Не удалось создать изображение",
        cause: "Модель не получила исходную фотографию комнаты.",
        explanation:
          "Чтобы преобразовать ваше помещение, необходимо сначала загрузить его снимок.",
        recommendation:
          "Загрузите фотографию в разделе «1. Загрузите фотографию комнаты» (JPG, JPEG, PNG или WEBP) и нажмите кнопку генерации снова.",
      });
      scrollToElement("studio");
      return;
    }

    if (!selectedRoom || !selectedStyle || !selectedBudget) {
      setError({
        code: "MISSING_PARAMETERS",
        title: "Не выбраны обязательные параметры",
        cause: "Не указаны тип помещения, стиль оформления или уровень бюджета.",
        explanation:
          "Эти параметры необходимы для точной настройки AI-модели.",
        recommendation:
          "Проверьте выбранные карточки и повторите запуск генерации.",
      });
      return;
    }

    await runGeneration({
      image: uploadedImage,
      room: selectedRoom,
      style: selectedStyle,
      budget: selectedBudget,
      prefs: preferences,
      variationSeed: 1,
    });
  };

  const handleCreateAnotherVariant = async () => {
    if (!activeProject) return;

    let sourceImage = uploadedImage;
    if (!sourceImage) {
      const dataUrl = activeProject.originalImageDataUrl;
      const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/);
      if (match) {
        sourceImage = {
          dataUrl,
          base64: match[2],
          mimeType: match[1] as UploadedImageData["mimeType"],
          fileName: "room-photo.jpg",
          fileSize: Math.floor((match[2].length * 3) / 4),
          width: 1200,
          height: 900,
          aspectRatio: findClosestAspectRatio(1200, 900),
        };
      }
    }

    if (!sourceImage) {
      setError({
        code: "PHOTO_MISSING",
        title: "Исходная фотография недоступна",
        cause: "Не найдена фотография комнаты для создания нового варианта.",
        explanation: "Загрузите снимок комнаты заново.",
        recommendation: "Выберите файл фотографии в студии и запустите генерацию.",
      });
      scrollToElement("studio");
      return;
    }

    const nextSeed = activeProject.variationSeed + 1;
    await runGeneration({
      image: sourceImage,
      room: activeProject.roomType,
      style: activeProject.style,
      budget: activeProject.budget,
      prefs: activeProject.preferences,
      variationSeed: nextSeed,
    });
  };

  const handleRetryAnalysis = async () => {
    if (!activeProject) return;
    setIsRetryingAnalysis(true);

    try {
      const response = await fetch("/api/interior/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          generatedImageDataUrl: activeProject.generatedImageDataUrl,
          roomType: activeProject.roomType.name,
          style: {
            name: activeProject.style.name,
            description: activeProject.style.description,
          },
          budget: activeProject.budget,
          preferences: activeProject.preferences,
        }),
      });

      const payload = await response.json();
      if (!response.ok || payload.error || !payload.analysis) {
        const nextErr: StructuredError = payload.error ?? {
          code: "ANALYSIS_FAILED",
          title: "Ошибка при создании текстового анализа",
          cause: "Не удалось получить анализ от языковой модели.",
          explanation: "Попробуйте запустить повторный анализ через несколько секунд.",
          recommendation: "Нажмите «Повторить анализ».",
        };
        const updated = { ...activeProject, analysisError: nextErr };
        setActiveProject(updated);
        setProjects((prev) =>
          prev.map((p) => (p.id === updated.id ? updated : p))
        );
        return;
      }

      const updated: GenerationProject = {
        ...activeProject,
        analysis: payload.analysis,
        analysisError: null,
      };
      setActiveProject(updated);
      setProjects((prev) =>
        prev.map((p) => (p.id === updated.id ? updated : p))
      );
    } catch (err) {
      const nextErr: StructuredError = {
        code: "ANALYSIS_FAILED",
        title: "Ошибка подключения при анализе",
        cause: "Не удалось связаться с сервером анализа.",
        explanation: "Проверьте интернет-соединение.",
        recommendation: "Нажмите «Повторить анализ».",
        technicalDetails: err instanceof Error ? err.message : String(err),
      };
      setActiveProject({ ...activeProject, analysisError: nextErr });
    } finally {
      setIsRetryingAnalysis(false);
    }
  };

  const handleToggleFavorite = (projectId: string) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId ? { ...p, isFavorite: !p.isFavorite } : p
      )
    );
    setActiveProject((prev) =>
      prev && prev.id === projectId
        ? { ...prev, isFavorite: !prev.isFavorite }
        : prev
    );
  };

  const handleDeleteProject = (projectId: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== projectId));
    setActiveProject((prev) => (prev?.id === projectId ? null : prev));
  };

  const handleOpenProject = (project: GenerationProject) => {
    setActiveProject(project);
    setSelectedRoomId(project.roomType.id);
    setSelectedStyleId(project.style.id);
    setSelectedBudget(project.budget);
    setPreferences(project.preferences);
    setError(null);

    const match = project.originalImageDataUrl.match(
      /^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/
    );
    if (match) {
      setUploadedImage({
        dataUrl: project.originalImageDataUrl,
        base64: match[2],
        mimeType: match[1] as UploadedImageData["mimeType"],
        fileName: "saved-room-photo.jpg",
        fileSize: Math.floor((match[2].length * 3) / 4),
        width: 1200,
        height: 900,
        aspectRatio: "4:3",
      });
    }

    setTimeout(() => {
      scrollToElement("result");
    }, 80);
  };

  const handleStartOver = () => {
    setUploadedImage(null);
    setActiveProject(null);
    setPreferences("");
    setError(null);
    scrollToElement("studio");
  };

  const handleSelectPresetFromGallery = (
    styleId: string,
    roomTypeId: RoomTypeId
  ) => {
    setSelectedStyleId(styleId);
    setSelectedRoomId(roomTypeId);
    setError(null);
    scrollToElement("studio");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#33343A]">
      <Header
        onNavigateStudio={() => scrollToElement("studio")}
        onNavigateSection={scrollToElement}
        historyCount={projects.length}
      />

      <main className="flex-1">
        <HeroSection
          onStartCreate={() => scrollToElement("studio")}
          onExploreStyles={() => scrollToElement("style-gallery")}
        />

        {/* Main Studio Generator Section */}
        <section
          id="studio"
          ref={studioRef}
          className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
        >
          <div className="rounded-3xl bg-gradient-to-b from-[#EAE3F5]/45 via-[#FAF9F5] to-[#DCE9DF]/40 border border-[#33343A]/12 p-6 sm:p-8 lg:p-10 space-y-10 shadow-sm">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#33343A]/65 mb-1.5">
                Рабочая студия генерации
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#33343A] text-balance">
                Создать интерьер по фотографии комнаты
              </h2>
              <p className="text-sm sm:text-base text-[#33343A]/75 mt-2 leading-relaxed">
                Настройте параметры будущего помещения — AI объединит вашу
                фотографию, стиль, бюджет и пожелания в реалистичный проект.
              </p>
            </div>

            <ImageUploader
              uploadedImage={uploadedImage}
              onImageChange={(img) => {
                setUploadedImage(img);
                setError(null);
              }}
              onValidationError={(validationErr) => setError(validationErr)}
            />

            <RoomSelector
              selectedRoomId={selectedRoomId}
              onSelectRoom={setSelectedRoomId}
            />

            <StyleSelector
              selectedStyleId={selectedStyleId}
              onSelectStyle={(style) => setSelectedStyleId(style.id)}
            />

            <BudgetSelector
              selectedBudget={selectedBudget}
              onSelectBudget={setSelectedBudget}
            />

            <PreferencesInput value={preferences} onChange={setPreferences} />

            <ProviderSelector
              providers={providers}
              selectedEngine={selectedEngine}
              onSelectEngine={setSelectedEngine}
            />

            {error && (
              <ErrorHandler
                error={error}
                onRetry={handleGenerateClick}
                onDismiss={() => setError(null)}
              />
            )}

            {isGenerating && (
              <GenerationProgress
                styleName={selectedStyle.name}
                roomName={selectedRoom.name}
              />
            )}

            <GenerateButton
              isLoading={isGenerating}
              onClick={handleGenerateClick}
              summaryText={`${selectedRoom.name} · ${selectedStyle.name} · ${selectedBudgetObj.title}`}
            />
          </div>
        </section>

        {/* Result Block */}
        {activeProject && (
          <ResultViewer
            project={activeProject}
            isRegenerating={isGenerating}
            isRetryingAnalysis={isRetryingAnalysis}
            onCreateAnotherVariant={handleCreateAnotherVariant}
            onEditParameters={() => scrollToElement("studio")}
            onStartOver={handleStartOver}
            onToggleFavorite={handleToggleFavorite}
            onRetryAnalysis={handleRetryAnalysis}
          />
        )}

        {/* Style Gallery */}
        <StyleGallery onSelectPreset={handleSelectPresetFromGallery} />

        {/* Local History & Favorites */}
        <GenerationHistory
          projects={projects}
          activeProjectId={activeProject?.id ?? null}
          onOpenProject={handleOpenProject}
          onToggleFavorite={handleToggleFavorite}
          onDeleteProject={handleDeleteProject}
          onScrollToStudio={() => scrollToElement("studio")}
        />
      </main>

      <footer className="border-t border-[#33343A]/10 bg-[#FAF9F5] mt-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <BrandLogoMark className="w-7 h-7" />
            <div>
              <p className="font-display text-sm font-bold text-[#33343A]">
                InteriorVision
              </p>
              <p className="text-xs text-[#33343A]/65">
                Представьте пространство. Создайте свой интерьер.
              </p>
            </div>
          </div>

          <p className="text-xs text-[#33343A]/60 max-w-md">
            История и избранные проекты сохраняются локально в текущем браузере
            на этом устройстве.
          </p>
        </div>
      </footer>
    </div>
  );
}
