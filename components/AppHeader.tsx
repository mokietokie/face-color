import Link from "next/link";
import { Camera } from "lucide-react";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-ink/10 bg-paper/80 px-4 py-4 backdrop-blur-xl md:px-8">
      <Link href="/" className="flex items-center gap-3 font-extrabold">
        <span className="h-8 w-8 rounded-lg bg-[linear-gradient(135deg,#c95f7d,transparent_45%),linear-gradient(45deg,#6a8fbd,#f2d56b)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.6)]" />
        <span>무드톤</span>
      </Link>
      <nav className="flex items-center gap-2">
        <Link
          href="/camera"
          className="hidden items-center gap-2 rounded-lg border border-ink/10 bg-white/70 px-4 py-3 text-sm font-extrabold transition hover:-translate-y-0.5 md:inline-flex"
        >
          <Camera size={17} />
          다시 촬영
        </Link>
        <Link href="/camera" className="inline-grid h-11 w-11 place-items-center rounded-lg bg-ink text-white shadow-lg md:hidden" aria-label="촬영하기">
          <Camera size={20} />
        </Link>
      </nav>
    </header>
  );
}
