# Rusty's Retirement (러스티의 은퇴 생활)
2024 · Mister Morris Games (Jordan Morris) · idle, farming-sim, desktop-companion · [방치·증분·데스크톱](idle-incremental.md)
**고유 훅:** A whole farming sim lives in a narrow always-on-top bar (or a vertical side strip) over your real desktop, so the game is designed to be seen in peripheral vision for hours rather than played in focus.
A Stardew-style pixel farm squeezed into a thin strip along the bottom of your desktop. Robots plant, water and harvest while you work; you glance down, spend biofuel and parts, and watch the farm creep sideways.

**대상:** Cozy and Stardew Valley fans, remote/office workers and students who want company while working, streamers (Twitch chat commands).

**첫 5~10분:** Launch and a tiny pixel plot appears under your other windows. Rusty plants and harvests by himself; within minutes you have enough to buy a helper bot, and each bot instantly takes over a chore so the farm visibly speeds up. The player learns the whole interface in one glance because there is only one row.

**코어 루프:** Choose which crops to plant on each plot (the main player input) → Rusty and helper bots water and harvest automatically while you do other things → Convert crops into biofuel, which becomes spare parts → Spend parts on new bots, buildings, decorations and land expansions (swamp, desert, forest biomes with crop modifiers) → Upgrade bots with specialised roles (building, showing stats, upgrading other bots) and unlock animals and new crops

**재미 요소**
- **[몰입·휴식] The game is a narrow horizontal bar at the bottom of the screen (or a vertical strip on the side), always visible over other apps, with zoom and a focus mode.**  
  It gives the cozy satisfaction of a farm without demanding attention - progress happens in peripheral vision while you work, so play time never feels "wasted". Reviewers praised exactly this multitasking quality.  
  패턴: [바탕화면 띠 게임](../patterns/desktop-strip-ui.md)
- **[판타지] Each new robot automates one visible chore (planting, watering, harvesting) and has its own little animation; bots can be customised and upgraded.**  
  Automation is shown, not stated - you literally see a new worker take over a job. It sells a gentle "retired and supported by friendly robots" fantasy and makes upgrades legible at a glance.  
  패턴: [손으로 하다 자동화로](../patterns/earned-automation.md)
- **[발견] Horizontal land expansion into new biomes (swamp, desert, forest) with different crop modifiers, plus new crops and animals.**  
  Growth is spatial - the farm literally widens across your screen, so long-term progress is felt as territory. New biomes reopen "what grows best here" decisions.  
  패턴: [넓어지는 땅으로 보는 성장](../patterns/visible-land-expansion.md)
- **[감각] Stardew-like pixel art, small sound cues and decorations in a few pixels of height.**  
  A recognisable cozy aesthetic signals "safe and pleasant" immediately; decorations give light self-expression in a space players see all day. _(가설)_

**수익 모델:** Premium impulse price (single-digit dollars), no microtransactions.

**성과**
- Over 100,000 copies in the first week; about 550,000 by July 2025 (developer figure)
- Overwhelmingly Positive on Steam (97% of about 6,700 English reviews); Metacritic 81
- Credited by GamesRadar with a desktop idle "genre renaissance" that inspired an idle-themed Steam Next Fest in 2025

**따라 하면 안 되는 점**
- Shallow decision space - once fully automated there is little to do.
- Content runs out after tens of hours; endgame goals are thin.
- Works best on wide monitors; less useful on laptops or single small screens.

**교훈**
- Design for peripheral vision - a game that coexists with work earns hours of "screen time" without demanding focus.
- Show automation as characters doing visible jobs; it makes every upgrade readable without UI.
- Borrow a well-loved genre's comfort aesthetic and compress it into a new form factor.

<sub>근거 4건 확인됨 · status: draft · 원본: data/games/rustys-retirement.yaml</sub>
