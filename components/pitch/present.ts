"use client";

/** Set when a deck is opened from inside the site, so closing it can go back instead of home. */
export const presentNav = { fromSite: false };

export function enterFullscreen() {
  const el = document.documentElement;
  if (document.fullscreenElement || !document.fullscreenEnabled) return;
  // Allowed only inside a user gesture; a refusal (iOS Safari, policy) just leaves the deck full-window.
  el.requestFullscreen({ navigationUI: "hide" }).catch(() => {});
}

export function exitFullscreen() {
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
}
