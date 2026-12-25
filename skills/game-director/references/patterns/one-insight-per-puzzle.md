# 퍼즐 하나에 깨달음 하나 (`one-insight-per-puzzle`)
**One insight per puzzle** — 장르 특화 · 재미: 도전, 발견 · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 3 · 시장 2 (5점 만점)
Each puzzle is built around exactly one surprising idea, so the solve is a crisp aha rather than fiddly execution and players feel smart. Variant: when testers find an unintended shortcut, keep the level and add a near-identical sibling that blocks it (Baba Is You's variant levels).

**왜 다른 게임에도 통하나:** Crisp aha moments make players feel smart; applies to any challenge design, including boss mechanics.

**적용법**
- Write the single insight as one sentence before building the level.
- Build backward from it and strip every element that does not support or hide that insight.
- Enforce the intended solution; cut levels that need heavy scaffolding or cannot be enforced.
- Log every unintended solution in playtests, patch the original, and turn the shortcut into the premise of a near-identical variant level.
- Order levels so insights build on each other, and keep several puzzles open at once so a stuck player can switch.

**다른 장르에 옮기면:** In an action game, each boss is designed around one surprising idea (its shield reflects its own shots if you stand behind it), and a speedrunner's skip becomes the premise of a harder rematch.

**함정**
- Without variety in insight types, puzzles feel samey.
- Players who miss the insight have no partial progress.
- Vague rule wording makes some solutions feel obscure rather than clever (GameSpot on Baba Is You).
- Numbered levels imply a linear order and push players into walls.

**잘 맞는 카테고리:** 서사·미스터리·퍼즐

**실제 게임 사례**
- **[Baba Is You (바바 이즈 유)](../games/baba-is-you.md)**: Tester-found unintended solutions became "variant" levels that disable the previous trick, often with almost identical layouts.

**같이 쓰면 좋은 패턴:** [규칙을 물건처럼 다루기](../patterns/rules-as-objects.md), [여러 퍼즐 동시 개방](../patterns/parallel-puzzle-gating.md), [한 동작을 깊게](../patterns/one-verb-deep-system.md), [보이지 않는 튜토리얼](../patterns/invisible-tutorial.md), [아는 것이 유일한 진행](../patterns/knowledge-as-progression.md)

> 패널 토론: Merged exploit becomes variant level here as the reviewers suggested.
