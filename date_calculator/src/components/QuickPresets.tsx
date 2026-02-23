import React, { useMemo } from "react";
import type { Pair } from "@/types";
import { applyPreset } from "@/lib/dates";

const MONTH_ABBR = [
  "", "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

interface Props {
  onAddPair: (p: Pair) => void;
  anchorMonth: number;
  anchorDay: number;
}

export default function QuickPresets({ onAddPair, anchorMonth, anchorDay }: Props) {
  const presets = useMemo(() => {
    const label = MONTH_ABBR[anchorMonth] || "Anchor";
    return [
      { label: "Today", value: "today" },
      { label: "Last 7 days", value: "last7" },
      { label: "Last 30 days", value: "last30" },
      { label: `This ${label}-year`, value: "thisAnchorYear" },
      { label: `Last ${label}-year`, value: "lastAnchorYear" },
    ];
  }, [anchorMonth]);

  return (
    <div className="mb-4 sm:mb-6">
      <div className="rounded-xl p-4 sm:p-5 bg-[var(--card-bg)] border border-[var(--border)] shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <label className="text-sm font-semibold text-[var(--text)] flex items-center gap-2 flex-shrink-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 text-[var(--accent)]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
              />
            </svg>
            Quick Presets:
          </label>
          <div className="flex flex-wrap gap-2">
            {presets.map((preset) => (
              <button
                key={preset.value}
                onClick={() => {
                  const pair = applyPreset(preset.value, anchorMonth, anchorDay);
                  if (pair) onAddPair(pair);
                }}
                className="px-3.5 py-2 sm:py-1.5 text-sm font-medium rounded-lg border border-[var(--border)] bg-[var(--button-bg)] text-[var(--text)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] transition-colors touch-manipulation"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
