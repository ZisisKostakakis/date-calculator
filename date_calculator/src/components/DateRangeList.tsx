import React from "react";
import type { Pair } from "@/types";
import RangeRow from "./RangeRow";

interface Props {
  pairs: Pair[];
  onUpdate: (idx: number, pair: Pair) => void;
  onDuplicate: (idx: number) => void;
  onRemove: (idx: number) => void;
}

export default function DateRangeList({ pairs, onUpdate, onDuplicate, onRemove }: Props) {
  return (
    <div className="mb-4 sm:mb-6">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h2 className="text-lg sm:text-xl font-bold text-[var(--text)] flex items-center gap-2">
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
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
          Date Ranges
        </h2>
        <span className="px-3 py-1 rounded-full bg-[var(--chip-bg)] border border-[var(--accent-border)] text-sm font-semibold text-[var(--chip-text)]">
          {pairs.filter((p) => p.start && p.end).length} / {pairs.length}
        </span>
      </div>
      <div className="space-y-3">
        {pairs.map((p, idx) => (
          <RangeRow
            key={p.id || idx}
            p={p}
            idx={idx}
            onDuplicate={() => onDuplicate(idx)}
            onRemove={() => onRemove(idx)}
            onChange={(pair) => onUpdate(idx, pair)}
          />
        ))}
      </div>
    </div>
  );
}
