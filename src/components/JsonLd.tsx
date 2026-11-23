/**
 * Structured data for search engines (see src/lib/jsonld.ts). `type="application/ld+json"` is data, never run as
 * code, so the CSP needs no hash for it; "<" is escaped so a text can never close the <script> early.
 */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
