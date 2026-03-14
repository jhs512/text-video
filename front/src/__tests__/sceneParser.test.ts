import { describe, expect, it } from "vitest";
import { parseScenes } from "@/lib/sceneParser";

describe("씬 파서 (parseScenes)", () => {
  it("단일 씬을 파싱한다", () => {
    const scenes = parseScenes("# 안녕하세요");

    expect(scenes).toHaveLength(1);
    expect(scenes[0].markdown).toBe("# 안녕하세요");
    expect(scenes[0].html).toContain("<h1>");
    expect(scenes[0].plainText).toBe("안녕하세요");
  });

  it("---로 구분된 여러 씬을 파싱한다", () => {
    const input = "# 씬 1\n\n첫 번째\n\n---\n\n# 씬 2\n\n두 번째";
    const scenes = parseScenes(input);

    expect(scenes).toHaveLength(2);
    expect(scenes[0].plainText).toContain("씬 1");
    expect(scenes[1].plainText).toContain("씬 2");
  });

  it("빈 씬은 무시한다", () => {
    const input = "# 씬 1\n\n---\n\n---\n\n# 씬 2";
    const scenes = parseScenes(input);

    expect(scenes).toHaveLength(2);
  });

  it("빈 텍스트는 빈 배열을 반환한다", () => {
    expect(parseScenes("")).toHaveLength(0);
    expect(parseScenes("   ")).toHaveLength(0);
  });

  it("볼드 텍스트를 변환한다", () => {
    const scenes = parseScenes("**굵은 글씨**");

    expect(scenes[0].html).toContain("<strong>굵은 글씨</strong>");
    expect(scenes[0].plainText).toBe("굵은 글씨");
  });

  it("이탤릭 텍스트를 변환한다", () => {
    const scenes = parseScenes("*기울임*");

    expect(scenes[0].html).toContain("<em>기울임</em>");
  });

  it("리스트를 변환한다", () => {
    const scenes = parseScenes("- 항목 1\n- 항목 2");

    expect(scenes[0].html).toContain("<ul>");
    expect(scenes[0].html).toContain("<li>항목 1</li>");
    expect(scenes[0].html).toContain("<li>항목 2</li>");
  });

  it("인라인 코드를 변환한다", () => {
    const scenes = parseScenes("`코드`");

    expect(scenes[0].html).toContain("<code>코드</code>");
  });

  it("플레인 텍스트에서 HTML 태그를 제거한다", () => {
    const scenes = parseScenes("# 제목\n\n**굵은** 텍스트");

    expect(scenes[0].plainText).not.toContain("<");
    expect(scenes[0].plainText).toContain("제목");
    expect(scenes[0].plainText).toContain("굵은");
  });
});
