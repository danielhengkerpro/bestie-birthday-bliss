import { useState } from "react";
import { CONFIG } from "@/lib/bestie-config";
import { useReveal } from "@/hooks/use-reveal";
import { TinyHeart } from "./svg";

function CheckBox({ checked }: { checked: boolean }) {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true" className="shrink-0">
      <rect x="1.5" y="1.5" width="23" height="23" rx="7" fill="#FFFFFF" stroke="#BBDCF5" strokeWidth="1.6" />
      {checked && (
        <path
          d="M7 13.5l4 4 8-9"
          fill="none"
          stroke="#4A7CA8"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

export function Checklist() {
  const { ref, visible } = useReveal();
  const [checked, setChecked] = useState<number[]>([]);
  const [bursting, setBursting] = useState<number | null>(null);

  const toggle = (i: number) => {
    setChecked((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));
    setBursting(i);
    window.setTimeout(() => setBursting((b) => (b === i ? null : b)), 650);
  };

  return (
    <section ref={ref} className="px-5 py-8 text-center">
      <h2 className="font-script text-4xl text-deep">The Bestie Checklist</h2>
      <p className="font-body mt-1 text-sm text-ink-soft">100% certified bestie behavior</p>

      <div className="glass mt-5 px-4 py-3 text-left">
        {CONFIG.checklist.map((item, i) => {
          const on = checked.includes(i);
          return (
            <button
              key={item}
              type="button"
              onClick={() => toggle(i)}
              aria-pressed={on}
              className={`check-row reveal ${visible ? "visible" : ""}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <span className={on ? "pop-spring" : ""}>
                <CheckBox checked={on} />
              </span>
              <span className={`font-body text-[15px] ${on ? "text-ink-soft line-through" : "text-ink"}`}>
                {item}
              </span>
              {bursting === i && (
                <span className="heart-burst" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, h) => (
                    <span
                      key={h}
                      className="heart-bit"
                      style={
                        {
                          "--dx": `${(h - 2) * 14}px`,
                          "--dy": `${-26 - Math.random() * 18}px`,
                        } as React.CSSProperties
                      }
                    >
                      <TinyHeart size={12} fill={h % 2 ? "#BBDCF5" : "#F4B8CE"} />
                    </span>
                  ))}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <p className="font-hand mt-4 text-xl text-deep">All boxes ticked. You're officially my person.</p>
    </section>
  );
}
