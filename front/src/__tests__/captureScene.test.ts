import { describe, expect, it, vi } from "vitest";
import { downloadBlob } from "@/lib/captureScene";

describe("downloadBlob", () => {
  it("Blob을 파일로 다운로드한다", () => {
    const mockClick = vi.fn();
    const mockCreateElement = vi.spyOn(document, "createElement");
    const mockAnchor = {
      href: "",
      download: "",
      click: mockClick,
    } as unknown as HTMLAnchorElement;
    mockCreateElement.mockReturnValue(mockAnchor);

    const mockUrl = "blob:http://localhost/test";
    const mockCreateObjectURL = vi.fn().mockReturnValue(mockUrl);
    const mockRevokeObjectURL = vi.fn();
    globalThis.URL.createObjectURL = mockCreateObjectURL;
    globalThis.URL.revokeObjectURL = mockRevokeObjectURL;

    const blob = new Blob(["test"], { type: "image/png" });
    downloadBlob(blob, "scene-1.png");

    expect(mockCreateObjectURL).toHaveBeenCalledWith(blob);
    expect(mockAnchor.href).toBe(mockUrl);
    expect(mockAnchor.download).toBe("scene-1.png");
    expect(mockClick).toHaveBeenCalled();
    expect(mockRevokeObjectURL).toHaveBeenCalledWith(mockUrl);

    mockCreateElement.mockRestore();
  });
});
