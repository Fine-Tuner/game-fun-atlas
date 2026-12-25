# Royal Match (로얄 매치)
2021 · Dream Games · puzzle, match-3, casual · [모바일 캐주얼·경쟁](mobile-casual-competitive.md)
**고유 훅:** Obsessive removal of friction instead of adding meta. Players can keep matching while cascades resolve, power-ups are oversized, and levels are tuned so most losses are one or two moves short.
A classic match-3 polished for speed and generosity (big power-ups, retargeting propellers, no loading between retries), with near-miss level tuning and a paid move-continue that sells the last two moves.

**대상:** Classic match-3 players (skewing adult and female) who want the puzzle itself, not a decorating or story meta.

**첫 5~10분:** No story screens and no loading. The first boards make power-ups almost every move, so the player sees rockets, bombs and light balls cascade within seconds. King Robert's face at the top reacts to the moves left, giving instant emotional stakes without text. The first castle-area task finishes within minutes and unlocks the next area.

**코어 루프:** Swap pieces to clear a level goal (e.g. collect boxes, free pieces) within a move limit → Chain 4- and 5-matches into rockets, bombs, propellers and light balls, then combine power-ups for screen-clearing turns → On a near-miss, decide whether to spend coins for +5 moves or lose a life and any event streak → Win stars that complete King Robert's castle-area tasks, unlocking the next area → Feed overlapping events (win streak, team chests, races, album) with the same level wins → Return when lives regenerate or a timed event refreshes

**재미 요소**
- **[감각] Very short power-up, obstacle and drop animations, zero loading between level retries, and concurrent matching so the player can swap again while a cascade is still falling.**  
  The hand never waits for the board. Constant responsiveness produces a flow-like rhythm and makes the game feel fast compared with rivals where the board must settle first; restarts cost no time, so failure stings less.  
  패턴: [즉시 재시작](../patterns/instant-restart.md), [너그러운 입력 판정](../patterns/forgiving-input.md)
- **[감각] Generous power-ups. Bombs have larger blast radii than genre norm, propellers retarget if their target is already cleared, power-ups combine, and when no moves remain the board shuffles rather than consuming a power-up.**  
  The player feels clever and powerful more often than the board strictly requires. Smart retargeting removes the "wasted booster" frustration, so big moments almost always pay off visibly.  
  패턴: [쉬운 겉, 깊은 최적화](../patterns/easy-surface-deep-optimisation.md)
- **[도전] Near-miss level tuning. Most failed levels end needing one or two more moves; levels are labelled Hard and Super Hard so the player knows a spike is coming. An end-of-round offer sells +5 moves for coins (about $2 for the first continue, then sharply rising).**  
  A loss that is visibly almost a win triggers loss aversion and "I was so close" re-engagement. The Hard label reframes failure as expected, so losing on that level feels fair rather than random.  
  패턴: [한 판 더 (게임 오버 훅)](../patterns/one-more-run.md), [톱니형 난이도와 행운 배치](../patterns/sawtooth-difficulty-pacing.md)
- **[도전] Streak-at-risk systems. Butler's Gift and Win Streak place up to three power-ups on the next board for consecutive wins; collection events show what you will lose when you quit after a loss.**  
  A streak converts each level from an isolated puzzle into a run with something to protect. Quitting is framed as giving up an asset, which raises tension on every attempt and makes the continue offer feel like insurance.  
  패턴: [잃을 수 있는 연승 보너스](../patterns/streak-at-risk.md)
- **[판타지] Non-verbal character framing. King Robert sits above the board and visibly panics or rejoices according to moves left; stars restore his castle room by room with fixed (non-customizable) decorations.**  
  A face gives the abstract puzzle emotional stakes and humor without reading. Fixed decor keeps the meta near-zero effort so players stay on the board, while still delivering a sense of progress.  
  패턴: [상황에 반응하는 대사와 표정](../patterns/reactive-dialogue-priority-queue.md), [화폐로 여는 이야기](../patterns/story-as-currency-sink.md)
- **[교류] Layered competitive events on top of the solo core, such as King's Cup leaderboard, Sky Race (top 3 by levels won), Team Treasure and a one-hour Lightning Rush, run in overlapping cadences so something is always active.**  
  The same level wins count toward several races at once, so a solo puzzle session feels social and time-bound. Overlap means there is always a near-complete goal to return for.  
  패턴: [규칙은 그대로, 내용은 순환](../patterns/rotating-setting-same-rules.md)

**수익 모델:** IAP only (marketed as ad free). Coins buy lives and +5 move continues at the moment of a near-miss; a monthly Royal Pass boosts lives; cheap prize-road offers. Monetization is fused with the core tension, because the product being sold is the end of a level you almost won.

**성과**
- Estimated ~$1.46B revenue in 2024, up from ~$851M in 2023 (Sensor Tower estimates)
- Reported to have earned about half of all match-3 revenue in tier-one Western markets in 2024 (AppMagic)
- Nearly 30M new downloads in 2021 and 8th highest-grossing match-3 that year

**따라 하면 안 되는 점**
- Difficulty curve becomes steep after the early hundreds of levels, stalling progress and pushing continue purchases.
- Continue pricing escalates quickly and near-miss tuning can feel manipulative once players notice it.
- Level design starts to feel like remixing rather than discovery over thousands of levels.
- Social features are one-sided (mostly leaderboards), with little real interaction.

**교훈**
- Polish the core verb until input never waits; speed and zero-load retries are a feature players feel even if they cannot name it.
- Make assists smart (retargeting, auto-shuffle) so the player's big moments always land.
- Tune losses to be near-misses and label spikes in advance so failure feels fair and motivating.
- A thin, low-effort meta can beat a rich one if it keeps the player on the fun part.
- Run several events off the same core action so one session advances many goals.

<sub>근거 8건 확인됨 · status: draft · 원본: data/games/royal-match.yaml</sub>
