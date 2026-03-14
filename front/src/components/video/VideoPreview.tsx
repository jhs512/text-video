"use client";

import { forwardRef } from "react";
import type { Scene } from "@/types/video";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface VideoPreviewProps {
  scenes: Scene[];
  currentIndex: number;
  onIndexChange: (index: number) => void;
}

const VideoPreview = forwardRef<HTMLDivElement, VideoPreviewProps>(
  function VideoPreview({ scenes, currentIndex, onIndexChange }, ref) {
    const hasScenes = scenes.length > 0;
    const currentScene = hasScenes ? scenes[currentIndex] : null;

    return (
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-medium">미리보기</h2>
          {hasScenes && (
            <span
              className="text-sm text-muted-foreground"
              data-testid="scene-counter"
            >
              {currentIndex + 1} / {scenes.length}
            </span>
          )}
        </div>

        <div
          ref={ref}
          className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-lg border bg-zinc-900"
        >
          {currentScene ? (
            <div
              className="prose prose-invert max-w-[80%] text-center"
              data-testid="preview-content"
              dangerouslySetInnerHTML={{ __html: currentScene.html }}
            />
          ) : (
            <p className="text-zinc-500" data-testid="preview-placeholder">
              마크다운을 입력하면 미리보기가 표시됩니다.
            </p>
          )}
        </div>

        {hasScenes && scenes.length > 1 && (
          <div className="flex items-center justify-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => onIndexChange(currentIndex - 1)}
              disabled={currentIndex === 0}
              aria-label="이전 씬"
            >
              <ChevronLeft />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => onIndexChange(currentIndex + 1)}
              disabled={currentIndex === scenes.length - 1}
              aria-label="다음 씬"
            >
              <ChevronRight />
            </Button>
          </div>
        )}
      </div>
    );
  }
);

export default VideoPreview;
