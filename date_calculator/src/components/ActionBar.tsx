import React from "react";

interface Props {
  onAdd: () => void;
  onClear: () => void;
  onCalculate: () => void;
  loading: boolean;
}

export default function ActionBar({ onAdd, onClear, onCalculate, loading }: Props) {
  const handleClear = () => {
    if (window.confirm("Clear all date ranges? This cannot be undone.")) {
      onClear();
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-6">
      <div className="flex flex-col sm:flex-row gap-2 flex-1">
        <button
          onClick={onAdd}
          className="flex-1 sm:flex-none px-4 py-3 sm:py-2.5 text-base sm:text-sm font-medium rounded-lg border border-[var(--border)] bg-[var(--button-bg)] text-[var(--text)] hover:bg-[var(--button-hover-bg)] hover:border-[var(--accent-border)] transition-colors touch-manipulation flex items-center justify-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Add Range
        </button>
        <button
          onClick={handleClear}
          className="flex-1 sm:flex-none px-4 py-3 sm:py-2.5 text-base sm:text-sm font-medium rounded-lg border border-[var(--border)] bg-[var(--button-bg)] text-[var(--text)] hover:bg-[var(--button-hover-bg)] hover:border-[var(--accent-border)] transition-colors touch-manipulation flex items-center justify-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          Clear All
        </button>
      </div>
      <button
        onClick={onCalculate}
        disabled={loading}
        className="w-full sm:w-auto sm:min-w-[180px] px-6 py-3.5 sm:py-3 text-base sm:text-sm font-bold rounded-lg bg-[var(--accent)] text-[#0e0e0e] hover:bg-[var(--accent-strong)] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 touch-manipulation shadow-lg shadow-[var(--accent)]/20 hover:shadow-xl hover:shadow-[var(--accent)]/30"
      >
        {loading && (
          <svg className="animate-spin h-5 w-5 sm:h-4 sm:w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        )}
        {loading ? "Calculating..." : "Calculate Total"}
      </button>
    </div>
  );
}
