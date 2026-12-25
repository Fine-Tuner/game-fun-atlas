# 동력 배분 (`power-budget-allocation`)
**Power budget allocation** — 시그니처 훅 · 재미: 도전 · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 3 · 이식 4 · 시장 1 (5점 만점)
A fixed pool of energy bars is dragged between systems (shields, weapons, engines, oxygen) during play, so priorities are a live decision rather than a loadout. When enemy hits knock systems offline, the player must re-plan on the spot, which feels like captaining a ship.

**왜 다른 게임에도 통하나:** A tactile, readable trade-off that works in any game with multiple abilities.

**적용법**
- Show a small integer pool (e.g. 8 bars) and per-system slots of 1-4 bars each.
- Give every bar a visible, immediate effect (one shield layer, one more weapon charged, +5% dodge).
- Keep total demand above supply so powering one system always means starving another.
- Let enemy attacks damage or disable systems so reallocation is needed mid-fight.
- Allow pausing while allocating, and grow the pool slowly as a long-term upgrade.

**다른 장르에 옮기면:** In a cosy farming game, give the farm a daily water ration the player splits between fields, animals and the greenhouse, with drought days forcing a re-plan.

**함정**
- Too many systems turns it into busywork.
- Mid-fight reallocation without pause overwhelms new players.
- A few dominant allocations (shields plus beam weapons in FTL) can make the decision stale late in a run.

**잘 맞는 카테고리:** 전략·전술·디펜스

**실제 게임 사례**
- **[FTL: Faster Than Light (FTL)](../games/ftl-faster-than-light.md)**: Cutaway ship view with rooms (shields, engines, weapons, oxygen, medbay, piloting); reactor power is a limited pool of bars dragged between systems; combat can be paused at any time to issue orders.

**같이 쓰면 좋은 패턴:** [조종 말고 지휘](../patterns/command-not-control.md), [슬롯 예산 로드아웃](../patterns/slot-budget-loadout.md), [적 의도 공개](../patterns/telegraphed-intent.md), [서로 얽힌 생존 게이지](../patterns/interlocking-survival-meters.md)

> 패널 토론: Market (1) called it narrow; kept because live priority routing between systems is tactile and covered nowhere else.
