"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Download, Gift, Share2 } from "lucide-react";
import { AnalysisResult } from "@/lib/color-types";
import { FigmaPaletteBoard } from "@/components/FigmaPaletteBoard";
import { ReportCard } from "@/components/ReportCard";

export function ResultPage({ result }: { result: AnalysisResult }) {
  const [toast, setToast] = useState("");
  const paletteText = useMemo(() => result.palette.map((item) => item.koreanName).join(" · "), [result.palette]);

  function showToast(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  }

  async function share() {
    const text = `나는 ${result.title} 타입! ${paletteText} 컬러가 잘 어울린대.`;
    if (navigator.share) {
      await navigator.share({ title: "무드톤 결과", text, url: location.href });
      return;
    }
    await navigator.clipboard.writeText(`${text} ${location.href}`);
    showToast("공유 문구와 링크를 복사했어요.");
  }

  function saveCard() {
    showToast("다음 단계에서 결과 카드 PNG 저장을 연결할게요.");
  }

  return (
    <main>
      <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 md:grid-cols-[1.05fr_0.95fr] md:px-8 md:py-20">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-rose/20 bg-white/70 px-3 py-2 text-sm font-black text-[#8d455d]">
            <span className="h-2 w-2 rounded-full bg-[#62ad83]" />
            촬영 환경 기준 {Math.round(result.confidence * 100)}% 매칭
          </div>
          <h1 className="text-6xl font-black leading-none md:text-8xl">{result.title}</h1>
          <p className="mt-7 max-w-2xl text-xl font-extrabold leading-8 text-[#4c4048] md:text-3xl md:leading-10">{result.subtitle}</p>
          <p className="mt-6 max-w-2xl leading-8 text-muted">{result.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-5 py-3 font-black text-white shadow-lg transition hover:-translate-y-0.5" type="button" onClick={saveCard}>
              <Download size={18} />
              내 팔레트 저장하기
            </button>
            <button className="inline-flex items-center justify-center gap-2 rounded-lg border border-ink/10 bg-white/70 px-5 py-3 font-black transition hover:-translate-y-0.5" type="button" onClick={share}>
              <Share2 size={18} />
              친구에게 공유하기
            </button>
          </div>
        </div>
        <div className="relative">
          <ReportCard result={result} />
          <div className="mt-4 rounded-lg border border-ink/10 bg-white/90 p-4 shadow-soft md:absolute md:-right-5 md:bottom-8 md:mt-0 md:w-48">
            <b className="mb-1 block text-sm">다음 확장</b>
            <span className="text-sm leading-6 text-muted">얼굴을 새로 만들지 않고, 촬영한 원본 사진을 그대로 결과 카드에 사용합니다.</span>
          </div>
        </div>
      </section>

      <FigmaPaletteBoard result={result} />

      <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-3xl font-black leading-tight md:text-5xl">왜 이 결과가 나왔나요?</h2>
          <p className="max-w-lg leading-7 text-muted">전문 용어를 길게 설명하기보다, 다음 구매에서 바로 떠올릴 수 있는 기준으로 보여주는 영역입니다.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-[0.92fr_1.08fr]">
          <div className="rounded-lg border border-ink/10 bg-white p-7 shadow-lg">
            <h3 className="mb-5 text-2xl font-black">오늘의 톤 스코어</h3>
            {[
              ["쿨 베이스", result.scores.cool],
              ["부드러운 명도", result.scores.bright],
              ["은은한 채도", result.scores.muted],
              ["낮은 대비감", 100 - result.scores.contrast]
            ].map(([label, score]) => (
              <div className="mb-5" key={label}>
                <div className="mb-2 flex justify-between text-sm font-black">
                  <span>{label}</span>
                  <span>{score}</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-[#eee8e7]">
                  <div className="h-full rounded-full bg-gradient-to-r from-rose to-blue" style={{ width: `${score}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="grid gap-3">
            {result.observations.map((observation, index) => (
              <article className="grid grid-cols-[46px_1fr] gap-4 rounded-lg border border-ink/10 bg-white/80 p-5" key={observation}>
                <div className="grid h-12 w-12 place-items-center rounded-lg bg-[#f5eeef] font-black text-plum">{String(index + 1).padStart(2, "0")}</div>
                <div>
                  <b className="mb-1 block">{observation}</b>
                  <span className="leading-7 text-muted">추천 컬러를 얼굴 가까이에 두면 인상이 더 맑고 차분하게 정돈됩니다.</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white/60">
        <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
          <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="text-3xl font-black leading-tight md:text-5xl">바로 써먹는 추천</h2>
            <p className="max-w-lg leading-7 text-muted">립, 옷, 선물 선택으로 자연스럽게 이어지도록 행동 중심으로 구성합니다.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <RecommendationCard title="립 컬러" items={result.recommendations.lips} colors={["#b95e76", "#c87991", "#9f4d6b"]} body="오렌지 코랄보다 푸른빛이 살짝 도는 로즈 계열이 얼굴을 더 맑게 보여줘요." />
            <RecommendationCard title="옷 컬러" items={result.recommendations.outfits} colors={["#c8d9f2", "#d8dce3", "#b7a8cf"]} body="얼굴 가까이에 밝고 차가운 색을 두면 전체 인상이 차분하고 깨끗하게 정돈됩니다." />
            <RecommendationCard title="주의 컬러" items={result.recommendations.avoid} colors={["#b28b28", "#69754a", "#b45b37"]} body="넓은 면적으로 쓰면 피부가 어둡거나 피곤해 보일 수 있어요. 작은 포인트로만 추천해요." />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <div className="grid gap-4 md:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-lg bg-ink p-8 text-white">
            <h2 className="text-3xl font-black leading-tight md:text-5xl">이 결과는 선물 추천으로 이어질 수 있어요</h2>
            <p className="mt-5 max-w-xl leading-8 text-white/75">친구가 내 결과 링크를 받으면 어울리는 립, 니트, 액세서리를 바로 고를 수 있습니다.</p>
            <button className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 font-black text-ink" type="button" onClick={() => showToast("커머스 확장 영역: 립, 옷, 선물 추천으로 연결됩니다.")}>
              <Gift size={18} />
              이 톤에 맞는 선물 보기
            </button>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {["립 선물", "옷 선물", "액세서리", "친구 케미"].map((title) => (
              <article className="rounded-lg border border-ink/10 bg-white p-5" key={title}>
                <b className="mb-2 block">{title}</b>
                <span className="leading-7 text-muted">팔레트 태그를 기반으로 가격대별 추천을 연결합니다.</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className={`fixed bottom-5 left-1/2 z-30 w-[min(420px,calc(100vw-32px))] -translate-x-1/2 rounded-lg bg-ink/95 px-4 py-3 text-center text-white shadow-xl transition ${toast ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`} role="status">
        {toast}
      </div>
    </main>
  );
}

function RecommendationCard({ title, items, colors, body }: { title: string; items: string[]; colors: string[]; body: string }) {
  return (
    <article className="min-h-56 rounded-lg border border-ink/10 bg-white p-6 shadow-lg">
      <b className="mb-1 block">{title}</b>
      <span className="text-sm leading-6 text-muted">{items.join(", ")}</span>
      <div className="my-5 flex gap-2">
        {colors.map((color) => (
          <i className="h-9 w-9 rounded-full shadow-[inset_0_0_0_1px_rgba(32,27,32,0.08)]" key={color} style={{ background: color }} />
        ))}
      </div>
      <p className="m-0 leading-7 text-[#4f454b]">{body}</p>
    </article>
  );
}
