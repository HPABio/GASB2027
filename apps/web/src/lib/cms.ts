import type { Snapshot } from "@gasb/content/types";

/** Placeholder until the Payload adapter is implemented. */
export async function loadFromCms(_url: string, fallback: Snapshot): Promise<Snapshot> {
  return fallback;
}
