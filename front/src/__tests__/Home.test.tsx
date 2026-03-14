import Home from "@/app/page";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

describe("Home 페이지", () => {
  it("페이지 제목이 렌더링된다", () => {
    render(<Home />);
    expect(screen.getByText("Text → Video")).toBeInTheDocument();
  });

  it("페이지 설명이 렌더링된다", () => {
    render(<Home />);
    expect(screen.getByText(/마크다운을 입력하고/)).toBeInTheDocument();
  });

  it("마크다운 에디터가 존재한다", () => {
    render(<Home />);
    expect(screen.getByLabelText("마크다운 입력")).toBeInTheDocument();
  });

  it("글자 수가 실시간으로 표시된다", async () => {
    const user = userEvent.setup();
    render(<Home />);

    const textarea = screen.getByLabelText("마크다운 입력");
    expect(screen.getByTestId("char-count")).toHaveTextContent("0");

    await user.type(textarea, "안녕");
    expect(screen.getByTestId("char-count")).toHaveTextContent("2");
  });

  it("미리보기 영역이 존재한다", () => {
    render(<Home />);
    expect(screen.getByText("미리보기")).toBeInTheDocument();
  });

  it("텍스트 입력 전 미리보기에 플레이스홀더가 표시된다", () => {
    render(<Home />);
    expect(screen.getByTestId("preview-placeholder")).toHaveTextContent(
      "마크다운을 입력하면 미리보기가 표시됩니다."
    );
  });

  it("마크다운을 입력하면 미리보기에 실시간 반영된다", async () => {
    const user = userEvent.setup();
    render(<Home />);

    const textarea = screen.getByLabelText("마크다운 입력");
    await user.type(textarea, "테스트 영상");
    expect(screen.getByTestId("preview-content")).toBeInTheDocument();
  });

  it("재생 버튼이 존재한다", () => {
    render(<Home />);
    expect(screen.getByRole("button", { name: /재생/ })).toBeInTheDocument();
  });

  it("마크다운이 비어있으면 재생 버튼이 비활성화된다", () => {
    render(<Home />);
    expect(screen.getByRole("button", { name: /재생/ })).toBeDisabled();
  });

  it("마크다운을 입력하면 재생 버튼이 활성화된다", async () => {
    const user = userEvent.setup();
    render(<Home />);

    const textarea = screen.getByLabelText("마크다운 입력");
    await user.type(textarea, "테스트");
    expect(screen.getByRole("button", { name: /재생/ })).not.toBeDisabled();
  });

  it("이미지 내보내기 버튼이 존재한다", () => {
    render(<Home />);
    expect(
      screen.getByRole("button", { name: /이미지 저장/ })
    ).toBeInTheDocument();
  });

  it("마크다운이 비어있으면 이미지 내보내기 버튼이 비활성화된다", () => {
    render(<Home />);
    expect(screen.getByRole("button", { name: /이미지 저장/ })).toBeDisabled();
  });

  it("마크다운을 입력하면 이미지 내보내기 버튼이 활성화된다", async () => {
    const user = userEvent.setup();
    render(<Home />);

    const textarea = screen.getByLabelText("마크다운 입력");
    await user.type(textarea, "테스트");
    expect(
      screen.getByRole("button", { name: /이미지 저장/ })
    ).not.toBeDisabled();
  });

  it("---로 구분된 씬의 개수가 표시된다", async () => {
    const user = userEvent.setup();
    render(<Home />);

    const textarea = screen.getByLabelText("마크다운 입력");
    // type "씬1\n\n---\n\n씬2" → 2개 씬
    await user.type(textarea, "씬1{enter}{enter}---{enter}{enter}씬2");
    expect(screen.getByTestId("scene-counter")).toHaveTextContent("1 / 2");
  });
});
