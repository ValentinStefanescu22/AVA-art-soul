import type { ReactNode } from "react";
import s from "./todo.module.css";

/** A detail still to come, „[ORA]”: a dashed box, visible on purpose until the real text replaces it (CLAUDE.md). */
export function Todo({ children }: { children: ReactNode }) {
  return <span className={s.todo}>{children}</span>;
}

/** Plain text where every „[LIKE THIS]” piece becomes a <Todo>. */
export function withTodos(text: string): ReactNode {
  return text.split(/(\[[^\]]+\])/).map((part, i) => (/^\[.*\]$/.test(part) ? <Todo key={i}>{part}</Todo> : part));
}
