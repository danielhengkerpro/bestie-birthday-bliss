import { useEffect, useMemo, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-reveal";

/** Four soft, matte petal silhouettes rendered as inline SVG (never emoji). */
function PetalSvg({ variant, size }: { variant: number; size: number }) {
  const gradId = `petalGrad${variant}`;
  const grads: [string, string] = (
    [
      ["#FFFFFF", "#D9EEFF"],
      ["#FFFFFF", "#BBDCF5"],
      ["#FFFFFF", "#FFE9F0"],
      ["#F8FCFF", "#D9EEFF"],
    ] as [string, string][]
  )[variant] ?? ["#FFFFFF", "#D9EEFF"];


  const shapes = [
    // single rounded petal
    <path key="a" d="M32 4c14 10 20 22 20 32 0 14-9 22-20 22S12 50 12 36C12 26 18 14 32 4Z" fill={`url(#${gradId})`} />,
    // small 4-petal blossom
    <g key="b">
      <ellipse cx="32" cy="17" rx="11" ry="15" fill={`url(#${gradId})`} />
      <ellipse cx="32" cy="47" rx="11" ry="15" fill={`url(#${gradId})`} />
      <ellipse cx="17" cy="32" rx="15" ry="11" fill={`url(#${gradId})`} />
      <ellipse cx="47" cy="32" rx="15" ry="11" fill={`url(#${gradId})`} />
    </g>,
    // curled petal with a fold
    <g key="c">
      <path d="M20 8c22 4 32 20 30 34-2 12-14 18-24 12C14 47 10 26 20 8Z" fill={`url(#${gradId})`} />
      <path d="M24 14c10 12 14 26 12 38" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="2" fill="none" />
    </g>,
    // tiny scattered petal
    <ellipse key="d" cx="32" cy="32" rx="12" ry="20" fill={`url(#${gradId})`} transform="rotate(24 32 32)" />,
  ];

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" style={{ filter: "blur(0.5px)" }}>
      <defs>
        <radialGradient id={gradId} cx="35%" cy="25%" r="80%">
          <stop offset="0%" stopColor={grads[0]} />
          <stop offset="100%" stopColor={grads[1]} />
        </radialGradient>
      </defs>
      {shapes[variant]}
    </svg>
  );
}

function SparkStar({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 0c1 7.5 3.5 10.5 12 12-8.5 1.5-11 4.5-12 12-1-7.5-3.5-10.5-12-12C8.5 10.5 11 7.5 12 0Z"
        fill="#FFFFFF"
        opacity="0.85"
      />
    </svg>
  );
}

/** Ambient falling petals + drifting sparkles. Transform/opacity only. */
export function Petals() {
  const reduced = usePrefersReducedMotion();
  // Randomised positions differ between server and client, so only render
  // the ambience after mount to avoid hydration mismatches.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const petals = useMemo(() => {
    const count = reduced ? 8 : 30;
    return Array.from({ length: count }, (_, i) => {
      const r = (n: number) => Math.random() * n;
      return {
        id: i,
        variant: i % 4,
        size: 12 + r(18),
        left: r(100),
        duration: (reduced ? 24 : 9) + r(11),
        delay: -r(20),
        sway: 20 + r(50),
        spin: 180 + r(360),
        opacity: 0.45 + r(0.3),
      };
    });
  }, [reduced]);

  const sparkles = useMemo(
    () =>
      Array.from({ length: reduced ? 2 : 4 }, (_, i) => ({
        id: i,
        size: 8 + Math.random() * 8,
        left: Math.random() * 100,
        duration: 12 + Math.random() * 10,
        delay: -Math.random() * 14,
      })),
    [reduced],
  );

  if (!mounted) return null;

  return (
    <div className="petal-field" aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal petal--mobile-hide"
          data-index={p.id}
          style={
            {
              left: `${p.left}%`,
              opacity: p.opacity,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              "--sway": `${p.sway}px`,
              "--spin": `${p.spin}deg`,
            } as React.CSSProperties
          }
        >
          <PetalSvg variant={p.variant} size={p.size} />
        </span>
      ))}
      {sparkles.map((s) => (
        <span
          key={`s${s.id}`}
          className="spark"
          style={{
            left: `${s.left}%`,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        >
          <SparkStar size={s.size} />
        </span>
      ))}
    </div>
  );
}
