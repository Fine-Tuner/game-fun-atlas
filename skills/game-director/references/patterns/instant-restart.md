# 즉시 재시작 (`instant-restart`)
**Instant restart** — 기본기 · 재미: 도전, 몰입·휴식 · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 5 · 이식 3 · 시장 5 (5점 만점)
Death returns the player to the start of a short challenge in about a second, with one button and no menus, loading or lives. Failure costs almost nothing, so players treat each death as an experiment and retry dozens of times in a row.

**왜 다른 게임에도 통하나:** When failure costs a second, players experiment and enter flow; the same holds for puzzles, racing and even UI tutorials.

**적용법**
- Cut challenges into short units: one screen, one room, one boss phase or a 20-60 second level.
- Bind restart to a single key (or restart automatically on death) and cut the death animation to under a second.
- Remove loading between attempts by resetting state in memory instead of reloading the level.
- Reset state fully but keep what the player learned (layout, enemy patterns) identical between attempts.
- Frame the death count as a badge of persistence rather than a punishment.

**다른 장르에 옮기면:** In a turn-based tactics game, let a lost battle restart instantly from turn one with identical enemy spawns, so each map plays like a fast puzzle.

**함정**
- Long run-backs to the restart point quietly destroy the benefit (a common Hollow Knight and Silksong complaint).
- Without short challenge units the restart just becomes a long repeat.
- Burying retry behind ads, lives or upsells kills the loop.

**잘 맞는 카테고리:** 액션·메트로배니아·플랫포머, 모바일 캐주얼·경쟁

**실제 게임 사례**
- **[Block Blast! (블록 블라스트)](../games/block-blast.md)**: Sessions of a few minutes, instant restart, a single best-score number, and familiar Tetris-like shapes.
- **[Celeste (셀레스트)](../games/celeste.md)**: Death restarts only the current screen, respawning the player in about one second with no lives, no lost collectibles on screen restart, and a death counter that loading screens frame as something to be proud of.
- **[Cuphead (컵헤드)](../games/cuphead.md)**: Bosses use pattern pools with some randomness per phase, a small arena, 3 HP, and phases designed so the final phase is not the longest or hardest - difficulty rises by shrinking space rather than adding attacks.
- **[Hotline Miami (핫라인 마이애미)](../games/hotline-miami.md)**: Symmetric one-hit death - any bullet, stab or punch kills the player, and nearly every enemy dies in one hit too; restart is a single key press and loads in well under a second.
- **[Neon White (네온 화이트)](../games/neon-white.md)**: Very short levels (often under 30 seconds), instant restart, demons that pop with a satisfying burst, and an electronic soundtrack by Machine Girl.
- **[Royal Match (로얄 매치)](../games/royal-match.md)**: Very short power-up, obstacle and drop animations, zero loading between level retries, and concurrent matching so the player can swap again while a cascade is still falling.

**같이 쓰면 좋은 패턴:** [한 방에 죽는 안무 퍼즐](../patterns/one-hit-choreography.md), [깨야 할 숫자 하나](../patterns/single-number-to-beat.md), [한 판 더 (게임 오버 훅)](../patterns/one-more-run.md), [너그러운 입력 판정](../patterns/forgiving-input.md), [손맛 나는 핵심 동작과 피드백](../patterns/juicy-core-verb.md)
