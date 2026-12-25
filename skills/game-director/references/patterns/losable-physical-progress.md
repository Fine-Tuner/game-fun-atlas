# 잃을 수 있는 위치 진행 (`losable-physical-progress`)
**Losable physical progress** — 시그니처 훅 · 재미: 도전, 서사, 감각 · 제작 비용: 보통  
패널 점수: 제작 4 · 심리 3 · 이식 3 · 시장 4 (5점 만점)
Progress is simply your position in one continuous course with no checkpoints, so a single mistake can drop you back minutes or to the very start. Because controls are fully deterministic (even when awkward, like Getting Over It's hammer), every loss is unambiguously the player's own and every climb back is proof of improvement.

**왜 다른 게임에도 통하나:** Extreme stakes create unforgettable moments and spectator drama in any game that can afford a small audience.

**적용법**
- Build one continuous vertical or horizontal course where height or distance is the only progress measure, visible at all times.
- Choose one control scheme with zero randomness (physics that always responds the same way), unusual enough to feel like a new skill but learnable.
- Decide the fall rule, back to where you land (Getting Over It) or back to the start (Tower of Hell), and design obstacles so some falls lose a little and a few lose a lot.
- Make falls spectacular and readable to viewers (long tumbles, a visible height counter) so streams turn losses into drama.
- Give a reason to climb again fast after mastery, such as a timer or speedrun leaderboard, and a softer mode for casual players.

**다른 장르에 옮기면:** In a cosy stacking game, you build one tall tower of furniture with no undo, and a wobble that topples it sends you back to whatever floor survives.

**함정**
- Any randomness or input lag turns it into rage bait and mass quitting.
- The audience is narrow; many players quit after the first big fall, so it suits short premium or streaming-focused games.
- Paid items that skip the challenge undermine the point (a complaint about Tower of Hell).
- Imitators copy the punishment without hand-crafted obstacles and tone, producing cheap frustration.

**잘 맞는 카테고리:** 액션·메트로배니아·플랫포머, 로블록스

**실제 게임 사례**
- **[Getting Over It with Bennett Foddy (항아리 게임)](../games/getting-over-it.md)**: The only control is a hammer whose head follows the mouse cursor relative to the cauldron, with physics leverage; controllers are supported but harder.
- **[Tower of Hell (타워 오브 헬)](../games/tower-of-hell.md)**: No checkpoints; a fall anywhere returns you to the start of the tower.

**같이 쓰면 좋은 패턴:** [한눈에 읽히는 장면](../patterns/instantly-readable-clip.md), [즉시 재시작](../patterns/instant-restart.md), [잃을 수 있는 연승 보너스](../patterns/streak-at-risk.md), [선택형 고난도 층](../patterns/opt-in-challenge-layers.md)

> 패널 토론: Merged awkward but deterministic controls here because they deliver the same mechanic and feeling.
