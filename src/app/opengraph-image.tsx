import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090B",
          color: "#FAFAFA",
          padding: "64px",
          fontFamily: "sans-serif",
          border: "1px solid #27272A",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "8px",
              backgroundColor: "#18181B",
              border: "1px solid #3F3F46",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#60A5FA",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            FK
          </div>
          <span style={{ color: "#A1A1AA", fontSize: "22px" }}>
            portfolio-psi-lovat-65.vercel.app
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ color: "#60A5FA", fontSize: "24px", fontWeight: 600 }}>
            AI Engineer | Agentic AI | Machine Learning & Computer Vision
          </div>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
            }}
          >
            Faraz Khokhar
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#A1A1AA",
              maxWidth: "960px",
              lineHeight: 1.35,
            }}
          >
            Building intelligent systems, autonomous workflows, and computer
            vision pipelines.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "24px",
            fontSize: "20px",
            color: "#D4D4D8",
            borderTop: "1px solid #27272A",
            paddingTop: "24px",
          }}
        >
          <span>X-Intel (LangGraph + FastMCP)</span>
          <span>·</span>
          <span>Corithm (Memory + Postgres RLS)</span>
          <span>·</span>
          <span>Open-Vocab Vision (1st/70 FYP)</span>
        </div>
      </div>
    ),
    size
  );
}
