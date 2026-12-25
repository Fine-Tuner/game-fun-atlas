# Archero (궁수의 전설)
2019 · Habby · roguelite, action, hybrid-casual · [모바일 RPG·방치형·수집형](mobile-rpg-idle.md)
**고유 훅:** Move-or-shoot as the entire control scheme. Lifting your thumb is the attack button, so every second is a choice between safety and damage.
One-thumb roguelite where moving dodges and standing still auto-fires; each level-up offers 1 of 3 skills, so a five-minute room crawl becomes a build you are afraid to lose, wrapped in a gear-and-talent meta.

**대상:** Mass-market mobile players who like action but not complex controls; hybrid-casual audience across Asia and the West (Korea, Japan, Taiwan about half of early revenue).

**첫 5~10분:** You drag to move a tiny archer through a single room; when you stop, he shoots the nearest enemy and big damage numbers fly. Clear the room, a door opens, and the first level-up shows three skill cards (Multishot, Ricochet, Front Arrow). By room 5 your arrows split and bounce, and you understand the whole game.

**코어 루프:** Drag to dodge; release to auto-shoot the nearest enemy → Clear a room, collect EXP and coins, step through the door → On level-up choose 1 of 3 random skills (pool of about 50); angels heal or give skills, a devil trades max HP for a strong skill after flawless boss rooms → Beat the chapter boss or die; one paid or ad revive per run → Spend coins and scrolls on 6 gear slots, merge three identical items into higher rarity, buy talents → Use energy to start the next chapter run

**재미 요소**
- **[도전] Two-state control — moving means dodging but not firing; standing still fires automatically at the nearest target.**  
  A single rule creates constant risk-reward tension with zero learning cost. Good play is visible (dodging bullets, then stopping in a safe gap), so players credit wins to their own skill.  
  패턴: [움직이면 회피, 멈추면 공격](../patterns/move-or-shoot-tension.md)
- **[표현] Pick 1 of 3 skills per level-up from about 50, with an 11-level cap per stage so you never see every skill in a run.**  
  Each run produces a different build (bouncing, piercing, elemental), and the cap forces trade-offs. DoF frames the luck-and-skill mix: a good roll feels lucky, a bad one lets you feel clever for surviving, or lets you blame the dice.  
  패턴: [3지선다 선택](../patterns/pick-one-of-few.md)
- **[도전] Chapter structure of about 50 rooms with scripted luck moments — angel after normal rooms, healing chest before the boss, devil offer for taking no boss damage, a wheel if you were hit (about 5 skill moments and 4 luck moments per chapter).**  
  Rhythm of tension and relief inside a run; the devil rewards flawless play with power, so skill pays out in build strength, and the wheel softens failure.  
  패턴: [대가가 붙은 강력한 보상](../patterns/power-with-a-drawback.md), [톱니형 난이도와 행운 배치](../patterns/sawtooth-difficulty-pacing.md)
- **[감각] Large visible damage numbers, distinct enemy silhouettes, short rooms (a few seconds each).**  
  Immediate gratification and very short feedback loops borrowed from hyper-casual; you read what killed you instantly.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/juicy-core-verb.md)
- **[도전] Death mid-chapter offers a single revive (gems or ad) while you hold a strong build.**  
  Loss aversion — you see the build you assembled about to vanish, so the revive is the highest-conversion moment in the game.  
  패턴: [한 번뿐인 안전망](../patterns/single-undo-per-encounter.md)

**수익 모델:** F2P with energy per run, revive purchases, gear chests (Golden about US$1, Obsidian about US$3), gem packs, later battle passes and heroes; ads for revives and chests. Lifetime revenue per download about US$4 (DoF 2025).

**성과**
- About US$35M+ IAP in roughly its first 3 months (App Annie, excluding ads)
- Credited with defining the "hybrid-casual" genre; day-1 retention near 80% at launch and still about 10% D30

**따라 하면 안 되는 점**
- Meta bolted on late in soft launch; flat talent increments chosen at random feel unrewarding.
- Item fusion needs identical type and rarity, so most new drops are worthless.
- Players report max HP and damage upgrades feel invisible because enemies scale with you.
- Revenue front-loaded (about 30% of lifetime revenue in first 10 months); weak long-term goals.

**교훈**
- One control rule that creates a constant trade-off can carry an entire game.
- Small random choices between rooms make short runs feel personal and replayable.
- Reward flawless play with build power, and cushion failure with consolation spins.
- Design the meta as carefully as the core; random, flat meta upgrades kill long-term motivation.

<sub>근거 5건 확인됨 · status: draft · 원본: data/games/archero.yaml</sub>
