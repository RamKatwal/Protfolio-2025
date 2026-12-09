const list = new Intl.ListFormat("en", { style: "long", type: "conjunction" });

export const formatList = (items: string[]) => list.format(items);

const monthYear = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
const longDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric", timeZone: "UTC" });

/** "2025-09" → "Sep 2025" */
export const formatMonth = (ym: string) => monthYear.format(new Date(`${ym}-01T00:00:00Z`));

/** Date or ISO string → "Dec 09, 2026" */
export const formatDate = (d: Date | string) => longDate.format(typeof d === "string" ? new Date(d) : d);
