# 상대 턴에도 쓰는 필살기 (`out-of-turn-ultimate`)
**Out-of-turn ultimate** — 시그니처 훅 · 재미: 도전, 감각 · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 3 · 이식 4 · 시장 1 (5점 만점)
A charged special can be triggered at any moment, even during enemy turns, adding a real-time timing decision and a panic button to turn-based combat. In Honkai: Star Rail, ultimates are usable outside the turn order once energy is full.

**왜 다른 게임에도 통하나:** Any turn-based system gains pace and agency with one interrupt.

**적용법**
- Fill an energy meter from actions taken and damage received so it charges in about 2-4 turns.
- When full, show a glowing portrait the player can tap at any moment, including during enemy turns.
- Resolve the ultimate immediately outside the turn order with a short cut-in (1-3 s, skippable).
- Reward timing: let it interrupt a telegraphed enemy action, finish an enemy before it acts, or save an ally.
- Balance through charge cost rather than strength, so using it now versus saving it stays a real choice.

**다른 장르에 옮기면:** In a digital board game, each player holds one objection card they can slam down during an opponent's move to cancel it, as long as their meter is full.

**함정**
- If too strong, it trivialises strategy.
- Real-time timing in turn-based play can stress some players.
- Long unskippable cut-ins slow down repeated battles.
- Auto-battle modes that fire ultimates automatically erase the decision.

**잘 맞는 카테고리:** 모바일 RPG·방치형·수집형

**실제 게임 사례**
- **[Honkai: Star Rail (붕괴: 스타레일)](../games/honkai-star-rail.md)**: Ultimates usable at any time outside the turn order (once energy is full), including during enemy turns.

**같이 쓰면 좋은 패턴:** [적 의도 공개](../patterns/telegraphed-intent.md), [특정 대응이 필요한 적 속성](../patterns/counter-property-enemies.md), [손맛 나는 핵심 동작과 피드백](../patterns/juicy-core-verb.md), [동력 배분](../patterns/power-budget-allocation.md)

> 패널 토론: Market (1) called it a Star Rail detail; kept because one rule adds timing and a panic button to any turn-based combat.
