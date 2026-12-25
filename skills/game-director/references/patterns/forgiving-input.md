# 너그러운 입력 판정 (`forgiving-input`)
**Forgiving input** — 기본기 · 재미: 도전, 감각 · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 5 · 이식 3 · 시장 3 (5점 만점)
Silently widen timing and positioning windows (coyote time, jump buffering, corner correction, generous hitboxes) and accept input while animations resolve, so the game does what the player meant. Failure then feels like the player's own fault rather than the controls', which keeps hard games feeling fair.

**왜 다른 게임에도 통하나:** Every real-time input game suffers from human timing variance; fudging in the player's favor raises perceived fairness at almost no content cost.

**적용법**
- Lock control feel before designing levels or enemies, and start with coyote time: allow a jump for about 5-6 frames (~100 ms) after leaving a ledge.
- Buffer jump and attack presses made about 4-6 frames before they become legal and fire them on the first legal frame.
- Nudge the player a few pixels around corners they clip on jumps and dashes, and make hurtboxes slightly smaller than the sprite.
- Keep animations short and accept new input while earlier effects resolve, so the hand never waits for the screen.
- In networked games, show hit feedback on the client at once and reconcile with the server afterwards.
- Keep windows consistent across moves and never announce them; playtest until failing players blame themselves.

**다른 장르에 옮기면:** In a mobile card battler, a card dropped a few pixels off its target snaps to the nearest valid one, and tapping end turn during an attack animation is queued instead of ignored.

**함정**
- Too much forgiveness makes movement feel floaty or unreadable to experts.
- Inconsistent windows across moves break muscle memory.
- Telling players about it removes the credit they give themselves; keep it invisible.
- Client-side prediction produces small visual glitches when the server disagrees.

**잘 맞는 카테고리:** 로그라이트·런 기반, 액션·메트로배니아·플랫포머, 모바일 캐주얼·경쟁, 로블록스, 협동·파티·소셜

**실제 게임 사례**
- **[Celeste (셀레스트)](../games/celeste.md)**: Hidden forgiveness systems: coyote time (jump still allowed briefly after leaving a ledge), jump buffering (a press shortly before landing triggers on the landing frame), halved gravity at the jump peak, jump and dash corner correction, a wall-jump window 2 pixels from the wall (about 5 for the super wall-jump), and stamina refunds.
- **[Dead Cells (데드 셀)](../games/dead-cells.md)**: Forgiving controls by design. Jumps and landings near ledges tolerate pixel-level misses, attacks allow free direction change and auto-aim, and rolling passes through enemies. The team locked control feel before designing enemies.
- **[Royal Match (로얄 매치)](../games/royal-match.md)**: Very short power-up, obstacle and drop animations, zero loading between level retries, and concurrent matching so the player can swap again while a cascade is still falling.

**같이 쓰면 좋은 패턴:** [즉시 재시작](../patterns/instant-restart.md), [손맛 나는 핵심 동작과 피드백](../patterns/juicy-core-verb.md), [적 의도 공개](../patterns/telegraphed-intent.md), [눈치 주지 않는 도움 옵션](../patterns/visible-assist-options.md)

> 패널 토론: Merged input never waits, blame-yourself difficulty here as the reviewers suggested.
