/** Content still waiting on Ram. Anything starting with "TODO" is never rendered. */
export const isTodo = (s: string | null | undefined): boolean => !s || s.trim().startsWith("TODO");
export const done = (items: string[] | undefined) => (items ?? []).filter((s) => !isTodo(s));
