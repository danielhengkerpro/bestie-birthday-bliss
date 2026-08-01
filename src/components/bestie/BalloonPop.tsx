import { useState } from "react";
import { CONFIG } from "@/lib/bestie-config";

const BALLOON_COLORS: { body: string; light: string; edge: string }[] = [
  { body: "#FFFFFF", light: "#F8FCFF", edge: "#D9EEFF" },
  { body: "#BBDCF5", light: "#EAF6FF", edge: "#8FC1E8" },
  { body: "#D9EEFF", light: "#FFFFFF", edge: "#BBDCF5" },
  { body: "#EAF6FF", light: "#FFFFFF", edge: "#BBDCF5" },
  { body: "#FFE9F0", light: "#FFFFFF", edge: "#F4B8CE" },
  { body: "#F7E8C0", light: "#FFF9EC", edge: "#F2D48A" },
];

const CONFETTI_COLORS = ["#8FC1E8", "#FFFFFF", "#F4B8CE", "#F2D48A", "#BBDCF5"];

function Balloon({ index }: { index: number }) {
  const c = BALLOON_COLORS[index % BALLOON_COLORS.length]!;
  const gid = `balloon${index}`;
  return (
    <svg width="72" height="104" viewBox="0 0 72 104" aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="0.2" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor={c.light} />
          <stop offset="55%" stopColor={c.body} />
          <stop offset="100%" stopColor={c.edge} />
        </linearGradient>
      </defs>
      <ellipse cx="36" cy="38" rx="26" ry="32" fill={`url(#${gid})`} stroke={c.edge} strokeWidth="1.2" />
      <ellipse cx="27" cy="28" rx="5" ry="12" fill="#FFFFFF" opacity="0.6" />
      <path d="M32 69h8l-4 6-4-6Z" fill={c.edge} />
      <path d="M36 75c6 8-6 12 0 20 4 5 0 7 0 9" stroke={c.edge} strokeWidth="1.3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function Burst() {
  return (
    <span className="burst" aria-hidden="true">
      <span className="burst-ring" />
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        return (
          <span
            key={i}
            className="burst-bit"
            style={
              {
                "--dx": `${Math.cos(angle) * (34 + Math.random() * 26)}px`,
                "--dy": `${Math.sin(angle) * (34 + Math.random() * 26)}px`,
                background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
              } as React.CSSProperties
            }
          />
        );
      })}
    </span>
  );
}

export function BalloonPop({ onDone, onFirstGesture }: { onDone: () => void; onFirstGesture: () => void }) {
  const [popped, setPopped] = useState<number[]>([]);
  const [leaving, setLeaving] = useState(false);
  const allPopped = popped.length === 6;

  const pop = (i: number) => {
    onFirstGesture(); // audio must start inside the gesture handler
    setPopped((prev) => (prev.includes(i) ? prev : [...prev, i]));
  };

  return (
    <div className={`stage-center sky-scene ${leaving ? "is-leaving" : ""}`}>
      {/* soft clouds */}
      <svg className="cloud cloud-a" viewBox="0 0 200 80" aria-hidden="true">
        <ellipse cx="60" cy="50" rx="52" ry="26" fill="#FFFFFF" opacity="0.75" />
        <ellipse cx="110" cy="42" rx="44" ry="30" fill="#FFFFFF" opacity="0.65" />
      </svg>
      <svg className="cloud cloud-b" viewBox="0 0 200 80" aria-hidden="true">
        <ellipse cx="80" cy="46" rx="60" ry="28" fill="#FFFFFF" opacity="0.6" />
      </svg>

      <p className="font-script relative z-10 px-6 text-center text-3xl text-deep">
        Pop the balloons to open your surprise 🎀
      </p>

      <div className="balloon-grid">
        {CONFIG.popMessages.slice(0, 6).map((msg, i) => {
          const isPopped = popped.includes(i);
          return (
            <div key={i} className="balloon-slot" style={{ animationDelay: `${i * 0.35}s` }}>
              {!isPopped ? (
                <button
                  type="button"
                  aria-label={`Pop balloon ${i + 1}`}
                  className="balloon-btn float-slow"
                  style={{ animationDelay: `${i * 0.5}s` }}
                  onClick={() => pop(i)}
                >
                  <Balloon index={i} />
                </button>
              ) : (
                <div className="pop-wrap">
                  <Burst />
                  <div className="glass pop-card font-hand">{msg}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {allPopped && (
        <div className="fade-in-up relative z-10 mt-2 text-center">
          <p className="font-script text-3xl text-deep">Ready for the rest, bestie?</p>
          <button
            type="button"
            className="btn-white mt-3"
            onClick={() => {
              onFirstGesture();
              setLeaving(true);
              window.setTimeout(onDone, 700);
            }}
          >
            Let's go 💙
          </button>
        </div>
      )}
    </div>
  );
}
