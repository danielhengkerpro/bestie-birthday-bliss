import { MusicNote } from "./svg";

export function MusicButton({
  playing,
  toast,
  onToggle,
}: {
  playing: boolean;
  toast: string | null;
  onToggle: () => void;
}) {
  return (
    <>
      <button
        type="button"
        onClick={onToggle}
        aria-label={playing ? "Mute music" : "Play music"}
        className={`music-btn ${playing ? "is-playing" : ""}`}
      >
        <MusicNote size={22} />
      </button>
      {toast && <div className="music-toast font-body">{toast}</div>}
    </>
  );
}
