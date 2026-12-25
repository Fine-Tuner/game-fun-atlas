# 확률은 알고 순서는 모른다 (`known-odds-hidden-order`)
**Known odds, hidden order** — 시그니처 훅 · 재미: 도전 · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 4 · 이식 4 · 시장 3 (5점 만점)
Reveal what is in a random pool but not its order, and make the strongest tools ones that reveal or change hidden state, so luck becomes a probability decision. Variants are announced shell counts with peek items (Buckshot Roulette) and a trackable fixed cycle of hidden cards (Clash Royale's 8-card rotation).

**왜 다른 게임에도 통하나:** Any random system becomes more strategic and less frustrating with partial information.

**적용법**
- Use a fixed-size pool or cycle and show its composition at the start (e.g. 3 live, 2 blank).
- Hide only the order, and let players track what has already been used.
- Add a few scarce items that peek at, skip or flip the next element.
- Reward risky plays when the odds favour them (a blank fired at yourself grants another turn).
- Keep the pool around 4-10 elements so counting matters but stays easy.

**다른 장르에 옮기면:** In a heist strategy game, the guards' patrol deck shows which six routes are in rotation tonight but not their order, and a bribed informant can peek at the next one.

**함정**
- With too few elements choices become obvious; with too many, counting is tedious.
- Players misread streaks as rigging if they misunderstand probability.
- Random items on top of the pool can make late rounds feel swingy (Buckshot Roulette dealer complaints).

**잘 맞는 카테고리:** 협동·파티·소셜, 모바일 캐주얼·경쟁

**실제 게임 사례**
- **[Buckshot Roulette (벅샷 룰렛)](../games/buckshot-roulette.md)**: Random consumable items each reload (from round 2, capped at 8) - magnifying glass reveals the chambered shell, handcuffs skip the opponent's turn, hand saw doubles damage, beer ejects the current shell, cigarettes heal one charge; later items like an inverter or burner phone add more information tricks.
- **[Clash Royale (클래시 로얄)](../games/clash-royale.md)**: Hidden hand information. Players cannot see the opponent's next cards, so tracking the opponent's 8-card cycle becomes an expert skill.

**같이 쓰면 좋은 패턴:** [확률 공개와 행운 자랑](../patterns/show-the-odds.md), [실패 확률을 건 훈련](../patterns/push-your-luck-training.md), [점점 위험해지는 벌칙 룰렛](../patterns/escalating-consequence-roulette.md), [적 의도 공개](../patterns/telegraphed-intent.md)

> 패널 토론: Merged information as item, trackable hidden cycle here because they deliver the same mechanic and feeling.
