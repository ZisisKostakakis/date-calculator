"use client";
import { useState, useEffect, useCallback } from "react";
import { STORAGE_KEY_PAIRS } from "@/lib/constants";

export function useLocalStorage<T>(key: string, defaultValue: T): [T, (val: T | ((prev: T) => T)) => void] {
  const [value, setValue] = useState<T>(defaultValue);

  // Load from localStorage on mount, with migration from old key
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      // Migration: move old "nx_pairs" data to new key
      if (key === STORAGE_KEY_PAIRS) {
        const oldRaw = localStorage.getItem("nx_pairs");
        if (oldRaw) {
          const existing = localStorage.getItem(key);
          if (!existing) {
            localStorage.setItem(key, oldRaw);
          }
          localStorage.removeItem("nx_pairs");
        }
      }

      const raw = localStorage.getItem(key);
      if (raw) {
        setValue(JSON.parse(raw));
      }
    } catch {
      // ignore parse errors
    }
  }, [key]);

  // Persist to localStorage on change
  const set = useCallback(
    (val: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const next = typeof val === "function" ? (val as (prev: T) => T)(prev) : val;
        try {
          localStorage.setItem(key, JSON.stringify(next));
        } catch {
          // ignore quota errors
        }
        return next;
      });
    },
    [key]
  );

  return [value, set];
}
