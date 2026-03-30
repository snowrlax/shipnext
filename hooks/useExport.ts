"use client";

import { useRef, useState, useCallback } from "react";
import { exportLogoPng } from "@/app/editor/helpers/export";

export function useExport() {
  const logoRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);

  const handleExport = useCallback(async () => {
    if (!logoRef.current || exporting) return;
    setExporting(true);
    try {
      await exportLogoPng(logoRef.current);
    } catch (err) {
      console.error("Export failed:", err);
    } finally {
      setExporting(false);
    }
  }, [exporting]);

  return { logoRef, exporting, handleExport };
}
