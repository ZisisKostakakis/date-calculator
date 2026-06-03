import React from "react";
import Heatmap from "./Heatmap";
import { HeatmapPalette } from "@/lib/constants";

interface Props {
  periodKey: string;
  days: number;
  denom: number;
  pass: boolean;
  heat?: Set<string>;
  showHeatmap: boolean;
  anchorMonth: number;
  anchorDay: number;
  palette?: HeatmapPalette;
}

export default function PeriodCard({ periodKey, days, denom, pass, heat, showHeatmap, anchorMonth, anchorDay, palette }: Props) {
  const pct = Math.min(100, Math.round((days / denom) * 100));

  return (
    <div className="border rounded-xl p-4 bg-[var(--card-bg)] border-[var(--border)] shadow-sm">
      <div className="flex items-start justify-between mb-2">
        <div className="font-semibold text-[var(--muted-text)] text-sm">{periodKey}</div>
        <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${
          pass
            ? "bg-[var(--success-bg)] text-[var(--success)]"
            : "bg-[var(--danger-bg)] text-[var(--danger-text)]"
        }`}>
          {pass ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
            </svg>
          )}
          {pass ? "Pass" : "Fail"}
        </span>
      </div>
      <div className="text-2xl font-semibold text-[var(--text)] mb-3">
        {days} <span className="text-sm font-normal text-[var(--muted-text)]">/ {denom} days</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-[var(--heat-empty)] border border-[var(--border)] mb-3">
        <div
          className={`h-full transition-all duration-500 ${pass ? "bg-[var(--success)]" : "bg-[var(--accent)]"}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <Heatmap periodKey={periodKey} heat={heat} showHeatmap={showHeatmap} anchorMonth={anchorMonth} anchorDay={anchorDay} palette={palette} />
    </div>
  );
}
