"use client";

import { useLogoStore } from "@/store/useLogoStore";
import { IconTab } from "./IconTab";
import { BackgroundTab } from "./BackgroundTab";

export function Sidebar() {
  const activeTab = useLogoStore((s) => s.activeTab);
  const setActiveTab = useLogoStore((s) => s.setActiveTab);

  return (
    <div className="w-80 border-r border-base-content/10 bg-base-100 flex flex-col h-full shrink-0">
      <div role="tablist" className="tabs tabs-bordered">
        <button
          role="tab"
          className={`tab ${activeTab === "icon" ? "tab-active" : ""}`}
          onClick={() => setActiveTab("icon")}
        >
          Icon
        </button>
        <button
          role="tab"
          className={`tab ${activeTab === "background" ? "tab-active" : ""}`}
          onClick={() => setActiveTab("background")}
        >
          Background
        </button>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {activeTab === "icon" && <IconTab />}
        {activeTab === "background" && <BackgroundTab />}
      </div>
    </div>
  );
}
