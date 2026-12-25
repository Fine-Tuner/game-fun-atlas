# 움직이면 회피, 멈추면 공격 (`move-or-shoot-tension`)
**Move-or-shoot tension** — 시그니처 훅 · 재미: 도전 · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 3 · 이식 4 · 시장 3 (5점 만점)
Moving dodges but stops attacks; standing still fires automatically at the nearest enemy. One input creates a constant risk-reward choice, and good play is visible as dodging, then stopping in a safe gap.

**왜 다른 게임에도 통하나:** A single binary control with built-in trade-off works for any one-thumb action game.

**적용법**
- Auto-target the nearest enemy whenever the player is still, and stop firing the moment they move.
- Design enemy patterns with readable gaps where it is safe to stop for 1-2 seconds.
- Mix enemy types (chasers, shooters, area denial) so the safe stopping rhythm changes from room to room.
- Make standing still more rewarding as the build grows (damage, crits, multishot) so stopping stays tempting.

**다른 장르에 옮기면:** In a stealth game, the player can only pick a lock while standing still under a sweeping searchlight, so working and hiding become the same stop-or-go choice.

**함정**
- A stat-heavy meta makes dodging irrelevant (Archero players report upgrades feel invisible).
- Without enemy variety the stop-and-go rhythm becomes rote.
- A wind-up delay after stopping makes the switch feel sluggish.

**잘 맞는 카테고리:** 모바일 RPG·방치형·수집형

**실제 게임 사례**
- **[Archero (궁수의 전설)](../games/archero.md)**: Two-state control — moving means dodging but not firing; standing still fires automatically at the nearest target.

**같이 쓰면 좋은 패턴:** [적은 조작, 큰 결과](../patterns/low-input-high-output.md), [적 의도 공개](../patterns/telegraphed-intent.md), [3지선다 선택](../patterns/pick-one-of-few.md), [대가가 붙은 강력한 보상](../patterns/power-with-a-drawback.md)
