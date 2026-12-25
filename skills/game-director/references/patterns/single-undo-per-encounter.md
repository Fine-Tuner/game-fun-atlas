# 한 번뿐인 안전망 (`single-undo-per-encounter`)
**One-time safety net** — 장르 특화 · 재미: 도전 · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 3 · 시장 3 (5점 만점)
Each battle, level or lane offers exactly one rescue, so a misclick or bad experiment is recoverable once but not twice. The player can try a risky idea without fear, yet stakes stay real; variants are Into the Breach's Reset Turn, which rewinds the current turn, and Plants vs. Zombies' one-use lawnmower that clears a lane automatically.

**왜 다른 게임에도 통하나:** A scarce undo balances forgiveness and stakes in any deterministic tactics game.

**적용법**
- Decide the scope of the net, one per battle (a turn rewind) or one per lane or zone (an automatic emergency clear).
- If it is a rewind, restore the exact prior state, including any random results, so it cannot be used to reroll luck.
- Show clearly whether it is still available (a glowing button, a mower sitting at the lane's end) so the player plans around it.
- Make using it visible and slightly costly in feel (the near-miss still plays out, the mower is gone for the level).
- Optionally reward finishing without it (a bonus objective or star) so experts have a reason to hold it.

**다른 장르에 옮기면:** In a rhythm game, each song gives one "rewind" that replays the last four bars after a flub, and finishing without using it earns a gold note.

**함정**
- Unlimited undo removes tension; a single net can still feel stingy to beginners, so pair it with an easy mode.
- A rewind only works with deterministic state; hidden randomness after the reset makes it feel like cheating.
- Players may hoard the net and never use it; reset it every encounter so holding has no long-term value.

**잘 맞는 카테고리:** 전략·전술·디펜스

**실제 게임 사례**
- **[Archero (궁수의 전설)](../games/archero.md)**: Death mid-chapter offers a single revive (gems or ad) while you hold a strong build.
- **[Into the Breach (인투 더 브리치)](../games/into-the-breach.md)**: Battles last a fixed 4-5 turns with a "survive" goal plus optional bonus objectives; one Reset Turn per battle rewinds the current turn.
- **[Plants vs. Zombies (식물 대 좀비)](../games/plants-vs-zombies.md)**: Each lane has a one-use lawnmower that clears it when a zombie reaches the end; flag waves are announced with a warning.

**같이 쓰면 좋은 패턴:** [적 의도 공개](../patterns/telegraphed-intent.md), [부담 없는 고치기](../patterns/free-revision.md), [너그러운 입력 판정](../patterns/forgiving-input.md), [선택형 고난도 층](../patterns/opt-in-challenge-layers.md)

> 패널 토론: Merged one-time lane save here because they deliver the same mechanic and feeling.
