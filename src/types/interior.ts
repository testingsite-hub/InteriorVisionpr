export type AiEngine =
  | "pollinations-kontext"
  | "pollinations-klein"
  | "cloudflare-flux2";

export interface ProviderStatusInfo {
  id: AiEngine;
  name: string;
  modelLabel: string;
  isFreeTier: boolean;
  supportsImg2Img: boolean;
  configured: boolean;
  freeTierSummary: string;
  setupHint: string;
}

export type RoomTypeId =
  | "living_room"
  | "bedroom"
  | "kitchen"
  | "bathroom"
  | "kids_room"
  | "home_office"
  | "hallway"
  | "dining_room"
  | "wardrobe"
  | "studio"
  | "balcony"
  | "other";

export interface RoomTypeOption {
  id: RoomTypeId;
  name: string;
  shortHint: string;
}

export type StyleCategory =
  | "Современные стили"
  | "Классические стили"
  | "Индустриальные стили"
  | "Этнические и природные стили"
  | "Выразительные и декоративные стили";

export type StyleMotif =
  | "sleek-sofa"
  | "arch-mirror"
  | "wood-tea"
  | "classic-molding"
  | "loft-brick"
  | "boho-rattan"
  | "art-deco"
  | "futuristic-curve"
  | "coastal-breeze"
  | "maximal-art";

export interface InteriorStyle {
  id: string;
  name: string;
  category: StyleCategory;
  description: string;
  features: [string, string, string];
  palette: [string, string, string, string];
  motif: StyleMotif;
  imageUrl?: string;
}

export type BudgetTierId = "low" | "medium" | "high";

export interface BudgetOption {
  id: BudgetTierId;
  title: string;
  subtitle: string;
  description: string;
  materialsNote: string;
}

export interface UploadedImageData {
  dataUrl: string;
  base64: string;
  mimeType: "image/jpeg" | "image/png" | "image/webp";
  fileName: string;
  fileSize: number;
  width: number;
  height: number;
  aspectRatio: string;
}

export interface PaletteColor {
  name: string;
  hex: string;
}

export interface InteriorAnalysis {
  concept: string;
  paletteSummary: string;
  paletteColors: PaletteColor[];
  furniture: string;
  materials: string;
  lighting: string;
  decor: string;
  budgetSolutions: string;
}

export interface StructuredError {
  code: string;
  title: string;
  cause: string;
  explanation: string;
  recommendation: string;
  technicalDetails?: string;
}

export interface GenerationProject {
  id: string;
  createdAt: number;
  isFavorite: boolean;
  originalImageDataUrl: string;
  generatedImageDataUrl: string;
  roomType: RoomTypeOption;
  style: InteriorStyle;
  budget: BudgetTierId;
  preferences: string;
  variationSeed: number;
  analysis: InteriorAnalysis | null;
  analysisError?: StructuredError | null;
}

export interface GalleryExample {
  id: string;
  title: string;
  styleId: string;
  roomTypeId: RoomTypeId;
  description: string;
  imageUrl?: string;
  palette: [string, string, string, string];
  motif: StyleMotif;
}
