# 판돈 배수 고르기 (`stake-multiplier`)
**Choose your stake** — 장르 특화 · 재미: 감각, 도전 · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 3 · 시장 4 (5점 만점)
Before a random action the player chooses how much to stake (x1, x5, x20 rolls), and the payout of whatever happens scales by the same factor. A passive tap becomes a bet the player times: low stakes while far from good spaces, high stakes when a jackpot is close (Monopoly Go's dice multipliers).

**왜 다른 게임에도 통하나:** Any loop with a repeated random outcome and a consumable resource can gain anticipation and player-owned risk by letting the player size the bet.

**적용법**
- Pick a repeated random action that spends a resource (a dice roll, a spin, a cast).
- Offer a few stake levels that multiply both cost and payout.
- Show the board state that makes a high stake worth it (the next reward space, an event about to trigger).
- Make big wins at high stakes loud and visible so the timing feels clever.

**다른 장르에 옮기면:** In a mining game, the player chooses how much dynamite to pack before each blast; more dynamite costs more but multiplies the ore when the blast hits a rich vein marked on the scan.

**함정**
- If the highest stake is always correct, the choice disappears.
- Losing a large stake quickly can feel predatory, especially when the resource is sold.
- Without visible board information, staking is pure gambling.
- Keep the staked resource earnable through play and never sell it directly to minors; real-money staking loops are treated as gambling-like by regulators and app stores. Prefer stakes on a free, regenerating resource.

**잘 맞는 카테고리:** 모바일 캐주얼·경쟁, 로블록스, 방치·증분·데스크톱

**실제 게임 사례**
- **[MONOPOLY GO! (모노폴리 고)](../games/monopoly-go.md)**: Dice multipliers. The player chooses how many rolls to stake per throw; landing on an event or reward space multiplies the payout by the same factor.

**같이 쓰면 좋은 패턴:** [욕심과 안전 사이](../patterns/greed-vs-tempo.md), [실패 확률을 건 훈련](../patterns/push-your-luck-training.md), [확률은 알고 순서는 모른다](../patterns/known-odds-hidden-order.md), [랜덤 황금 찬스](../patterns/random-golden-window.md)

> 패널 토론: Added after retag review: Monopoly Go's dice multiplier is a player-sized bet, not covered by greed-vs-tempo's risk-over-time framing.
