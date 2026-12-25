# The Tower - Idle Tower Defense (더 타워 - 방치형 타워 디펜스)
2021 · Tech Tree Games · idle, tower-defense, incremental, roguelite · [방치·증분·데스크톱](idle-incremental.md)
**고유 훅:** Strips tower defense down to a single immovable tower so all strategy moves into the upgrade economy (in-run cash vs. permanent coins vs. hours-long labs), turning TD into a pure build-optimization incremental with competitive brackets.
One tower at the centre of the screen, endless waves from the edges. Short-term cash upgrades inside each run, permanent coin upgrades and real-time lab research between runs, plus live tournaments, make a deep optimization game out of an auto-battling circle.

**대상:** Mobile players who like optimization and theorycrafting, idle fans who want a strategy veneer; heavy Reddit/Discord community (about 64k subreddit members).

**첫 5~10분:** A glowing tower auto-fires at squares crawling in from the edges. Cash from kills buys damage, attack speed and health right there in the run; within a few minutes the tower dies, coins convert into permanent workshop upgrades, and the next run immediately goes further - an instant demonstration of the meta loop.

**코어 루프:** Start a run - the tower auto-attacks waves of enemies from the screen edges → Spend in-run cash on attack, defense and utility upgrades that reset when the run ends → Pick perks at milestones and trigger ultimate weapons (e.g. Death Wave, Chain Lightning, Golden Tower) → Run ends at tower death; earned coins buy permanent workshop upgrades → Start real-time lab research (hours to days) and collect cards and modules → Climb tiers with harder enemy scaling and compete in live tournaments for power stones and gems

**재미 요소**
- **[도전] Three nested economies - in-run cash (temporary), coins for permanent workshop stats, and labs that take real hours or days; costs grow exponentially so priority choices matter.**  
  Every session has a short goal (beat last wave count) and a long goal (finish a lab, afford a workshop level). The player constantly theorycrafts the best allocation, which feels like mastery even though combat is automatic.  
  패턴: [고정된 단 하나의 방어탑](../patterns/single-fixed-defender.md), [런 사이 영구 해금](../patterns/meta-unlocks.md), [기하급수 가격 곡선](../patterns/geometric-cost-curve.md)
- **[감각] Visible stat growth - the tower survives visibly longer, wave counters climb into the thousands, and ultimate weapons fill the screen with effects.**  
  Minimal art keeps the screen readable while the number of enemies and effects scales up, giving a quiet power fantasy; the wave number is a single clean score to beat.  
  패턴: [파워 판타지 상승 곡선](../patterns/power-fantasy-escalation.md), [깨야 할 숫자 하나](../patterns/single-number-to-beat.md)
- **[교류] Live tournaments in brackets of players reward power stones (for ultimate weapons) and gems; runs can be paused to enter.**  
  Adds social comparison and scheduled stakes to an otherwise solitary idle game, and gates key power behind participation so players return on tournament days.  
  패턴: [깨야 할 숫자 하나](../patterns/single-number-to-beat.md)
- **[표현] Builds vary by chosen ultimate weapons, cards, modules and perks (with perk presets and bans), supporting distinct strategies like eco/farming vs. tournament pushing.**  
  Different setups for different goals give identity and constant community debate about optimal builds, which sustains engagement for years.  
  패턴: [슬롯 예산 로드아웃](../patterns/slot-budget-loadout.md)
- **[몰입·휴식] Runs keep going when the player is away; long farming runs can run for hours, with labs ticking in real time.**  
  Lets players set up a run and leave, then return to big results - casual-friendly despite the strategy layer.  
  패턴: [자리 비운 사이 쌓이는 선물](../patterns/offline-progress-return-gift.md)

**수익 모델:** Free-to-play with gem packs (up to $99.99), stone packs, starter/milestone packs, ad removal, event boosts and rewarded ads; gems speed up labs and buy cards/modules. Revenue grew mainly from a loyal base rather than heavy paid UA; ad creatives are often developer talking-head videos.

**성과**
- Estimated cumulative revenue over $65M and about 10M downloads; daily revenue passed $200K at end of 2024, with a 4-person core team
- Q1 2025 US Android weekly revenue peaked around $184K (Sensor Tower top idlers report)

**따라 하면 안 되는 점**
- Exponential late-game costs and lab timers make progress slow; gems and paid packs speed it up, which players call pay-to-progress.
- Tournament brackets advantage spenders.
- Simple visuals and automatic combat feel like watching rather than playing to some.

**교훈**
- Remove the spatial layer of a genre and move strategy into the economy; one fixed defender keeps it readable.
- Run three currencies at three time scales (seconds, sessions, days) so there is always a near and far goal.
- Scheduled competitive events give an idle game a calendar and social stakes.
- Developer-face ad creatives and an active community can replace big UA budgets.

<sub>근거 5건 확인됨 · status: draft · 원본: data/games/the-tower.yaml</sub>
