"use client";
import React, { useState } from "react";
import { PRESET_OPTIONS, getMaxDay } from "@/lib/constants";

interface Props {
  anchorMonth: number;
  anchorDay: number;
  minDays: number;
  mergeOverlaps: boolean;
  showHeatmap: boolean;
  colorBlindHeatmap?: boolean;
  setAnchorMonth: (v: number) => void;
  setAnchorDay: (v: number) => void;
  setMinDays: (v: number) => void;
  setMergeOverlaps: (v: boolean) => void;
  setShowHeatmap: (v: boolean) => void;
  toggleColorBlindHeatmap?: () => void;
}

export default function ConfigPanel({
  anchorMonth, anchorDay, minDays, mergeOverlaps, showHeatmap, colorBlindHeatmap,
  setAnchorMonth, setAnchorDay, setMinDays, setMergeOverlaps, setShowHeatmap,
  toggleColorBlindHeatmap,
}: Props) {
  const [expanded, setExpanded] = useState(false);

  const handleAnchorPreset = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const idx = parseInt(e.target.value, 10);
    if (isNaN(idx)) return;
    const preset = PRESET_OPTIONS[idx];
    if (!preset || preset.label === "Custom") return;
    setAnchorMonth(preset.anchorMonth);
    setAnchorDay(Math.min(preset.anchorDay, getMaxDay(preset.anchorMonth)));
  };

  const handleMonthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const m = Math.min(12, Math.max(1, Number(e.target.value) || 9));
    setAnchorMonth(m);
    // Clamp day to max valid for new month
    const max = getMaxDay(m);
    if (anchorDay > max) setAnchorDay(max);
  };

  const handleDayChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const max = getMaxDay(anchorMonth);
    const d = Math.min(max, Math.max(1, Number(e.target.value) || 1));
    setAnchorDay(d);
  };

  // Determine which preset is currently selected
  const currentPresetIdx = PRESET_OPTIONS.findIndex(
    (p) => p.label !== "Custom" && p.anchorMonth === anchorMonth && p.anchorDay === anchorDay
  );
  const selectValue = currentPresetIdx >= 0 ? String(currentPresetIdx) : String(PRESET_OPTIONS.length - 1);

  return (
    <div className="mb-4 sm:mb-6">
      <div className="rounded-xl bg-[var(--card-bg)] border border-[var(--border)] shadow-sm overflow-hidden">
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full px-4 sm:px-5 py-3 sm:py-4 flex items-center justify-between text-left hover:bg-[var(--surface-hover)] transition-colors touch-manipulation"
          aria-expanded={expanded}
        >
          <div className="flex items-center gap-3">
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
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <span className="text-base sm:text-lg font-semibold text-[var(--text)]">
              Configuration
            </span>
          </div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`w-5 h-5 text-[var(--muted-text)] transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        <div className={`config-panel ${expanded ? "open" : ""}`}>
          <div>
            <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 border-t border-[var(--border)]">
              <div className="space-y-4 sm:space-y-3">
                {/* Anchor Preset Dropdown */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                  <label className="text-sm font-medium text-[var(--text)] flex items-center gap-2 min-w-[120px]">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[var(--accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Anchor Preset:
                  </label>
                  <select
                    value={selectValue}
                    onChange={handleAnchorPreset}
                    className="border rounded-lg px-3 py-2.5 sm:py-2 bg-[var(--input-bg)] border-[var(--border)] text-[var(--text)] font-medium focus:outline-none focus:ring-2 focus:ring-[var(--accent)] text-base sm:text-sm"
                  >
                    {PRESET_OPTIONS.map((opt, i) => (
                      <option key={i} value={String(i)}>{opt.label}</option>
                    ))}
                  </select>
                </div>

                {/* Anchor Month/Day */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                  <label className="text-sm font-medium text-[var(--text)] flex items-center gap-2 min-w-[120px]">
                    Anchor Period:
                  </label>
                  <div className="flex items-center gap-2 flex-1">
                    <input
                      type="number"
                      value={anchorMonth}
                      min={1}
                      max={12}
                      onChange={handleMonthChange}
                      className="w-20 sm:w-16 border rounded-lg px-3 py-2.5 sm:py-2 bg-[var(--input-bg)] border-[var(--border)] text-[var(--text)] font-medium focus:outline-none focus:ring-2 focus:ring-[var(--accent)] text-base sm:text-sm"
                      placeholder="Month"
                    />
                    <span className="text-[var(--muted-text)]">/</span>
                    <input
                      type="number"
                      value={anchorDay}
                      min={1}
                      max={getMaxDay(anchorMonth)}
                      onChange={handleDayChange}
                      className="w-20 sm:w-16 border rounded-lg px-3 py-2.5 sm:py-2 bg-[var(--input-bg)] border-[var(--border)] text-[var(--text)] font-medium focus:outline-none focus:ring-2 focus:ring-[var(--accent)] text-base sm:text-sm"
                      placeholder="Day"
                    />
                    <span className="text-sm text-[var(--muted-text)] ml-1">(MM/DD)</span>
                  </div>
                </div>

                {/* Threshold */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                  <label className="text-sm font-medium text-[var(--text)] flex items-center gap-2 min-w-[120px]">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[var(--accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                    Threshold:
                  </label>
                  <div className="flex items-center gap-2 flex-1">
                    <input
                      type="number"
                      value={minDays}
                      min={1}
                      max={366}
                      onChange={(e) => setMinDays(Number(e.target.value) || 183)}
                      className="w-24 sm:w-20 border rounded-lg px-3 py-2.5 sm:py-2 bg-[var(--input-bg)] border-[var(--border)] text-[var(--text)] font-medium focus:outline-none focus:ring-2 focus:ring-[var(--accent)] text-base sm:text-sm"
                    />
                    <span className="text-sm text-[var(--muted-text)]">days per period</span>
                  </div>
                </div>

                {/* Checkboxes */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 pt-2 border-t border-[var(--border)]">
                  <span className="text-sm font-medium text-[var(--text)] min-w-[120px]">Options:</span>
                  <div className="flex flex-wrap gap-4 sm:gap-6">
                    <label className="text-sm inline-flex items-center gap-2 text-[var(--text)] font-medium cursor-pointer">
                      <input
                        type="checkbox"
                        checked={mergeOverlaps}
                        onChange={(e) => setMergeOverlaps(e.target.checked)}
                        className="size-5 sm:size-4 cursor-pointer accent-[var(--accent)]"
                      />
                      Merge overlaps
                    </label>
                    <label className="text-sm inline-flex items-center gap-2 text-[var(--text)] font-medium cursor-pointer">
                      <input
                        type="checkbox"
                        checked={showHeatmap}
                        onChange={(e) => setShowHeatmap(e.target.checked)}
                        className="size-5 sm:size-4 cursor-pointer accent-[var(--accent)]"
                      />
                      Show heatmap
                    </label>
                    {toggleColorBlindHeatmap && (
                      <label className="text-sm inline-flex items-center gap-2 text-[var(--text)] font-medium cursor-pointer">
                        <input
                          type="checkbox"
                          checked={!!colorBlindHeatmap}
                          onChange={toggleColorBlindHeatmap}
                          className="size-5 sm:size-4 cursor-pointer accent-[var(--accent)]"
                        />
                        Colour-blind palette
                      </label>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
