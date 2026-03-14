import type { TtsConfig } from "@/types/video";
import { DEFAULT_TTS_CONFIG } from "@/constants/video";

/**
 * 브라우저 SpeechSynthesis API를 사용하여 텍스트를 읽는다.
 * 읽기가 끝나면 resolve되는 Promise를 반환한다.
 */
export function speak(
  text: string,
  config: TtsConfig = DEFAULT_TTS_CONFIG
): Promise<void> {
  return new Promise((resolve, reject) => {
    if (!("speechSynthesis" in window)) {
      reject(new Error("이 브라우저는 음성 합성을 지원하지 않습니다."));
      return;
    }

    // 이전 발화 중지
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = config.rate;
    utterance.pitch = config.pitch;
    utterance.lang = config.lang;

    utterance.onend = () => resolve();
    utterance.onerror = (e) => {
      if (e.error === "canceled" || e.error === "interrupted") {
        resolve();
      } else {
        reject(new Error(`음성 합성 오류: ${e.error}`));
      }
    };

    window.speechSynthesis.speak(utterance);
  });
}

/** TTS 재생을 일시정지한다. */
export function pauseTts(): void {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.pause();
  }
}

/** TTS 재생을 재개한다. */
export function resumeTts(): void {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.resume();
  }
}

/** TTS 재생을 중지한다. */
export function cancelTts(): void {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

/** 사용 가능한 음성 목록을 반환한다. */
export function getVoices(): SpeechSynthesisVoice[] {
  if (!("speechSynthesis" in window)) return [];
  return window.speechSynthesis.getVoices();
}
