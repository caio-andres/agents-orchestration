import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Nav } from "@/components/Nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[color:rgba(245,240,230,0.12)] bg-[color:rgba(11,14,20,0.72)] backdrop-blur">
      <div className="mx-auto w-full max-w-6xl px-6 py-4 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="relative grid place-items-center w-9 h-9 rounded-xl border border-[color:rgba(245,240,230,0.22)] bg-[color:rgba(245,240,230,0.06)]">
            <Sparkles className="w-4 h-4 text-[color:var(--amber)]" />
          </span>
          <div className="leading-none">
            <div className="font-display text-lg tracking-tight text-[color:var(--paper)]">
              Agentes & Orquestração
            </div>
            <div className="text-xs text-[color:rgba(245,240,230,0.64)] tracking-wide">
              guia visual + playground
            </div>
          </div>
        </Link>
        <Nav />
      </div>
    </header>
  );
}

