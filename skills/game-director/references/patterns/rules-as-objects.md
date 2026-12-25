# 규칙을 물건처럼 다루기 (`rules-as-objects`)
**Rules as manipulable objects** — 시그니처 훅 · 재미: 발견, 도전 · 제작 비용: 보통  
패널 점수: 제작 3 · 심리 5 · 이식 5 · 시장 2 (5점 만점)
The rules exist as objects in the level that the player can move, break or recombine with instant effect, so solving a puzzle feels like hacking the game itself. Late meta-rules that apply the grammar to itself renew wonder without new mechanics.

**왜 다른 게임에도 통하나:** Letting players edit the rules produces a strong transgressive "I can do that?" thrill and can be scoped to a few rule objects in other genres.

**적용법**
- Represent rules in a tiny grammar (noun IS property) built from pushable pieces.
- Rebuild the rule set whenever a rule piece moves and show the result instantly.
- Resolve conflicts with clear precedence (NOT overrides IS) and teach it in an early level.
- Design each level backward from one surprising rule interaction.
- Introduce meta-pieces late (rules about words or the level itself); in non-puzzle genres limit play to 3-5 rule objects.

**다른 장르에 옮기면:** In a roguelite brawler, the arena's rules are tiles such as ENEMY IS SLOW that the player can kick into line or smash mid-fight.

**함정**
- Combinatorial edge cases (stacked words) are costly to handle.
- Vague word meanings make puzzles feel arbitrary (GameSpot on Baba Is You).
- Late difficulty spikes exhaust players, and a linear level order pushes them into walls.

**잘 맞는 카테고리:** 서사·미스터리·퍼즐

**실제 게임 사례**
- **[Baba Is You (바바 이즈 유)](../games/baba-is-you.md)**: Meta words introduced late (TEXT, LEVEL) let players apply rules to words themselves or to the level as an object, plus hidden meta-structure in the world map.

**같이 쓰면 좋은 패턴:** [퍼즐 하나에 깨달음 하나](../patterns/one-insight-per-puzzle.md), [한 동작을 깊게](../patterns/one-verb-deep-system.md), [여러 퍼즐 동시 개방](../patterns/parallel-puzzle-gating.md), [부담 없는 고치기](../patterns/free-revision.md)

> 패널 토론: Market (2) wanted it dropped as Baba Is You unique; kept as a signature because scoped rule cards or blocks fit platformers, card games and tactics.
