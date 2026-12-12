export type AiProviderId =
  | "pollinations-kontext"
  | "pollinations-klein"
  | "cloudflare-flux2";

export interface StructuredApiError {
  code: string;
  title: string;
  cause: string;
  explanation: string;
  recommendation: string;
  technicalDetails?: string;
}

export interface GenerateInteriorRequest {
  cleanBase64: string;
  mimeType: string;
  roomTypeId?: string;
  roomType: string;
  styleId?: string;
  styleName: string;
  styleCategory: string;
  styleDescription: string;
  styleFeatures: string[];
  budget: "low" | "medium" | "high";
  preferences: string;
  aspectRatio: string;
  width: number;
  height: number;
  variationSeed: number;
  prompt: string;
}

export interface GenerateInteriorResult {
  base64: string;
  mimeType: string;
  providerId: AiProviderId;
  modelUsed: string;
}

export interface ProviderStatusInfo {
  id: AiProviderId;
  name: string;
  modelLabel: string;
  isFreeTier: boolean;
  supportsImg2Img: boolean;
  configured: boolean;
  freeTierSummary: string;
  setupHint: string;
}

export interface InteriorImageProvider {
  readonly id: AiProviderId;
  getStatus(): ProviderStatusInfo;
  generateImageToImage(
    input: GenerateInteriorRequest
  ): Promise<GenerateInteriorResult>;
}
