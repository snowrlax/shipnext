"use client";

import { Undo2, Redo2, Download, Loader2 } from "lucide-react";
import { useUndoRedo } from "@/hooks/useUndoRedo";

interface TopBarProps {
  onExport: () => void;
  exporting: boolean;
}

export function TopBar({ onExport, exporting }: TopBarProps) {
  const { undo, redo, canUndo, canRedo } = useUndoRedo();

  return (
    <div className="h-14 border-b border-base-content/10 bg-base-100 flex items-center justify-between px-4">
      <div className="flex items-center gap-2">
        <span className="text-lg font-bold text-base-content tracking-tight">VectorFast</span>
      </div>

      <div className="flex items-center gap-1">
        <button className="btn btn-ghost btn-square btn-sm" onClick={() => undo()} disabled={!canUndo} title="Undo (Ctrl+Z)">
          <Undo2 size={16} />
        </button>
        <button className="btn btn-ghost btn-square btn-sm" onClick={() => redo()} disabled={!canRedo} title="Redo (Ctrl+Shift+Z)">
          <Redo2 size={16} />
        </button>
        <div className="w-px h-6 bg-base-content/10 mx-2" />
        <button className="btn btn-primary btn-sm" onClick={onExport} disabled={exporting}>
          {exporting ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
          Download
        </button>
      </div>
    </div>
  );
}
