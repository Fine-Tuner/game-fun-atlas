# Brawl Stars (브롤스타즈)
2018 · Supercell · pvp, shooter, moba-lite, party · [모바일 캐주얼·경쟁](mobile-casual-competitive.md)
**고유 훅:** Instant-action team shooter with no buying or farming phase. Fights start in about five seconds, while a dual-stick control with a tap-to-auto-aim fallback lets beginners and experts share the same match.
Two-to-three-minute top-down team brawls on rotating modes (Gem Grab, Showdown, Brawl Ball and more) with a big roster of characters, twin-stick controls with auto-aim, and no in-match farming.

**대상:** Very broad, especially children and teens; in Korea it became the top mobile game by MAU (2.27M in March 2024) and a playground-level social phenomenon.

**첫 5~10분:** A short tutorial with Shelly teaches move, aim and super. The player is then in a Gem Grab match with real or bot teammates within a minute, wins a few trophies, and quickly unlocks new modes and a first random Starr Drop reward.

**코어 루프:** Pick a brawler and queue for the currently rotating mode/map → In a ~2-minute match, move with the left stick, aim/shoot with the right (or tap to auto-aim), charge and fire a Super → Win to gain trophies for that brawler and Starr Drops (random rewards) → Upgrade brawlers with coins and power points; unlock gadgets, star powers, gears and hypercharges → Unlock new brawlers via Starr Road and credits → Play with friends and club-mates; climb ranked; complete the Brawl Pass season

**재미 요소**
- **[도전] Non-targeted skill shots with a simple layout (attack plus two ultimates/gadgets); a tap auto-aims, but long-range hits need manual leading of moving targets.**  
  A low skill floor and high skill ceiling coexist in one control scheme; new players feel competent quickly while experts gain a visible edge from aiming, dodging and bush play.  
  패턴: [쉬운 겉, 깊은 최적화](../patterns/easy-surface-deep-optimisation.md)
- **[감각] Combat begins within about five seconds of spawn with no shop, farming or laning phase; average match length about two minutes.**  
  Removes MOBA dead time so every second is action; short matches keep losses cheap and "one more match" easy.  
  패턴: [2~3분 압축 매치](../patterns/compressed-match-arc.md)
- **[발견] Rotating game modes and maps (Gem Grab, 10-player Showdown battle royale, Heist, Bounty, Brawl Ball, Knockout, plus limited modes) on a timed schedule.**  
  The same roster feels fresh as different modes reward different roles (tank, sniper, healer); rotation creates mild urgency and constant variety.  
  패턴: [규칙은 그대로, 내용은 순환](../patterns/rotating-setting-same-rules.md)
- **[발견] Starr Drops, random reward drops of varying rarity earned through wins (initially three per eight wins), reintroduced in June 2023 after loot boxes were removed.**  
  Supercell found that removing randomness made rewards predictable but less exciting; reintroducing a variable reward on wins restored anticipation and D30 retention began to recover.  
  패턴: [의식처럼 여는 보상](../patterns/ritualized-reveal.md)
- **[표현] A large roster of distinct characters with personality skins, each with gadgets, star powers, gears and hypercharges (unlocked at power 11).**  
  Characters act as collectible toys and identity markers; per-character trophies make mastering a "main" a personal project.  
  패턴: [캐릭터마다 다른 규칙](../patterns/character-as-ruleset.md)
- **[교류] 3v3 and duo modes with friends, club events (Mega Pig with low entry and accumulated rewards), and peer word of mouth among school-age players.**  
  Short team matches are easy to play together at school or home; a shared hobby among peers becomes social currency.  
  패턴: [함께 채우는 공동 목표](../patterns/pooled-co-op-goal.md)

**수익 모델:** Free-to-play with gems for brawlers, skins and a paid Brawl Pass; random Starr Drops on wins; offers borrowed from social casino and puzzle games during the comeback. Power levels affect stats, but matchmaking and skill keep free players competitive.

**성과**
- MAU up 2.4x, DAU 3.9x and revenue 8.8x between June 2023 and February 2024
- No.1 mobile game in Korea by MAU in March 2024 (2.27M, Mobile Index); ~$2B lifetime revenue
- 5M pre-registrations in 48 hours before global launch in December 2018

**따라 하면 안 되는 점**
- Long periods of slow brawler unlocks (about 10 months for a Legendary from boxes before the rework).
- Repeated progression overhauls confused players; the team admitted working in an echo chamber.
- Overpowered new brawlers at launch (e.g. a temporary collaboration brawler in late 2024) erode fairness.
- Monetization intensity increased during the comeback.

**교훈**
- Put a fallback input (auto-aim) under a skill input so beginners and experts can share one match.
- Cut every second of dead time before the first fight.
- Random rewards on success can be more motivating than predictable ones; test before removing randomness.
- Rotate modes over a single roster to multiply content cheaply.

<sub>근거 6건 확인됨 · status: draft · 원본: data/games/brawl-stars.yaml</sub>
