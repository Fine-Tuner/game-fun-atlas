# 줄다리기식 체력 (`tug-of-war-health`)
**Tug-of-war health scale** — 시그니처 훅 · 재미: 도전 · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 3 · 이식 4 · 시장 1 (5점 만점)
Instead of separate health bars, both sides push a single scale and a win comes at a set margin, so every point of damage is both offence and defence. Comebacks and near-disasters are visible at a glance.

**왜 다른 게임에도 통하나:** A single shared scale simplifies duels and creates swingy drama in any card or combat game.

**적용법**
- Replace both health bars with one shared scale starting at zero.
- Move the scale by every point of damage dealt, and carry overkill damage onto the scale.
- Set the win margin (e.g. 5) and tune it so a comeback stays plausible, usually between 4 and 6.
- Show the scale physically (weights, a tipping balance) with clear numbers.
- Add a few effects that move the scale directly so big swings can happen.

**다른 장르에 옮기면:** In a cooking duel, the judges' approval is one shared dial: each great dish tilts it toward you, and the first chef to push it five notches wins.

**함정**
- Comebacks can feel impossible at big margins.
- Players used to HP may find it confusing.
- When both sides block well, duels stall with the scale near zero.

**잘 맞는 카테고리:** 서사·미스터리·퍼즐

**실제 게임 사례**
- **[Inscryption (인스크립션)](../games/inscryption.md)**: Sacrifice economy; blood costs are paid by killing your own creatures on the board (squirrels as free fodder); combat is a tug-of-war scale where 5 net damage wins.

**같이 쓰면 좋은 패턴:** [희생으로 치르는 비용](../patterns/sacrifice-economy.md), [적 의도 공개](../patterns/telegraphed-intent.md), [깨야 할 숫자 하나](../patterns/single-number-to-beat.md), [손으로 만지는 책상 UI](../patterns/tactile-desk-ui.md)

> 패널 토론: Market (1) called it an Inscryption detail; kept because one shared scale rewires every duel decision for one UI element.
