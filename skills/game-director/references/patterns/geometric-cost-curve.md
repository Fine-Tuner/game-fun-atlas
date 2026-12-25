# 기하급수 가격 곡선 (`geometric-cost-curve`)
**Geometric cost curve with multiplicative upgrades** — 장르 특화 · 재미: 도전 · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 2 · 시장 3 (5점 만점)
Each copy of a producer costs a fixed ratio more than the last (about 1.07-1.20x) while milestone upgrades multiply its output, so the best next purchase keeps changing and a reachable goal is always minutes away. A variant spreads growth across many parallel tracks with a guide that points to the cheapest upgrade past the current wall.

**왜 다른 게임에도 통하나:** Any game with an economy benefits from a purchase decision that is always open and always slightly different.

**적용법**
- Give each producer a base cost and rate, and set cost growth per copy between 1.07 and 1.20 (Cookie Clicker uses 1.15).
- Space producer tiers so each new base cost is roughly 10x the previous one, pushing players to diversify instead of buying one forever.
- Add multiplicative upgrades at copy milestones (10, 25, 50, 100) that double or triple that producer, creating ROI spikes.
- Show cost, rate gain and payback time on every buy button so the decision is readable without a calculator.
- When progress stalls at a wall, highlight the upgrade with the best payback, or open a new track with cheap early levels.

**다른 장르에 옮기면:** In a city-builder, price each extra bakery 15% higher than the last while district upgrades double their output, so players keep weighing more shops against better ones.

**함정**
- Ratios too high create early dead zones; too low lets one producer dominate forever.
- Hiding payback math sends players to external calculators and wikis.
- Late game becomes waiting and spreadsheet optimisation unless new systems or a prestige reset arrive.
- Ethics: many paid power tracks, each with its own pass, is whale-oriented design; keep a free path and avoid leaderboards with no catch-up.

**잘 맞는 카테고리:** 생존·샌드박스·자동화, 방치·증분·데스크톱, 모바일 RPG·방치형·수집형

**실제 게임 사례**
- **[Cookie Clicker (쿠키 클리커)](../games/cookie-clicker.md)**: Each building costs about 1.15x the previous copy while upgrades multiply output, so the next purchase is always a small ROI puzzle (cheap Cursor now vs. save for a Factory).
- **[Legend of Mushroom (버섯커 키우기)](../games/legend-of-mushroom.md)**: 11 power verticals (gear, mounts, artifacts, relics, skills/pals, hero level, lamp level, guild level, tech, prayer garden, souls) unlock one by one over the first 14 real days, each with its own launch event and pass.
- **[MapleStory: Idle RPG (메이플 키우기)](../games/maplestory-idle.md)**: Many parallel growth tracks (level, gear, weapon, companions, "hero power", enhancement, ability rerolls) with a built-in spec-up guide that tells you which one to raise when a stage wall appears.
- **[The Tower - Idle Tower Defense (더 타워 - 방치형 타워 디펜스)](../games/the-tower.md)**: Three nested economies - in-run cash (temporary), coins for permanent workshop stats, and labs that take real hours or days; costs grow exponentially so priority choices matter.

**같이 쓰면 좋은 패턴:** [선물 같은 환생 리셋](../patterns/prestige-reset.md), [자리 비운 사이 쌓이는 선물](../patterns/offline-progress-return-gift.md), [엔딩 뒤에도 커지는 게임](../patterns/the-game-keeps-getting-bigger.md), [스스로 드러나는 병목](../patterns/self-revealing-bottlenecks.md), [랜덤 황금 찬스](../patterns/random-golden-window.md)

> 패널 토론: Transfer scored it 2 against producer's 5; kept as situational because it is strong in the genres it fits, even if narrow; merged parallel growth tracks with a guided fix here because they deliver the same mechanic and feeling.
