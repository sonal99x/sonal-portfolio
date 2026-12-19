import { ImageResponse } from "next/og";

export const alt = "Sonal Fernando — Software Engineer & AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#FFC800", padding: 72, color: "#121826", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 30, fontWeight: 700, letterSpacing: 6, textTransform: "uppercase" }}>
          Portfolio
          <div style={{ width: 60, height: 6, background: "#121826", marginLeft: 20, borderRadius: 3 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 132, fontWeight: 800, lineHeight: 1, letterSpacing: -4 }}>Sonal Fernando</div>
          <div style={{ fontSize: 44, marginTop: 28, fontWeight: 600 }}>Software Engineer & AI Engineer</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 32, fontWeight: 600 }}>
          <span>Next.js · React · TypeScript · LLM / RAG</span>
          <span>sonalfernando.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
