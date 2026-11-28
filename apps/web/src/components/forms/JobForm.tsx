import * as React from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CheckCircle2 } from "lucide-react";
import { submitToCms, mailtoHref } from "./submit";

type Props = {
  email: string;
  types: { value: string; label: string }[];
  labels: Record<"title" | "org" | "location" | "type" | "url" | "email" | "description" | "deadline" | "submit" | "sent" | "error" | "sending" | "optional", string>;
};

export default function JobForm({ email, types, labels }: Props) {
  const [state, setState] = React.useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("website")) return;
    const data = Object.fromEntries([...fd.entries()].filter(([k, v]) => k !== "website" && v !== ""));
    setState("sending");
    const r = await submitToCms("jobs", { ...data, status: "pending" });
    if (r === "no-cms") {
      window.location.href = mailtoHref(email, `[GASB jobs] ${data.title}`, Object.entries(data).map(([k, v]) => `${k}: ${v}`).join("\n"));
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

  const field = (name: string, label: string, props: React.ComponentProps<typeof Input> = {}, optional = false) => (
    <div className="grid gap-2">
      <Label htmlFor={`jf-${name}`}>
        {label}
        {optional && <span className="font-normal text-muted-foreground"> ({labels.optional})</span>}
      </Label>
      <Input id={`jf-${name}`} name={name} required={!optional} className="h-11" {...props} />
    </div>
  );

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      {field("title", labels.title)}
      <div className="grid gap-5 sm:grid-cols-2">
        {field("organization", labels.org)}
        {field("location", labels.location, {}, true)}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="jf-type">{labels.type}</Label>
          <select id="jf-type" name="type" className="h-11 rounded-md border border-input bg-background px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50">
            {types.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
        {field("deadline", labels.deadline, { type: "date" }, true)}
      </div>
      {field("url", labels.url, { type: "url", placeholder: "https://" })}
      <div className="grid gap-2">
        <Label htmlFor="jf-description">
          {labels.description} <span className="font-normal text-muted-foreground">({labels.optional})</span>
        </Label>
        <Textarea id="jf-description" name="description" rows={4} />
      </div>
      {field("contactEmail", labels.email, { type: "email", autoComplete: "email" })}
      <div className="hidden" aria-hidden>
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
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
