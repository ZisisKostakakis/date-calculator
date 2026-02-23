"use client";
import React, { useEffect } from "react";
import { TOAST_DURATION } from "@/lib/constants";

interface Props {
  message: string;
  onDismiss: () => void;
}

export default function Toast({ message, onDismiss }: Props) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, TOAST_DURATION);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <div className="toast-container">
      <div className="toast">
        {message}
      </div>
    </div>
  );
}
