# Bloons TD 6 (블룬스 TD 6)
2018 · Ninja Kiwi · tower-defense, strategy, co-op · [전략·전술·디펜스](strategy-tactics.md)
**고유 훅:** Depth through upgrade combinatorics instead of tower count - each tower's 3 paths x 5 tiers with one path to tier 5 and another to tier 2 make every tower a mini build puzzle, crowned by expensive tier-5 and Paragon spikes.
A cartoon tower defense where monkeys pop waves of balloons; every tower has three upgrade paths of five tiers with a crosspath limit, so a small cast of towers becomes hundreds of builds, refreshed by years of free updates and live events.

**대상:** Broad - kids and casual mobile players for the bright popping, and hardcore strategy players for CHIMPS mode, races and optimisation; a strong co-op and creator community.

**첫 5~10분:** A simple track, a Dart Monkey, and red balloons that pop with a satisfying sound; within minutes you buy your first upgrade, see the monkey visibly change, and press fast-forward. By round 20 camo or lead balloons force you to buy a different tower, teaching that coverage matters.

**코어 루프:** Place monkey towers and a hero beside the track; balloons follow the path in rounds → Pop balloons to earn cash; upgrade towers along chosen paths and crosspaths → Adapt to balloon properties (camo, lead, purple, ceramic, regrow, MOAB-class blimps) → Survive to the round target (40/60/80/100) on a difficulty and mode → Earn XP, Monkey Money and Monkey Knowledge points; unlock upgrades and maps → Play events - daily challenges, races, boss events, odysseys, contested territory, community maps

**재미 요소**
- **[표현] Every tower has three upgrade paths with five tiers; you can upgrade one path to tier 5 and a second path up to tier 2 (crosspathing), with each path changing behaviour, not just stats.**  
  Players feel clever choosing a crosspath (e.g. a 0-2-5 vs 2-0-5) for a specific threat, and each tower holds multiple identities. Fifteen upgrades per tower versus eight in BTD5 made existing towers deeper rather than adding more towers to learn.  
  패턴: [갈래 수가 제한된 강화 경로](../patterns/capped-branch-upgrades.md)
- **[감각] Balloons pop with crisp sounds and layer-peeling colour changes (red-blue-green-yellow-pink), cash ticks up per pop, tier-5 upgrades produce dramatic visual transformations, fast-forward speeds play.**  
  Hundreds of tiny satisfying pops per round give constant micro-rewards; watching a wave melt against your defence is a cathartic power fantasy.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/juicy-core-verb.md), [파워 판타지 상승 곡선](../patterns/power-fantasy-escalation.md)
- **[도전] Balloon properties require specific counters - camo needs detection, lead needs explosive or sharp-enough damage, purple is immune to magic, MOAB-class blimps need heavy damage; boss Bloons appear every 20 rounds from round 40 in boss events.**  
  Rock-paper-scissors threats force diverse builds and telegraph upcoming needs, so planning ahead pays off; failing to a camo wave teaches a lesson rather than feeling random.  
  패턴: [특정 대응이 필요한 적 속성](../patterns/counter-property-enemies.md)
- **[도전] Dense mode ladder - Easy/Medium/Hard plus modes like Primary Only, Half Cash, Impoppable and CHIMPS (no continues, income, selling or powers); medals per map per mode.**  
  Players self-select difficulty; the medal grid gives completionists hundreds of goals, and CHIMPS gives experts pure skill tests.  
  패턴: [단계형 난이도 사다리](../patterns/incremental-difficulty-ladder.md), [수집 체크리스트](../patterns/collection-checklist.md), [선택형 고난도 층](../patterns/opt-in-challenge-layers.md)
- **[교류] Four-player co-op with split cash, plus a map and challenge editor; race events and leaderboards.**  
  Shared defence lets friends divide roles, and the creator tools turn players into content makers, sustaining a community long after launch.  
  패턴: [공유할 수 있는 창작물](../patterns/shareable-creations.md)
- **[발견] Heroes that level up during a match, Monkey Knowledge skill tree, and Paragons that fuse three tier-5s of a tower into one; frequent free updates add towers, heroes, maps and paragons.**  
  Long-term progression and regular new toys bring lapsed players back; the Paragon creates an aspirational, expensive late-game spike.  
  패턴: [런 사이 영구 해금](../patterns/meta-unlocks.md)

**수익 모델:** Paid app (a few dollars on mobile, around $14 on PC) plus optional IAP - Monkey Money, powers, insta monkeys, double cash, hero skins - and paid DLC (Rogue Legends). Premium price funds goodwill; IAP rides on progression and convenience, which some critics call freemium-like.

**성과**
- Reportedly the world's most-bought paid app in 2018; averages over 10,000 concurrent players on Steam
- Credited as a main driver of New Zealand game revenue surpassing Australia's in 2019

**따라 하면 안 되는 점**
- Monetization criticised as freemium-like on a paid game (double cash, powers, Monkey Money).
- Some critics found limited replayability or too much reliance on older series mechanics.
- Late-game rounds (100+) can become a slog against blimp spam and laggy performance.

**교훈**
- Deepen a small cast with branching upgrade paths rather than adding more units.
- Give enemies properties that demand specific counters so composition matters.
- Offer a wide mode and medal grid so every skill level finds a goal.
- Ship creator tools and regular free updates to sustain a multi-year community.

<sub>근거 4건 확인됨 · status: draft · 원본: data/games/bloons-td-6.yaml</sub>
