"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { BookOpen, CheckCircle2, Circle, Search, X } from "lucide-react";
import type { Lesson, LessonBlock } from "@/content/lessons";
import type { GlossaryTerm } from "@/content/glossary";

function toneClasses(tone: "cobalt" | "amber" | "danger") {
  if (tone === "cobalt") return "border-[color:rgba(47,93,255,0.55)] bg-[color:rgba(47,93,255,0.12)]";
  if (tone === "danger") return "border-[color:rgba(255,77,109,0.55)] bg-[color:rgba(255,77,109,0.12)]";
  return "border-[color:rgba(255,183,3,0.55)] bg-[color:rgba(255,183,3,0.12)]";
}

function BlockView({ block }: { block: LessonBlock }) {
  if (block.kind === "h") {
    return <h3 className="mt-6 font-display text-xl tracking-tight">{block.text}</h3>;
  }
  if (block.kind === "p") {
    return (
      <p className="mt-3 text-sm md:text-base leading-relaxed text-[color:rgba(245,240,230,0.78)]">
        {block.text}
      </p>
    );
  }
  if (block.kind === "ul") {
    return (
      <ul className="mt-3 space-y-2 text-sm md:text-base text-[color:rgba(245,240,230,0.78)]">
        {block.items.map((it) => (
          <li key={it} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[color:var(--amber)]" />
            <span className="leading-relaxed">{it}</span>
          </li>
        ))}
      </ul>
    );
  }
  if (block.kind === "code") {
    return (
      <pre className="mt-4 overflow-auto rounded-2xl border border-[color:rgba(245,240,230,0.16)] bg-[color:rgba(0,0,0,0.25)] p-4 text-xs text-[color:rgba(245,240,230,0.85)]">
        <code>{block.code}</code>
      </pre>
    );
  }
  return (
    <div className={["mt-4 rounded-2xl border p-4", toneClasses(block.tone)].join(" ")}>
      <div className="text-xs tracking-[0.22em] uppercase text-[color:rgba(245,240,230,0.72)]">
        {block.title}
      </div>
      <div className="mt-2 text-sm leading-relaxed text-[color:rgba(245,240,230,0.8)]">
        {block.text}
      </div>
    </div>
  );
}

function QuizView({
  lessonId,
  question,
  options,
  correctIndex,
  explanation,
}: {
  lessonId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}) {
  const key = `quiz:${lessonId}`;
  const [choice, setChoice] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="mt-8 rounded-3xl border border-[color:rgba(245,240,230,0.16)] bg-[color:rgba(245,240,230,0.04)] p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs tracking-[0.22em] uppercase text-[color:rgba(245,240,230,0.58)]">
            checagem rápida
          </div>
          <div className="mt-2 font-display text-xl tracking-tight">{question}</div>
        </div>
        <button
          type="button"
          onClick={() => {
            setChoice(null);
            setSubmitted(false);
            localStorage.removeItem(key);
          }}
          className="rounded-full border border-[color:rgba(245,240,230,0.16)] bg-[color:rgba(11,14,20,0.55)] px-3 py-1.5 text-xs hover:bg-[color:rgba(245,240,230,0.06)] transition"
        >
          resetar
        </button>
      </div>
      <div className="mt-4 grid gap-2">
        {options.map((opt, idx) => {
          const selected = choice === idx;
          const correct = idx === correctIndex;
          const show = submitted;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => setChoice(idx)}
              className={[
                "text-left rounded-2xl border px-4 py-3 transition",
                selected
                  ? "border-[color:rgba(245,240,230,0.5)] bg-[color:rgba(245,240,230,0.08)]"
                  : "border-[color:rgba(245,240,230,0.16)] bg-[color:rgba(11,14,20,0.55)] hover:bg-[color:rgba(245,240,230,0.06)]",
                show && correct
                  ? "border-[color:rgba(0,200,120,0.6)]"
                  : "",
                show && selected && !correct
                  ? "border-[color:rgba(255,77,109,0.65)]"
                  : "",
              ].join(" ")}
            >
              <div className="flex items-start gap-3">
                <span className="mt-1">
                  {selected ? (
                    <CheckCircle2 className="w-4 h-4 text-[color:var(--amber)]" />
                  ) : (
                    <Circle className="w-4 h-4 opacity-50" />
                  )}
                </span>
                <span className="text-sm leading-relaxed text-[color:rgba(245,240,230,0.8)]">
                  {opt}
                </span>
              </div>
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <button
          type="button"
          disabled={choice === null}
          onClick={() => {
            if (choice === null) return;
            setSubmitted(true);
            localStorage.setItem(key, JSON.stringify({ choice, submitted: true }));
          }}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[color:rgba(245,240,230,0.22)] bg-[color:rgba(245,240,230,0.06)] px-4 py-2 text-sm disabled:opacity-40 transition hover:bg-[color:rgba(245,240,230,0.1)]"
        >
          verificar
        </button>
        {submitted ? (
          <div className="text-sm text-[color:rgba(245,240,230,0.72)]">
            {choice === correctIndex ? "Correto." : "Quase."} {explanation}
          </div>
        ) : (
          <div className="text-sm text-[color:rgba(245,240,230,0.55)]">
            Selecione uma opção.
          </div>
        )}
      </div>
    </div>
  );
}

function GlossaryPanel({
  term,
  onClose,
}: {
  term: GlossaryTerm;
  onClose: () => void;
}) {
  return (
    <div className="rounded-3xl border border-[color:rgba(245,240,230,0.16)] bg-[color:rgba(11,14,20,0.72)] p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs tracking-[0.22em] uppercase text-[color:rgba(245,240,230,0.58)]">
            glossário
          </div>
          <div className="mt-2 font-display text-xl tracking-tight">{term.term}</div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full border border-[color:rgba(245,240,230,0.16)] bg-[color:rgba(245,240,230,0.04)] p-2 hover:bg-[color:rgba(245,240,230,0.08)] transition"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-3 text-sm leading-relaxed text-[color:rgba(245,240,230,0.78)]">
        {term.meaning}
      </div>
      {term.seeAlso?.length ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {term.seeAlso.map((x) => (
            <span
              key={x}
              className="rounded-full border border-[color:rgba(245,240,230,0.14)] bg-[color:rgba(245,240,230,0.04)] px-3 py-1 text-xs text-[color:rgba(245,240,230,0.72)]"
            >
              {x}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function TrilhasClient({
  lessons,
  glossary,
}: {
  lessons: Lesson[];
  glossary: GlossaryTerm[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [filter, setFilter] = useState("");
  const [openTerm, setOpenTerm] = useState<string | null>(null);

  const lessonId = searchParams.get("l");
  const activeLesson = useMemo(() => {
    const found = lessons.find((l) => l.id === lessonId);
    return found ?? lessons[0];
  }, [lessons, lessonId]);

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return lessons;
    return lessons.filter((l) => {
      const inTitle = l.title.toLowerCase().includes(q);
      const inTerms = l.glossaryTerms.some((t) => t.toLowerCase().includes(q));
      return inTitle || inTerms;
    });
  }, [filter, lessons]);

  const term = useMemo(() => {
    if (!openTerm) return null;
    return glossary.find((t) => t.term === openTerm) ?? null;
  }, [glossary, openTerm]);

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <aside className="lg:col-span-4">
        <div className="rounded-3xl border border-[color:rgba(245,240,230,0.16)] bg-[color:rgba(11,14,20,0.58)] p-4">
          <div className="flex items-center gap-2">
            <div className="grid place-items-center w-9 h-9 rounded-2xl border border-[color:rgba(245,240,230,0.16)] bg-[color:rgba(245,240,230,0.04)]">
              <BookOpen className="w-4 h-4 text-[color:var(--amber)]" />
            </div>
            <div>
              <div className="font-display tracking-tight">Lições</div>
              <div className="text-xs text-[color:rgba(245,240,230,0.6)]">
                {lessons.length} módulos
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-2xl border border-[color:rgba(245,240,230,0.14)] bg-[color:rgba(0,0,0,0.22)] px-3 py-2">
            <Search className="w-4 h-4 opacity-70" />
            <input
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Buscar por título ou termo…"
              className="w-full bg-transparent text-sm outline-none placeholder:text-[color:rgba(245,240,230,0.45)]"
            />
          </div>

          <div className="mt-4 grid gap-2">
            {filtered.map((l) => {
              const active = l.id === activeLesson.id;
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => router.push(`/trilhas?l=${encodeURIComponent(l.id)}`)}
                  className={[
                    "text-left rounded-2xl border px-4 py-3 transition",
                    active
                      ? "border-[color:rgba(245,240,230,0.5)] bg-[color:rgba(245,240,230,0.08)]"
                      : "border-[color:rgba(245,240,230,0.14)] bg-[color:rgba(11,14,20,0.55)] hover:bg-[color:rgba(245,240,230,0.06)]",
                  ].join(" ")}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="font-display tracking-tight">{l.title}</div>
                    <div className="text-xs text-[color:rgba(245,240,230,0.55)]">
                      {l.minutes}m
                    </div>
                  </div>
                  <div className="mt-1 text-xs tracking-wide text-[color:rgba(245,240,230,0.6)]">
                    {l.level}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      <section className="lg:col-span-8">
        <div className="rounded-3xl border border-[color:rgba(245,240,230,0.16)] bg-[color:rgba(11,14,20,0.58)] p-6 md:p-8">
          <div className="flex items-start justify-between gap-6">
            <div>
              <div className="text-xs tracking-[0.22em] uppercase text-[color:rgba(245,240,230,0.58)]">
                {activeLesson.level} · {activeLesson.minutes} min
              </div>
              <h2 className="mt-3 font-display text-2xl md:text-3xl tracking-tight">
                {activeLesson.title}
              </h2>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {activeLesson.glossaryTerms.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setOpenTerm(t)}
                className="rounded-full border border-[color:rgba(245,240,230,0.14)] bg-[color:rgba(245,240,230,0.04)] px-3 py-1 text-xs text-[color:rgba(245,240,230,0.72)] hover:bg-[color:rgba(245,240,230,0.08)] transition"
              >
                {t}
              </button>
            ))}
          </div>

          <div className="mt-4">
            {activeLesson.blocks.map((b, idx) => (
              <BlockView key={`${activeLesson.id}:${idx}`} block={b} />
            ))}
          </div>

          <QuizView
            lessonId={activeLesson.id}
            question={activeLesson.quiz.question}
            options={activeLesson.quiz.options}
            correctIndex={activeLesson.quiz.correctIndex}
            explanation={activeLesson.quiz.explanation}
          />
        </div>

        <div className="mt-6">
          {term ? (
            <GlossaryPanel term={term} onClose={() => setOpenTerm(null)} />
          ) : (
            <div className="rounded-3xl border border-[color:rgba(245,240,230,0.12)] bg-[color:rgba(245,240,230,0.04)] p-5 text-sm text-[color:rgba(245,240,230,0.62)]">
              Dica: clique nos termos da lição para abrir definições do glossário.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

