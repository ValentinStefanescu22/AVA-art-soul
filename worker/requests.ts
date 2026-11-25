// A copy of every message from the site's forms (Contact, „Cere o ofertă”), so none is lost if its email is.
import type { Db } from "./bookings";

export type RequestKind = "contact" | "oferta";
export type FormRequest = {
  id: string;
  kind: RequestKind;
  fields: Record<string, string>;
  created_at: number;
  /** When Alessia marked it as seen; null while it's new. */
  seen_at: number | null;
};

const KINDS: readonly RequestKind[] = ["contact", "oferta"];
const KEEP_MS = 365 * 24 * 3600 * 1000; // 12 months

/** The body the site sends, checked: a known form, at most 15 short labels with text answers. Null: refuse it. */
export function parseRequest(b: unknown): { kind: RequestKind; fields: Record<string, string> } | null {
  if (!b || typeof b !== "object") return null;
  const { kind, fields } = b as { kind?: unknown; fields?: unknown };
  if (!KINDS.includes(kind as RequestKind) || !fields || typeof fields !== "object") return null;
  const entries = Object.entries(fields);
  if (!entries.length || entries.length > 15) return null;
  const out: Record<string, string> = {};
  for (const [k, v] of entries) {
    if (typeof v !== "string" || k.length > 40) return null;
    out[k] = v.slice(0, 5000);
  }
  return { kind: kind as RequestKind, fields: out };
}

export async function saveRequest(db: Db, r: Pick<FormRequest, "id" | "kind" | "fields">, now: number): Promise<void> {
  await db
    .prepare(`INSERT INTO requests (id, kind, fields, created_at) VALUES (?, ?, ?, ?)`)
    .bind(r.id, r.kind, JSON.stringify(r.fields), now)
    .run();
}

/** Newest first, for Alessia's page. */
export async function recentRequests(db: Db, limit = 30): Promise<FormRequest[]> {
  const { results } = await db
    .prepare(`SELECT id, kind, fields, created_at, seen_at FROM requests ORDER BY created_at DESC LIMIT ?`)
    .bind(limit)
    .all<Omit<FormRequest, "fields"> & { fields: string }>();
  return results.map((r) => ({ ...r, fields: JSON.parse(r.fields) as Record<string, string> }));
}

/** Alessia has read it (her page). False if it was already seen or doesn't exist. */
export async function markSeen(db: Db, id: string, now: number): Promise<boolean> {
  const r = await db.prepare(`UPDATE requests SET seen_at = ? WHERE id = ? AND seen_at IS NULL`).bind(now, id).run();
  return r.meta.changes > 0;
}

/** GDPR: no keeping messages forever. Runs with the hourly cron. */
export async function purgeRequests(db: Db, now: number): Promise<void> {
  await db
    .prepare(`DELETE FROM requests WHERE created_at < ?`)
    .bind(now - KEEP_MS)
    .run();
}
