import React from "react";
import type { CalculateResponse } from "@/types";
import PeriodCard from "./PeriodCard";
import { HeatmapPalette } from "@/lib/constants";

interface Props {
  result: CalculateResponse | null;
  minDays: number;
  showHeatmap: boolean;
  anchorMonth: number;
  anchorDay: number;
  onDownloadPDF: () => void;
  onDownloadCSV: () => void;
  onRetry: () => void;
  message: string;
  heatmapPalette?: HeatmapPalette;
}

export default function ResultsSection({
  result, minDays, showHeatmap, anchorMonth, anchorDay,
  onDownloadPDF, onDownloadCSV, onRetry, message,
  heatmapPalette,
}: Props) {
  return (
    <div className="mt-6 sm:mt-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <h2 className="text-lg sm:text-xl font-bold text-[var(--text)] flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[var(--accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          Results
        </h2>
        {result && (
          <div className="flex gap-2">
            <button
              onClick={onDownloadPDF}
              className="flex-1 sm:flex-none px-4 py-2.5 sm:py-2 text-base sm:text-sm font-medium rounded-lg border border-[var(--border)] bg-[var(--button-bg)] text-[var(--text)] hover:bg-[var(--button-hover-bg)] hover:border-[var(--accent-border)] transition-colors touch-manipulation flex items-center justify-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-4 sm:w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              PDF
            </button>
            <button
              onClick={onDownloadCSV}
              className="flex-1 sm:flex-none px-4 py-2.5 sm:py-2 text-base sm:text-sm font-medium rounded-lg border border-[var(--border)] bg-[var(--button-bg)] text-[var(--text)] hover:bg-[var(--button-hover-bg)] hover:border-[var(--accent-border)] transition-colors touch-manipulation flex items-center justify-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-4 sm:w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              CSV
            </button>
          </div>
        )}
      </div>

      {/* Message / Error */}
      {message && (
        <div className="border rounded-xl p-4 mb-4 bg-[var(--notice-bg)] border-[var(--notice-border)] text-sm font-medium text-[var(--text)] flex items-center justify-between gap-3">
          <span>{message}</span>
          <button
            onClick={onRetry}
            className="flex-shrink-0 px-3 py-1.5 text-sm font-medium rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] hover:bg-[var(--accent)]/20 transition-colors"
          >
            Retry
          </button>
        </div>
      )}

      <div className="border rounded-xl p-4 sm:p-5 bg-[var(--surface)] border-[var(--border)] shadow-sm">
        {!result && !message && (
          <div className="text-center py-8 sm:py-12">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 text-[var(--muted-text)] opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <p className="text-base font-semibold text-[var(--muted-text)] mb-4">Get started in 3 steps</p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 text-sm text-[var(--muted-text)]">
              <span className="px-3 py-2 rounded-lg bg-[var(--card-bg)] border border-[var(--border)]">
                <strong className="text-[var(--accent)]">1.</strong> Add date ranges
              </span>
              <span className="px-3 py-2 rounded-lg bg-[var(--card-bg)] border border-[var(--border)]">
                <strong className="text-[var(--accent)]">2.</strong> Configure period
              </span>
              <span className="px-3 py-2 rounded-lg bg-[var(--card-bg)] border border-[var(--border)]">
                <strong className="text-[var(--accent)]">3.</strong> Calculate
              </span>
            </div>
          </div>
        )}

        {result && (
          <div className="animate-in fade-in slide-in-from-bottom-2">
            {/* Errors */}
            {result.errors && result.errors.length > 0 && (
              <div className="border rounded-xl p-4 mb-4 bg-[var(--danger-bg)] border-[var(--danger-border)] whitespace-pre-line text-[var(--danger-text)] font-medium">
                <strong className="font-bold flex items-center gap-2 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Errors
                </strong>
                {result.errors.join("\n")}
              </div>
            )}

            {/* Overall Status */}
            <div className="flex justify-center mb-4">
              <span className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold ${
                result.overall_pass
                  ? "bg-[var(--success-bg)] text-[var(--success)] border border-[var(--success-border)]"
                  : "bg-[var(--danger-bg)] text-[var(--danger-text)] border border-[var(--danger-border)]"
              }`}>
                {result.overall_pass ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
                {result.overall_pass ? "PASS" : "FAIL"}
                <span className="font-normal text-xs opacity-70">({"\u2265"} {minDays} days/period)</span>
              </span>
            </div>

            {/* Summary stats */}
            {(() => {
              const years = Object.keys(result.totals || {}).sort();
              const sum = years.reduce((acc, y) => acc + (result.totals?.[y] || 0), 0);
              const avg = years.length ? Math.round(sum / years.length) : 0;
              return (
                <div className="flex flex-wrap gap-3 mb-4 justify-center">
                  <span className="px-4 py-2 rounded-full border bg-[var(--chip-bg)] border-[var(--accent-border)] text-sm text-[var(--chip-text)] font-medium">
                    <strong className="font-bold">Total days:</strong> {sum}
                  </span>
                  <span className="px-4 py-2 rounded-full border bg-[var(--chip-bg)] border-[var(--accent-border)] text-sm text-[var(--chip-text)] font-medium">
                    <strong className="font-bold">Average:</strong> {avg} days
                  </span>
                  <span className="px-4 py-2 rounded-full border bg-[var(--chip-bg)] border-[var(--accent-border)] text-sm text-[var(--chip-text)] font-medium">
                    <strong className="font-bold">Periods:</strong> {years.length}
                  </span>
                </div>
              );
            })()}

            {/* Period cards */}
            {(() => {
              const years = Object.keys(result.totals || {}).sort();
              if (years.length === 0) {
                return (
                  <div className="border rounded-xl p-4 text-center text-[var(--muted-text)]">
                    No valid ranges selected.
                  </div>
                );
              }
              return (
                <div
                  className="grid gap-4 mt-4"
                  style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 240px), 1fr))" }}
                >
                  {years.map((y) => {
                    const d = result.totals[y];
                    const endYear = parseInt(y.split("-")[1], 10);
                    const isLeap = endYear % 4 === 0 && (endYear % 100 !== 0 || endYear % 400 === 0);
                    const denom = isLeap ? 366 : 365;
                    const pass = !!(result.passes && result.passes[y]);
                    const heat = result.heatmap && result.heatmap[y]
                      ? new Set<string>(result.heatmap[y])
                      : undefined;
                    return (
                      <PeriodCard
                        key={y}
                        periodKey={y}
                        days={d}
                        denom={denom}
                        pass={pass}
                        heat={heat}
                        showHeatmap={showHeatmap}
                        anchorMonth={anchorMonth}
                        anchorDay={anchorDay}
                        palette={heatmapPalette}
                      />
                    );
                  })}
                </div>
              );
            })()}
          </div>
        )}
      </div>
    </div>
  );
}
