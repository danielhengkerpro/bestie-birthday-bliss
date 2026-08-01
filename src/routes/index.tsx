import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";

import { CONFIG } from "@/lib/bestie-config";
import { Petals } from "@/components/bestie/Petals";
import { LoadingScreen } from "@/components/bestie/LoadingScreen";
import { PasswordGate } from "@/components/bestie/PasswordGate";
import { BalloonPop } from "@/components/bestie/BalloonPop";
import { MusicButton } from "@/components/bestie/MusicButton";
import { Hero } from "@/components/bestie/Hero";
import { ReportCard } from "@/components/bestie/ReportCard";
import { Letter } from "@/components/bestie/Letter";
import { Checklist } from "@/components/bestie/Checklist";
import { PhotoBooth } from "@/components/bestie/PhotoBooth";
import { Cake } from "@/components/bestie/Cake";

const title = "Happy Birthday, Bestie 💙";
const description =
  "A soft blue birthday surprise for my best friend — balloon pops, a bestie report card, a friendship letter and a wish to blow out.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Stage = "loading" | "password" | "balloons" | "main";

function Index() {
  const [stage, setStage] = useState<Stage>("loading");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const startedRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastShown = useRef(false);

  useEffect(() => {
    const t = window.setTimeout(() => setStage("password"), 1500);
    return () => window.clearTimeout(t);
  }, []);

  const showToast = useCallback(() => {
    if (toastShown.current) return;
    toastShown.current = true;
    setToast("Add music.mp3 next to this file 💿");
    window.setTimeout(() => setToast(null), 4000);
  }, []);

  /** Must be called synchronously inside a real user-gesture handler. */
  const startMusic = useCallback(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    const audio = new Audio(`/${CONFIG.musicFile}`);
    audio.loop = true;
    audio.volume = 0.5;
    audio.addEventListener("error", showToast);
    audioRef.current = audio;
    audio
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  }, [showToast]);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) {
      startMusic();
      return;
    }
    if (audio.paused) {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } else {
      audio.pause();
      setPlaying(false);
    }
  }, [startMusic]);

  useEffect(() => () => audioRef.current?.pause(), []);

  return (
    <div className="bestie-root">
      <Petals />

      <LoadingScreen hidden={stage !== "loading"} />

      {stage === "password" && <PasswordGate onUnlock={() => setStage("balloons")} />}

      {stage === "balloons" && (
        <BalloonPop onFirstGesture={startMusic} onDone={() => setStage("main")} />
      )}

      {stage === "main" && (
        <main className="page-shell fade-in-up">
          <Hero />
          <ReportCard />
          <Letter />
          <Checklist />
          <PhotoBooth />
          <Cake />
          <footer className="font-hand pb-10 pt-4 text-center text-base text-ink-soft">
            made with love, bestie edition
          </footer>
        </main>
      )}

      {stage !== "loading" && (
        <MusicButton playing={playing} toast={toast} onToggle={toggleMusic} />
      )}
    </div>
  );
}
