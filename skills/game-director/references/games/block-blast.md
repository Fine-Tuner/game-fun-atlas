# Block Blast! (블록 블라스트)
2022 · Hungry Studio · puzzle, block-puzzle, casual · [모바일 캐주얼·경쟁](mobile-casual-competitive.md)
**고유 훅:** Pure placement puzzle with zero time pressure and an adaptive piece generator, monetized almost entirely by ads. Its simplicity is so extreme that it became the most downloaded game of 2025.
Tetris-style line clearing with no gravity and no timer. Place three given shapes on an 8x8 grid, clear full rows and columns, chain combos, and lose only when the next shape cannot fit.

**대상:** Everyone, including non-gamers and older players; strong in Latin America, Japan and Korea. Serves the "two-minute break" and "wind down before sleep" moments.

**첫 5~10분:** There is no tutorial text to read. The shapes and grid are instantly recognisable from Tetris, the first placements clear lines with satisfying bursts and praise words, and within a minute the player understands the only rule that matters, keeping space for the awkward pieces.

**코어 루프:** Receive three shapes; drag each onto the 8x8 grid in any order (no rotation) → Complete full rows or columns to clear them with a burst effect → Clear several lines at once or on consecutive turns to build combo and streak multipliers → Get a new set of three when all are placed; the run ends when no remaining shape fits → See score versus best, optionally watch an ad to continue, and restart instantly → Alternate with goal-based adventure levels for variety

**재미 요소**
- **[도전] Three shapes per turn, placed in any order, with no rotation and no timer; failure happens only when none of the remaining shapes fits.**  
  Removing the falling clock turns Tetris anxiety into calm look-ahead planning; order of placement becomes the skill. Losses are self-inflicted and readable, so the player blames their layout and wants another try.  
  패턴: [시간 제한 없는 배치 퍼즐](../patterns/no-timer-placement-puzzle.md)
- **[감각] Multi-line clears trigger escalating bursts, rainbow clear effects and praise words, with combo counters that grow across consecutive clearing turns.**  
  Planning a double or triple clear and then seeing it explode is a tension-release spike; combos reward patience and make a big setup feel like a jackpot the player engineered.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/juicy-core-verb.md)
- **[도전] The piece generator is governed by rules that adjust pacing and difficulty according to recent actions and board state, tested with an in-house AI player and thousands of A/B experiments.**  
  Players experience a run that tightens and loosens in waves, giving near-death rescues ("that one piece fit!") that feel like luck plus skill. Hidden rubber-banding keeps runs from ending too early or dragging.  
  패턴: [톱니형 난이도와 행운 배치](../patterns/sawtooth-difficulty-pacing.md)
- **[몰입·휴식] Sessions of a few minutes, instant restart, a single best-score number, and familiar Tetris-like shapes.**  
  Zero learning cost and no commitment make it a default "fidget" game; the best-score target gives just enough purpose without stress.  
  패턴: [즉시 재시작](../patterns/instant-restart.md), [깨야 할 숫자 하나](../patterns/single-number-to-beat.md), [이미 아는 규칙 빌려 오기](../patterns/familiar-ruleset-as-onboarding.md)
- **[도전] On a loss the game shows how close the player was to their best and offers a rewarded-video continue (extra piece set or clear).**  
  Near-miss framing triggers "so close" replay; the ad continue is offered at peak tension, when the perceived value of continuing is highest. _(가설)_  
  패턴: [한 판 더 (게임 오버 훅)](../patterns/one-more-run.md)

**수익 모델:** Almost purely ad-funded (interstitials between runs and rewarded continues); third-party estimates put IAP revenue as negligible. Ad cadence is heavily A/B tested; the game must stay frictionless enough to keep massive DAU because the ad model needs volume.

**성과**
- Most downloaded mobile game of 2025 with ~356M installs (AppMagic)
- Over 40M daily active users worldwide (company-reported); later announced 70M DAU and 300M MAU in January 2026
- Crossed 30M installs per month at the start of 2025

**따라 하면 안 되는 점**
- Frequent ads interrupt the calm loop; many players complain about ad volume.
- Piece generation feels rigged to some players (sudden runs of unplaceable shapes), undermining fairness.
- Shallow long-term goals; little to do beyond chasing a number.

**교훈**
- Take a universally known core and remove its single biggest stressor (here the timer) to reach a far broader audience.
- Give a small lookahead (three pieces) so planning replaces reflexes.
- Use hidden difficulty adaptation for pacing, but keep it subtle enough not to feel rigged.
- Resist feature creep; test relentlessly around the one loop that works.

<sub>근거 6건 확인됨 · status: draft · 원본: data/games/block-blast.yaml</sub>
