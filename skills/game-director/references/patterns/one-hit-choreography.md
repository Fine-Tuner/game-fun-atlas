# 한 방에 죽는 안무 퍼즐 (`one-hit-choreography`)
**One-hit choreography** — 시그니처 훅 · 재미: 도전, 감각 · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 3 · 시장 3 (5점 만점)
The player and almost every enemy die in one hit, so each room becomes a split-second puzzle planned like a stunt and executed with instant retries. Variants add staging tools, such as a timed deflect that returns bullets and a refilling slow-motion meter (Katana Zero).

**왜 다른 게임에도 통하나:** Equal stakes create instant tension and legible fairness in any real-time combat game.

**적용법**
- Make lethality symmetric: one hit kills the player and nearly every enemy.
- Give enemies readable patrols and wind-ups so every death traces back to a player error.
- Keep encounters small (one room or floor) with a one-key restart that loads in under a second.
- Add a few staging tools (throwables, doors, a deflect window, a limited slow-mo meter) so rooms have several valid solutions.
- Add slight variation (weapon spawns, AI reaction timing) so plans must adapt.

**다른 장르에 옮기면:** In a turn-based tactics game, every unit dies to a single hit, so each turn is a choreography of who moves first and who stays behind cover.

**함정**
- Off-screen or unreadable threats make deaths feel cheap.
- Bosses that break the one-hit rule feel arbitrary (Hotline Miami criticism).
- Inconsistent AI makes deaths feel random rather than earned.

**잘 맞는 카테고리:** 액션·메트로배니아·플랫포머

**실제 게임 사례**
- **[Hotline Miami (핫라인 마이애미)](../games/hotline-miami.md)**: Floors are hand-placed enemy layouts with fixed patrols but semi-random weapon spawns and inconsistent AI reactions; success needs a choreographed plan that still adapts to surprises (a guard who turns early, a gun you didn't expect).
- **[Katana Zero (카타나 제로)](../games/katana-zero.md)**: One-hit-kill rooms with a katana that deflects bullets back at shooters when timed; a slowly refilling slow-motion meter; small rooms with environmental kills (doors, thrown items, lasers).

**같이 쓰면 좋은 패턴:** [즉시 재시작](../patterns/instant-restart.md), [적 의도 공개](../patterns/telegraphed-intent.md), [하이라이트 다시 보기](../patterns/post-clear-highlight-replay.md), [한 번뿐인 안전망](../patterns/single-undo-per-encounter.md)

> 패널 토론: Merged timed deflect and metered slow-mo here because they deliver the same mechanic and feeling.
