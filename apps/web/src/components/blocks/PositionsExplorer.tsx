import * as React from "react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/i18n";

type Q = { title: string; question: string; answers: { party: string; html: string }[] };
type Props = { questions: Q[]; locale: Locale; labels: { compare: string; question: string; party: string } };

/** Question × party matrix: pick a question, then read one party or compare all side by side. */
export default function PositionsExplorer({ questions, labels }: Props) {
  const [qi, setQi] = React.useState(0);
  const parties = questions[0]?.answers.map((a) => a.party) ?? [];
  const [party, setParty] = React.useState(parties[0] ?? "");
  const [compare, setCompare] = React.useState(false);
  const q = questions[qi]!;
  const answer = q.answers.find((a) => a.party === party) ?? q.answers[0];

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-[20rem_1fr]">
      <div role="tablist" aria-label={labels.question} aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
        {questions.map((item, i) => (
          <button
            key={item.title}
            role="tab"
            aria-selected={i === qi}
            onClick={() => setQi(i)}
            className={cn(
              "flex min-w-[14rem] items-baseline gap-3 rounded-lg border px-4 py-3 text-left transition-colors lg:min-w-0",
              i === qi ? "border-primary bg-accent text-accent-foreground" : "hover:border-foreground/30",
            )}
          >
            <span className="text-sm font-semibold text-primary tabular-nums">{i + 1}</span>
            <span className="font-semibold leading-snug">{item.title}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" className="min-w-0">
        <p className="max-w-[65ch] text-lg leading-relaxed">{q.question}</p>
        <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label={labels.party}>
          {parties.map((p) => (
            <button
              key={p}
              aria-pressed={!compare && p === party}
              onClick={() => {
                setParty(p);
                setCompare(false);
              }}
              className={cn(
                "h-9 rounded-full border px-4 text-sm font-semibold transition-colors",
                !compare && p === party ? "border-foreground bg-foreground text-background" : "hover:border-foreground/40",
              )}
            >
              {p}
            </button>
          ))}
          <button
            aria-pressed={compare}
            onClick={() => setCompare((v) => !v)}
            className={cn("h-9 rounded-full px-4 text-sm font-semibold text-primary underline-offset-4 hover:underline", compare && "bg-accent")}
          >
            {labels.compare}
          </button>
        </div>
        {compare ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {q.answers.map((a) => (
              <article key={a.party} className="rounded-xl border p-5">
                <h3 className="font-semibold">{a.party}</h3>
                <div className="prose-gasb mt-2 text-[0.98rem]" dangerouslySetInnerHTML={{ __html: a.html }} />
              </article>
            ))}
          </div>
        ) : (
          answer && (
            <article className="mt-6 rounded-xl border bg-card p-6" aria-live="polite">
              <h3 className="font-semibold">{answer.party}</h3>
              <div className="prose-gasb mt-2" dangerouslySetInnerHTML={{ __html: answer.html }} />
            </article>
          )
        )}
      </div>
    </div>
  );
}
