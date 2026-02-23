"use client";
import { useState, useRef, useCallback } from "react";
import type { CalculateResponse, Pair } from "@/types";
import { getApiUrl } from "@/lib/constants";
import { dedupePairs, mergePairs } from "@/lib/dates";

interface CalcConfig {
  pairs: Pair[];
  anchorMonth: number;
  anchorDay: number;
  minDays: number;
  mergeOverlaps: boolean;
  showHeatmap: boolean;
}

export function useCalculation(resultsRef: React.RefObject<HTMLDivElement | null>) {
  const [result, setResult] = useState<CalculateResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const lastConfigRef = useRef<CalcConfig | null>(null);

  const calculate = useCallback(async (config: CalcConfig) => {
    const { pairs, anchorMonth, anchorDay, minDays, mergeOverlaps, showHeatmap } = config;

    if (pairs.some((p) => !p.start || !p.end)) {
      setMessage("Please complete all ranges before calculating.");
      return;
    }

    setMessage("");
    setLoading(true);
    lastConfigRef.current = config;

    const API = getApiUrl();
    if (!API) {
      setMessage(
        "API base URL not configured. Please set NEXT_PUBLIC_API_URL environment variable."
      );
      setLoading(false);
      return;
    }

    const unique = dedupePairs(pairs);
    const pairsForCalc = mergeOverlaps ? mergePairs(unique) : unique;
    const payload = {
      ranges: pairsForCalc.map((p) => [p.start, p.end]),
      anchorMonth,
      anchorDay,
      minDays,
      mergeOverlaps,
      heatmap: showHeatmap,
    };

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);

    try {
      const res = await fetch(`${API}/calculate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      clearTimeout(timeout);
      const data = await res.json();

      if (!res.ok || data.error) {
        setMessage(data.error || `API error: ${res.status} ${res.statusText}`);
        setResult(null);
        setLoading(false);
        return;
      }

      setResult(data);
      setLoading(false);
      // Scroll to results
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch (err) {
      clearTimeout(timeout);
      const errorMessage = err instanceof Error ? err.message : String(err);
      if (errorMessage.includes("aborted") || errorMessage.includes("AbortError")) {
        setMessage("Request timed out after 30 seconds. Please try again.");
      } else if (
        errorMessage.includes("CORS") ||
        errorMessage.includes("Failed to fetch") ||
        errorMessage.includes("NetworkError") ||
        errorMessage.includes("ERR_FAILED")
      ) {
        setMessage(
          `CORS error: The API at ${API} is not configured to allow requests from this origin.`
        );
      } else {
        setMessage(
          `Failed to reach API at ${API}. Error: ${errorMessage}. Please check your connection.`
        );
      }
      setResult(null);
      setLoading(false);
    }
  }, [resultsRef]);

  const retry = useCallback(() => {
    if (lastConfigRef.current) {
      calculate(lastConfigRef.current);
    }
  }, [calculate]);

  const clearResult = useCallback(() => {
    setResult(null);
    setMessage("");
  }, []);

  return { result, loading, message, calculate, retry, clearResult };
}
