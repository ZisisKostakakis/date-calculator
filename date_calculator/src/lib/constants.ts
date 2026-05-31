import { PresetOption } from "@/types";

// Type declaration for process in Next.js client context
declare const process: {
  env: {
    NEXT_PUBLIC_API_URL?: string;
  };
};

// Default configuration values
export const DEFAULT_ANCHOR_MONTH = 9; // September
export const DEFAULT_ANCHOR_DAY = 17;
export const DEFAULT_MIN_DAYS = 183;
export const DEFAULT_MERGE_OVERLAPS = true;

// Validation constraints
export const MIN_MONTH = 1;
export const MAX_MONTH = 12;
export const MIN_DAY = 1;
export const MAX_DAY = 31;
export const MIN_THRESHOLD_DAYS = 0;
export const MAX_THRESHOLD_DAYS = 366;

// Preset date ranges
export const PRESET_OPTIONS: PresetOption[] = [
  { label: "Sept-Year", anchorMonth: 9, anchorDay: 17 },
  { label: "Calendar Year", anchorMonth: 1, anchorDay: 1 },
  { label: "Fiscal Year (US)", anchorMonth: 10, anchorDay: 1 },
  { label: "Academic Year", anchorMonth: 9, anchorDay: 1 },
  {
    label: "Custom",
    anchorMonth: DEFAULT_ANCHOR_MONTH,
    anchorDay: DEFAULT_ANCHOR_DAY,
  },
];

// API configuration
export const getApiUrl = (): string => {
  // Next.js replaces NEXT_PUBLIC_* env vars at build time
  // In client-side code, process.env is available for NEXT_PUBLIC_* variables
  const envUrl = process.env.NEXT_PUBLIC_API_URL;

  if (envUrl) {
    // Ensure the URL has a protocol
    if (envUrl.startsWith("http://") || envUrl.startsWith("https://")) {
      return envUrl;
    }
    return `https://${envUrl}`;
  }
  // Fallback - return empty string if no API URL is configured
  // The frontend should be configured with NEXT_PUBLIC_API_URL environment variable
  return "";
};

// Max valid day for a given month (1-indexed)
export function getMaxDay(month: number): number {
  if (month === 2) return 29;
  if ([4, 6, 9, 11].includes(month)) return 30;
  return 31;
}

// Local storage keys
export const STORAGE_KEY_PAIRS = "date-calc-pairs";
export const STORAGE_KEY_ANCHOR_MONTH = "date-calc-anchor-month";
export const STORAGE_KEY_ANCHOR_DAY = "date-calc-anchor-day";
export const STORAGE_KEY_MIN_DAYS = "date-calc-min-days";
export const STORAGE_KEY_MERGE_OVERLAPS = "date-calc-merge-overlaps";
export const STORAGE_KEY_SHOW_HEATMAP = "date-calc-show-heatmap";
export const STORAGE_KEY_HEATMAP_PALETTE = "date-calc-heatmap-palette";

// Heatmap colour palettes. The 'cb-safe' palette uses orange + blue
// (deuteranopia/protanopia friendly) instead of the default red/green-leaning
// accent so users with the most common colour-vision deficiencies can still
// distinguish active from empty cells.
export type HeatmapPalette = "default" | "cb-safe";
export const HEATMAP_PALETTES: Record<HeatmapPalette, { active: string; empty: string; activeText: string; emptyText: string }> = {
  default: {
    active: "var(--accent)",
    empty: "var(--heat-empty)",
    activeText: "#0e0e0e",
    emptyText: "var(--muted-text)",
  },
  "cb-safe": {
    active: "#e69f00",          // Wong/Okabe orange
    empty: "#56b4e91a",          // Wong/Okabe sky blue at 10% alpha
    activeText: "#0e0e0e",
    emptyText: "var(--muted-text)",
  },
};

// Animation durations (ms)
export const TRANSITION_DURATION = 300;

// Toast notification duration (ms)
export const TOAST_DURATION = 3000;
