import { CONFIG } from "@/lib/bestie-config";
import { Ribbon, Sparkle } from "./svg";

export function Hero() {
  return (
    <header className="px-6 pb-10 pt-14 text-center">
      <div className="mx-auto w-fit float-soft">
        <Ribbon size={64} />
      </div>
      <h1 className="font-script mt-2 leading-[1.05] text-deep" style={{ fontSize: "clamp(40px,11vw,64px)" }}>
        Happy Birthday, Bestie
      </h1>
      <p className="font-script name-gradient mt-1" style={{ fontSize: "clamp(34px,9vw,52px)" }}>
        {CONFIG.recipientName}
      </p>
      <span className="age-pill font-body mt-4">
        {CONFIG.ageText}
        <Sparkle size={15} />
      </span>
      <p className="font-hand mx-auto mt-5 max-w-xs text-xl text-ink-soft">
        the world's cutest bestie just got a whole year cuter
      </p>
    </header>
  );
}
