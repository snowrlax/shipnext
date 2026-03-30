"use client";

import { TopBar } from "./components/TopBar";
import { Sidebar } from "./components/Sidebar";
import { Canvas } from "./components/Canvas";

import { useExport } from "@/hooks/useExport";

export default function EditorPage() {
    const { logoRef, exporting, handleExport } = useExport();

    return (
        <div className="h-screen flex flex-col bg-base-100">
            <TopBar onExport={handleExport} exporting={exporting} />

            <div className="flex flex-1 overflow-hidden">
                <Sidebar />
                <Canvas logoRef={logoRef} />
            </div>
        </div>
    );
}
