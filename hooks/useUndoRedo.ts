"use client";

import { useEffect } from "react";
import { useLogoStore } from "@/store/useLogoStore";
import { useStore } from "zustand";

export function useUndoRedo() {
  const temporalStore = useLogoStore.temporal;
  const { undo, redo } = temporalStore.getState();
  const pastStates = useStore(temporalStore, (s) => s.pastStates);
  const futureStates = useStore(temporalStore, (s) => s.futureStates);

  const canUndo = pastStates.length > 0;
  const canRedo = futureStates.length > 0;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key === "z" && !e.shiftKey) {
        e.preventDefault();
        temporalStore.getState().undo();
      }
      if (mod && e.key === "z" && e.shiftKey) {
        e.preventDefault();
        temporalStore.getState().redo();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [temporalStore]);

  return { undo, redo, canUndo, canRedo };
}
