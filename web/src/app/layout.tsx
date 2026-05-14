import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Mono, Spline_Sans } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
});

const body = Spline_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const mono = IBM_Plex_Mono({
  variable: "--font-code",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Agentes de IA & Orquestração",
  description:
    "Um guia visual e prático sobre agentes de IA, padrões de orquestração e como projetar sistemas confiáveis.",
  openGraph: {
    title: "Agentes de IA & Orquestração",
    description:
      "Entenda agentes, ferramentas, memória, avaliação e padrões de orquestração com exemplos práticos.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${display.variable} ${body.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--fg)]">
        {children}
      </body>
    </html>
  );
}
