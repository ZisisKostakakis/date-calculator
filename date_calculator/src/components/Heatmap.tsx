import React from "react";
import { fmt } from "@/lib/dates";
import { HEATMAP_PALETTES, HeatmapPalette } from "@/lib/constants";

interface Props {
  periodKey: string;
  heat?: Set<string>;
  showHeatmap: boolean;
  anchorMonth: number;
  anchorDay: number;
  palette?: HeatmapPalette;
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export default function Heatmap({ periodKey, heat, showHeatmap, anchorMonth, anchorDay, palette = "default" }: Props) {
  if (!heat || !showHeatmap) return null;
  const colors = HEATMAP_PALETTES[palette] ?? HEATMAP_PALETTES.default;
  const [startYear] = periodKey.split("-").map((n) => parseInt(n, 10));
  const start = new Date(startYear, anchorMonth - 1, anchorDay);
  const end = new Date(startYear + 1, anchorMonth - 1, anchorDay - 1);
  const months: React.JSX.Element[] = [];
  const cursor = new Date(start);

  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];

  while (cursor <= end) {
    const year = cursor.getFullYear();
    const month = cursor.getMonth();
    const ym = `${year}-${String(month + 1).padStart(2, "0")}`;
    const mStart = new Date(year, month, 1);
    const mEnd = new Date(year, month + 1, 0);
    const firstDow = mStart.getDay(); // 0=Sun

    const cells: React.JSX.Element[] = [];

    // Leading blank cells for day-of-week alignment
    for (let i = 0; i < firstDow; i++) {
      cells.push(<div key={`blank-${i}`} className="w-4 h-4" />);
    }

    // Day cells
    const it = new Date(mStart);
    while (it <= mEnd) {
      const iso = fmt(it);
      const active = heat.has(iso);
      cells.push(
        <div
          key={iso}
          title={iso}
          className={`w-4 h-4 rounded-sm text-[8px] leading-4 text-center ${active ? "font-bold" : ""}`}
          style={{
            backgroundColor: active ? colors.active : colors.empty,
            color: active ? colors.activeText : colors.emptyText,
          }}
        >
          {it.getDate()}
        </div>
      );
      it.setDate(it.getDate() + 1);
    }

    months.push(
      <div key={ym} className="flex-shrink-0">
        <div className="text-[10px] font-semibold text-[var(--muted-text)] mb-0.5">
          {monthNames[month]} {year}
        </div>
        {/* Weekday header */}
        <div className="grid grid-cols-7 gap-px mb-px">
          {WEEKDAYS.map((d) => (
            <div key={d} className="w-4 h-3 text-[7px] text-center text-[var(--muted-text)] font-medium leading-3">
              {d}
            </div>
          ))}
        </div>
        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-px">
          {cells}
        </div>
      </div>
    );
    cursor.setMonth(cursor.getMonth() + 1);
  }

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 8 }} className="overflow-x-auto">
      {months}
    </div>
  );
}
