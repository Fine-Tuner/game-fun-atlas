# 잃을 수 있는 연승 보너스 (`streak-at-risk`)
**Streak at risk** — 장르 특화 · 재미: 도전 · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 2 · 이식 3 · 시장 4 (5점 만점)
Consecutive wins build a visible bonus (free power-ups, multipliers) that is lost on a single failure or quit. Each level stops being an isolated attempt and becomes part of a run with something to protect, raising tension on every try.

**왜 다른 게임에도 통하나:** Turning isolated attempts into a run with stakes raises tension in any repeated-attempt game.

**적용법**
- Define 3-5 streak tiers and show the current tier and the bonus it puts on the next attempt (e.g. up to three free power-ups).
- Reset the streak on failure, but keep the ladder short enough to rebuild in a few wins.
- Cap the top tier so the streak does not snowball into trivial levels.
- When a player tries to quit after a failure, preview what they will lose, but never on the same screen as a purchase offer.
- Label difficulty spikes (Hard, Super Hard) so losing a streak there feels expected rather than random.

**다른 장르에 옮기면:** In a roguelite shooter, give each room cleared without taking damage a stacking damage bonus that vanishes on the first hit.

**함정**
- Strong loss aversion feels coercive, especially when paired with paid continues.
- Losing a long streak can make players quit for the day.
- Ethics: loss-aversion streaks can be manipulative; avoid paid streak saves, especially for minors.

**잘 맞는 카테고리:** 모바일 캐주얼·경쟁

**실제 게임 사례**
- **[Buckshot Roulette (벅샷 룰렛)](../games/buckshot-roulette.md)**: Double or Nothing mode - after beating the Dealer you can keep playing to double winnings indefinitely, losing everything on death.
- **[Royal Match (로얄 매치)](../games/royal-match.md)**: Streak-at-risk systems. Butler's Gift and Win Streak place up to three power-ups on the next board for consecutive wins; collection events show what you will lose when you quit after a loss.

**같이 쓰면 좋은 패턴:** [한 번 실수에 0으로](../patterns/streak-reset-tension.md), [톱니형 난이도와 행운 배치](../patterns/sawtooth-difficulty-pacing.md), [즉시 재시작](../patterns/instant-restart.md), [깨야 할 숫자 하나](../patterns/single-number-to-beat.md)
