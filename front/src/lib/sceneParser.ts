import type { Scene } from "@/types/video";
import { SCENE_SEPARATOR } from "@/constants/video";

/**
 * 마크다운을 HTML로 변환한다. (간단한 변환기)
 * 추후 전용 라이브러리로 교체 가능.
 */
function markdownToHtml(md: string): string {
  let html = md
    // 헤더
    .replace(/^### (.+)$/gm, "<h3>$1</h3>")
    .replace(/^## (.+)$/gm, "<h2>$1</h2>")
    .replace(/^# (.+)$/gm, "<h1>$1</h1>")
    // 볼드, 이탤릭
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    // 인라인 코드
    .replace(/`(.+?)`/g, "<code>$1</code>")
    // 리스트
    .replace(/^- (.+)$/gm, "<li>$1</li>")
    // 빈 줄을 <br>로
    .replace(/\n\n/g, "<br><br>")
    .replace(/\n/g, "<br>");

  // li를 ul로 감싸기
  html = html.replace(/((<li>.*?<\/li>(<br>)?)+)/g, "<ul>$1</ul>");
  html = html.replace(/<ul>(.*?)<\/ul>/g, (_, inner: string) => {
    return "<ul>" + inner.replace(/<br>/g, "") + "</ul>";
  });

  return html;
}

/**
 * HTML에서 플레인 텍스트를 추출한다. (TTS용)
 */
function htmlToPlainText(html: string): string {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * 마크다운 텍스트를 씬 배열로 파싱한다.
 * `---`를 구분자로 사용한다.
 */
export function parseScenes(markdown: string): Scene[] {
  const rawScenes = markdown
    .split(new RegExp(`^${SCENE_SEPARATOR}$`, "m"))
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  return rawScenes.map((md) => {
    const html = markdownToHtml(md);
    const plainText = htmlToPlainText(html);
    return { markdown: md, html, plainText };
  });
}
