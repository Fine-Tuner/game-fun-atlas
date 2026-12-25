# Dorfromantik (도르프로만틱)
2021 · Toukana Interactive · puzzle, tile-placement, city-builder, cozy · [코지·생활·직업 시뮬](cozy-sim.md)
**고유 훅:** The tile stack is both the game timer and the reward. Good placement (completing quests) adds tiles to the stack, so playing well literally buys you more time in the peaceful activity.
Place hexagonal landscape tiles one at a time to build an idyllic countryside; matching edges score points, and fulfilling quests grants more tiles. That makes it a relaxing puzzle where your own skill extends how long the calm lasts.

**대상:** Puzzle and board game fans, cozy players, people who like short or open-ended sessions; low barrier for non-gamers, with score-chasing for strategy players.

**첫 5~10분:** A single starting tile and a short stack. You rotate and drop tiles with a soft click and small animations of trees and houses popping in. Within a few placements a quest flag appears asking for a forest of a given size, and finishing it adds tiles to your stack. By minute five the core economy is clear, and a little village has grown.

**코어 루프:** Draw the next tile from a procedurally generated stack and see the next one → Rotate and place it adjacent to the landscape, matching edges for points → Complete quest flags (for example a forest of a given size or a river of a given length) to earn bonus tiles → Grow the landscape until the stack runs out; the game ends with a final score → Unlock new tiles, biomes and quests through long-term challenges and achievements

**재미 요소**
- **[도전] The tile count is the timer, and quests on certain tiles ask for features of a target size (the windmill wants to border 6 grain fields); completing them gives more tiles. Perfect placement, with all edges matching, also rewards.**  
  Skill directly extends play, turning a calm activity into gentle tension as the stack shrinks. Each quest is a small, readable goal that pays out in more of the thing you enjoy.  
  패턴: [잘하면 늘어나는 시간](../patterns/timer-as-reward-currency.md)
- **[감각] Small animations and sounds on every placement (trees growing in, trains moving on tracks, boats on rivers) tuned not to disturb the calm.**  
  The most repeated action is made as satisfying as possible, a stated pillar. Each placement brings the diorama to life, rewarding with beauty rather than numbers.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/juicy-core-verb.md)
- **[몰입·휴식] No combat, resources, trading or multiplayer; one decision at a time (where and how to rotate a tile), with a creative mode without limits.**  
  Minimal rules keep a low barrier to entry and a meditative flow state. The team rejects features that do not improve readability or relaxation.  
  패턴: [시간 제한 없는 배치 퍼즐](../patterns/no-timer-placement-puzzle.md), [부담 없는 고치기](../patterns/free-revision.md)
- **[표현] Painted, idealised art with simple shapes; every session leaves a unique landscape players screenshot.**  
  The output of play is a beautiful, personal artifact, which gives a sense of authorship beyond the score.  
  패턴: [공유할 수 있는 창작물](../patterns/shareable-creations.md)
- **[발견] Long-term challenges work like achievements and unlock new biomes, special tiles and skins; there are also monthly and custom modes.**  
  Meta unlocks give returning players novelty without complicating the core rule set.  
  패턴: [도전 과제로 해금](../patterns/achievement-gated-unlocks.md), [규칙은 그대로, 내용은 순환](../patterns/rotating-setting-same-rules.md)
- **[도전] High score, rising difficulty, hard mode and leaderboards for strategic players, while none of these punish players who just want to build.**  
  Two audiences share one ruleset. Relaxers ignore the score and strategists chase it, so the game is cozy and replayable.  
  패턴: [선택형 고난도 층](../patterns/opt-in-challenge-layers.md), [깨야 할 숫자 하나](../patterns/single-number-to-beat.md)

**수익 모델:** Low-price premium (about $15) with free updates and a paid biome DLC.

**성과**
- Overwhelmingly Positive, 96% of about 15,900 English Steam reviews
- Made by a four-person student team from HTW Berlin; started as a game jam and thesis project
- Third-party estimate of about 2 million copies on Steam; the board game adaptation won Spiel des Jahres 2023

**따라 하면 안 되는 점**
- Long games can become repetitive once optimal patterns are known.
- Late in a run the board grows large and placement options become hard to read.
- RNG in the tile stack can end a good run early.
- Light on content for players wanting progression or narrative.

**교훈**
- Make the session timer a resource that good play replenishes.
- Polish the single most frequent interaction above everything else.
- Serve relaxers and score chasers with one ruleset where scoring is optional pressure.
- Minimal rules and clear readability widen the audience.

<sub>근거 8건 확인됨 · status: draft · 원본: data/games/dorfromantik.yaml</sub>
