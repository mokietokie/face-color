"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { AppHeader } from "@/components/AppHeader";
import { analysisStages, createMockResult, portraitRenderStages } from "@/lib/color-types";
import { getCapturedImage, getPortraitOptIn, saveAnalysisResult } from "@/lib/session";

const orbitColors = ["#D9B5C7", "#C8D9F2", "#B7A8CF", "#E8D9DF", "#AEB8C8"];
const orbitLabels = ["Rose", "Blue", "Lavender", "Milk", "Charcoal"];

export default function AnalyzingPage() {
  const router = useRouter();
  const [capturedImage, setCapturedImage] = useState<string>();
  const [stageIndex, setStageIndex] = useState(0);
  const [portraitOptIn, setPortraitOptIn] = useState(false);
  const stages = portraitOptIn ? portraitRenderStages : analysisStages;
  const activeColor = orbitColors[stageIndex % orbitColors.length];

  const positions = useMemo(
    () =>
      orbitColors.map((_, index) => {
        const angle = -90 + index * 72;
        return {
          x: Math.cos((angle * Math.PI) / 180) * 170,
          y: Math.sin((angle * Math.PI) / 180) * 170
        };
      }),
    []
  );

  useEffect(() => {
    const image = getCapturedImage();
    const shouldRenderPortrait = getPortraitOptIn();
    setCapturedImage(image);
    setPortraitOptIn(shouldRenderPortrait);

    const stageTimer = window.setInterval(() => {
      setStageIndex((value) => Math.min(value + 1, (shouldRenderPortrait ? portraitRenderStages : analysisStages).length - 1));
    }, 850);

    const runAnalysis = async () => {
      const startedAt = Date.now();
      let result = createMockResult(image);

      try {
        const response = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image, clientHints: { source: "webcam" } })
        });
        if (response.ok) {
          result = await response.json();
        }
      } catch {
        result = createMockResult(image);
      }

      if (shouldRenderPortrait && image) {
        try {
          const portraitResponse = await fetch("/api/render-portrait", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              image,
              typeId: result.typeId,
              title: result.title,
              backgroundColor: result.palette[0]?.hex
            })
          });

          if (portraitResponse.ok) {
            const portrait = await portraitResponse.json();
            if (portrait.portraitUrl) {
              result = {
                ...result,
                portraitUrl: portrait.portraitUrl
              };
            }
          }
        } catch {
          result = {
            ...result,
            qualityWarnings: [...result.qualityWarnings, "원본 촬영 이미지를 그대로 사용했어요."]
          };
        }
      }

      const elapsed = Date.now() - startedAt;
      const remaining = Math.max((shouldRenderPortrait ? 6800 : 4200) - elapsed, 0);
      window.setTimeout(() => {
        saveAnalysisResult(result);
        router.push(`/result/${result.analysisId}`);
      }, remaining);
    };

    runAnalysis();
    return () => window.clearInterval(stageTimer);
  }, [router]);

  return (
    <>
      <AppHeader />
      <main className="relative min-h-[calc(100vh-73px)] overflow-hidden px-4 py-8 md:px-8" style={{ background: `linear-gradient(180deg, ${activeColor}22, rgba(255,250,247,0.96))` }}>
        <section className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-[1fr_420px]">
          <div className="relative mx-auto grid h-[620px] w-full max-w-[620px] place-items-center">
            <div className="absolute h-[430px] w-[430px] rounded-full border border-ink/10 bg-white/30 backdrop-blur-sm" />
            {orbitColors.map((color, index) => {
              const isActive = index === stageIndex % orbitColors.length;
              return (
                <motion.div
                  animate={{ x: positions[index].x, y: positions[index].y, scale: isActive ? 1.22 : 1, opacity: isActive ? 1 : 0.55 }}
                  className="absolute grid h-24 w-24 place-items-center rounded-full border border-white/80 text-xs font-black text-ink/70 shadow-xl"
                  initial={false}
                  key={color}
                  style={{ background: color }}
                  transition={{ type: "spring", stiffness: 180, damping: 24 }}
                >
                  {orbitLabels[index]}
                </motion.div>
              );
            })}
            <div className="relative z-10 h-[360px] w-[280px] overflow-hidden rounded-lg border border-ink/10 bg-white shadow-soft">
              {capturedImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={capturedImage} alt="촬영된 얼굴" className="h-full w-full object-cover" />
              ) : (
                <div className="grid h-full place-items-center bg-[#f7eef2] text-center font-black text-muted">촬영 이미지<br />미리보기</div>
              )}
            </div>
          </div>

          <aside className="rounded-lg border border-ink/10 bg-white/85 p-7 shadow-soft backdrop-blur">
            <div className="mb-6 inline-flex rounded-full bg-ink px-3 py-1.5 text-xs font-black text-white">COLOR DRAPING</div>
            <h1 className="text-4xl font-black leading-tight">팔레트를 하나씩 대보는 중이에요</h1>
            <p className="mt-4 leading-7 text-muted">
              실제 퍼스널컬러 상담처럼 색을 바꿔가며 밝기, 온도감, 채도 반응을 비교하고 있어요.
              {portraitOptIn ? " 선택한 원본 사진도 결과 카드에 그대로 배치합니다." : ""}
            </p>

            <div className="mt-8 grid gap-3">
              {stages.map((stage, index) => {
                const done = index < stageIndex;
                const active = index === stageIndex;
                return (
                  <div className={`grid grid-cols-[34px_1fr] gap-3 rounded-lg p-3 ${active ? "bg-ink text-white" : "bg-[#fbfaf9] text-ink"}`} key={stage}>
                    <span className={`grid h-8 w-8 place-items-center rounded-lg text-xs font-black ${done ? "bg-[#62ad83] text-white" : active ? "bg-white text-ink" : "bg-white text-muted"}`}>
                      {done ? "✓" : index + 1}
                    </span>
                    <span className={`self-center text-sm font-extrabold ${active ? "text-white" : "text-muted"}`}>{stage}</span>
                  </div>
                );
              })}
            </div>
          </aside>
        </section>
      </main>
    </>
  );
}
