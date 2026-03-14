"use client";

import { useMemo, useRef, useState } from "react";
import { parseScenes } from "@/lib/sceneParser";
import useVideoGenerate from "@/hooks/useVideoGenerate";
import ExportButton from "@/components/video/ExportButton";
import PlaybackControls from "@/components/video/PlaybackControls";
import TextEditor from "@/components/video/TextEditor";
import VideoPreview from "@/components/video/VideoPreview";

export default function VideoGenerator() {
  const [text, setText] = useState("");
  const [manualIndex, setManualIndex] = useState(0);
  const previewRef = useRef<HTMLDivElement>(null);
  const { playbackStatus, play, pause, resume, stop } = useVideoGenerate();

  const scenes = useMemo(() => parseScenes(text), [text]);

  const isActive =
    playbackStatus.state === "playing" || playbackStatus.state === "paused";

  // 재생 중이면 playbackStatus의 인덱스를, 아니면 수동 인덱스를 사용
  const currentIndex = useMemo(() => {
    if (isActive) {
      return playbackStatus.currentSceneIndex;
    }
    if (scenes.length === 0) return 0;
    return Math.min(manualIndex, scenes.length - 1);
  }, [isActive, playbackStatus, manualIndex, scenes.length]);

  const handlePlay = () => {
    if (scenes.length === 0) return;
    play(scenes);
  };

  return (
    <div className="flex w-full flex-col gap-6">
      <TextEditor value={text} onChange={setText} disabled={isActive} />
      <VideoPreview
        ref={previewRef}
        scenes={scenes}
        currentIndex={currentIndex}
        onIndexChange={setManualIndex}
      />
      <div className="flex items-center gap-2">
        <div className="flex-1">
          <PlaybackControls
            status={playbackStatus}
            hasScenes={scenes.length > 0}
            onPlay={handlePlay}
            onPause={pause}
            onResume={resume}
            onStop={stop}
          />
        </div>
        <ExportButton
          previewRef={previewRef}
          disabled={scenes.length === 0}
          sceneIndex={currentIndex}
        />
      </div>
    </div>
  );
}
