import { ImageResponse } from "next/og";
import { SITE } from "@/lib/i18n";

export const alt = "Portfolio Consulting";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0b1f17", padding: 80, color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <svg width="90" height="140" viewBox="28 6 70 108" fill="none" stroke="#12A766" strokeLinecap="round">
            <line x1="37" y1="17" x2="37" y2="105" strokeWidth="7" />
            <circle cx="64" cy="42" r="25" strokeWidth="7" />
            <ellipse cx="64" cy="42" rx="9.5" ry="25" strokeWidth="2.4" />
            <line x1="44" y1="42" x2="84" y2="42" strokeWidth="2.4" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 64, fontWeight: 600 }}>Portfolio</div>
            <div style={{ fontSize: 22, letterSpacing: 14, opacity: 0.7 }}>CONSULTING</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 56, fontWeight: 700, lineHeight: 1.1 }}>Chet elda o‘qish · Grantlar · Talaba vizasi</div>
          <div style={{ fontSize: 28, color: "#12A766" }}>{SITE.domain}</div>
        </div>
      </div>
    ),
    size,
  );
}
