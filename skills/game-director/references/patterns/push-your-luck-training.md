# 실패 확률을 건 훈련 (`push-your-luck-training`)
**Push-your-luck training** — 시그니처 훅 · 재미: 도전 · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 3 · 이식 4 · 시장 3 (5점 만점)
Each turn the player picks an action with a visible failure chance that climbs as a resource such as energy drops, or spends the turn resting to recover. With a fixed turn budget, every choice weighs a big gain against a wasted turn, and a final test judges them all.

**왜 다른 게임에도 통하나:** Transparent risk turns routine choices into tense decisions.

**적용법**
- Give the run a fixed number of turns (e.g. 72) and a resource such as energy that most actions drain.
- Show the exact failure % on each action, near 0 at high energy and climbing sharply below a threshold (e.g. under 50%).
- Make failure cost the gain plus something extra (lost energy, a stat drop, a bad status) so it stings.
- Offer a rest action that restores energy at the cost of a turn, so safety has a real price.
- Place checkpoint goals (objective races) that end the run if missed, so the gamble has deadlines.

**다른 장르에 옮기면:** In a heist strategy game, show a rising alarm chance for each extra minute in the vault, with lying low costing a day of the crew's schedule.

**함정**
- Heavy RNG late in a long (30-60 minute) run feels unfair; reduce variance near the end or keep runs short.
- Low displayed odds that fail often feel rigged; the displayed odds must be the real odds.
- Repetitive events make many runs feel the same.

**잘 맞는 카테고리:** 모바일 RPG·방치형·수집형

**실제 게임 사례**
- **[Umamusume: Pretty Derby (우마무스메 프리티 더비)](../games/umamusume-pretty-derby.md)**: Turn-limited training with energy, mood and failure-rate risk (failure starts climbing below 50% energy; guides suggest resting around 15-25% failure); objective races that end the career if failed.

**같이 쓰면 좋은 패턴:** [확률 공개와 행운 자랑](../patterns/show-the-odds.md), [욕심과 안전 사이](../patterns/greed-vs-tempo.md), [지난 판이 다음 판에 남기는 유산](../patterns/legacy-from-past-runs.md), [들고 돌아와야 내 것](../patterns/extract-or-lose-it.md)
