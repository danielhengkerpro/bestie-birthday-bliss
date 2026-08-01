import { CONFIG } from "@/lib/bestie-config";
import { useReveal } from "@/hooks/use-reveal";

export function Letter() {
  const { ref, visible } = useReveal();
  return (
    <section ref={ref} className="px-5 py-8">
      <div className="letter-card">
        {CONFIG.letter.map((line, i) => (
          <p
            key={i}
            className={`font-hand reveal text-2xl leading-snug text-ink ${visible ? "visible" : ""}`}
            style={{ transitionDelay: `${i * 150}ms` }}
          >
            {line}
          </p>
        ))}
        <p
          className={`font-hand reveal mt-6 text-right text-2xl text-deep ${visible ? "visible" : ""}`}
          style={{ transitionDelay: `${CONFIG.letter.length * 150}ms` }}
        >
          Love always, {CONFIG.senderName} 💙
        </p>
      </div>
    </section>
  );
}
