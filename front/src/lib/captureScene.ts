import html2canvas from "html2canvas-pro";

/**
 * DOM 요소를 캡처하여 PNG Blob으로 반환한다.
 */
export async function captureElement(element: HTMLElement): Promise<Blob> {
  const canvas = await html2canvas(element, {
    backgroundColor: "#000000",
    scale: 2,
    useCORS: true,
  });

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error("이미지 캡처에 실패했습니다."));
      }
    }, "image/png");
  });
}

/**
 * Blob을 파일로 다운로드한다.
 */
export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
