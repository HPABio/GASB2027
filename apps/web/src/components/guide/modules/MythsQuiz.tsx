import * as React from "react";
import { cn } from "@/lib/utils";
import { ModuleFrame, type Lang } from "./shared";
import { Check, X, ExternalLink, RotateCcw } from "lucide-react";

export type QuizItemView = { slug: string; statement: string; verdict: "myth" | "fact" | "nuance"; explanation: string; source?: string };

const T = {
  title: { en: "Myth or fact?", de: "Mythos oder Fakt?" },
  of: { en: "Statement {i} of {n}", de: "Aussage {i} von {n}" },
  myth: { en: "Myth", de: "Mythos" },
  fact: { en: "Fact", de: "Fakt" },
  nuance: { en: "It's complicated", de: "Es ist kompliziert" },
  right: { en: "Right!", de: "Richtig!" },
  wrong: { en: "Not quite.", de: "Nicht ganz." },
  answer: { en: "Answer: {v}.", de: "Antwort: {v}." },
  next: { en: "Next statement", de: "Nächste Aussage" },
  score: { en: "You got {s} of {n} right.", de: "Du hattest {s} von {n} richtig." },
  again: { en: "Play again", de: "Nochmal spielen" },
  source: { en: "Source", de: "Quelle" },
};

export default function MythsQuiz({ lang, items }: { lang: Lang; items: QuizItemView[] }) {
  const [i, setI] = React.useState(0);
  const [picked, setPicked] = React.useState<string | null>(null);
  const [score, setScore] = React.useState(0);
  const done = i >= items.length;
  const item = items[i];
  const choose = (v: string) => {
    if (picked || !item) return;
    setPicked(v);
    if (v === item.verdict) setScore((s) => s + 1);
  };
  const labels = { myth: T.myth[lang], fact: T.fact[lang], nuance: T.nuance[lang] };

  return (
    <ModuleFrame title={T.title[lang]} hint={done ? "" : T.of[lang].replace("{i}", String(i + 1)).replace("{n}", String(items.length))} lang={lang}>
      {done ? (
        <div className="text-center">
          <p className="text-2xl font-light">{T.score[lang].replace("{s}", String(score)).replace("{n}", String(items.length))}</p>
          <button
            type="button"
            onClick={() => {
              setI(0);
              setScore(0);
              setPicked(null);
            }}
            className="mt-5 inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 font-semibold text-primary-foreground hover:bg-berry"
          >
            <RotateCcw className="size-4" />
            {T.again[lang]}
          </button>
        </div>
      ) : (
        item && (
          <div>
            <div className="h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden>
              <div className="h-full bg-primary transition-[width] duration-300" style={{ width: `${(i / items.length) * 100}%` }} />
            </div>
            <p className="mt-5 text-xl leading-snug font-light sm:text-2xl">“{item.statement}”</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {(["myth", "fact", "nuance"] as const).map((v) => {
                const isPicked = picked === v;
                const correct = picked && v === item.verdict;
                return (
                  <button
                    key={v}
                    type="button"
                    disabled={!!picked}
                    onClick={() => choose(v)}
                    aria-pressed={isPicked}
                    className={cn(
                      "inline-flex h-11 items-center gap-2 rounded-md border px-5 font-semibold transition-colors",
                      !picked && "hover:border-primary hover:text-primary",
                      correct && "border-[#0f5a50] bg-[#e3f4ef] text-[#0f5a50] dark:bg-[#10302b] dark:text-[#9fe3d6]",
                      isPicked && !correct && "border-destructive bg-destructive/10 text-destructive",
                      picked && !isPicked && !correct && "opacity-50",
                    )}
                  >
                    {correct && <Check className="size-4" aria-hidden />}
                    {isPicked && !correct && <X className="size-4" aria-hidden />}
                    {labels[v]}
                  </button>
                );
              })}
            </div>
            <div aria-live="polite">
              {picked && (
                <div className="mt-5 rounded-xl bg-accent/60 p-5">
                  <p className="font-semibold">
                    {picked === item.verdict ? T.right[lang] : T.wrong[lang]} {T.answer[lang].replace("{v}", labels[item.verdict])}
                  </p>
                  <p className="mt-2 leading-relaxed">{item.explanation}</p>
                  {item.source && (
                    <a href={item.source} target="_blank" rel="noopener" className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                      {T.source[lang]}
                      <ExternalLink className="size-3.5" aria-hidden />
                    </a>
                  )}
                  <div>
                    <button
                      type="button"
                      onClick={() => {
                        setI((x) => x + 1);
                        setPicked(null);
                      }}
                      className="mt-4 inline-flex h-10 items-center rounded-md bg-primary px-4 font-semibold text-primary-foreground hover:bg-berry"
                    >
                      {T.next[lang]}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )
      )}
    </ModuleFrame>
  );
}
