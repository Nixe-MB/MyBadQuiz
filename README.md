# MyBadQuiz - Exam Reviewer v2.4
A new collection of quizzes!

This website is for educational purposes only.
Please use this website for your reviewer only.

## v1.0
Subject cards · quiz mode with optional time limit · hints · instant right/wrong feedback (toggle) · shuffle questions/choices ·
score ring

## v1.1
Answer review · retry / retry wrong only · saved history (localStorage) · practice mode · light/dark theme ·
keyboard shortcuts (1–4 answer, H hint, ←/→ navigate).

## v1.2
Sound effects (synthesized, mute button in header) · confetti and particle bursts · 3D tilt + glow on subject cards · animated aurora background ·
Mega Mix (all subjects) · Flashcards tab · Library tab (search, star/save questions, practice saved) · pause button for timed quizzes ·
auto-next option · XP, levels, day streak and badges · export/import backup · streak flames in practice.
Shortcuts: 1–4 or A–D answer, H hint, S save, P pause, ←/→ navigate, Space flips flashcards.

## v1.3
**Arena tab:** Boss Battle (hearts, boss HP, 30 s per-question timer, hit/hurt animations) · Daily Challenge (same 10 questions for everyone each day) ·
Survival (3 lives, endless) · Weak Spots (smart review of questions you miss).
**Mastery map:** every question is a colored square (unseen / weak / learning / mastered) in the History tab.
**Also:** 50/50 lifelines · Ctrl+K (or /) command palette · Settings (4 color palettes, effects on/off, volume, text size, reset) ·
downloadable PNG score card · animated circuit-board background · printable Library (Ctrl+P) · 4 more badges.
Add a boss to a subject with `boss: { name: "...", icon: "👾" }` in its data file (optional).

## v1.4
Adds a new logo and favicon, an About page that explains it is for educational use and review only, and two new subject cards, DDC (Data and Digital Communications) and FMSS (Fundamentals of Mixed Signals and Sensors), with 50 handout-based questions each. Subject codes now show as CSA, LCD, DDC and FMSS instead of the IT course numbers, and I rebalanced where the correct answers sit in every question bank. The Boss Battle is now a full quiz shooter in the Arena, with falling answer pods, combos, boss phases, an ultimate, freeze and 50/50 power-ups, three difficulty levels, and procedural battle music and sound effects. I also added an Online Race mode, where friends on other devices join a room code and race through the same questions, a redesigned score-card PNG with a grade, rank and your stats, and 29 badges, up from 11. History gained a score-trend chart, a study heatmap, per-subject stats and clickable mastery squares, and the Library gained a mastery filter. Flashcards can now be limited to weak cards, and there is a daily goal and an accuracy stat on the home page. Settings now include a display name, a music toggle, text size and four color palettes. I fixed the animations and effects not showing on PCs and laptops, which was caused by the site following the system’s reduce-motion setting, and fixed several smaller bugs.

## v1.5
- **New subjects:** ECON (Engineering Economics, IT2007) and FCS (Feedback and Control Systems, IT2001), 50 questions each. 300 questions total across 6 subjects.
- **Question recheck:** every correct answer was re-verified against its handout (automated text check + recalculation of all numeric answers); answer positions rebalanced.
- **Boss Arena:** 11 bosses (one per subject + 5 roaming bosses with unique mechanics: Wobble, Glitch, Accelerate, Fog), boss select screen with trophies, ship skins, hit-stop and screen zoom.
- **Boss Raid (co-op multiplayer):** the whole room fights one shared boss with a shared heart pool.
- **Multiplayer upgrades:** up to 100 questions, host-controlled power-ups (Off / Classic / Chaos + choose which ones: Double, Shield, Freeze, Steal, 50/50, Heal), optional per-question timer, speed bonus, up to 6 players, avatars.
- **Profile:** emoji avatars or upload your own photo, display name, avatar frames.
- **Gamified arena:** daily quests, coins, shop (ship skins and frames), boss records.
- **Overall:** mastery bars on subject cards, suggested-next banner, count-up numbers, button ripple, haptics on mobile, particle caps and tab-hidden pausing for performance.

## v1.6
- **Boss battles rebuilt:** 8 hand-drawn animated boss designs (eye, kraken, golem, drake, robot, ghost, skull, hive) instead of emoji. Solo fights now play in a 3D-style scene with a perspective neon floor, planet, ridge line, boss attacks you can see coming (telegraph, volley, shield impacts), lock-on reticle, shockwaves, hit-stop, rage phases and a proper death sequence. The co-op raid has an animated boss that reacts to the team.
- **Background:** new smooth engine with drifting glow orbs, mouse parallax and fading data packets; throttled when the tab is hidden.
- **Many subjects, less clutter:** subject dropdown with Select all / Clear, subject filter on the home page, History split into Overview / Mastery map / Badges / Attempts tabs with a subject filter, mastery overview with one-subject drill-down, Library with dropdown filters and "show more".
- **Notifications:** stacked and queued, so badge, level-up and quest messages never overlap.
- **Economy:** 5 new avatar frames (9 total), 2 new ship skins, daily login bonus, weekly quests, coins for badges, level-ups, mastery milestones, perfect scores, first boss wins and mystery chests.
- **APIs:** Wikipedia "Learn more", Web Speech read-aloud, Web Share for score cards, Screen Wake Lock, Fullscreen, PWA (installable, offline).
- **Bug fixes:** overlapping toasts; sound spam when several events fire together; reset now clears everything; backups now include coins, shop items, quests and records; leaving an online game asks for confirmation; timed quizzes pause when you switch tabs; boss intro no longer rebuilds the DOM every frame; friendlier error handling.

## v1.7
- **Avatar frames redrawn as real artwork:** 17 animated vector frames around the avatar instead of colored circles, e.g. a spiral galaxy with nebulae and orbiting planets, living flames, angel wings, demon horns, ocean waves, sakura branch, circuit board, thunder storm, 8-bit pixels, frost crystals, enchanted vine, royal crown and more. Live previews in the profile and shop.
- **Online:** new **🤪 Super Chaos** mode (wobbling screen, flashbangs with a loud bang and sometimes players' faces, pop-up ads with fake close buttons, intensity levels), new power-ups (😱 Jumpscare, 💥 Flashbang, 📢 Ad storm, 🌀 Dizzy), host-controlled jumpscare permission, and a pre-game lineup showing every player's picture during the countdown.
- **Picture vault** for jumpscare images (unlimited, stored on your device), with random online image and generated-face fallbacks; the image is stretched over the whole screen.
- **Ranks tab:** global leaderboard (optional Firebase setup) and a This-device board; sharing your stats is opt-in.
- **Settings tabs:** General, Online & privacy (leaderboard sharing, Safe mode, jumpscare blocking, block pictures from others).
- **Game feel:** XP ring and level badge on your avatar, floating +XP numbers, LEVEL UP banner with confetti, streak fire glow on quizzes, cursor sparkle trail.

## v1.8
- **Finals fixed:** CSA Finals and LCD Finals shared an id with CSA and LCD, so their cards, bosses and mastery opened the wrong subject. They now have their own ids (`csa-finals`, `lcd-finals`).
- **Question banks cleaned at load:** questions with no valid correct answer (4 Solid Edge placeholders) and exact duplicates are skipped automatically, so "undefined" answers can no longer appear.
- **Multiplayer hardening:** everything received from other players is validated (numbers, settings, question order, power-up messages). Jumpscare/flashbang images are built safely and only accept real image data, never a link chosen by another player. PeerJS now ships in `lib/` (CDN kept as fallback).
- **Local dates:** daily goal, quests, login bonus and the study heatmap now use your local date instead of UTC (they used to reset at 8 AM in the Philippines).
- **Daily challenge** rewards (coins, badge) are given once per day; replays are practice only.
- **Keyboard:** pressing Enter on a focused button no longer advances two questions.
- **Offline/PWA:** all subjects are pre-cached, and a failed script request no longer returns the home page.
- **Misc:** storage errors in the sound module no longer break start-up, apostrophes are escaped in HTML, safer leaderboard id, leaderboard tab race fixed, privacy text on the About page corrected, `<noscript>` message.

## v1.9
- **Two new subjects:** **DDC Finals** (IT2006 handouts 06 and 07: noise, parity, LRC, checksum, CRC, ARQ, security attacks, cryptography; 105 questions) and **FMSS Finals** (IT2016 handout 06: switches, solenoids, relays, rheostat, SCR; 68 questions). All worked examples (parity, LRC, checksum, CRC, relay and SCR currents) were recomputed and checked.
- **Exam planner (new feature):** set an exam date per subject. The home page shows a countdown with progress and a daily target (questions left to master / days left). The "Suggested next" button now points at your nearest exam.
- **Subject filters:** All / Core / Finals / CAD & Design chips next to the search box, plus a FINALS badge on finals cards.
- **Mobile:** the header is now one compact row plus the tab bar (it used to take three rows), the active tab scrolls into view, and notifications are smaller.
- **Fixes:** hero coin count now updates with the header; Enter on the last answered question finishes a quiz (keyboard-only players were stuck); date inputs and cards have proper focus outlines.
- **Leaderboard security:** see "Securing the Firebase leaderboard" below.

## v2.0
- **Year and semester tabs:** 3rd Year 1st Sem (all current cards), 3rd Year 2nd Sem, 4th Year 1st Sem and 4th Year 2nd Sem. The empty semesters are ready for new cards. Each tab shows its subject count and mastery %, and Mega Mix, the filter chips and the counters follow the selected semester.
- **Prefinals / Finals labels:** every card has a PREFINALS or FINALS ribbon (the Solid Edge CAD certification is Finals). Filter chips: All / Prefinals / Finals / CAD & Design.
- **Adding a card later:** copy `data/_template.js`, set `term` (`"3-2"`, `"4-1"`, `"4-2"`...) and `stage` (`"pre"` or `"fin"`), add the `<script>` line in `index.html` and the file in `sw.js`. Old subjects are mapped in `data/terms.js`.
- **New look:** refreshed theme, gradient hero, glass cards with icon tiles, tinted ribbons, semester tab bar.
- **Badges:** 46 badges (was 29): Prefinals ace, Finals ready, Semester scout, Marathon, Hat-trick, Fortnight, Unbreakable, Legend, Mythic, Ascended, Bookworm, Mastermind, Treasure hunter, Shopper, Hoarder, Planner, Deep focus, Lucky, Boosted. Rarity borders (rare / epic / legendary). Duplicate icons fixed.
- **Shop:** 5 new ship skins (11 total), 8 profile titles shown on your profile card, and boosters: Double XP (30 min), Streak Freeze (auto-saves a missed day) and Lucky Chest (random coins, jackpot chance).
- **Focus timer:** the floating Focus 25 button runs a 25-minute study sprint and pays XP + coins.
- **Fixes:** Mega Mix no longer mixes other semesters, header tabs no longer get cut off, service-worker cache updated (v2.0).

## v2.1
- **Pop-up ad fix:** ads are placed using their real size, so the whole ad (and its close button) always stays on screen, even on small phones or after rotating. The X button is also bigger.
- **Ranks profiles:** tap any player on the leaderboard to open their profile: uploaded picture, frame, title, bio, tier, level, XP, boss wins, badges, streak, accuracy and a side-by-side comparison with you. You can preview your own public profile. New boards: Badges, Streak, Answered. Set a short bio in Profile.
- **Database rules (important):** profile pictures are stored in a new `pic` node and new stats in `lb`. Re-publish `database.rules.no-auth.json` (or `database.rules.json` if you use anonymous sign-in) in Firebase → Realtime Database → Rules, otherwise pictures and the new stats will not upload. Pictures are only uploaded when "Share my stats" is on, and people who enabled "Block pictures from others" never load them.
- **15 new avatar frames (33 total):** Soap bubbles, Candy cane, Kitty ears, Ring of hearts, Digital rain, Toxic slime, Aurora ribbons, Clockwork gears, Amethyst shards, Molten lava, Sunburst, Golden halo, Dragon scales, Rune circle, Event horizon.
- **6 new tabs:** Games (True/False Blitz, Memory Match, Daily Spin), Quests (daily, weekly and long-term milestones), Shop (full page), Tools (number bases, truth table, IP subnet, Ohm's law, resistor colors, transfer time, parity and checksum, interest), Notes (private study notes with search, pin and export).
- **7 new bosses (23 total):** Arch Wizard, Tidal Serpent, Crystal Core, Circuit Spider, Night Bat, The Dean (40 HP, five mechanics) with five new hand-drawn designs, plus a new Rush mechanic (shorter timers). New subject cards get a boss design automatically.
- **New boss power-ups:** Shield (blocks one mistake), Heal, Slow-mo, Lucky shot and Double score, with keys S / H / Z / L / M.
- **New online power-ups:** Peek, Bonus, and the sabotages Fog and Mirror (blocked by Shield and by Safe mode).
- **Shop:** 7 cursor trail colors (including Rainbow), more emoji avatars. **Badges:** 57 total (new: Hunter, Boss collector, Gamer, Blitz master, Sharp memory, Spin to win, Scribe, Toolsmith, Fashionista). **Palettes:** 6 new (Ocean, Sunset, Rose, Mono, Gold, Mint). **Quests:** 7 new daily and 2 new weekly quests.
- **Extras:** quick-action buttons on the home page, Alt+1…9 jumps between tabs, new command-palette entries, the nav bar now scrolls so every tab fits.

## v2.2
- **Database rules (important, again):** v2.2 adds class codes, weekly XP, showcase badges and profile reactions (a new `rx` node). Re-publish `database.rules.no-auth.json` (or `database.rules.json`) in Firebase → Realtime Database → Rules, otherwise those features will not sync.
- **Study hub (new tab):** spaced repetition (missed questions return after 1, 3, 7 and 14 days, with a "due today" chip on the home page), a timed **Mock exam** with a final grade, a **Mastery map** (one square per question), a **Mistake notebook** (auto-saved wrong answers with Make a note, Explain it via Wikipedia, and Got it), and **Reports** for questions flagged with the 🚩 button.
- **Difficulty tags and pictures:** every question shows Easy / Medium / Hard (estimated from your answers, or set it yourself). Questions can have a picture. Format: `["question", [options], correctIndex, "hint", "e|m|h", "images/q1.png"]`.
- **Cheat sheets:** new tool in the Tools tab (Boolean laws, gates, flip-flops, number systems, OSI, ports, units, electronics, architecture, economics).
- **Social:** Friends and Class boards in Ranks, a weekly XP board, friend profiles with reactions (👏🔥💪🎉), a class/group code and 3 showcase badges you can set in Profile, and **Challenge a friend** links (same 10 questions, compare scores).
- **Games:** Word Scramble, Millionaire (with lifelines), Put in Order.
- **Bosses:** **Boss Rush** (3 bosses in a row, hearts carry over), **boss loot drops**, and **seasonal events** (Winter Festival now, Spooky Season in Oct/Nov, Love Week in Feb) with a limited frame, title, boss and badge.
- **Quests tab:** a monthly **login calendar** and **weekly XP goals**.
- **Settings → Access & data:** dyslexia-friendly text, high contrast, large answers, 5 sound packs, hide tabs you do not use, **backup export/import**, an offline badge and an install button.
- **Badges:** 71 total.

## v2.3
- **2 new Finals cards:** **FCS Finals** (IT2001 frequency analysis: Bode plots, first/second-order responses, Barkhausen, margins; 78 questions) and **Engineering Economics Finals** (IT2007 replacement analysis, inflation, benefit/cost of public projects; 77 questions). 82 of the 155 questions are **picture questions**: formulas, Bode plots, block diagrams, response curves, tables and supply/demand sketches (46 SVG files in `images/`).
- **Computer-Aided Drafting is now a Finals card** (it joins the Solid Edge certification). Stage is set in `data/terms.js`.
- **Ships are visible in the Shop:** every ship skin shows a live preview with its flame. 5 new ships (17 total).
- **Smoother background:** the moving lines now ease around corners on quarter-circle arcs and drag a curved, fading trail, so nothing snaps from vertical to horizontal anymore.
- **New Tools:** Bode plot drawer (draws the asymptotic and exact curves for any K, zeros, poles and integrators), Control calculator (τ, ωn, ζ, POS, ts, Mr, PM), Benefit/Cost ratio (with the two handout examples), Replacement analysis (EUAC and PW, with the pressure tank and conveyor examples) and a Finals formula sheet. Results match the handout numbers (1.34, 1.41, −209,436 / −189,624, ₱545,550 / ₱586,260).
- **Study hub:** a Finals readiness panel ranks your Finals subjects, weakest first.
- **More:** 3 new profile titles and 4 new badges (Bode builder, Cost analyst, Finals finisher, Picture perfect).
- **Bug fixes:** the question loader was dropping the optional difficulty tag and picture fields (fixed, so Easy/Medium/Hard tags and pictures now work for every card); inconsistent page headers (Practice, Flashcards and Shop now match the other tabs); the tab bar fades at its edges instead of clipping; the tool sub-tab bar no longer turns into an odd pill when it wraps.

To add pictures to your own questions, put an image in `images/` and add it as the 6th item of the question: `["question", [options], correctIndex, "hint", "m", "images/my-picture.svg"]`.

## New v2.4
- **Profile circle fixed:** avatar frames were drawn 8px too low (a CSS class name clash introduced in v2.3). They are centred again at every size. Two other class clashes were fixed too, so the quiz results page and the mastery map look like they should.
- **New plane art:** three redrawn ship designs (Interceptor, Needle, Gunship) with metal shading, cockpit glass, red/green nav lights, vapor trails and animated engine flames. The same art is used in the Boss Arena and in the Shop previews.
- **Shop hangar and engine flames:** a big preview of your equipped ship at the top of the Shop, plus 6 engine flame colors you can buy (they show live in the preview and in the arena).
- **Cooler bosses:** every boss now gets a lighting pass (sheen, glowing core, scanlines, rim light), a pulsing aura and floating sparks.
- **2 new bosses:** **Grim Grader** (hooded reaper with scythe) and **Ember Phoenix** (fire bird, 30 HP). 25 bosses in total.
- **Boss of the day:** one boss each day is marked with a star and pays a 60 coin bonus on its first win of the day, plus a new badge.
- **More:** keyboard shortcuts list (press **?**), 3 new color palettes (Cyber, Lava, Lavender), 2 new badges (Fleet owner, Boss of the day), picture questions now also show their picture in the results review, and small spacing fixes in the Shop.

## Securing the Firebase leaderboard
`config.js` is public by design, so the **database rules** are what protect the data. In the Firebase console go to **Realtime Database -> Rules**, paste one of these files and press **Publish**:

| File | Use it when | Protects against |
|---|---|---|
| `database.rules.json` (recommended) | You enable anonymous sign-in (steps below) | Garbage data, huge values, extra fields, **and one player overwriting or deleting another player's entry** |
| `database.rules.no-auth.json` | You do not want to set up sign-in | Garbage data, huge values, extra fields (but anyone can still overwrite any entry) |

Steps for the recommended setup:
1. Firebase console -> **Authentication -> Sign-in method -> Anonymous -> Enable**.
2. **Project settings -> General -> Web API key**: copy it into `firebaseApiKey` in `config.js`.
3. Publish `database.rules.json` as the rules.

Notes: nobody can read anything except the `lb` leaderboard. Scores are still reported by the browser, so a determined cheater can post a fake score within the limits in the rules; that cannot be fully prevented without a server. Players can still remove their own entry from Settings.



## What's inside

<img width="1851" height="1012" alt="image" src="https://github.com/user-attachments/assets/07ec59a1-ba26-45db-b918-2c1572337bdb" />

<img width="1853" height="1011" alt="image" src="https://github.com/user-attachments/assets/562b6983-b428-4ac7-baea-cc5ff3fef2e0" />

<img width="1853" height="1007" alt="image" src="https://github.com/user-attachments/assets/4b946d6e-a1e9-487a-80c9-e51b3aa6da6e" />

<img width="1858" height="1006" alt="image" src="https://github.com/user-attachments/assets/c87dae42-c38a-496e-8fde-aa9bffd7ddee" />

<img width="1873" height="1002" alt="image" src="https://github.com/user-attachments/assets/05732605-1539-46fd-b41a-8e9b0706ce5c" />

<img width="1863" height="1000" alt="image" src="https://github.com/user-attachments/assets/d6350ca7-bd4f-4b80-9713-044162cc247b" />

# THANKS AND GOODLUCK WITH YOUR EXAM
