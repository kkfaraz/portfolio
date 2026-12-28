import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/portfolio";

export const alt =
  "Muhammad Faraz | AI Engineer — Agentic AI, Machine Learning & Computer Vision";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const host = new URL(siteConfig.url).host;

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
          backgroundColor: "#08090C",
          color: "#F4F1EA",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* subtle grid lines */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        {/* accent glow */}
        <div
          style={{
            position: "absolute",
            right: "-120px",
            top: "-140px",
            width: "520px",
            height: "520px",
            borderRadius: "999px",
            background:
              "radial-gradient(circle, rgba(109,139,255,0.22) 0%, rgba(109,139,255,0) 70%)",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                backgroundColor: "rgba(109,139,255,0.12)",
                border: "1px solid rgba(109,139,255,0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#8FA6FF",
                fontSize: "17px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              MF
            </div>
            <span
              style={{
                color: "#9A9CA6",
                fontSize: "22px",
                letterSpacing: "0.01em",
              }}
            >
              {host}
            </span>
          </div>
          <span
            style={{
              color: "#8FA6FF",
              fontSize: "18px",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
            }}
          >
            AI Engineer
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "70px",
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
              fontWeight: 700,
            }}
          >
            Muhammad Faraz
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "64px",
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
              fontWeight: 700,
              color: "#8FA6FF",
            }}
          >
            Engineering Intelligence.
          </div>
          <div
            style={{
              fontSize: "25px",
              color: "#B4B6BF",
              maxWidth: "920px",
              lineHeight: 1.4,
              marginTop: "8px",
            }}
          >
            Agentic AI systems, LLM applications, machine learning and computer
            vision.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
            fontSize: "19px",
            color: "#D9D6CE",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "22px",
            position: "relative",
          }}
        >
          <span>X-Intel</span>
          <span style={{ color: "#62656F" }}>/</span>
          <span>Corithm</span>
          <span style={{ color: "#62656F" }}>/</span>
          <span>Open-Vocabulary Object Detection</span>
          <span style={{ color: "#62656F" }}>/</span>
          <span>AI Ad Intelligence</span>
        </div>
      </div>
    ),
    size
  );
}
