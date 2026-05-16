import Link from "next/link";
import { Camera, Sparkles } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";

export default function HomePage() {
  return (
    <>
      <AppHeader />
      <main className="mx-auto grid min-h-[calc(100vh-73px)] max-w-7xl items-center gap-10 px-4 py-10 md:grid-cols-[1fr_0.9fr] md:px-8">
        <section>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-rose/20 bg-white/70 px-3 py-2 text-sm font-black text-[#8d455d]">
            <Sparkles size={16} />
            AI 퍼스널 무드 컬러
          </div>
          <h1 className="max-w-4xl text-6xl font-black leading-none md:text-8xl">내 얼굴에서 찾는 오늘의 무드 컬러</h1>
          <p className="mt-7 max-w-2xl text-xl font-bold leading-9 text-muted">
            웹캠으로 촬영하면 컬러 드레이핑 과정을 거쳐 나에게 어울리는 팔레트와 립, 옷, 선물 추천까지 보여줘요.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/camera" className="inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-5 py-4 font-black text-white shadow-lg transition hover:-translate-y-0.5">
              <Camera size={20} />
              컬러 진단 시작하기
            </Link>
            <Link href="/result/demo" className="inline-flex items-center justify-center rounded-lg border border-ink/10 bg-white/70 px-5 py-4 font-black transition hover:-translate-y-0.5">
              결과 예시 보기
            </Link>
          </div>
        </section>

        <section className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
          <div className="grid gap-3">
            {[
              ["01", "웹캠 촬영", "얼굴 가이드에 맞춰 자연광에서 촬영합니다."],
              ["02", "컬러 드레이핑", "팔레트가 시계방향으로 돌아가며 톤 반응을 비교합니다."],
              ["03", "AI 리포트", "결과 카드, Figma 팔레트, 추천 아이템을 보여줍니다."]
            ].map(([step, title, body]) => (
              <article className="grid grid-cols-[48px_1fr] gap-4 rounded-lg bg-[#fbfaf9] p-5" key={step}>
                <span className="grid h-12 w-12 place-items-center rounded-lg bg-ink font-black text-white">{step}</span>
                <div>
                  <b className="mb-1 block">{title}</b>
                  <span className="leading-7 text-muted">{body}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
