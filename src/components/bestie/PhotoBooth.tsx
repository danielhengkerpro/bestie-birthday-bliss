import { useState } from "react";
import { CONFIG } from "@/lib/bestie-config";
import { useReveal } from "@/hooks/use-reveal";
import { CameraOutline, TinyHeart } from "./svg";

function Placeholder() {
  return (
    <div className="photo-placeholder">
      <CameraOutline />
    </div>
  );
}

function Frame({ src, caption, rotate, sticker }: { src: string; caption: string; rotate: number; sticker: boolean }) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;

  return (
    <figure className="photo-frame" style={{ transform: `rotate(${rotate}deg)` }}>
      {sticker && (
        <span className="photo-sticker">
          <TinyHeart size={18} fill="#F4B8CE" />
        </span>
      )}
      {showImage ? (
        <img
          src={src}
          alt={caption}
          loading="lazy"
          className="photo-img"
          onError={() => setFailed(true)}
        />
      ) : (
        <Placeholder />
      )}
      <figcaption className="font-hand mt-2 text-center text-lg text-ink-soft">{caption}</figcaption>
    </figure>
  );
}

export function PhotoBooth() {
  const { ref, visible } = useReveal();
  return (
    <section ref={ref} className="px-5 py-8 text-center">
      <h2 className="font-script text-4xl text-deep">Bestie photo booth</h2>
      <div className={`photo-strip reveal mt-5 ${visible ? "visible" : ""}`}>
        {CONFIG.photos.map((p, i) => (
          <Frame
            key={i}
            src={p.src}
            caption={p.caption}
            rotate={((i % 3) - 1) * 2}
            sticker={i === 1}
          />
        ))}
      </div>
    </section>
  );
}
