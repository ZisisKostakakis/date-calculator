import React from "react";

export default function HeroSection() {
  return (
    <div className="mb-8 sm:mb-10 animate-in fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 mb-6">
        <div className="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-gradient-to-br from-[var(--accent)]/20 to-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-8 h-8 sm:w-10 sm:h-10 text-[var(--accent)]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </div>
        <div className="flex-1">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 sm:mb-3 text-[var(--text)] leading-tight">
            Date Calculator
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-[var(--muted-text)] leading-relaxed">
            Track and calculate days across custom date ranges with ease.
            Perfect for residency tracking, travel days, or any time-based
            calculations you need.
          </p>
        </div>
      </div>
      <div className="rounded-xl p-4 sm:p-5 md:p-6 bg-gradient-to-br from-[var(--card-bg)] to-[var(--surface-alt)] border border-[var(--accent-border)]/30 shadow-lg">
        <p className="text-[var(--text)] text-sm sm:text-base leading-relaxed">
          <span className="font-semibold text-[var(--accent)] inline-flex items-center gap-1.5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            How it works:
          </span>{" "}
          Simply add your date ranges, configure your anchor period (the start
          of your custom year), and let the calculator show you how many days
          fall within each period. You can track multiple ranges, merge
          overlaps, and even visualize your data with heatmaps.
        </p>
      </div>
    </div>
  );
}
