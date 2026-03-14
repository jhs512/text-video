"use client";

import { useCallback, useRef, useState } from "react";
import type { PlaybackStatus, Scene, TtsConfig } from "@/types/video";
import { DEFAULT_TTS_CONFIG } from "@/constants/video";
import { cancelTts, pauseTts, resumeTts, speak } from "@/lib/tts";

interface UseVideoGenerateReturn {
  playbackStatus: PlaybackStatus;
  ttsConfig: TtsConfig;
  setTtsConfig: (config: TtsConfig) => void;
  play: (scenes: Scene[], startIndex?: number) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
}

export default function useVideoGenerate(): UseVideoGenerateReturn {
  const [playbackStatus, setPlaybackStatus] = useState<PlaybackStatus>({
    state: "idle",
  });
  const [ttsConfig, setTtsConfig] = useState<TtsConfig>(DEFAULT_TTS_CONFIG);
  const cancelledRef = useRef(false);

  const play = useCallback(
    (scenes: Scene[], startIndex = 0) => {
      cancelledRef.current = false;

      const playSequence = async () => {
        for (let i = startIndex; i < scenes.length; i++) {
          if (cancelledRef.current) return;

          setPlaybackStatus({ state: "playing", currentSceneIndex: i });

          const text = scenes[i].plainText;
          if (text.length > 0) {
            try {
              await speak(text, ttsConfig);
            } catch {
              // TTS 에러 시 다음 씬으로 계속
            }
          }

          if (cancelledRef.current) return;
        }

        setPlaybackStatus({ state: "finished" });
      };

      playSequence();
    },
    [ttsConfig]
  );

  const pause = useCallback(() => {
    pauseTts();
    setPlaybackStatus((prev) => {
      if (prev.state === "playing") {
        return { state: "paused", currentSceneIndex: prev.currentSceneIndex };
      }
      return prev;
    });
  }, []);

  const resume = useCallback(() => {
    resumeTts();
    setPlaybackStatus((prev) => {
      if (prev.state === "paused") {
        return { state: "playing", currentSceneIndex: prev.currentSceneIndex };
      }
      return prev;
    });
  }, []);

  const stop = useCallback(() => {
    cancelledRef.current = true;
    cancelTts();
    setPlaybackStatus({ state: "idle" });
  }, []);

  return {
    playbackStatus,
    ttsConfig,
    setTtsConfig,
    play,
    pause,
    resume,
    stop,
  };
}
