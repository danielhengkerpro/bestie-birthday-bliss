/** Shared inline-SVG decorations. No emoji graphics anywhere. */

export function Sparkle({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 1c.7 4.6 2.4 7.3 11 11-8.6 3.7-10.3 6.4-11 11-.7-4.6-2.4-7.3-11-11 8.6-3.7 10.3-6.4 11-11Z"
        fill="url(#sparkGrad)"
        opacity="0.9"
      />
      <defs>
        <linearGradient id="sparkGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#BBDCF5" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function GoldStar({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9L12 2.5Z"
        fill="#F2D48A"
        stroke="#E5C070"
        strokeWidth="0.8"
      />
    </svg>
  );
}

export function Ribbon({ size = 54, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size * 0.66} viewBox="0 0 90 60" className={className} aria-hidden="true">
      <path
        d="M45 30c-8-14-26-18-31-8s10 16 31 8Z"
        fill="#FFE9F0"
        stroke="#F4B8CE"
        strokeWidth="1.4"
      />
      <path
        d="M45 30c8-14 26-18 31-8s-10 16-31 8Z"
        fill="#FFE9F0"
        stroke="#F4B8CE"
        strokeWidth="1.4"
      />
      <path d="M45 31c-4 8-10 14-16 19" stroke="#F4B8CE" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M45 31c4 8 10 14 16 19" stroke="#F4B8CE" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <ellipse cx="45" cy="30" rx="6" ry="5" fill="#FFF6F9" stroke="#F4B8CE" strokeWidth="1.4" />
    </svg>
  );
}

export function HeartLock({ size = 54 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path
        d="M32 56S8 42 8 25.5C8 16.9 14.9 10 23.5 10c4.9 0 8.6 2.4 8.5 5.5C32 12.4 35.6 10 40.5 10 49.1 10 56 16.9 56 25.5C56 42 32 56 32 56Z"
        fill="url(#lockGrad)"
        stroke="#8FC1E8"
        strokeWidth="1.5"
      />
      <rect x="24" y="30" width="16" height="13" rx="3.5" fill="#FFFFFF" stroke="#4A7CA8" strokeWidth="1.6" />
      <path d="M27.5 30v-3.5a4.5 4.5 0 0 1 9 0V30" fill="none" stroke="#4A7CA8" strokeWidth="1.6" />
      <circle cx="32" cy="36.5" r="1.9" fill="#4A7CA8" />
      <defs>
        <linearGradient id="lockGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#D9EEFF" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Cupcake({ size = 96 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <path
        d="M50 16c-9 0-14 6-14 12 0 5 4 8 4 8h20s4-3 4-8c0-6-5-12-14-12Z"
        fill="#FFFFFF"
        stroke="#D9EEFF"
        strokeWidth="1.6"
      />
      <path
        d="M32 40h36c0 0-3 6-3 12 0 6 3 10 3 10H32s3-4 3-10c0-6-3-12-3-12Z"
        fill="#FFFFFF"
        stroke="#D9EEFF"
        strokeWidth="1.4"
      />
      <path d="M30 60h40l-6 26H36l-6-26Z" fill="#BBDCF5" stroke="#8FC1E8" strokeWidth="1.4" />
      <path d="M38 62l-2 22M50 62v22M62 62l2 22" stroke="#EAF6FF" strokeWidth="2" strokeLinecap="round" />
      <circle cx="44" cy="46" r="2" fill="#8FC1E8" />
      <circle cx="56" cy="50" r="2" fill="#F4B8CE" />
      <circle cx="50" cy="42" r="2" fill="#F2D48A" />
    </svg>
  );
}

export function CameraOutline({ size = 46 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect x="8" y="20" width="48" height="32" rx="7" fill="none" stroke="#8FC1E8" strokeWidth="1.6" />
      <path d="M24 20l4-6h8l4 6" fill="none" stroke="#8FC1E8" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="32" cy="36" r="9" fill="none" stroke="#8FC1E8" strokeWidth="1.6" />
      <circle cx="32" cy="36" r="3.6" fill="none" stroke="#BBDCF5" strokeWidth="1.4" />
      <circle cx="48" cy="27" r="1.8" fill="#BBDCF5" />
    </svg>
  );
}

export function TinyHeart({ size = 12, fill = "#BBDCF5" }: { size?: number; fill?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 21S3 15 3 9.5C3 6.5 5.4 4 8.4 4c1.7 0 3 .8 3.6 2 .6-1.2 1.9-2 3.6-2C18.6 4 21 6.5 21 9.5 21 15 12 21 12 21Z"
        fill={fill}
      />
    </svg>
  );
}

export function MusicNote({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M9 18.5a2.5 2.5 0 1 1-2.5-2.5c.6 0 1.1.2 1.5.5V5.5L18 3v3l-8 2.2v8.6c0 .2 0 .5-.1.7Z"
        fill="#4A7CA8"
      />
    </svg>
  );
}
