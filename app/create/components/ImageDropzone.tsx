"use client";

import { ImagePlus } from "lucide-react";
import { FormSection } from "@/components/ui/FormSection";
import type { IntakePayload } from "../page";

interface ImageDropzoneProps {
  images: IntakePayload["reference_images"];
  onChange: (images: IntakePayload["reference_images"]) => void;
}

export default function ImageDropzone({ images, onChange }: ImageDropzoneProps) {
  // TODO: Implement drag-and-drop file handling
  // TODO: Validate file type (PNG/JPG/WEBP) and size (5MB max)
  // TODO: Convert to base64 and store in images array
  // TODO: Render thumbnail grid with remove buttons
  // TODO: Add optional "What do you like about these?" note field

  return (
    <FormSection
      label={
        <>
          Reference images{" "}
          <span className="text-base-content/30 font-normal">(optional)</span>
        </>
      }
    >
      <div className="border-2 border-dashed border-base-content/10 rounded-xl p-6 flex flex-col items-center justify-center gap-2 text-center">
        <ImagePlus size={32} className="text-base-content/20" />
        <p className="text-sm text-base-content/30">
          Upload reference images
        </p>
        <span className="badge badge-sm badge-ghost text-base-content/30">
          Coming soon
        </span>
      </div>
    </FormSection>
  );
}
