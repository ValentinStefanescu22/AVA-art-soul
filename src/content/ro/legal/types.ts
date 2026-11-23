import type { PageKey } from "@/lib/routes";

// The legal pages as data: sections → blocks → pieces. A string piece may hold „[PLACEHOLDERS]” (shown with <Todo>).
export type Piece =
  string | { b: string } | { br: true } | { page: PageKey; text: string } | { href: string; text: string };
export type Block = { p: readonly Piece[] } | { ul: readonly (readonly Piece[])[] } | { table: Table };
export type Table = { head: readonly string[]; rows: readonly (readonly (readonly Piece[])[])[] };
export type Section = { id: string; h2: string; blocks: readonly Block[] };
export type LegalDoc = { page: PageKey; h1: string; updated: string; sections: readonly Section[] };

export const BR = { br: true } as const;
export const p = (...parts: Piece[]): Block => ({ p: parts });
