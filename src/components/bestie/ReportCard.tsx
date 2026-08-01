import { useRef, useState } from "react";
import { CONFIG } from "@/lib/bestie-config";
import { useReveal } from "@/hooks/use-reveal";
import { GoldStar } from "./svg";

export function ReportCard() {
  const { ref, visible } = useReveal();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState("");

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setTilt(`rotate(-1deg) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`);
  };

  return (
    <section ref={ref} className="px-5 py-8">
      <div
        ref={cardRef}
        onPointerMove={onMove}
        onPointerLeave={() => setTilt("")}
        className={`paper-card reveal ${visible ? "visible" : ""}`}
        style={{ transform: tilt || undefined }}
      >
        <span className="star-sticker">
          <GoldStar size={30} />
        </span>
        <h2 className="font-script text-center text-3xl text-deep">Bestie Report Card</h2>
        <p className="font-hand mt-1 text-center text-lg text-ink-soft">
          Student: {CONFIG.recipientName} · Subject: Being the best bestie
        </p>

        <div className="mt-5 space-y-3">
          {CONFIG.reportCard.map((row, i) => (
            <div
              key={row.subject}
              className={`report-row reveal ${visible ? "visible" : ""}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div>
                <p className="font-body text-sm font-bold text-deep">{row.subject}</p>
                {row.note && <p className="font-hand text-base text-ink-soft">{row.note}</p>}
              </div>
              <div className="text-right">
                <p className="font-hand text-3xl leading-none text-blue">{row.grade}</p>
                <div className="mt-1 flex justify-end gap-0.5">
                  {Array.from({ length: row.stars }, (_, s) => (
                    <GoldStar key={s} size={11} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="comment-box font-hand mt-5">
          <p className="font-body mb-1 text-[11px] uppercase tracking-widest text-ink-soft">
            Teacher's comment
          </p>
          <p className="text-lg text-ink">{CONFIG.teacherComment}</p>
        </div>
      </div>
    </section>
  );
}
