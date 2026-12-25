# 곱셈 점수 엔진 (`multiplicative-scoring-engine`)
**Multiplicative scoring engine** — 기본기 · 재미: 표현, 발견 · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 4 · 이식 4 · 시장 4 (5점 만점)
Output is a base value times a multiplier, and upgrades either add to the base, add to the multiplier or multiply the multiplier, so the right combination grows exponentially. Players feel like inventors discovering an engine, and one new piece can double or square the score.

**왜 다른 게임에도 통하나:** Exponential growth creates memorable spikes and 'what if' curiosity in any build-based game.

**적용법**
- Define output as base x multiplier and keep both numbers on screen during scoring.
- Create three upgrade families: +base (common), +mult (uncommon) and xmult (rare).
- Make many upgrades conditional (suit, hand type, money, position) so builds form around themes.
- Make slot order matter (xmult after +mult is far stronger) so the engine is also a placement puzzle.
- Animate scoring step by step with a readable formula so the spike feels earned rather than random.
- Raise targets exponentially (roughly 1.5-2x per round) so the engine must grow faster than the goals.

**다른 장르에 옮기면:** In a fighting game, let combo hits add base damage while style moves add to a multiplier that the finisher cashes in.

**함정**
- Numbers can overflow or trivialise content; plan a ceiling or an endless mode.
- Balance becomes dominated by the rarest xmult pieces, so runs can feel decided by shop luck.
- A hidden but calculable score pushes optimisers to spreadsheets; show a preview or accept the trade-off deliberately.

**잘 맞는 카테고리:** 로그라이트·런 기반

**실제 게임 사례**
- **[Balatro (발라트로)](../games/balatro.md)**: Score = chips x mult. Jokers (5 slots by default) add flat chips, add +Mult, or multiply xMult, and many react to conditions (suit, hand type, discards, money, card position). Slot order matters because xMult applied after +Mult is far stronger.
- **[Egg, Inc. (에그 주식회사)](../games/egg-inc.md)**: Prestige converts farm value into soul eggs (each a permanent % boost); prophecy eggs from contracts multiply the soul-egg bonus; epic research bought with golden eggs is never reset.
- **[+1 Speed Keyboard Escape](../games/plus-1-speed-keyboard-escape.md)**: Treadmills give passive multipliers while idle (Free 1x up to Admin 100x); trails and auras stack multiplicatively; rebirths reset for permanent multipliers.

**같이 쓰면 좋은 패턴:** [웨이브 사이 상점](../patterns/shop-between-waves.md), [슬롯 예산 로드아웃](../patterns/slot-budget-loadout.md), [저축 이자](../patterns/interest-on-savings.md), [숨은 조합 발견](../patterns/hidden-combo-discovery.md), [이미 아는 규칙 빌려 오기](../patterns/familiar-ruleset-as-onboarding.md)
