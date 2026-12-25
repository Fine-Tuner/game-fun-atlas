# 적 의도 공개 (`telegraphed-intent`)
**Telegraphed intent** — 기본기 · 재미: 도전 · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 5 · 이식 4 · 시장 3 (5점 만점)
The game shows what each enemy (or the system) will do next, including targets, damage and the order things resolve, so every turn becomes a solvable puzzle instead of a gamble. Losses read as the player's own mistake, which drives retries rather than rage-quits; real-time versions use a clear wind-up animation or an audio cue with one known counter.

**왜 다른 게임에도 통하나:** Showing the next threat turns luck into planning in any combat system.

**적용법**
- Decide what to reveal, next action, magnitude and target at minimum, and in tactical games the resolution order too.
- Show it in a compact icon or overlay right on the enemy or target tile (a sword with "12x2", an arrow onto a building), and preview the result when the player hovers a move.
- Build dilemmas from the information, block now or kill the attacker, protect the objective or the unit, so knowing does not make the answer obvious.
- In real time, give each threat one distinct wind-up or sound and one counter, so the first death is a scare and the third is mastery.
- Keep some uncertainty elsewhere (card draws, rewards, a few unknown intents at higher difficulty) so full information does not become dry.

**다른 장르에 옮기면:** In a dating sim, each character's next mood is shown as a small icon above their head before you speak, so conversations become a puzzle of choosing the right topic in the right order.

**함정**
- Full information can make fights feel solved rather than played for players who like improvising under uncertainty (an Into the Breach criticism).
- Too many icons become noise; cut abilities testers cannot read, as Into the Breach's team did.
- Edge cases in resolution order and environmental effects still cause frustrating misreads; preview the full outcome, not just the attack.

**잘 맞는 카테고리:** 로그라이트·런 기반, 협동·파티·소셜, 액션·메트로배니아·플랫포머, 전략·전술·디펜스, 모바일 RPG·방치형·수집형, 로블록스

**실제 게임 사례**
- **[Cuphead (컵헤드)](../games/cuphead.md)**: Bosses use pattern pools with some randomness per phase, a small arena, 3 HP, and phases designed so the final phase is not the longest or hardest - difficulty rises by shrinking space rather than adding attacks.
- **[Hollow Knight (할로우 나이트)](../games/hollow-knight.md)**: Over 40 bosses with clear wind-up animations and fixed movesets, plus optional harder variants and boss-rush pantheons added in free DLC (Godmaster).
- **[Into the Breach (인투 더 브리치)](../games/into-the-breach.md)**: UI shows animated tooltips where the player's own unit demonstrates a weapon; hovering previews push arrows and resulting damage.
- **[Plants vs. Zombies (식물 대 좀비)](../games/plants-vs-zombies.md)**: Pre-level seed selection screen shows the zombie types in the level; you choose a limited number of seed slots (6 at start, expandable to 10).
- **[Slay the Spire 2 (슬레이 더 스파이어 2)](../games/slay-the-spire-2.md)**: The original's intent icons, 3-energy turns and pick-1-of-3 rewards carry over almost unchanged; one critic beat the game with a deck strategy from the first game.
- **[Slay the Spire (슬레이 더 스파이어)](../games/slay-the-spire.md)**: Intent icons above each enemy show its next action (attack with damage value and hit count, block, buff, debuff, unknown). Players plan block and damage against exact numbers each turn.

**같이 쓰면 좋은 패턴:** [특정 대응이 필요한 적 속성](../patterns/counter-property-enemies.md), [괴물마다 규칙 하나](../patterns/one-rule-per-monster.md), [한 번뿐인 안전망](../patterns/single-undo-per-encounter.md), [내 유닛보다 지켜야 할 것](../patterns/protect-the-bystanders.md), [피해보다 밀어내기](../patterns/displacement-over-damage.md)

> 패널 토론: Merged perfect-information puzzle combat, fixed-turn survival clock here because they deliver the same mechanic and feeling. The fixed-turn survival clock (Into the Breach's 4-5 turn battles) is really a separate pacing mechanic and was dropped from the steps.
