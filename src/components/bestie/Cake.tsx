import { useState } from "react";
import { CONFIG } from "@/lib/bestie-config";
import { useReveal } from "@/hooks/use-reveal";

const CANDLES = [22, 40, 58, 76, 94];
const CONFETTI_COLORS = ["#8FC1E8", "#FFFFFF", "#F4B8CE", "#F2D48A", "#BBDCF5", "#EAF6FF"];

function Confetti() {
  const pieces = Array.from({ length: 34 }, (_, i) => {
    const angle = Math.random() * Math.PI * 2;
    const dist = 90 + Math.random() * 180;
    return {
      id: i,
      dx: Math.cos(angle) * dist,
      dy: Math.sin(angle) * dist - 60,
      rot: Math.random() * 720 - 360,
      size: 6 + Math.random() * 8,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      round: i % 3 === 0,
      delay: Math.random() * 0.18,
    };
  });

  return (
    <span className="confetti-layer" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti-bit"
          style={
            {
              "--dx": `${p.dx}px`,
              "--dy": `${p.dy}px`,
              "--rot": `${p.rot}deg`,
              width: `${p.size}px`,
              height: `${p.size * (p.round ? 1 : 1.6)}px`,
              borderRadius: p.round ? "50%" : "2px",
              background: p.color,
              animationDelay: `${p.delay}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </span>
  );
}

export function Cake() {
  const { ref, visible } = useReveal();
  const [blownCount, setBlownCount] = useState(0);
  const [done, setDone] = useState(false);

  const blow = () => {
    if (blownCount > 0) return;
    CANDLES.forEach((_, i) => {
      window.setTimeout(() => setBlownCount(i + 1), 260 * (i + 1));
    });
    window.setTimeout(() => setDone(true), 260 * CANDLES.length + 250);
  };

  if (!CONFIG.showCake) return null;

  return (
    <section ref={ref} className={`reveal relative px-5 py-10 text-center ${visible ? "visible" : ""}`}>
      <p className="font-script text-3xl text-deep">Make a wish…</p>

      <button
        type="button"
        onClick={blow}
        aria-label="Tap the cake to blow out the candles"
        className="cake-btn mx-auto mt-3 block"
      >
        <svg width="260" height="230" viewBox="0 0 120 110" className="mx-auto w-[min(78vw,300px)]" aria-hidden="true">
          <defs>
            <linearGradient id="frostGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#BBDCF5" />
            </linearGradient>
          </defs>

          {/* candles */}
          {CANDLES.map((x, i) => {
            const out = blownCount > i;
            return (
              <g key={x}>
                <rect x={x - 2} y={30} width="4" height="16" rx="2" fill="#FFFFFF" stroke="#D9EEFF" strokeWidth="0.6" />
                <rect x={x - 2} y={30} width="4" height="16" fill="#F4B8CE" opacity="0.35" />
                {!out ? (
                  <path
                    className="flame"
                    style={{ animationDelay: `${i * 0.18}s`, transformOrigin: `${x}px 27px` }}
                    d={`M${x} 18c3 4 4.5 6 4.5 8.5S${x + 2.4} 31 ${x} 31s-4.5-2-4.5-4.5S${x - 3} 22 ${x} 18Z`}
                    fill="#F2D48A"
                  />
                ) : (
                  <circle className="smoke" cx={x} cy={26} r="3.2" fill="#D8DEE4" opacity="0.7" />
                )}
              </g>
            );
          })}

          {/* tiers */}
          <rect x="16" y="46" width="88" height="18" rx="9" fill="url(#frostGrad)" stroke="#8FC1E8" strokeWidth="0.8" />
          <rect x="12" y="62" width="96" height="20" rx="8" fill="#FFFFFF" stroke="#D9EEFF" strokeWidth="0.9" />
          <rect x="8" y="80" width="104" height="22" rx="8" fill="url(#frostGrad)" stroke="#8FC1E8" strokeWidth="0.8" />
          {/* drips */}
          <path
            d="M16 60c6 6 10-2 16 3s10-4 16 1 10-4 16 1 10-3 16 2 8-3 8-3"
            fill="none"
            stroke="#EAF6FF"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* gold accents */}
          {[24, 40, 56, 72, 88].map((x) => (
            <circle key={x} cx={x} cy={92} r="2" fill="#F2D48A" />
          ))}
          <rect x="6" y="100" width="108" height="6" rx="3" fill="#EAF6FF" stroke="#D9EEFF" strokeWidth="0.8" />
        </svg>
      </button>

      <p className="font-hand mt-2 text-lg text-ink-soft">tap the cake to blow the candles</p>

      {done && (
        <div className="relative">
          <Confetti />
          <div className="fade-in-up relative z-10 mt-4">
            <p className="font-script text-4xl text-deep">Happy Birthday, {CONFIG.recipientName}! 🎉</p>
            <p className="font-hand mt-1 text-xl text-ink-soft">Your wish is on its way ✨</p>
          </div>
        </div>
      )}
    </section>
  );
}
