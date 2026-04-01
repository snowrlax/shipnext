"use client";

import { useLogoStore } from "@/store/useLogoStore";
import { IconTab } from "./IconTab";
import { BackgroundTab } from "./BackgroundTab";

export function Sidebar() {
  const activeTab = useLogoStore((s) => s.activeTab);
  const setActiveTab = useLogoStore((s) => s.setActiveTab);

  return (
    <div className="w-100 border-r border-base-content/10 bg-base-100 flex h-full shrink-0">
      <div role="tablist" className="tabs border-r border-base-content/10 flex flex-col items-start p-2">
        <button
          role="tab"
          className={`tab btn btn-ghost ${activeTab === "icon" ? "tab-active" : ""}`}
          onClick={() => setActiveTab("icon")}
        >
          Icon
        </button>
        <button
          role="tab"
          className={`tab btn btn-ghost ${activeTab === "background" ? "tab-active" : ""}`}
          onClick={() => setActiveTab("background")}
        >
          Background
        </button>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin px-2">
        {activeTab === "icon" && <IconTab />}
        {activeTab === "background" && <BackgroundTab />}
      </div>
    </div>
  );
}
