import VideoGenerator from "@/components/video/VideoGenerator";

export default function Home() {
  return (
    <div className="flex min-h-screen items-start justify-center bg-background py-16 font-sans">
      <main className="flex w-full max-w-2xl flex-col gap-8 px-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">Text → Video</h1>
          <p className="text-base text-muted-foreground">
            마크다운을 입력하고 TTS로 재생합니다. --- 로 씬을 나눌 수 있습니다.
          </p>
        </div>
        <VideoGenerator />
      </main>
    </div>
  );
}
