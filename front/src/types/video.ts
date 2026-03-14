/** 씬 하나의 정의 */
export interface Scene {
  /** 원본 마크다운 텍스트 */
  markdown: string;
  /** HTML로 변환된 내용 */
  html: string;
  /** TTS로 읽을 플레인 텍스트 */
  plainText: string;
}

/** TTS 설정 */
export interface TtsConfig {
  /** 음성 속도 (0.1 ~ 10, 기본 1) */
  rate: number;
  /** 음성 높이 (0 ~ 2, 기본 1) */
  pitch: number;
  /** 음성 언어 (기본 "ko-KR") */
  lang: string;
}

/** 재생 상태 - discriminated union */
export type PlaybackStatus =
  | { state: "idle" }
  | { state: "playing"; currentSceneIndex: number }
  | { state: "paused"; currentSceneIndex: number }
  | { state: "finished" };
