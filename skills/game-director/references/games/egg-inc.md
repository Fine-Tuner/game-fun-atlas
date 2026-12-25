# Egg, Inc. (에그 주식회사)
2016 · Auxbrain · idle, clicker, tycoon · [방치·증분·데스크톱](idle-incremental.md)
**고유 훅:** A physical, tactile tap-and-hold spawning button (chickens visibly run across the yard) paired with a ladder of absurd egg types - from edible to antimatter to "universe" eggs - that each restart the farm at a higher value.
Hold a button and chickens stream into a tiny 3D farm. Hen houses, trucks and research scale egg income; swapping to ever-wilder egg types and prestiging for soul eggs keep it fresh, and timed co-op contracts add a social layer.

**대상:** Mobile casual players who like tycoon sims and gentle progression; long-term optimizers in co-op contract communities.

**첫 5~10분:** You press and hold the red chicken button and a stream of tiny chickens pours out of the hatchery into a hen house; eggs roll out, trucks drive off, money pops. Within minutes you buy a better hen house and truck and research a cheap egg-value boost. Drones fly by and tapping them drops cash, teaching that attention pays.

**코어 루프:** Tap or hold the hatch button to release chickens into hen houses → Earn money from eggs shipped by vehicles; buy hen houses, vehicles, silos (longer offline time) → Buy common research that boosts egg value, laying rate and capacity → Upgrade to the next egg type when farm value hits a threshold, restarting at a higher base price → Prestige for soul eggs (permanent % boost) and spend golden eggs on epic research → Join timed contracts and co-ops, ship rockets for artifacts, and stack long-term permanent bonuses

**재미 요소**
- **[감각] A large hold-to-hatch button spawns chickens that physically run into the hen houses; the farm is a small 3D diorama with trucks driving and buildings upgrading.**  
  Turns the abstract tap into something living - you see your input become creatures. Players describe watching the tiny chickens as calming; the diorama makes upgrades readable without numbers.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/juicy-core-verb.md)
- **[발견] A ladder of egg types (edible, superfood, medical, rocket fuel ... up to universe/enlightenment) each reached by hitting a farm-value goal and each restarting the farm at a higher egg price.**  
  A soft, mid-run reset with a new name and joke every time; curiosity about the next absurd egg pulls players through, and each restart replays the satisfying early growth at higher stakes.  
  패턴: [선물 같은 환생 리셋](../patterns/prestige-reset.md), [점점 황당해지는 규모](../patterns/escalating-scale-reveal.md)
- **[도전] Prestige converts farm value into soul eggs (each a permanent % boost); prophecy eggs from contracts multiply the soul-egg bonus; epic research bought with golden eggs is never reset.**  
  Layered permanent multipliers give a near-endless long-term goal and make every reset noticeably faster. The arithmetic invites optimization without punishing casual players.  
  패턴: [선물 같은 환생 리셋](../patterns/prestige-reset.md), [곱셈 점수 엔진](../patterns/multiplicative-scoring-engine.md)
- **[교류] Time-limited contracts (often themed on real-world events) where co-op members' shipped eggs pool toward shared goals for rewards including prophecy eggs.**  
  Adds deadline tension and social accountability to a solitary genre; players coordinate in Discord/Reddit and feel obliged to check in. Pooled goals mean contributing is always useful, never competitive shame.  
  패턴: [함께 채우는 공동 목표](../patterns/pooled-co-op-goal.md)
- **[몰입·휴식] Offline earnings accumulate up to a cap set by grain silos, and the game states the cap openly; no penalty for long absences beyond lost earnings.**  
  A gentle return trigger without guilt - the "full silo" is a reason to come back, but nothing dies. PocketGamer.biz noted the absence of FarmVille-style punishment builds goodwill.  
  패턴: [자리 비운 사이 쌓이는 선물](../patterns/offline-progress-return-gift.md)
- **[도전] The Piggy Bank IAP gains one golden egg for every building, vehicle or research purchase and can only be cracked open by paying.**  
  Turns play itself into a growing, visible deal; the more you play, the better the value, so the purchase feels earned rather than pushed. Framed as a playful player-vs-developer bet.

**수익 모델:** Free-to-play with optional rewarded ads (double earnings, gift boxes), golden-egg IAP, a Piggy Bank that fills through play, and a Pro Permit. Monetization is built on goodwill - nothing is required to progress and failure is impossible, only slower.

**성과**
- 10M+ downloads and 4.7 rating with about 1.4M reviews on Google Play (search snippet, date unknown)
- Described by PocketGamer.biz as the gold standard of idle game monetization at launch

**따라 하면 안 되는 점**
- Slow, plain early game before the hooks land (Gamezebo called it ultimately a little pointless).
- Late-game cost cliffs (e.g. a much more expensive hen house) and heavy waiting.
- Contract/co-op meta is complex and coordination-heavy for casual players.

**교훈**
- Make the core tap physical - spawn something that visibly moves.
- Use themed sub-resets with funny names so each restart feels like a new chapter.
- Cap offline gains openly instead of punishing absence; goodwill drives voluntary spending.
- Tie a purchase's value to how much the player has played.

<sub>근거 5건 확인됨 · status: draft · 원본: data/games/egg-inc.yaml</sub>
