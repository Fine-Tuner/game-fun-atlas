# 모두에게 같은 오늘의 맵 (`shared-daily-seed`)
**Shared daily seed** — 시그니처 훅 · 재미: 교류, 발견 · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 3 · 이식 4 · 시장 4 (5점 만점)
The level or map rotates once per real day at a fixed global time and is identical for every player, so the whole community talks about the same mountain or dungeon today and gets a new one tomorrow. It gives a reason to return and a fair basis for comparison, while hand-made chunks keep quality above pure randomness. Peak's daily mountain is the reference.

**왜 다른 게임에도 통하나:** A shared daily seed creates common conversation and fair comparison in any procedural game.

**적용법**
- Seed generation from the UTC date (e.g. a hash of YYYY-MM-DD), so every client builds the same layout without a server.
- Rotate at one fixed global time and show a countdown to the next map.
- Assemble from hand-made chunks and keep a few fixed anchors (start, final section), so runs stay learnable within the day.
- Give players something to compare: a daily leaderboard, a share string or a one-line run summary.
- Name the day's map or modifier so it is easy to talk about ("today's Kiln is brutal").

**다른 장르에 옮기면:** In a cozy fishing game, lake spawns and weather follow a daily seed, so the community trades tips about where today's legendary fish is biting.

**함정**
- A bad seed spoils a whole day for everyone.
- Players in different time zones get uneven windows.
- Dataminers can reveal tomorrow's seed early if it is computable client-side.

**잘 맞는 카테고리:** 협동·파티·소셜

**실제 게임 사례**
- **[PEAK (피크)](../games/peak.md)**: The mountain layout and biome variants rotate every 24 hours at 17:00 UTC for all players; later biomes alternate between pairs (Tropics/Roots, Alpine/Mesa, Caldera/Kiln).

**같이 쓰면 좋은 패턴:** [손으로 만든 조각 무작위 조립](../patterns/random-section-assembly.md), [규칙은 그대로, 내용은 순환](../patterns/rotating-setting-same-rules.md), [깨야 할 숫자 하나](../patterns/single-number-to-beat.md), [비동기 대전과 습격](../patterns/async-ghost-pvp.md)
