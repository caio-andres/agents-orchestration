import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
});

const body = IBM_Plex_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Agentes & Orquestração",
  description: "Um guia visual e interativo sobre agentes de IA e orquestração.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-atmosphere">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <footer className="border-t border-[color:rgba(245,240,230,0.12)]">
          <div className="mx-auto w-full max-w-6xl px-6 py-8 text-xs text-[color:rgba(245,240,230,0.6)]">
            Feito para explicar conceitos, não para executar modelos reais.
          </div>
        </footer>
      </body>
    </html>
  );
}
