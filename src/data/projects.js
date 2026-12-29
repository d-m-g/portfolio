// ── Edit your projects here ───────────────────────────────────────
// Order matters — it's the curation. Most important first.
//
// `projects` get a moving preview: public/work/<clip>.mp4, plus a .webp poster
// that is the clip's first frame, so nothing jumps when it starts. 16:10, muted.
// `how` and `facts` are for the popup.
// `earlier` is the plain list underneath.
export const projects = [
  {
    clip: "architype",
    title: "ArchiType",
    year: "2026",
    context: "Junction 2026 · Team of four",
    blurb:
      "Ask a floor plan a question and see where on the drawing the answer comes from. It was right on 82% of 1,000 held-out questions, at a third of the cost of a plain vision model.",
    tags: ["Python", "Computer vision", "Three.js"],
    live: "https://blueprints.d-m-g.dev",
    repo: "https://github.com/d-m-g/architype",
    how: "A question becomes a small query that runs on the plan's own geometry: rooms, doors, windows and fixtures. Scanned plans first go through a detector we trained at the weekend. When no query fits, or the answer looks unsure, a vision model takes over. Every answer marks its evidence on the drawing and says how sure it is.",
    facts: [
      ["Right on 1,000 questions", "82%"],
      ["Best plain vision model", "77%"],
      ["Cost of those 1,000", "$0.91 against $2.61"],
    ],
  },
  {
    clip: "broldo",
    title: "Broldo",
    year: "2026",
    context: "Built with a small team",
    blurb:
      "One toolkit for Twitch and Kick streamers: chat bot, alerts, song requests, overlays and games that viewers play from the chat. Now on a waitlist.",
    tags: ["React", "TypeScript", "Python"],
    live: "https://broldo.com",
    how: "Every tool is a service of its own with its own address, and one dashboard brings them together. A streamer adds a single link to their streaming software and places alerts, counters, chat and games on one canvas.",
    facts: [
      ["Platforms", "Twitch and Kick"],
      ["Status", "Waitlist open"],
    ],
  },
  {
    clip: "city",
    title: "A city for AI agents",
    year: "2026",
    context: "Personal project",
    blurb:
      "Each project gets a room, and coding agents walk to work in it. You see who is busy, who is done and who needs help, in the browser or as a wallpaper.",
    tags: ["Three.js", "JavaScript", "Swift"],
    live: "https://city.d-m-g.dev",
    how: "Small programs on my Mac report what the coding agents are doing, and the city acts it out: people walk to a room, sit down, or wait for help. As a wallpaper it lies under the desktop icons and still takes clicks. When windows cover it, it stops drawing to save power.",
    facts: [
      ["Power while you watch", "0.6 to 1 W on the chip"],
      ["Frame rate", "60 while moving, 30 at rest, 10 on a low battery"],
    ],
  },
  {
    clip: "wipeday",
    title: "Wipeday",
    year: "2026",
    context: "Personal project",
    blurb:
      "A free wiki for the game Rust: 19 monuments with their puzzles step by step in 3D, raid costs, loot tables and the tech tree, all read from the game's own files.",
    tags: ["JavaScript", "Node.js", "Three.js"],
    live: "https://rust.d-m-g.dev",
    how: "My own scripts read the game's files and pull out the layouts, puzzles, loot tables and build costs. The site then shows each monument on its real layout, with every card room and fuse in order. The raid calculator finds the cheapest mix of explosives for any wall or door.",
    facts: [
      ["Monuments", "19"],
      ["Price", "Free, no ads, no sign-up"],
    ],
  },
  {
    clip: "pecto",
    light: true, // the site has no dark theme, so its preview is dimmed
    title: "Pecto",
    year: "2023 — 2026",
    context: "ThinkAi OY",
    blurb:
      "A language-learning app you can use with your hands full. I built the iOS UI from Figma in SwiftUI, worked on the Python backend and the Android app, and took it through App Store release.",
    tags: ["Swift", "SwiftUI", "Python"],
    live: "https://pecto.ai",
    how: "You listen, and answer with the buttons on your steering wheel or earbuds: next if a word was easy, back if it was hard. A spaced-repetition scheduler brings each word back shortly before you would forget it. The vocabulary follows real course books.",
    facts: [
      ["Platforms", "iOS and Android"],
      ["Reviews", "FSRS scheduler"],
    ],
  },
  {
    clip: "decline",
    title: "Steam Decline Watch",
    year: "2026",
    context: "Machine learning · Team of two",
    blurb:
      "Scores every live Steam game for the risk of losing half its players against the market. Reviewing the riskiest 10% catches 65% of the collapses, and every score comes with its reasons.",
    tags: ["Python", "scikit-learn", "Pandas"],
    live: "https://decline.d-m-g.dev",
    repo: "https://github.com/d-m-g/steam-games-life-analysis",
    how: "The model reads 90 days of player counts, Twitch attention and store data for every live game. Then it estimates the chance that the game ends up below half of where a typical game does. We tested it month by month on games it had not seen.",
    facts: [
      ["Collapses caught by the riskiest 10%", "65%"],
      ["Same list from the plain trend", "48%"],
      ["Live games scored", "About 1,550"],
    ],
  },
  {
    clip: "todo",
    title: "Todo",
    year: "2026",
    context: "Personal project",
    blurb:
      "Type or say a line, and Claude turns it into a task with a deadline, an estimate and a time in the day. The card shows only what is running, what is slipping and what is next.",
    tags: ["React", "SQLite", "Claude", "Whisper"],
    live: "https://todo.d-m-g.dev/demo",
    how: "Claude reads each new line next to the open tasks, so importance is judged against everything else. It notices duplicates, and tasks that have to wait for another one. The app plans at most two fixed blocks a day, and reads and writes my iCloud calendar. Speech becomes text on my own server, and the recording is deleted right after.",
    facts: [
      ["Planned blocks a day", "Two at most"],
      ["Data", "One SQLite file and a daily backup"],
    ],
  },
  {
    clip: "kimmo",
    title: "Kimmo",
    year: "2026",
    context: "Personal project",
    blurb:
      "A student cup game for 1 to 8 players in the browser. Bounce into your cup, pass it left, stack anyone too slow. The server runs the rules at 30 frames a second, and bots fill empty seats.",
    tags: ["JavaScript", "Cloudflare", "WebSockets"],
    live: "https://kimmo.d-m-g.dev",
    how: "The same rules run on the server and in the browser. The server has the last word, and judges each shot at the moment the player was looking at, so a slow connection is fair and a changed client gains nothing. Lose, and you have chores to do before the next round.",
    facts: [
      ["Players", "1 to 8"],
      ["Server", "30 frames a second"],
      ["Tables", "Kept in memory, gone after 10 minutes"],
    ],
  },
  {
    clip: "colonizers",
    title: "DMG Colonizers",
    year: "2026",
    context: "Personal project · Discord",
    blurb:
      "A board game of settling, trading and sailing that runs inside a Discord voice channel. Two to four players share one 3D board, and bots take the seats nobody wants.",
    tags: ["Three.js", "Node.js", "Discord SDK"],
    how: "The board is new in every game: random islands with harbours, a robber and a pirate. The server runs all the rules and checks each move. Everyone in the voice channel sees the same board, and joining takes one click.",
    facts: [
      ["Players", "2 to 4, or bots"],
      ["Self-test", "80 full bot games"],
    ],
  },
  {
    clip: "study",
    title: "Study",
    year: "2026",
    context: "Personal project",
    blurb:
      "My own courses for university: chapters with figures you can play with, proofs that fold open, quizzes and spaced review. Written with no framework and no dependencies.",
    tags: ["JavaScript", "SVG", "Node.js"],
    live: "https://learn.d-m-g.dev/demo",
    how: "Each topic is a short course written in plain text files. The figures are small programs: in one you play a game against an exact solver, which can tell you who wins from any position. Python examples run in the browser, closed off from everything else.",
    facts: [
      ["Dependencies to install", "None"],
      ["Progress", "Follows me between devices"],
    ],
  },
  {
    clip: "tracker",
    title: "Work Tracker",
    year: "2026",
    context: "Personal project",
    blurb:
      "A work timer I host myself. A web page, a menu-bar widget and macOS Shortcuts all talk to one small Python core, so the hours can never disagree. The demo needs no login.",
    tags: ["Python", "React", "Swift"],
    live: "https://tracker.d-m-g.dev/demo",
    repo: "https://github.com/d-m-g/work-tracker",
    how: "Every session is one readable JSON file, written so that a crash can't leave half of it behind. The command line, the web page, the menu-bar widget and the Shortcuts all use the same Python code to change it.",
    facts: [
      ["Python packages needed", "None"],
      ["Works from", "Terminal, web, menu bar, Shortcuts"],
    ],
  },
  {
    clip: "rauhan",
    light: true,
    title: "Rauhan Village",
    year: "2026",
    context: "Client work",
    blurb:
      "The website of an apart-hotel in Rauha, by Lake Saimaa: apartments, activities, services and booking requests.",
    tags: ["React", "Next.js"],
    live: "https://rauhanvillage-site.vercel.app",
    how: "Guests look through the apartments, photos and activities, find the place on a map and ask for a room. The request goes to the hotel by email. The layout was reworked for phones after launch.",
    facts: [
      ["Pages", "Apartments, services, activities, photos"],
    ],
  },
];

export const earlier = [
  { title: "Poké Bingo", year: "2026", context: "Personal project", blurb: "A shared board that tells a group which Pokémon they still need and where each one spawns." },
  { title: "StreamerIntelligence", year: "2026", context: "With a teammate", blurb: "Finds the moments worth clipping in a multi-streamer event and lines up every point of view on one clock." },
  { title: "Aldanex Tech", year: "2026", context: "Client work", blurb: "A company site for an IT consultancy.", live: "https://aldanex-tech-site.vercel.app" },
  { title: "gorovoi.com", year: "2026", context: "Personal project", blurb: "This site, built from scratch in React and Vite.", live: "https://github.com/d-m-g/portfolio" },
  { title: "Coral", year: "2026", context: "Open Data Hackathon", blurb: "Fact-checking against many sources instead of one authority. I built the React demo and the data parsing.", live: "https://github.com/d-m-g/Coral-fact-checker" },
  { title: "Solus City", year: "2025", context: "AlvaSoft", blurb: "Marketplace apps for iOS and Android, wrapping a React web app with Capacitor.js." },
  { title: "Delivery Logistics ML", year: "2025", context: "Junction 2025", blurb: "Learns from warehouse data which products will be missing, before it causes a problem.", live: "https://github.com/d-m-g/junction2025_aimo-valio" },
  { title: "New Particle Formation", year: "2025", context: "University of Helsinki", blurb: "A two-step model that predicts atmospheric particle events from environmental data." },
  { title: "Servisync", year: "2024", context: "Junction 2024", blurb: "Updates building data in real time by recognising devices in photographs." },
];
