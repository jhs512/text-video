"use client";

import type { PlaybackStatus } from "@/types/video";
import { Button } from "@/components/ui/button";
import { Pause, Play, Square } from "lucide-react";

interface PlaybackControlsProps {
  status: PlaybackStatus;
  hasScenes: boolean;
  onPlay: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
}

export default function PlaybackControls({
  status,
  hasScenes,
  onPlay,
  onPause,
  onResume,
  onStop,
}: PlaybackControlsProps) {
  const isPlaying = status.state === "playing";
  const isPaused = status.state === "paused";
  const isActive = isPlaying || isPaused;

  return (
    <div className="flex items-center gap-2">
      {!isActive ? (
        <Button
          onClick={onPlay}
          disabled={!hasScenes}
          size="lg"
          className="w-full"
        >
          <Play />
          {status.state === "finished" ? "다시 재생" : "재생"}
        </Button>
      ) : (
        <>
          {isPlaying ? (
            <Button
              onClick={onPause}
              variant="secondary"
              size="lg"
              className="flex-1"
            >
              <Pause />
              일시정지
            </Button>
          ) : (
            <Button onClick={onResume} size="lg" className="flex-1">
              <Play />
              계속 재생
            </Button>
          )}
          <Button onClick={onStop} variant="outline" size="lg">
            <Square />
            정지
          </Button>
        </>
      )}
    </div>
  );
}
