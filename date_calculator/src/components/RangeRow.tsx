"use client";
import React, { useEffect, useRef } from "react";
import flatpickr from "flatpickr";
import type { Pair } from "@/types";

interface Props {
  p: Pair;
  idx: number;
  onDuplicate: () => void;
  onRemove: () => void;
  onChange: (pair: Pair) => void;
}

export default function RangeRow({ p, idx, onDuplicate, onRemove, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const onChangeRef = useRef(onChange);
  const isClearingRef = useRef(false);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    if (!inputRef.current) return;
    const fp = flatpickr(inputRef.current, {
      mode: "range",
      dateFormat: "Y-m-d",
      defaultDate: p.start && p.end ? [p.start, p.end] : undefined,
      onChange: (selectedDates: Date[]) => {
        if (isClearingRef.current) return;
        if (selectedDates.length === 2) {
          const [s, e] = selectedDates;
          const toStr = (d: Date) =>
            `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
          const newStart = toStr(s);
          const newEnd = toStr(e);
          if (newStart !== p.start || newEnd !== p.end) {
            onChangeRef.current({ start: newStart, end: newEnd });
          }
        } else if (selectedDates.length === 0) {
          if (p.start || p.end) {
            onChangeRef.current({ start: "", end: "" });
          }
        }
      },
    });

    if (!p.start && !p.end) {
      isClearingRef.current = true;
      fp.clear();
      setTimeout(() => {
        isClearingRef.current = false;
      }, 0);
    }

    return () => {
      fp.destroy();
    };
  }, [idx, p.start, p.end]);

  return (
    <div className="rounded-xl p-3 mb-3 bg-[var(--card-bg)] border border-[var(--border)] shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:flex-wrap">
        <label className="text-sm font-semibold text-[var(--text)] flex-1 min-w-0">
          <span className="block mb-1 sm:inline sm:mb-0">Range: </span>
          <input
            ref={inputRef}
            type="text"
            placeholder="Select start \u2192 end"
            className="w-full sm:min-w-[260px] border border-[var(--border)] rounded-lg px-2.5 py-2.5 sm:py-2 bg-[var(--input-bg)] text-[var(--text)] placeholder:text-[var(--muted-text)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-[var(--accent)] text-base sm:text-sm"
          />
        </label>
        <div className="flex gap-2 sm:flex-shrink-0">
          <button
            onClick={onDuplicate}
            aria-label="Duplicate this date range"
            className="flex-1 sm:flex-none px-3 py-2.5 sm:py-1.5 text-sm font-medium rounded-lg border border-[var(--border)] bg-[var(--button-bg)] text-[var(--text)] hover:bg-[var(--button-hover-bg)] hover:border-[var(--accent-border)] transition-colors touch-manipulation"
          >
            Duplicate
          </button>
          <button
            onClick={onRemove}
            aria-label="Remove this date range"
            className="flex-1 sm:flex-none px-3 py-2.5 sm:py-1.5 text-sm font-medium rounded-lg border border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-text)] hover:border-[var(--danger-text)] hover:bg-[var(--danger-bg)]/80 transition-colors touch-manipulation"
          >
            Remove
          </button>
        </div>
      </div>
      {(!p.start || !p.end) && (
        <div className="text-[var(--danger-text)] text-xs mt-1">
          Please select both start and end dates.
        </div>
      )}
    </div>
  );
}
