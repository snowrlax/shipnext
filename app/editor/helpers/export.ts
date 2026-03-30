import { toPng } from "html-to-image";

export async function exportLogoPng(element: HTMLElement): Promise<void> {
  const dataUrl = await toPng(element, {
    pixelRatio: 2,
    width: 512,
    height: 512,
    style: {
      width: '512px',
      height: '512px',
    },
  });
  const link = document.createElement("a");
  link.download = "vectorfast-logo.png";
  link.href = dataUrl;
  link.click();
}
