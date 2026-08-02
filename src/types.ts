export type IndustryType = 
  | 'technology'
  | 'ecommerce'
  | 'finance'
  | 'creative'
  | 'eco'
  | 'health'
  | 'food'
  | 'gaming'
  | 'realestate'
  | 'luxury'
  | 'other';

export type StylePreset = 
  | 'minimalist'
  | 'abstract'
  | 'monogram'
  | 'emblem'
  | 'mascot'
  | 'futuristic'
  | 'vintage'
  | 'typography';

export type ImageResolution = '1K' | '2K' | '4K';
export type AspectRatioType = '1:1' | '16:9' | '9:16';

export interface LogoDesignRequest {
  companyName: string;
  tagline: string;
  industry: IndustryType;
  style: StylePreset;
  colorPalette: string;
  description: string;
  imageSize: ImageResolution;
  aspectRatio: AspectRatioType;
}

export interface LogoConcept {
  id: string;
  title: string;
  description: string;
  visualMetaphor: string;
  colorPalette: string[];
  fontPairing: {
    heading: string;
    subtext: string;
  };
  symbolIcon: string;
  svgCode: string;
  rasterPrompt: string;
}

export interface GeneratedLogo {
  id: string;
  createdAt: number;
  request: LogoDesignRequest;
  concept: LogoConcept;
  rasterImageUrl?: string;
  vectorSvgUrl?: string;
  animatedSvgCode?: string;
  veoVideoUrl?: string;
}

export type AnimationMode = 
  | 'perspective-3d'
  | 'neon-scan'
  | 'pulse-energy'
  | 'morph-sketch'
  | 'liquid-float'
  | 'cinematic-intro';

export interface AnimationPresetInfo {
  id: AnimationMode;
  name: string;
  description: string;
  iconName: string;
}

export type MockupType = 
  | 'card'
  | 'tshirt'
  | 'storefront'
  | 'appicon'
  | 'social';

export interface MockupPresetInfo {
  id: MockupType;
  name: string;
  description: string;
}

export interface VideoStatusResponse {
  done: boolean;
  error?: string;
}
