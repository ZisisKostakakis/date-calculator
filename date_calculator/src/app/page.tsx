"use client";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import "flatpickr/dist/flatpickr.min.css";
import "./flatpickr-dark.css";
import type { Pair } from "@/types";
import {
  STORAGE_KEY_PAIRS,
  STORAGE_KEY_ANCHOR_MONTH,
  STORAGE_KEY_ANCHOR_DAY,
  STORAGE_KEY_MIN_DAYS,
  STORAGE_KEY_MERGE_OVERLAPS,
  STORAGE_KEY_SHOW_HEATMAP,
  STORAGE_KEY_HEATMAP_PALETTE,
  DEFAULT_ANCHOR_MONTH,
  DEFAULT_ANCHOR_DAY,
  DEFAULT_MIN_DAYS,
  DEFAULT_MERGE_OVERLAPS,
  HeatmapPalette,
} from "@/lib/constants";
import { dedupePairs, mergePairs } from "@/lib/dates";
import { exportPDF, exportCSV } from "@/lib/export";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useCalculation } from "@/hooks/useCalculation";
import HeroSection from "@/components/HeroSection";
import QuickPresets from "@/components/QuickPresets";
import ConfigPanel from "@/components/ConfigPanel";
import DateRangeList from "@/components/DateRangeList";
import ActionBar from "@/components/ActionBar";
import ResultsSection from "@/components/ResultsSection";
import Toast from "@/components/Toast";

export default function Home() {
  const [pairs, setPairs] = useLocalStorage<Pair[]>(STORAGE_KEY_PAIRS, [
    { start: "", end: "", id: Date.now().toString() },
  ]);
  const [anchorMonth, setAnchorMonth] = useLocalStorage<number>(STORAGE_KEY_ANCHOR_MONTH, DEFAULT_ANCHOR_MONTH);
  const [anchorDay, setAnchorDay] = useLocalStorage<number>(STORAGE_KEY_ANCHOR_DAY, DEFAULT_ANCHOR_DAY);
  const [minDays, setMinDays] = useLocalStorage<number>(STORAGE_KEY_MIN_DAYS, DEFAULT_MIN_DAYS);
  const [mergeOverlaps, setMergeOverlaps] = useLocalStorage<boolean>(STORAGE_KEY_MERGE_OVERLAPS, DEFAULT_MERGE_OVERLAPS);
  const [showHeatmap, setShowHeatmap] = useLocalStorage<boolean>(STORAGE_KEY_SHOW_HEATMAP, true);
  const [heatmapPalette, setHeatmapPalette] = useLocalStorage<HeatmapPalette>(STORAGE_KEY_HEATMAP_PALETTE, "default");
  const toggleColorBlindPalette = useCallback(
    () => setHeatmapPalette((p) => (p === "cb-safe" ? "default" : "cb-safe")),
    [setHeatmapPalette],
  );
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const resultsRef = useRef<HTMLDivElement>(null);
  const { result, loading, message, calculate, retry, clearResult } = useCalculation(resultsRef);

  // Invalidate results when config changes
  useEffect(() => {
    clearResult();
  }, [anchorMonth, anchorDay, minDays, mergeOverlaps, showHeatmap, clearResult]);

  const addPair = useCallback((p?: Pair) => {
    const newPair = p
      ? { ...p, id: Date.now().toString() }
      : { start: "", end: "", id: Date.now().toString() };
    setPairs((prev: Pair[]) => [...prev, newPair]);
  }, [setPairs]);

  const updatePair = useCallback((idx: number, p: Pair) => {
    setPairs((prev: Pair[]) => prev.map((q, i) => (i === idx ? p : q)));
  }, [setPairs]);

  const duplicatePair = useCallback((idx: number) => {
    setPairs((prev: Pair[]) => {
      const p = prev[idx];
      return [...prev, { ...p, id: Date.now().toString() }];
    });
  }, [setPairs]);

  const removePair = useCallback((idx: number) => {
    setPairs((prev: Pair[]) => {
      const next = prev.filter((_, i) => i !== idx);
      return next.length ? next : [{ start: "", end: "", id: Date.now().toString() }];
    });
  }, [setPairs]);

  const clearAll = useCallback(() => {
    setPairs([{ start: "", end: "", id: Date.now().toString() }]);
    clearResult();
  }, [setPairs, clearResult]);

  const uniquePairs = useMemo(() => dedupePairs(pairs), [pairs]);

  const handleCalculate = useCallback(() => {
    calculate({ pairs, anchorMonth, anchorDay, minDays, mergeOverlaps, showHeatmap });
  }, [calculate, pairs, anchorMonth, anchorDay, minDays, mergeOverlaps, showHeatmap]);

  const handleDownloadPDF = useCallback(() => {
    if (!result) return;
    const pairsForCalc = mergeOverlaps ? mergePairs(uniquePairs) : uniquePairs;
    exportPDF(result, { anchorMonth, anchorDay, minDays, mergeOverlaps, showHeatmap, pairsForCalc });
    setToastMsg("PDF downloaded");
  }, [result, anchorMonth, anchorDay, minDays, mergeOverlaps, showHeatmap, uniquePairs]);

  const handleDownloadCSV = useCallback(() => {
    if (!result) return;
    exportCSV(result, minDays);
    setToastMsg("CSV downloaded");
  }, [result, minDays]);

  // Cmd/Ctrl+Enter to calculate
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        handleCalculate();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [handleCalculate]);

  return (
    <div className="max-w-[920px] mx-auto p-4 sm:p-6 md:p-8 text-[var(--text)] min-h-screen">
      <HeroSection />
      <QuickPresets onAddPair={addPair} anchorMonth={anchorMonth} anchorDay={anchorDay} />
      <ConfigPanel
        anchorMonth={anchorMonth} anchorDay={anchorDay} minDays={minDays}
        mergeOverlaps={mergeOverlaps} showHeatmap={showHeatmap}
        colorBlindHeatmap={heatmapPalette === "cb-safe"}
        setAnchorMonth={setAnchorMonth} setAnchorDay={setAnchorDay} setMinDays={setMinDays}
        setMergeOverlaps={setMergeOverlaps} setShowHeatmap={setShowHeatmap}
        toggleColorBlindHeatmap={toggleColorBlindPalette}
      />
      <DateRangeList
        pairs={pairs}
        onUpdate={updatePair}
        onDuplicate={duplicatePair}
        onRemove={removePair}
      />
      <ActionBar onAdd={() => addPair()} onClear={clearAll} onCalculate={handleCalculate} loading={loading} />
      <div ref={resultsRef}>
        <ResultsSection
          result={result} minDays={minDays} showHeatmap={showHeatmap}
          anchorMonth={anchorMonth} anchorDay={anchorDay}
          onDownloadPDF={handleDownloadPDF} onDownloadCSV={handleDownloadCSV}
          onRetry={retry} message={message}
          heatmapPalette={heatmapPalette}
        />
      </div>
      {toastMsg && <Toast message={toastMsg} onDismiss={() => setToastMsg(null)} />}
    </div>
  );
}
