import { useState } from "react";
import { CONFIG } from "@/lib/bestie-config";
import { HeartLock } from "./svg";

export function PasswordGate({ onUnlock }: { onUnlock: () => void }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);

  const submit = () => {
    if (value.trim() === CONFIG.password) {
      onUnlock();
      return;
    }
    setError(true);
    setShake(true);
    window.setTimeout(() => setShake(false), 500);
  };

  return (
    <div className="stage-center">
      <div className={`glass w-full max-w-sm px-6 py-9 text-center ${shake ? "is-shaking" : ""}`}>
        <div className="float-soft mx-auto mb-4 w-fit">
          <HeartLock />
        </div>
        <h1 className="font-script text-4xl text-deep">Bestie check!</h1>
        <p className="font-body mt-1 text-sm text-ink-soft">Enter our secret code</p>

        <form
          className="mt-6"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <input
            inputMode="numeric"
            autoComplete="off"
            maxLength={6}
            value={value}
            onChange={(e) => {
              setValue(e.target.value.replace(/\D/g, ""));
              setError(false);
            }}
            aria-label="Secret code"
            placeholder="••••"
            className="font-body h-14 w-full rounded-2xl border border-white bg-white/70 text-center text-2xl tracking-[0.5em] text-deep outline-none placeholder:text-powder focus:ring-2 focus:ring-powder"
          />
          <button type="submit" className="btn-blue mt-4 w-full">
            Open
          </button>
        </form>

        <p className="font-hand mt-4 text-base text-ink-soft">Hint: {CONFIG.passwordHint}</p>
        {error && (
          <p className="font-body mt-2 text-sm text-blush-deep">
            Hmm, that's not our code… try again 💙
          </p>
        )}
      </div>
    </div>
  );
}
