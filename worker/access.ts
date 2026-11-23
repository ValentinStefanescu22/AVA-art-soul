// Alessia's page sits behind Cloudflare Access (a sign-in with a code sent to her email, set up in the Cloudflare
// dashboard). Access lets only her through and adds a signed token (a JWT) to each request; the Worker checks that
// token too, so the page stays closed even if Access were ever switched off by mistake.

type Jwk = JsonWebKey & { kid: string };
let certs: { team: string; keys: Jwk[]; at: number } | null = null;

const b64url = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

async function keysOf(team: string, fetchImpl: typeof fetch): Promise<Jwk[]> {
  if (certs && certs.team === team && Date.now() - certs.at < 60 * 60 * 1000) return certs.keys;
  const res = await fetchImpl(`https://${team}.cloudflareaccess.com/cdn-cgi/access/certs`);
  if (!res.ok) throw new Error(`Access certs: ${res.status}`);
  const { keys } = (await res.json()) as { keys: Jwk[] };
  certs = { team, keys, at: Date.now() };
  return keys;
}

/**
 * The signed-in email, or null. `team` is the Zero Trust team name (<team>.cloudflareaccess.com), `aud` the
 * Application Audience tag of the Access application; both are shown in the Cloudflare dashboard.
 */
export async function accessEmail(
  token: string | null,
  team: string | undefined,
  aud: string | undefined,
  nowS: number,
  fetchImpl: typeof fetch = fetch,
): Promise<string | null> {
  if (!token || !team || !aud) return null;
  const [h, p, s] = token.split(".");
  if (!h || !p || !s) return null;
  try {
    const header = JSON.parse(new TextDecoder().decode(b64url(h))) as { alg: string; kid: string };
    const payload = JSON.parse(new TextDecoder().decode(b64url(p))) as {
      aud: string | string[];
      iss: string;
      exp: number;
      email?: string;
    };
    if (header.alg !== "RS256") return null;
    const jwk = (await keysOf(team, fetchImpl)).find((k) => k.kid === header.kid);
    if (!jwk) return null;
    const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, [
      "verify",
    ]);
    const ok = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64url(s), new TextEncoder().encode(`${h}.${p}`));
    const auds = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
    if (!ok || !auds.includes(aud) || payload.iss !== `https://${team}.cloudflareaccess.com` || payload.exp < nowS) {
      return null;
    }
    return payload.email ?? null;
  } catch {
    return null;
  }
}
