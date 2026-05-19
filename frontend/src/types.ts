// Shared types for component builder

export type Theme = "vibrant" | "minimalist" | "glass";
export type Roundness = "circle" | "oval" | "rectangle" | "square";
export type FontSize = "sm" | "md" | "lg";

export interface WidgetConfig {
  theme: Theme;
  brandColor: string; // hex color
  roundness: Roundness;
  fontFamily: string;
  fontSize: FontSize;
}

export interface GenerateComponentRequest {
  prompt: string;
  config: WidgetConfig;
  model: "claude" | "codex";
}

export interface GenerateComponentResponse {
  code: string;
  error?: string;
}

export interface PrimitiveComponent {
  name: string;
  description: string;
  props: Record<string, {
    type: string;
    required: boolean;
    default?: any;
    description?: string;
  }>;
  examples: Array<{
    name: string;
    code: string;
  }>;
  themeRules?: {
    vibrant?: string;
    minimalist?: string;
    glass?: string;
  };
}
