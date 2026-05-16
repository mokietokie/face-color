"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Camera, ImagePlus, RefreshCw } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { measureImageQuality } from "@/lib/image-quality";
import { saveCapturedImage, savePortraitOptIn } from "@/lib/session";

export default function CameraPage() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [error, setError] = useState("");
  const [warning, setWarning] = useState("");
  const [isReady, setIsReady] = useState(false);
  const [portraitOptIn, setPortraitOptIn] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: "user",
            width: { ideal: 1280 },
            height: { ideal: 720 }
          },
          audio: false
        });
        if (!mounted) return;
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
          setIsReady(true);
        }
      } catch {
        setError("웹캠 권한을 열 수 없어요. 브라우저 권한을 확인해 주세요.");
      }
    }

    startCamera();
    return () => {
      mounted = false;
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  function capture() {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.translate(canvas.width, 0);
    context.scale(-1, 1);
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    context.setTransform(1, 0, 0, 1, 0, 0);

    const quality = measureImageQuality(canvas);
    setWarning(quality.warning ?? "");
    const image = canvas.toDataURL("image/jpeg", 0.86);
    saveCapturedImage(image);
    savePortraitOptIn(portraitOptIn);
    router.push("/analyzing");
  }

  return (
    <>
      <AppHeader />
      <main className="mx-auto grid max-w-7xl gap-8 px-4 py-8 md:grid-cols-[1fr_380px] md:px-8">
        <section className="relative overflow-hidden rounded-lg border border-ink/10 bg-ink shadow-soft">
          <video ref={videoRef} playsInline muted className="aspect-[4/5] h-full min-h-[560px] w-full scale-x-[-1] object-cover md:aspect-video" />
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-[49%] h-[82%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border-2 border-white/85 shadow-[0_0_0_999px_rgba(0,0,0,0.18)] md:top-[48%] md:h-[70%] md:w-[58%]" />
            <div className="absolute left-1/2 top-[66%] h-[24%] w-[86%] -translate-x-1/2 rounded-t-[52%] border-t-2 border-white/85 md:top-[68%] md:w-[76%]" />
            <div className="absolute left-1/2 top-[75%] h-[18%] w-[72%] -translate-x-1/2 rounded-t-[48%] border-x-2 border-white/55 md:top-[76%] md:w-[62%]" />
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-ink/70 px-3 py-1.5 text-xs font-black text-white/90 backdrop-blur">
              얼굴과 어깨선을 함께 맞춰주세요
            </div>
          </div>
          <div className="absolute left-4 right-4 top-4 rounded-lg bg-white/80 p-3 backdrop-blur md:right-auto md:w-[440px]">
            <b className="block">얼굴과 어깨가 가이드 안에 들어오게 맞춰주세요</b>
            <span className="mt-1 block text-sm leading-6 text-muted">결과 카드에 원본을 넣기 위해 목선, 어깨선, 상의 윗부분까지 보이게 촬영하면 좋아요.</span>
          </div>
        </section>

        <aside className="rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
          <h1 className="text-3xl font-black">촬영 준비</h1>
          <div className="mt-6 grid gap-3">
            {["얼굴이 그림자에 가려지지 않게 해주세요.", "목선과 어깨선이 프레임 안에 들어오면 증명사진 결과가 더 자연스러워요.", "사진은 기본 저장하지 않고 분석에만 사용합니다."].map((item) => (
              <div className="rounded-lg bg-[#fbfaf9] p-4 leading-7 text-muted" key={item}>{item}</div>
            ))}
          </div>
          <label className="mt-5 grid cursor-pointer grid-cols-[44px_1fr_auto] items-center gap-4 rounded-lg border border-ink/10 bg-[#fbfaf9] p-4 transition hover:bg-white">
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-ink text-white">
              <ImagePlus size={20} />
            </span>
            <span>
              <b className="block">원본 사진을 결과 카드에 넣기</b>
              <span className="mt-1 block text-sm leading-6 text-muted">선택해도 얼굴은 생성/보정하지 않고 촬영 원본 그대로 사용해요.</span>
            </span>
            <input
              checked={portraitOptIn}
              className="h-5 w-5 accent-ink"
              onChange={(event) => setPortraitOptIn(event.target.checked)}
              type="checkbox"
            />
          </label>
          {warning ? <p className="mt-5 rounded-lg bg-[#fff7e7] p-4 text-sm font-bold leading-6 text-[#7b5b21]">{warning}</p> : null}
          {error ? <p className="mt-5 rounded-lg bg-[#fff0f0] p-4 text-sm font-bold leading-6 text-[#8c3030]">{error}</p> : null}
          <div className="mt-7 grid gap-3">
            <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-5 py-4 font-black text-white disabled:cursor-not-allowed disabled:opacity-40" type="button" disabled={!isReady} onClick={capture}>
              <Camera size={19} />
              촬영하고 진단하기
            </button>
            <button className="inline-flex items-center justify-center gap-2 rounded-lg border border-ink/10 bg-white px-5 py-4 font-black" type="button" onClick={() => location.reload()}>
              <RefreshCw size={18} />
              카메라 다시 연결
            </button>
          </div>
        </aside>
        <canvas ref={canvasRef} className="hidden" />
      </main>
    </>
  );
}
