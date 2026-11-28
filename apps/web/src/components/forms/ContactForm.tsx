import * as React from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CheckCircle2 } from "lucide-react";
import { submitToCms, mailtoHref } from "./submit";

type Props = {
  email: string;
  topics: { value: string; label: string }[];
  privacyHref: string;
  labels: Record<"name" | "email" | "topic" | "message" | "submit" | "sent" | "error" | "consent" | "sending", string>;
};

export default function ContactForm({ email, topics, labels, privacyHref }: Props) {
  const [state, setState] = React.useState<"idle" | "sending" | "sent" | "error">("idle");
  const [topic, setTopic] = React.useState(topics[0]?.value ?? "general");
  React.useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("topic");
    if (p && topics.some((x) => x.value === p)) setTopic(p);
  }, [topics]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("website")) return; // honeypot
    const data = { name: fd.get("name"), email: fd.get("email"), topic, message: fd.get("message"), locale: document.documentElement.lang };
    setState("sending");
    const r = await submitToCms("contact-messages", data);
    if (r === "no-cms") {
      const label = topics.find((x) => x.value === topic)?.label ?? topic;
      window.location.href = mailtoHref(email, `[GASB] ${label}`, `${data.message}\n\n— ${data.name} <${data.email}>`);
      setState("idle");
      return;
    }
    setState(r === "sent" ? "sent" : "error");
  }

  if (state === "sent")
    return (
      <div role="status" className="flex items-start gap-3 rounded-xl border border-primary/30 bg-accent/60 p-6">
        <CheckCircle2 className="mt-0.5 size-5 text-primary" aria-hidden />
        <p className="font-medium">{labels.sent}</p>
      </div>
    );

  return (
    <form onSubmit={onSubmit} className="grid gap-5" noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="cf-name">{labels.name}</Label>
          <Input id="cf-name" name="name" required autoComplete="name" className="h-11" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="cf-email">{labels.email}</Label>
          <Input id="cf-email" name="email" type="email" required autoComplete="email" className="h-11" />
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="cf-topic">{labels.topic}</Label>
        <select id="cf-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="h-11 rounded-md border border-input bg-background px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50">
          {topics.map((tp) => (
            <option key={tp.value} value={tp.value}>
              {tp.label}
            </option>
          ))}
        </select>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="cf-message">{labels.message}</Label>
        <Textarea id="cf-message" name="message" required rows={7} className="min-h-40" />
      </div>
      <div className="hidden" aria-hidden>
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="flex items-start gap-3 text-sm text-muted-foreground">
        <input type="checkbox" required className="mt-1 size-4 accent-[var(--primary)]" />
        <span>
          {labels.consent} <a href={privacyHref} className="link">↗</a>
        </span>
      </label>
      {state === "error" && (
        <p role="alert" className="rounded-md bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {labels.error.replace("{email}", email)}
        </p>
      )}
      <div>
        <button type="submit" disabled={state === "sending"} className="inline-flex h-12 items-center rounded-md bg-primary px-6 font-semibold text-primary-foreground hover:bg-berry disabled:opacity-60">
          {state === "sending" ? labels.sending : labels.submit}
        </button>
      </div>
    </form>
  );
}
