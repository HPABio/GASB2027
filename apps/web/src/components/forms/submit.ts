/** Submit a document to a Payload collection that allows public `create`. */
export async function submitToCms(collection: string, data: Record<string, unknown>): Promise<"sent" | "no-cms" | "error"> {
  const base = import.meta.env.PUBLIC_CMS_URL as string | undefined;
  if (!base) return "no-cms";
  try {
    const res = await fetch(`${base.replace(/\/$/, "")}/api/${collection}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.ok ? "sent" : "error";
  } catch {
    return "error";
  }
}

export function mailtoHref(to: string, subject: string, body: string) {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
