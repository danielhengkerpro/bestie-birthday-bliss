# Bestie Birthday Bliss

# 🎂 Lovable Master Prompt — "Happy Birthday, Bestie" (Bestie Birthday Surprise Website — White & Blue Edition)

Paste everything below into Lovable. This generates a complete, mobile-first, viral-ready birthday surprise website for a best friend. Distinct from the pink romantic version: soft white + ice-blue palette, girly BFF energy, balloon-pop reveal, and a "Bestie Report Card" signature section.

---

## PROMPT (copy from here)

Build a single-page, mobile-first birthday surprise website called "Happy Birthday, Bestie" — a digital birthday experience for a best friend, designed to be opened on a phone (optimized for 320px–768px screens, TikTok traffic). It must feel soft, girly, joyful, playful, and heartwarming — like a cozy bestie sleepover. Use a near-white to ice-blue gradient background (linear-gradient: #F8FCFF → #EAF6FF → #D9EEFF, no harsh stops). Fonts: "Parisienne" for large script headings, "Nunito" (round, friendly) for body text, and "Caveat" for handwritten-style captions, grades, and photo captions — load from Google Fonts.

### CRITICAL — THE FLOATING PETALS (most important visual element)

Do NOT use flower emojis (no 🌸 🌺 🌷 🌼 🏵️ 🪷 💮) anywhere in the design. Instead, create custom soft-textured petals:

- Render each petal as an inline SVG with a smooth petal shape (rounded teardrop / 4-petal blossom silhouette) filled with a soft radial or linear gradient (white → ice blue #D9EEFF, or white → powder blue #BBDCF5, or white → soft blush #FFE9F0 for a tiny girly pop) and a gentle blur filter (feGaussianBlur or CSS filter: blur(0.5px)) so they look delicate, silky, almost watercolor.

- Petal texture must look soft and matte — like tissue paper or silk — never glossy, never cartoonish.

- 3–4 petal variants: a single rounded petal, a small 4-petal blossom, a curled petal (path with a slight fold), and a tiny scattered petal.

- Also include 2–3 tiny SVG sparkle stars (4-point, soft white-blue) drifting upward slowly between the petals for a dreamy girly ambience.

- Animate petals falling continuously from top to bottom of the viewport: each petal gets a random horizontal start position, random size (12–30px), random fall duration (9–20s), a gentle sway (translateX oscillation via CSS keyframes with custom properties) and a slow spin/rotation. Layered opacity 0.45–0.75 for depth. Staggered delays so the screen is never empty.

- Density: ~16–20 petals on mobile, ~30 on desktop. They must stay subtle — background ambience.

- Respect prefers-reduced-motion: reduce petal count and speed if the user has that setting.

### COLOR PALETTE

Use these exact values as CSS variables:

- --white: #FFFFFF, --ice: #F8FCFF, --mist: #EAF6FF, --sky: #D9EEFF, --powder: #BBDCF5, --blue: #8FC1E8, --deep: #4A7CA8, --ink: #36566F, --ink-soft: #7C9AB5

- --blush: #FFE9F0 (tiny girly accent only — ribbons, hearts, small details), --blush-deep: #F4B8CE

- --gold: #F7E8C0 (soft gold for stars/seals/accents)

- Cards: frosted glass effect (rgba(255,255,255,0.75) + backdrop-filter blur(14px) + 1px white border), soft shadows (0 12px 44px rgba(143,193,232,0.22)), rounded corners 22px.

### EXPERIENCE FLOW (6 stages, in order)

1. **Loading screen** — full-screen soft ice gradient; a gently bobbing cupcake (inline SVG — white frosting swirl with blue sprinkles on a powder-blue wrapper, subtle scale pulse) above the script text "Frosting the cake…" with animated dots. Auto-fades after ~1.5s.

2. **Bestie check (password screen)** — frosted glass card: floating small heart-lock icon (inline SVG, not emoji), script title "Bestie check!", subtitle "Enter our secret code", centered numeric PIN input (4–6 digits), gradient "Open" button (blue gradient #9FD0F2 → #5FA8DC, soft shadow, press-down scale). Hint below: "Hint: her birthday (MMDD) 💙". Wrong password: shake the card and show "Hmm, that's not our code… try again 💙". Submit via button or Enter. Password: "0520" (configurable).

3. **Balloon pop reveal (signature moment)** — a soft sky scene (light gradient, few clouds as soft SVG blobs). Script text: "Pop the balloons to open your surprise 🎀". Six pastel balloons (inline SVG — balloon body with a subtle vertical highlight, knot, and a gently curved string; colors: white, powder blue, sky blue, ice blue, blush pink, soft gold) float up slowly from the bottom, staggered. Tap a balloon: it pops with a quick burst ring + a small scatter of confetti sprinkles (SVG circles/stars in blue/white/blush/gold), and a tiny frosted message card rises and fades in at that spot with a bestie compliment. After all six are popped, a centered script line appears: "Ready for the rest, bestie?" with a soft white "Let's go 💙" pill button that fades the whole screen out and reveals the main page. Each balloon is a ≥44px touch target.

4. **Main page** — sections scroll vertically (below).

5. **Music** — floating circular glass button fixed bottom-right (🎵 icon). IMPORTANT browser-autoplay rule: create the AudioContext and call .play() inside the FIRST user-gesture handler (the first balloon tap, or the "Let's go" button click) — never inside a setTimeout/state-change callback after a gesture, because Chrome and mobile Safari block deferred audio with NotAllowedError. Music loops, has a mute/unmute toggle, and a subtle pulsing ring while playing. Audio source: "music.mp3" in project root; if missing, show a one-time toast "Add music.mp3 next to this file 💿" — never throw console errors.

### MAIN PAGE SECTIONS (in order)

1. **Hero** — big script headline "Happy Birthday, Bestie" (Parisienne, clamp(40px,11vw,64px)), the recipient's name beneath in a gradient script (white → powder blue → deep blue), an age badge (soft blue pill: "Leveling up to 21 ✨" — SVG sparkle, not emoji), subtitle in Caveat "the world's cutest bestie just got a whole year cuter". Centered, generous padding. A small blush ribbon bow (inline SVG) sits above the headline as a girly accent.

2. **Bestie Report Card (signature section)** — the centerpiece. A white report-card card (slightly rotated -1deg, subtle paper texture via repeating-linear-gradient, a gold star sticker SVG in the corner, "BESTIE REPORT CARD" stamped in script at the top). Contents:

   - "Student: [name] · Subject: Being the best bestie" (Caveat, handwriting feel)

   - 6 rows, each: a subject label (Nunito, deep blue) on the left and a handwritten grade in Caveat on the right, with a small SVG star rating (3–5 stars, gold) beneath the grade. Default subjects: "Being the Cutest" A+, "Making Me Laugh" A+, "Giving the Best Advice" A+, "Sharing Snacks" A+, "Keeping My Secrets" A+, "Being a Good Influence" B+ (with a tiny Caveat note: "we're both a little chaotic").

   - "Teacher's comment" box (Caveat): "A delight to have in class. Never stop being you. Extra credit for the matching pajamas."

   - Rows fade up one by one on scroll (IntersectionObserver, stagger 120ms). The whole card has a gentle hover tilt (transform rotateX/rotateY following pointer, disabled on touch).

3. **Friendship letter** — white paper card (slightly rotated +1deg, double border, soft blue paper texture) with 5 warm paragraphs in Caveat (24px). Paragraphs fade up one by one on scroll (IntersectionObserver, stagger 150ms). Signed "Love always, [sender] 💙".

4. **The Bestie Checklist** — playful girly section. Script heading "The Bestie Checklist", subtitle "100% certified bestie behavior". A frosted card with 6 checklist rows (custom SVG checkbox square). Each row is tappable: tapping toggles the check with a springy pop and a tiny heart burst (SVG hearts in blush blue). Default items: "Matching pajamas", "3 a.m. deep talks", "Sharing fries (no questions asked)", "Inside jokes nobody else gets", "Finishing each other's sentences", "Dancing in the kitchen". At the bottom, a Caveat line: "All boxes ticked. You're officially my person."

5. **Photo booth strip** — heading "Bestie photo booth", a vertical strip of 4–6 instant-photo frames connected like a photo-booth print (white frame, 10px padding, each rotated -2deg to +2deg, small Caveat caption under each, tiny blush heart sticker on one frame). Photos from a configurable URL array with captions. Render conditionally: if photo.src is falsy, render the soft pastel gradient placeholder with a delicate line-art camera SVG DIRECTLY — never pass an empty string to an <img> element (that fires a broken-image error); also attach an onError handler on every <img> that swaps to the same placeholder if a URL fails to load. Scrolls as a natural part of the page (vertical), no horizontal overflow on mobile.

6. **Cake finale (signature moment)** — a large inline SVG birthday cake with ice-blue frosting, white layers, and soft gold accents, 4–5 lit candles. Flame = small SVG teardrop with a flicker animation. Above it, script text: "Make a wish…". The entire cake is tappable: on tap, the candle flames flicker and fade out one by one (each with a tiny smoke puff — soft gray-white SVG circle fading up), then a big confetti explosion (30+ pastel SVG pieces in blue/white/blush/gold bursting with random velocities, rotation, gravity fall) plus the text "Happy Birthday, [name]! 🎉" fades in with "Your wish is on its way ✨". Make the whole cake a ≥44px touch target; add a small hint below: "tap the cake to blow the candles".

7. **Footer** — tiny centered "made with love, bestie edition" in Caveat.

### INTERACTIONS & MOTION RULES

- All scroll reveals use IntersectionObserver (threshold ~0.15), add a "visible" class, then unobserve. Start: opacity 0 + translateY(28px). Transition: 0.8s, cubic-bezier(0.22,1,0.36,1).

- Springy cubic-bezier(0.34,1.56,0.64,1) for taps/presses (balloon pops, checkboxes, buttons); buttery cubic-bezier(0.65,0.05,0.36,1) for reveals. Buttons press down with scale(0.95).

- Balloon pop, confetti, and candle flames are transform/opacity-only animations for smoothness on older phones.

- Pause heavy animations off-screen; keep petals and sparkles running (transform-only, cheap).

- Zero console errors. All audio promises caught. Clean, commented code.

### EASY CUSTOMIZATION (build this in)

At the top of the main component, create one clearly-commented CONFIG object:

const CONFIG = {

  recipientName: "Bestie",

  senderName: "Your bestie",

  ageText: "Leveling up to 21 ✨",

  birthday: "2005-05-20",          // used for password and age

  password: "0520",                // hint: birthday MMDD

  passwordHint: "Her birthday (MMDD) 💙",

  musicFile: "music.mp3",

  popMessages: [ /* 6 balloon compliments */ ],

  letter: [ /* 5 friendship paragraphs */ ],

  reportCard: [ /* 6 {subject, grade, note} items */ ],

  teacherComment: "…",

  checklist: [ /* 6 bestie behavior items */ ],

  photos: [ /* {src, caption} items — empty src = placeholder */ ],

  showCake: true

};

Every text, date, password, photo, and the music file driven by this object — a non-coder personalizes the whole site in under 10 minutes by editing only these values. Render sections from CONFIG (map over arrays), never hardcode content.

### DEFAULT COPY (use unless asked otherwise)

- Pop messages (6): (1) "You're my person — forever and always." (2) "Thanks for being the crazy to my calm." (3) "Besties don't happen by accident. Soulmates, just not the romantic kind." (4) "You turn ordinary days into sleepovers." (5) "I'd share my fries with you. That's real love." (6) "You + me = trouble (the good kind)."

- Letter (5): (1) "Happy birthday to my favorite person in the whole world." (2) "Thank you for every late-night talk, every silly dance, and every time you just got it." (3) "You make life softer, funnier, and so much better just by being in it." (4) "May this year be full of cake, laughter, and dreams that actually come true." (5) "I'll be right beside you — for every birthday, every adventure, and every chaotic plan we make."

- Report card subjects: (1) "Being the Cutest" A+ (2) "Making Me Laugh" A+ (3) "Giving the Best Advice" A+ (4) "Sharing Snacks" A+ (5) "Keeping My Secrets" A+ (6) "Being a Good Influence" B+ — note: "we're both a little chaotic". Teacher's comment: "A delight to have in class. Never stop being you. Extra credit for the matching pajamas."

- Checklist: "Matching pajamas", "3 a.m. deep talks", "Sharing fries (no questions asked)", "Inside jokes nobody else gets", "Finishing each other's sentences", "Dancing in the kitchen".

- Photos: 6 slots — "us being cute", "the photo booth disaster", "matching fits", "golden hour besties", "that one time", "today + forever".

### TECHNICAL REQUIREMENTS

- React + Tailwind is fine, or plain CSS-in-JS — whichever keeps it single-page and fast (<2s load on 4G).

- Mobile-first: test at 320px, 375px, 768px. No horizontal overflow. Touch targets ≥44px. Safe-area padding for notched phones.

- Desktop ≥900px: content max-width 640px centered; report card and photo strip adapt gracefully.

- No external images except Google Fonts and the user's own photos/music. All petals, sparkles, balloons, cake, candles, confetti, icons are inline SVG. No stock photos. FLOWER EMOJIS are banned everywhere (🌸 🌺 🌷 🌼 🏵️ 🪷 💮 and ✿❀). Small inline text emojis (🎵 🎀 💙 🎉 ✨) are allowed ONLY as inline string literals inside small labels/hints — never as decorative graphics; every decorative element must be inline SVG.

- No console errors, no unhandled promise rejections. Handle missing music/photos gracefully (conditional placeholder render + onError fallback, never an empty <img src>).

Build it beautifully — this is meant to make your bestie smile so hard their cheeks hurt. 💙

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/df1872f7-b68f-4314-b5aa-95e9402a67b7).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
