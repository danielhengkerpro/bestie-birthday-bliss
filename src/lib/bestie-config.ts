/**
 * ============================================================
 *  EDIT ONLY THIS FILE TO PERSONALIZE THE WHOLE WEBSITE 💙
 * ============================================================
 *  Every text, date, password, photo and the music file below
 *  drives the entire experience. No code knowledge needed.
 */
export const CONFIG = {
  recipientName: "Bestie",
  senderName: "Your bestie",
  ageText: "Leveling up to 21",
  birthday: "2005-05-20", // used for the password hint & age
  password: "0520", // hint: birthday in MMDD
  passwordHint: "Her birthday (MMDD) 💙",
  musicFile: "music.mp3", // place music.mp3 in the /public folder

  /** 6 compliments — one per balloon */
  popMessages: [
    "You're my person — forever and always.",
    "Thanks for being the crazy to my calm.",
    "Besties don't happen by accident. Soulmates, just not the romantic kind.",
    "You turn ordinary days into sleepovers.",
    "I'd share my fries with you. That's real love.",
    "You + me = trouble (the good kind).",
  ],

  /** 5 friendship letter paragraphs */
  letter: [
    "Happy birthday to my favorite person in the whole world.",
    "Thank you for every late-night talk, every silly dance, and every time you just got it.",
    "You make life softer, funnier, and so much better just by being in it.",
    "May this year be full of cake, laughter, and dreams that actually come true.",
    "I'll be right beside you — for every birthday, every adventure, and every chaotic plan we make.",
  ],

  /** 6 report card rows */
  reportCard: [
    { subject: "Being the Cutest", grade: "A+", stars: 5, note: "" },
    { subject: "Making Me Laugh", grade: "A+", stars: 5, note: "" },
    { subject: "Giving the Best Advice", grade: "A+", stars: 5, note: "" },
    { subject: "Sharing Snacks", grade: "A+", stars: 4, note: "" },
    { subject: "Keeping My Secrets", grade: "A+", stars: 5, note: "" },
    {
      subject: "Being a Good Influence",
      grade: "B+",
      stars: 3,
      note: "we're both a little chaotic",
    },
  ],
  teacherComment:
    "A delight to have in class. Never stop being you. Extra credit for the matching pajamas.",

  /** 6 checklist items */
  checklist: [
    "Matching pajamas",
    "3 a.m. deep talks",
    "Sharing fries (no questions asked)",
    "Inside jokes nobody else gets",
    "Finishing each other's sentences",
    "Dancing in the kitchen",
  ],

  /** Photo booth strip — leave src empty ("") for a cute placeholder */
  photos: [
    { src: "", caption: "us being cute" },
    { src: "", caption: "the photo booth disaster" },
    { src: "", caption: "matching fits" },
    { src: "", caption: "golden hour besties" },
    { src: "", caption: "that one time" },
    { src: "", caption: "today + forever" },
  ],

  showCake: true,
};

export type BestieConfig = typeof CONFIG;
