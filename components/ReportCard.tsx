import { AnalysisResult } from "@/lib/color-types";

export function ReportCard({ result }: { result: AnalysisResult }) {
  const photoColor = result.palette[0]?.hex ?? "#d9b5c7";
  const portraitImage = result.portraitUrl ?? result.capturedImage;

  return (
    <article className="overflow-hidden rounded-lg border border-ink/10 bg-white shadow-soft">
      <div className="grid gap-6 bg-[linear-gradient(130deg,rgba(255,239,242,0.92),rgba(229,238,255,0.86)),linear-gradient(35deg,rgba(242,213,107,0.36),rgba(143,185,168,0.28))] p-5 md:grid-cols-[0.92fr_1.08fr] md:p-7">
        <div className="relative min-h-[430px] overflow-hidden rounded-lg shadow-[inset_0_0_0_1px_rgba(32,27,32,0.08),0_18px_34px_rgba(85,66,80,0.12)]" style={{ background: `linear-gradient(180deg, ${photoColor} 0 64%, #f9f3f5 64% 100%)` }}>
          {portraitImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={portraitImage} alt="퍼스널컬러 배경 증명사진" className={`h-full w-full object-cover ${result.portraitUrl ? "" : "opacity-90 mix-blend-luminosity"}`} />
          ) : (
            <div className="absolute left-1/2 bottom-14 aspect-[0.74] w-[min(72%,230px)] -translate-x-1/2" aria-hidden="true">
              <span className="absolute left-1/2 top-[-5%] h-[45%] w-[54%] -translate-x-1/2 rounded-[50%_50%_42%_42%] bg-[#3a2a33] [clip-path:polygon(0_0,100%_0,90%_72%,60%_56%,48%_88%,24%_60%,8%_74%)]" />
              <span className="absolute left-1/2 top-[38%] h-[24%] w-[22%] -translate-x-1/2 rounded-full bg-[#d39f8d]" />
              <span className="absolute bottom-0 left-1/2 h-[47%] w-[86%] -translate-x-1/2 rounded-[48%_48%_8px_8px] bg-[linear-gradient(90deg,rgba(255,255,255,0.78),rgba(241,244,250,0.94))]" />
              <span className="absolute left-1/2 top-0 aspect-square w-[44%] -translate-x-1/2 rounded-full bg-[#d9a897] shadow-lg" />
            </div>
          )}
          <div className="absolute bottom-4 left-4 right-4 flex justify-between gap-3 text-[11px] font-black text-ink/60">
            <span>AI PORTRAIT</span>
            <span>ROSE BACKDROP</span>
          </div>
        </div>

        <div className="flex min-w-0 flex-col">
          <div className="flex justify-between gap-4 text-xs font-black text-[#6c5260]">
            <span>MOODTONE REPORT</span>
            <span>{result.typeId.toUpperCase().replace("-", " ")}</span>
          </div>
          <div className="mt-auto">
            <strong className="block text-5xl font-black leading-none md:text-6xl">{result.title}</strong>
            <span className="mt-4 block text-lg font-extrabold text-[#6f5260]">투명한 로즈와 라벤더가 살아나는 무드</span>
            <div className="mt-7 grid grid-cols-5 gap-2">
              {result.palette.map((token) => (
                <span className="h-14 rounded-lg shadow-[inset_0_0_0_1px_rgba(32,27,32,0.08)]" key={token.hex} style={{ background: token.hex }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
