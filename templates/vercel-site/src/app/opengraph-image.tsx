import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// CSS variables don't work here, so these repeat the light values in globals.css
const surface = "#f6f2f0";
const ink = "#253137";
const accent = "#ca2e55";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 80,
          background: surface,
          color: ink,
          borderBottom: `24px solid ${accent}`,
        }}
      >
        <div style={{ fontSize: 96, letterSpacing: -3 }}>{site.name}</div>
        <div style={{ fontSize: 36, marginTop: 24 }}>{site.description}</div>
      </div>
    ),
    size,
  );
}
