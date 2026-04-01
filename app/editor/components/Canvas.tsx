"use client";

import { RefObject } from "react";
import { LogoPreview } from "./LogoPreview";
import { useLogoStore } from "@/store/useLogoStore";

interface CanvasProps {
  logoRef: RefObject<HTMLDivElement | null>;
}

export function Canvas({ logoRef }: CanvasProps) {
  const { padding } = useLogoStore();

  return (
    <div className="canvas-grid-bg w-full h-screen flex justify-center">
      <div className="mx-auto py-16">
        <div className="outline-2 outline-dashed outline-[#9C92AC20] hover:outline-[#9C92AC50] bg-[#9C92AC15] hover:bg-[#9C92AC25] duration-100 overflow-hidden">
          <div
            ref={logoRef}
            className="bg-transparent w-screen max-w-full aspect-square md:w-[350px] md:h-[350px] lg:w-[400px] lg:h-[400px] xl:w-[600px] xl:h-[600px]"
            style={{ padding }}
          >
            <LogoPreview />
          </div>
        </div>
      </div>
    </div>
  );
}
