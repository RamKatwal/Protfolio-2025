"use client";

import { useSyncExternalStore } from "react";

const fmt = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kathmandu",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

/** A store that changes once a minute, on the minute. */
function subscribe(notify: () => void) {
  let timer: ReturnType<typeof setTimeout>;
  const tick = () => {
    notify();
    timer = setTimeout(tick, 60_000 - (Date.now() % 60_000));
  };
  timer = setTimeout(tick, 60_000 - (Date.now() % 60_000));
  return () => clearTimeout(timer);
}
const minute = () => Math.floor(Date.now() / 60_000);
const onServer = () => null;

/** Local time in Kathmandu, ticking on the minute. Renders a fixed-width placeholder on the server. */
export function LiveClock() {
  const m = useSyncExternalStore(subscribe, minute, onServer);
  const now = m === null ? null : new Date(m * 60_000);
  const parts = now ? fmt.formatToParts(now) : null;
  const get = (t: string) => parts?.find((p) => p.type === t)?.value ?? "";

  return (
    <time className="tnum inline-flex min-w-[8ch] items-baseline" dateTime={now?.toISOString()}>
      {parts ? (
        <>
          {get("hour")}
          {/* The colon blinks, like a desk clock. */}
          <span className="clock-colon">:</span>
          {get("minute")}&nbsp;{get("dayPeriod")}
        </>
      ) : (
        "--:-- --"
      )}
    </time>
  );
}
