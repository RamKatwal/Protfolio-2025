import { ImageResponse } from "next/og";
import site from "@/data/site.json";

export const alt = `${site.name}: ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Geist Mono (latin, woff), same as the site. Falls back to the default font if the fetch fails.
async function loadGeistMono(): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch("https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400", {
        headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0) AppleWebKit/533 (KHTML) Safari/533" },
        signal: AbortSignal.timeout(5000),
      })
    ).text();
    const latin = css.split("/* latin */")[1] ?? css;
    const url = latin.match(/src: url\((.+?)\) format\('(?:woff|truetype|opentype)'\)/)?.[1];
    if (!url) return null;
    return await (await fetch(url, { signal: AbortSignal.timeout(5000) })).arrayBuffer();
  } catch {
    return null;
  }
}

// 16px checker in zinc-200 on zinc-50, like .bg-grid.
const GRID_SRC = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><pattern id="p" width="32" height="32" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#e4e4e7"/><rect x="16" y="16" width="16" height="16" fill="#e4e4e7"/></pattern></defs><rect width="1200" height="630" fill="#fafafa"/><rect width="1200" height="630" fill="url(#p)"/></svg>',
)}`;

export default async function OpengraphImage() {
  const font = await loadGeistMono();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          fontFamily: font ? "Geist Mono" : "monospace",
          fontSize: 40,
          lineHeight: 1.5,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={GRID_SRC} width={1200} height={630} alt="" style={{ position: "absolute", top: 0, left: 0 }} />
        <div
          style={{
            position: "absolute",
            left: 80,
            right: 80,
            bottom: 80,
            display: "flex",
            flexDirection: "column",
            background: "#fafafa",
            padding: "32px 40px",
          }}
        >
          <div style={{ color: "#27272a" }}>{site.name}</div>
          <div style={{ color: "#71717a" }}>{site.role}</div>
          <div style={{ color: "#71717a" }}>{site.location}</div>
        </div>
      </div>
    ),
    { ...size, fonts: font ? [{ name: "Geist Mono", data: font, weight: 400, style: "normal" }] : [] },
  );
}
