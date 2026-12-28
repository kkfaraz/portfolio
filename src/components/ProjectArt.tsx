import type { CSSProperties, ReactNode } from "react";

/**
 * Per-project accent used for project art, meta labels and blueprint diagrams.
 * Kept restrained: one signal colour per system on the shared ink canvas.
 */
export const PROJECT_ACCENTS: Record<string, string> = {
  "x-intel": "#7ea2ff",
  corithm: "#a78bfa",
  "open-vocabulary-object-detection": "#5eead4",
  "ai-ad-intelligence": "#f5b95f",
  closechase: "#93c5fd",
  "osod-benchmark": "#c4b5fd",
};

export function projectAccent(slug: string): string {
  return PROJECT_ACCENTS[slug] ?? "#6d8bff";
}

const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";

function Label({
  x,
  y,
  children,
  anchor = "start",
  opacity = 0.55,
}: {
  x: number;
  y: number;
  children: string;
  anchor?: "start" | "middle" | "end";
  opacity?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      fill="#f4f3ef"
      fillOpacity={opacity}
      fontSize="9"
      fontFamily={MONO}
      letterSpacing="1.6"
      textAnchor={anchor}
    >
      {children}
    </text>
  );
}

/* ------------------------------------------------------------------ */
/* CASE-01 · X-Intel — radar sweep over incoming posts                 */
/* ------------------------------------------------------------------ */
function XIntelArt() {
  const cards = [
    { y: 92, active: true },
    { y: 172, active: false },
    { y: 252, active: false },
  ];
  return (
    <svg viewBox="0 0 600 420" className="h-full w-full" aria-hidden="true">
      {cards.map((card) => (
        <g key={card.y} opacity={card.active ? 1 : 0.62}>
          <rect
            x="34"
            y={card.y}
            width="176"
            height="60"
            rx="10"
            fill={card.active ? "var(--art)" : "#ffffff"}
            fillOpacity={card.active ? 0.09 : 0.028}
            stroke={card.active ? "var(--art)" : "#ffffff"}
            strokeOpacity={card.active ? 0.6 : 0.12}
          />
          <circle
            cx="56"
            cy={card.y + 22}
            r="7"
            fill={card.active ? "var(--art)" : "#ffffff"}
            fillOpacity={card.active ? 0.85 : 0.2}
          />
          <rect x="72" y={card.y + 15} width="70" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.32" />
          <rect x="72" y={card.y + 26} width="44" height="4" rx="2" fill="#ffffff" fillOpacity="0.16" />
          <rect x="48" y={card.y + 42} width={card.active ? 126 : 96} height="4" rx="2" fill="#ffffff" fillOpacity="0.2" />
          {card.active ? (
            <text x="172" y={card.y + 30} fill="var(--art)" fontSize="9" fontFamily={MONO} fontWeight="700">
              0.92
            </text>
          ) : null}
          <path
            d={`M210 ${card.y + 30} C 270 ${card.y + 30}, 300 210, 388 210`}
            fill="none"
            stroke="var(--art)"
            strokeOpacity="0.4"
            strokeWidth="1"
            strokeDasharray="3 7"
            className="anim-dash"
          />
        </g>
      ))}

      {/* Radar */}
      <g>
        {[36, 70, 104, 138].map((r) => (
          <circle
            key={r}
            cx="400"
            cy="210"
            r={r}
            fill="none"
            stroke="var(--art)"
            strokeOpacity={r === 138 ? 0.2 : 0.26}
          />
        ))}
        <line x1="262" y1="210" x2="538" y2="210" stroke="var(--art)" strokeOpacity="0.14" />
        <line x1="400" y1="72" x2="400" y2="348" stroke="var(--art)" strokeOpacity="0.14" />
        <path
          d="M400 210 L400 72 A138 138 0 0 1 520 132 Z"
          fill="var(--art)"
          fillOpacity="0.14"
          className="anim-spin-slow"
          style={{ transformOrigin: "400px 210px" }}
        />
        <line
          x1="400"
          y1="210"
          x2="400"
          y2="72"
          stroke="var(--art)"
          strokeOpacity="0.75"
          className="anim-spin-slow"
          style={{ transformOrigin: "400px 210px" }}
        />
        {[
          [438, 146, 0.9],
          [476, 246, 0.55],
          [340, 128, 0.55],
          [452, 308, 0.4],
          [318, 284, 0.4],
        ].map(([cx, cy, o], i) => (
          <circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r={i === 0 ? 4 : 2.6}
            fill="var(--art)"
            fillOpacity={o}
            className="anim-pulse-soft"
            style={{ animationDelay: `${i * 0.6}s` }}
          />
        ))}
        <circle cx="400" cy="210" r="9" fill="var(--art)" fillOpacity="0.22" />
        <circle cx="400" cy="210" r="3.5" fill="var(--art)" />
      </g>

      <Label x={34} y={62}>SIGNAL → EVIDENCE</Label>
      <Label x={34} y={382} opacity={0.4}>LANGGRAPH · FAST MCP</Label>
      <Label x={566} y={382} anchor="end" opacity={0.4}>VERBATIM QUOTE ≤ 30 WORDS</Label>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* CASE-02 · Corithm — governed memory layers behind an approval lock  */
/* ------------------------------------------------------------------ */
function CorithmArt() {
  const plate = (offset: number, opacity: number, strokeOpacity: number) => (
    <g key={offset} transform={`translate(0 ${offset})`}>
      <polygon
        points="330,112 452,164 330,216 208,164"
        fill="var(--art)"
        fillOpacity={opacity}
        stroke="var(--art)"
        strokeOpacity={strokeOpacity}
      />
    </g>
  );
  return (
    <svg viewBox="0 0 600 420" className="h-full w-full" aria-hidden="true">
      {/* Incoming workspace events */}
      {[120, 178, 236, 294].map((y, i) => (
        <g key={y} opacity={0.72}>
          <rect
            x="42"
            y={y}
            width="18"
            height="18"
            rx="5"
            fill={i === 1 ? "var(--art)" : "#ffffff"}
            fillOpacity={i === 1 ? 0.75 : 0.1}
            stroke={i === 1 ? "var(--art)" : "#ffffff"}
            strokeOpacity="0.25"
          />
          <path
            d={`M64 ${y + 9} C 120 ${y + 9}, 140 164, 208 164`}
            fill="none"
            stroke="var(--art)"
            strokeOpacity="0.35"
            strokeDasharray="2 6"
            className="anim-dash"
            style={{ animationDelay: `${i * 0.5}s` }}
          />
        </g>
      ))}

      {/* Stacked memory plates */}
      <g className="anim-float">
        {plate(76, 0.03, 0.16)}
        {plate(38, 0.05, 0.28)}
        {plate(0, 0.1, 0.55)}
        {/* Lock on the top plate */}
        <rect x="316" y="160" width="28" height="22" rx="5" fill="#06070b" stroke="var(--art)" strokeWidth="1.4" />
        <path d="M322 160 v-6 a8 8 0 0 1 16 0 v6" fill="none" stroke="var(--art)" strokeWidth="1.4" />
        <circle cx="330" cy="171" r="2.3" fill="var(--art)" />
        <line x1="330" y1="173" x2="330" y2="177" stroke="var(--art)" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      {/* Isolation rings */}
      <circle
        cx="330"
        cy="164"
        r="164"
        fill="none"
        stroke="var(--art)"
        strokeOpacity="0.16"
        strokeDasharray="2 9"
        className="anim-spin-reverse"
        style={{ transformOrigin: "330px 164px" }}
      />

      {/* Privacy grid */}
      <g>
        {Array.from({ length: 5 }).map((_, row) =>
          Array.from({ length: 5 }).map((__, col) => (
            <circle
              key={`${row}-${col}`}
              cx={486 + col * 16}
              cy={132 + row * 16}
              r="1.7"
              fill="var(--art)"
              fillOpacity={(row + col) % 3 === 0 ? 0.7 : 0.22}
            />
          ))
        )}
      </g>

      <Label x={42} y={62}>WORKSPACE EVENTS</Label>
      <Label x={558} y={252} anchor="end">ALLOWLISTED ONLY</Label>
      <Label x={42} y={382} opacity={0.4}>JEV MEMORY · CHROMADB</Label>
      <Label x={558} y={382} anchor="end" opacity={0.4}>63 TABLES · FORCE RLS</Label>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* CASE-03 · Open-Vocabulary Detection — boxes over an abstract scene  */
/* ------------------------------------------------------------------ */
function VisionArt() {
  return (
    <svg viewBox="0 0 600 420" className="h-full w-full" aria-hidden="true">
      {/* Frame */}
      <rect x="58" y="54" width="484" height="312" rx="16" fill="#ffffff" fillOpacity="0.02" stroke="#ffffff" strokeOpacity="0.1" />

      {/* Abstract scene */}
      <path
        d="M112 318 L172 206 L236 264 L300 172 L376 274 L446 226 L508 318 Z"
        fill="#ffffff"
        fillOpacity="0.045"
        stroke="#ffffff"
        strokeOpacity="0.12"
      />
      <circle cx="392" cy="176" r="80" fill="var(--art)" fillOpacity="0.1" stroke="var(--art)" strokeOpacity="0.4" />
      <path
        d="M336 170 C 348 124, 412 106, 448 138 C 478 166, 466 216, 436 232 C 400 250, 344 226, 336 170 Z"
        fill="none"
        stroke="var(--art)"
        strokeOpacity="0.75"
        strokeDasharray="4 6"
        className="anim-dash"
      />
      <circle cx="148" cy="118" r="26" fill="#ffffff" fillOpacity="0.06" stroke="#ffffff" strokeOpacity="0.18" />

      {/* Known-class detection */}
      <g>
        <rect x="104" y="88" width="112" height="76" rx="6" fill="#ffffff" fillOpacity="0.03" stroke="#ffffff" strokeOpacity="0.45" strokeDasharray="4 5" />
        <rect x="104" y="66" width="88" height="18" rx="4" fill="#e7e7ee" fillOpacity="0.9" />
        <text x="112" y="79" fill="#06070b" fontSize="9" fontFamily={MONO} fontWeight="700">
          KNOWN · 0.94
        </text>
      </g>

      {/* Novel-class detection with corner brackets */}
      <g>
        <rect x="318" y="100" width="172" height="170" rx="6" fill="var(--art)" fillOpacity="0.07" stroke="var(--art)" strokeOpacity="0.7" strokeWidth="1.2" />
        {[
          "M318 118 V100 H336",
          "M472 100 H490 V118",
          "M490 252 V270 H472",
          "M336 270 H318 V252",
        ].map((d) => (
          <path key={d} d={d} fill="none" stroke="var(--art)" strokeWidth="2.6" strokeLinecap="round" />
        ))}
        <rect x="318" y="78" width="106" height="19" rx="4" fill="var(--art)" />
        <text x="326" y="91" fill="#06070b" fontSize="9" fontFamily={MONO} fontWeight="700">
          NOVEL · 0.87
        </text>
      </g>

      {/* Uncertain proposal */}
      <g>
        <rect x="402" y="246" width="96" height="90" rx="6" fill="none" stroke="var(--art)" strokeOpacity="0.6" strokeDasharray="5 5" />
        <text x="410" y="336" fill="var(--art)" fontSize="8.5" fontFamily={MONO} opacity="0.85">
          FUSED · OT+H
        </text>
      </g>

      <Label x={58} y={40} opacity={0.45}>COCO-OVD · LVIS v1.0</Label>
      <Label x={542} y={40} anchor="end" opacity={0.45}>TRAINING-FREE</Label>
      <Label x={58} y={394} opacity={0.4}>MASK R-CNN · GROUNDING DINO · BLIP · CLIP · SAM</Label>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* CASE-04 · AI Ad Intelligence — verified vault grid                  */
/* ------------------------------------------------------------------ */
function AdIntelArt() {
  const vault = [1, 1, 0, 1, 0, 1, 0, 1, 1];
  return (
    <svg viewBox="0 0 600 420" className="h-full w-full" aria-hidden="true">
      {/* Candidate cards */}
      {[102, 166, 230, 294].map((y, i) => (
        <g key={y} opacity={i === 1 ? 1 : 0.55}>
          <rect
            x="36"
            y={y}
            width="150"
            height="46"
            rx="9"
            fill={i === 1 ? "var(--art)" : "#ffffff"}
            fillOpacity={i === 1 ? 0.08 : 0.03}
            stroke={i === 1 ? "var(--art)" : "#ffffff"}
            strokeOpacity={i === 1 ? 0.55 : 0.12}
            strokeDasharray={i === 2 ? "4 4" : undefined}
          />
          <rect x="48" y={y + 12} width="22" height="22" rx="5" fill="#ffffff" fillOpacity="0.12" />
          <rect x="78" y={y + 14} width="62" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.34" />
          <rect x="78" y={y + 26} width="88" height="4" rx="2" fill="#ffffff" fillOpacity="0.16" />
          <path
            d={`M190 ${y + 23} C 240 ${y + 23}, 250 210, 300 210`}
            fill="none"
            stroke="var(--art)"
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeDasharray="3 7"
            className="anim-dash"
          />
        </g>
      ))}

      {/* Verification gate */}
      <line x1="304" y1="118" x2="304" y2="302" stroke="var(--art)" strokeOpacity="0.45" />
      <circle cx="304" cy="210" r="22" fill="#06070b" stroke="var(--art)" strokeOpacity="0.75" />
      <path d="M295 210 l6 6 l12 -13" fill="none" stroke="var(--art)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="326" y1="210" x2="372" y2="210" stroke="var(--art)" strokeOpacity="0.45" />

      {/* Ad Vault grid */}
      <g>
        <rect x="382" y="104" width="184" height="196" rx="14" fill="#ffffff" fillOpacity="0.025" stroke="#ffffff" strokeOpacity="0.1" />
        {vault.map((filled, i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          const x = 396 + col * 54;
          const y = 118 + row * 58;
          return (
            <g key={i}>
              <rect
                x={x}
                y={y}
                width="46"
                height="46"
                rx="7"
                fill={filled ? "var(--art)" : "#ffffff"}
                fillOpacity={filled ? 0.14 : 0.02}
                stroke={filled ? "var(--art)" : "#ffffff"}
                strokeOpacity={filled ? 0.55 : 0.1}
              />
              {filled ? (
                <path
                  d={`M${x + 15} ${y + 24} l7 7 l14 -15`}
                  fill="none"
                  stroke="var(--art)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ) : (
                <circle cx={x + 23} cy={y + 23} r="8" fill="none" stroke="#ffffff" strokeOpacity="0.14" strokeDasharray="2 3" />
              )}
            </g>
          );
        })}
        <rect
          x="390"
          y="110"
          width="168"
          height="26"
          rx="6"
          fill="var(--art)"
          fillOpacity="0.16"
          className="anim-scan-grid"
        />
      </g>

      <Label x={36} y={60}>STAGE 1 · DISCOVERY</Label>
      <Label x={566} y={60} anchor="end">STAGE 2 · VERIFIED VAULT</Label>
      <Label x={36} y={382} opacity={0.4}>EVIDENCE LEDGER · APPEND-ONLY</Label>
      <Label x={566} y={382} anchor="end" opacity={0.4}>88 TESTS PASSING</Label>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* CASE-05 · CloseChase — documents flowing into a readiness seal      */
/* ------------------------------------------------------------------ */
function CloseChaseArt() {
  return (
    <svg viewBox="0 0 600 420" className="h-full w-full" aria-hidden="true">
      {/* Back document */}
      <g transform="rotate(-7 210 220)" opacity="0.55">
        <rect x="108" y="74" width="214" height="286" rx="14" fill="#ffffff" fillOpacity="0.03" stroke="#ffffff" strokeOpacity="0.14" />
        <rect x="134" y="104" width="96" height="7" rx="3.5" fill="#ffffff" fillOpacity="0.24" />
        <rect x="134" y="124" width="150" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.12" />
        <rect x="134" y="138" width="122" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.12" />
      </g>

      {/* Front document */}
      <g>
        <rect x="158" y="92" width="214" height="286" rx="14" fill="#0a0c13" stroke="#ffffff" strokeOpacity="0.22" />
        <rect x="184" y="122" width="112" height="8" rx="4" fill="var(--art)" fillOpacity="0.85" />
        <rect x="184" y="144" width="150" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.18" />
        {[178, 212, 246, 280].map((y, i) => (
          <g key={y}>
            <circle cx="194" cy={y} r="8" fill={i < 3 ? "var(--art)" : "#ffffff"} fillOpacity={i < 3 ? 0.16 : 0.05} stroke={i < 3 ? "var(--art)" : "#ffffff"} strokeOpacity={i < 3 ? 0.6 : 0.18} />
            {i < 3 ? (
              <path d={`M190 ${y} l3 3 l6 -6`} fill="none" stroke="var(--art)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            ) : null}
            <rect x="212" y={y - 6} width={i === 3 ? 92 : 126} height="5" rx="2.5" fill="#ffffff" fillOpacity={i === 3 ? 0.1 : 0.24} />
            <rect x="212" y={y + 4} width={i === 3 ? 60 : 88} height="4" rx="2" fill="#ffffff" fillOpacity="0.1" />
          </g>
        ))}
        <rect x="184" y="318" width="96" height="26" rx="13" fill="var(--art)" fillOpacity="0.14" stroke="var(--art)" strokeOpacity="0.5" />
        <text x="200" y="335" fill="var(--art)" fontSize="9" fontFamily={MONO} letterSpacing="1.2">
          DECIMAL-SAFE
        </text>
      </g>

      {/* Flow connector */}
      <path
        d="M376 226 C 404 226, 404 214, 438 214"
        fill="none"
        stroke="var(--art)"
        strokeOpacity="0.5"
        strokeDasharray="3 6"
        className="anim-dash"
      />

      {/* Seal */}
      <g>
        <circle
          cx="478"
          cy="210"
          r="66"
          fill="none"
          stroke="var(--art)"
          strokeOpacity="0.35"
          strokeDasharray="3 8"
          className="anim-spin-slow"
          style={{ transformOrigin: "478px 210px" }}
        />
        <circle cx="478" cy="210" r="48" fill="var(--art)" fillOpacity="0.08" stroke="var(--art)" strokeOpacity="0.7" />
        <path d="M460 210 l12 12 l25 -27" fill="none" stroke="var(--art)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <text x="478" y="296" fill="#f4f3ef" fillOpacity="0.55" fontSize="9" fontFamily={MONO} letterSpacing="1.6" textAnchor="middle">
          HUMAN APPROVAL
        </text>
      </g>

      <Label x={36} y={48} opacity={0.45}>ESTOPPEL · PAYOFF · READINESS</Label>
      <Label x={36} y={394} opacity={0.4}>PYMUPDF + TESSERACT OCR</Label>
      <Label x={566} y={394} anchor="end" opacity={0.4}>15-NODE LANGGRAPH</Label>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* CASE-06 · OSOD Benchmark — evaluation charts                        */
/* ------------------------------------------------------------------ */
function OsodArt() {
  const bars = [72, 112, 92, 148, 126, 176];
  const points = [
    [122, 300],
    [190, 274],
    [258, 284],
    [326, 244],
    [394, 252],
    [462, 214],
  ];
  return (
    <svg viewBox="0 0 600 420" className="h-full w-full" aria-hidden="true">
      {/* Axes + grid */}
      {[128, 178, 228, 278, 328].map((y) => (
        <line key={y} x1="74" y1={y} x2="540" y2={y} stroke="#ffffff" strokeOpacity="0.07" strokeDasharray="2 6" />
      ))}
      <line x1="74" y1="100" x2="74" y2="340" stroke="#ffffff" strokeOpacity="0.2" />
      <line x1="74" y1="340" x2="540" y2="340" stroke="#ffffff" strokeOpacity="0.2" />

      {/* Bars */}
      {bars.map((h, i) => {
        const x = 104 + i * 66;
        const highlight = i === 3 || i === 5;
        return (
          <g key={x}>
            <rect
              x={x}
              y={340 - h}
              width="30"
              height={h}
              rx="5"
              fill={highlight ? "var(--art)" : "#ffffff"}
              fillOpacity={highlight ? 0.2 : 0.07}
              stroke={highlight ? "var(--art)" : "#ffffff"}
              strokeOpacity={highlight ? 0.65 : 0.16}
            />
            <rect x={x + 7} y="356" width="16" height="4" rx="2" fill="#ffffff" fillOpacity="0.16" />
          </g>
        );
      })}

      {/* Trend line */}
      <polyline
        points={points.map(([x, y]) => `${x},${y}`).join(" ")}
        fill="none"
        stroke="var(--art)"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {points.map(([x, y], i) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r={i === points.length - 1 ? 5 : 3.4}
          fill="#06070b"
          stroke="var(--art)"
          strokeWidth="2"
        />
      ))}

      {/* Legend */}
      <rect x="432" y="96" width="10" height="10" rx="2" fill="var(--art)" fillOpacity="0.5" stroke="var(--art)" />
      <Label x={448} y={105} opacity={0.5}>OPEN-VOCAB</Label>
      <rect x="432" y="116" width="10" height="10" rx="2" fill="#ffffff" fillOpacity="0.12" />
      <Label x={448} y={125} opacity={0.5}>CLOSED-SET</Label>

      <Label x={36} y={48} opacity={0.45}>mAP · AP50 · FPS · PARAMS</Label>
      <Label x={36} y={394} opacity={0.4}>7 ARCHITECTURES · COCO / LVIS / VOC</Label>
      <Label x={566} y={394} anchor="end" opacity={0.4}>MIT · DOCKER GPU</Label>
    </svg>
  );
}

function renderArt(slug: string): ReactNode {
  switch (slug) {
    case "x-intel":
      return <XIntelArt />;
    case "corithm":
      return <CorithmArt />;
    case "open-vocabulary-object-detection":
      return <VisionArt />;
    case "ai-ad-intelligence":
      return <AdIntelArt />;
    case "closechase":
      return <CloseChaseArt />;
    case "osod-benchmark":
      return <OsodArt />;
    default:
      return <XIntelArt />;
  }
}

interface ProjectArtProps {
  slug: string;
  className?: string;
}

/**
 * Generative, code-drawn cover art for each case study. No stock imagery or
 * fabricated screenshots: every motif maps to the documented system.
 */
export function ProjectArt({ slug, className = "" }: ProjectArtProps) {
  const accent = projectAccent(slug);
  const style = {
    "--art": accent,
    "--art-soft": `${accent}26`,
  } as CSSProperties;

  return (
    <div
      aria-hidden="true"
      style={style}
      className={`relative isolate overflow-hidden bg-[#06070b] ${className}`}
    >
      <div className="absolute inset-0 bg-editorial-grid opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_35%,var(--art-soft),transparent_72%)]" />
      <div className="absolute inset-0">{renderArt(slug)}</div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(6,7,11,0.72),transparent_36%)]" />
    </div>
  );
}
