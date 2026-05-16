import { AnalysisResult } from "@/lib/color-types";

export function FigmaPaletteBoard({ result }: { result: AnalysisResult }) {
  return (
    <section className="border-t border-line bg-white/60">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-3xl font-black leading-tight md:text-5xl">당신의 베스트 팔레트</h2>
          <p className="max-w-lg leading-7 text-muted">얼굴 가까이에 왔을 때 피부가 맑아 보이는 색을 먼저 보여주고, 구매나 선물 선택에 바로 쓸 수 있는 이름으로 정리했어요.</p>
        </div>

        <div className="overflow-hidden rounded-lg border border-ink/10 bg-white shadow-soft">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 bg-[#fbfaf9] px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="flex gap-2" aria-hidden="true">
                <i className="h-2.5 w-2.5 rounded-full bg-[#ff6b6b]" />
                <i className="h-2.5 w-2.5 rounded-full bg-[#ffd166]" />
                <i className="h-2.5 w-2.5 rounded-full bg-[#62ad83]" />
              </span>
              <b className="text-sm text-[#4d4349]">{result.title} / Personal Palette</b>
            </div>
            <span className="rounded-full border border-ink/10 bg-white px-3 py-1.5 text-xs font-extrabold text-muted">5 color tokens</span>
          </div>

          <div className="grid md:grid-cols-5">
            {result.palette.map((token) => (
              <div className="flex min-h-28 items-end border-t border-white/70 p-4 md:min-h-44 md:border-l md:border-t-0" key={token.hex} style={{ background: token.hex }}>
                <div>
                  <b className="block text-sm font-extrabold text-ink/75">{token.name}</b>
                  <span className="mt-1 block text-xs font-extrabold text-ink/60">{token.hex}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid border-t border-ink/10 md:grid-cols-5">
            {result.palette.map((token) => (
              <article className="relative min-h-40 border-b border-ink/10 p-4 md:border-b-0 md:border-r" key={token.role}>
                <span className="absolute left-4 top-4 h-11 w-11 rounded-lg shadow-[inset_0_0_0_1px_rgba(32,27,32,0.08)]" style={{ background: token.hex }} />
                <span className="mt-14 inline-flex rounded-full bg-ink/5 px-2.5 py-1 text-[11px] font-black text-[#4e4249]">{token.role}</span>
                <b className="mt-4 block text-base">{token.koreanName}</b>
                <span className="mt-2 block text-sm leading-6 text-muted">{token.description}</span>
              </article>
            ))}
          </div>

          <div className="grid gap-3 border-t border-ink/10 bg-[#fbfaf9] p-4 leading-7 text-muted md:grid-cols-[42px_1fr_auto] md:items-center">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-ink font-black text-white">+</span>
            <span>컬러 토큰마다 립, 상의, 액세서리, 선물 태그를 붙여두면 상품 추천 카드로 바로 확장할 수 있어요.</span>
            <span className="text-sm font-black text-ink">추천 상품 연결</span>
          </div>
        </div>
      </div>
    </section>
  );
}
