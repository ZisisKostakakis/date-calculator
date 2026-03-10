import type { Pair } from "@/types";

export function fmt(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function dedupePairs(inp: Pair[]): Pair[] {
  const seen = new Set<string>();
  const out: Pair[] = [];
  for (const p of inp) {
    if (!p.start || !p.end) continue;
    const k = `${p.start}|${p.end}`;
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(p);
  }
  return out;
}

export function mergePairs(inp: Pair[]): Pair[] {
  if (!inp.length) return inp;
  const toDate = (s: string) => new Date(s);
  const sorted = [...inp].sort(
    (a, b) => toDate(a.start).getTime() - toDate(b.start).getTime()
  );
  const merged: Pair[] = [];
  for (const p of sorted) {
    if (!merged.length) {
      merged.push({ ...p });
      continue;
    }
    const last = merged[merged.length - 1];
    const lastEnd = toDate(last.end);
    const lastEndPlusOne = new Date(lastEnd);
    lastEndPlusOne.setDate(lastEndPlusOne.getDate() + 1);
    const currStart = toDate(p.start);
    const currEnd = toDate(p.end);
    if (currStart <= lastEndPlusOne) {
      if (currEnd > lastEnd) {
        last.end = fmt(currEnd);
      }
    } else {
      merged.push({ ...p });
    }
  }
  return merged;
}

export function getWorkingDaysBetween(start: Date, end: Date): number {
  let count = 0;
  const cur = new Date(start);
  while (cur <= end) {
    const day = cur.getDay();
    if (day !== 0 && day !== 6) count++;
    cur.setDate(cur.getDate() + 1);
  }
  return count;
}

export function applyPreset(val: string, anchorMonth = 9, anchorDay = 17): Pair | null {
  const today = new Date();
  const am = anchorMonth - 1; // 0-indexed month
  let s = "",
    eDate = "";
  if (val === "today") {
    s = fmt(today);
    eDate = fmt(today);
  } else if (val === "last7") {
    const st = new Date(today);
    st.setDate(st.getDate() - 6);
    s = fmt(st);
    eDate = fmt(today);
  } else if (val === "last30") {
    const st = new Date(today);
    st.setDate(st.getDate() - 29);
    s = fmt(st);
    eDate = fmt(today);
  } else if (val === "thisSepYear" || val === "thisAnchorYear") {
    const y =
      today.getMonth() < am ||
      (today.getMonth() === am && today.getDate() < anchorDay)
        ? today.getFullYear() - 1
        : today.getFullYear();
    s = fmt(new Date(y, am, anchorDay));
    const endDate = new Date(y + 1, am, anchorDay);
    endDate.setDate(endDate.getDate() - 1);
    eDate = fmt(endDate);
  } else if (val === "lastSepYear" || val === "lastAnchorYear") {
    const base = new Date(
      today.getFullYear() - 1,
      today.getMonth(),
      today.getDate()
    );
    const y =
      base.getMonth() < am ||
      (base.getMonth() === am && base.getDate() < anchorDay)
        ? base.getFullYear() - 1
        : base.getFullYear();
    s = fmt(new Date(y, am, anchorDay));
    const endDate = new Date(y + 1, am, anchorDay);
    endDate.setDate(endDate.getDate() - 1);
    eDate = fmt(endDate);
  }
  if (s && eDate) return { start: s, end: eDate };
  return null;
}
