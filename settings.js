// ============================================================
// SETTINGS FOR THIS COPY OF THE GAME  (edit freely)
// Everything personal lives in the "custom" folder.
// ============================================================
self.MESSAGES = {
  // --- Identity: CHANGE THESE for every copy so two copies never share saved data ---
  appName: "My Wordle",           // shown in the title bar and the home-screen name
  storageKey: "wordle-kit-v1",     // unique per copy, e.g. "wordle-sam"
  cacheName: "wordle-kit",         // unique per copy, e.g. "wordle-sam-files"

  // --- Behavior ---
  startupGreeting: "bubble",       // "bubble" (nickname greeting) or "splash" (jokes screen)
  bubbleSeconds: 4,                // how long greeting / win / loss bubbles stay
  definitionSeconds: 5,            // how long a definition stays
  quickWinMax: 3,                  // wins in this many guesses or fewer use quick.txt
  maxHints: 2,                     // hints allowed per puzzle
  completerMin: 3,                 // Word Completer helps after this many letters

  // --- Hint wording ---
  hintButton: "Imma need a hint",  // label on the menu button
  hintPrefix: "Hint",              // e.g. "Hint: letter 3 is R"
  noMoreHints: "No more hints. You’ve got this!",

  // --- Pictures (in custom/img) ---
  winImages: 6,                    // how many pictures are in custom/img/win (1.jpg, 2.jpg, ...)
  lossImages: 6,                   // how many pictures are in custom/img/loss
  definitionCat: "custom/img/speaker.jpg",  // picture that "speaks" each definition
  hintCat: "custom/img/hint.jpg",           // picture on the hint button and strip

  // --- Short messages in the stats box ({n} = streak count) ---
  win: [
    "Nailed it!",
    "Brilliant.",
    "Look at you go."
  ],
  lose: [
    "So close. The next one's yours.",
    "Tough word. On to the next."
  ],
  streak: [
    "{n} wins in a row. Keep it going!",
    "A {n}-game streak. Impressive."
  ],

  // --- Only used if startupGreeting is "splash" ---
  greetings: {
    "morning": [
      "Good morning! Five letters stand between you and coffee.",
      "Rise and guess."
    ],
    "afternoon": [
      "Good afternoon! Time for a brain stretch.",
      "Lunch break? Perfect timing."
    ],
    "evening": [
      "Good evening! Let's wind down with some words.",
      "Evening puzzler, welcome back."
    ],
    "night": [
      "Still up? Just one more word.",
      "Late-night letters. Let's go."
    ]
  },
  jokes: [
    "Why did the word go to therapy? It had too many unresolved letters.",
    "I told my vowels a joke. They said it was just A, E, I, O, 'U'.",
    "What's a wordle player's favorite snack? Grape... no, GRAPE. Green, obviously."
  ],
  prompts: []
};
