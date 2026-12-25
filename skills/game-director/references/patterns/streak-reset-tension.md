# 한 번 실수에 0으로 (`streak-reset-tension`)
**Streak counter with full reset** — 시그니처 훅 · 재미: 도전 · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 3 · 이식 4 · 시장 3 (5점 만점)
Progress is a single visible streak counter (0 to N) and any one mistake drops it back to zero, so tension rises with every correct step because there is more to lose. The rule is legible to players and viewers instantly. The Exit 8's exit-sign counter is the reference; unlike a bonus streak layered on other progress, here the counter is the only progress.

**왜 다른 게임에도 통하나:** Loss aversion grows with every correct step, producing rising tension with no extra content.

**적용법**
- Show the counter prominently inside the world (an exit sign, a scoreboard on the wall), not only in a HUD.
- Make each step a short binary judgement (go forward or turn back, same or different) that takes under a minute.
- Keep N small (around 8) so a full clear is reachable in 10-20 minutes.
- On failure, make the reason clear (show what was missed) and put the player back at zero instantly.
- Draw each step from a large pool of variations so memory helps but does not trivialise later steps.

**다른 장르에 옮기면:** In a bartending sim, a VIP counts consecutive perfect cocktails toward a 10-drink tab, and one wrong garnish sends the count back to zero.

**함정**
- Long steps or opaque failure reasons make resets rage-inducing.
- Players feel the reset is arbitrary if the mistake was unclear.
- Once the pool of variations is exhausted, replay value drops sharply.

**잘 맞는 카테고리:** 서사·미스터리·퍼즐

**실제 게임 사례**
- **[The Exit 8 (8번 출구)](../games/the-exit-8.md)**: One binary decision per loop (go forward or turn back) with an exit counter from 0 to 8; any wrong judgement resets to 0.

**같이 쓰면 좋은 패턴:** [익숙한 공간에서 이상 찾기](../patterns/learn-the-baseline.md), [이상한 점이 호기심을 끈다](../patterns/anomaly-as-hook.md), [즉시 재시작](../patterns/instant-restart.md), [잃을 수 있는 위치 진행](../patterns/losable-physical-progress.md)

> 패널 토론: Producer wanted it merged into streak-at-risk; kept because a counter that is the only progress (The Exit 8) is the opposite structure from a bonus streak on top of progress.
