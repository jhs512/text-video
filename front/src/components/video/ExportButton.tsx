"use client";

import { useCallback, useState } from "react";
import { captureElement, downloadBlob } from "@/lib/captureScene";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

interface ExportButtonProps {
  previewRef: React.RefObject<HTMLDivElement | null>;
  disabled: boolean;
  sceneIndex: number;
}

export default function ExportButton({
  previewRef,
  disabled,
  sceneIndex,
}: ExportButtonProps) {
  const [exporting, setExporting] = useState(false);

  const handleExport = useCallback(async () => {
    if (!previewRef.current) return;

    setExporting(true);
    try {
      const blob = await captureElement(previewRef.current);
      downloadBlob(blob, `scene-${sceneIndex + 1}.png`);
    } finally {
      setExporting(false);
    }
  }, [previewRef, sceneIndex]);

  return (
    <Button
      variant="outline"
      size="lg"
      onClick={handleExport}
      disabled={disabled || exporting}
    >
      <Download />
      {exporting ? "저장 중..." : "이미지 저장"}
    </Button>
  );
}
