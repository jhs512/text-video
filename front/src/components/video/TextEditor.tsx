"use client";

import { TEXT_MAX_LENGTH } from "@/constants/video";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface TextEditorProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export default function TextEditor({
  value,
  onChange,
  disabled = false,
}: TextEditorProps) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor="text-input">마크다운 입력</Label>
      <Textarea
        id="text-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        maxLength={TEXT_MAX_LENGTH}
        placeholder={`# 첫 번째 씬\n\n안녕하세요!\n\n---\n\n# 두 번째 씬\n\n반갑습니다!`}
        className="h-64 resize-none font-mono text-sm"
      />
      <p className="text-right text-sm text-muted-foreground">
        <span data-testid="char-count">{value.length}</span> / {TEXT_MAX_LENGTH}
      </p>
    </div>
  );
}
