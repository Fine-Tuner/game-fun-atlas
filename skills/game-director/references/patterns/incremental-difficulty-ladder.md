# 단계형 난이도 사다리 (`incremental-difficulty-ladder`)
**Incremental difficulty ladder** — 기본기 · 재미: 도전, 발견, 표현 · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 5 · 이식 3 · 시장 4 (5점 만점)
Each win unlocks the next difficulty level, and each level adds exactly one rule change on top of all previous ones, so experts get a long mastery ladder without new content and every step feels learnable. Variants: à-la-carte modifiers with rewards scaled to the total (Hades' Pact of Punishment, Doors' modifiers) and mode grids with medals per map (Bloons TD 6).

**왜 다른 게임에도 통하나:** Introducing one new element at a time, then combining, is the most reliable way to teach depth in any genre.

**적용법**
- Write 10-20 modifiers ordered from mild to brutal (more elites, less healing, boss variants) before building; that list is the whole system.
- Unlock level N+1 only after a win at level N, and make each level add one modifier that stacks on all earlier ones.
- Show the highest level cleared as a badge per character or map.
- For experts, optionally offer the same modifiers à la carte with point values and scale rewards to the total.
- Keep an accessibility track in parallel (an assist or God Mode) so story players are never gated by the ladder.

**다른 장르에 옮기면:** In a party game, each round won unlocks a chaos level that adds one rule (slippery floors, then reversed controls, then a shrinking arena) on top of the last.

**함정**
- Steps that only inflate numbers feel cheap.
- Top levels can hinge on finding specific cards or items, so runs feel decided by luck (Slay the Spire's Ascension 20).
- High levels repeat the same content and start to feel like a grind (Hades at high Heat).
- A step that demands several new skills at once becomes a wall instead of a rung.

**잘 맞는 카테고리:** 로그라이트·런 기반, 생존·샌드박스·자동화, 액션·메트로배니아·플랫포머, 서사·미스터리·퍼즐, 전략·전술·디펜스, 모바일 캐주얼·경쟁, 방치·증분·데스크톱, 로블록스

**실제 게임 사례**
- **[Against the Storm (어게인스트 더 스톰)](../games/against-the-storm.md)**: Meta layer - a world map campaign (Blightstorm cycle) with biome modifiers, permanent upgrades bought between runs, and Prestige difficulty levels.
- **[Bloons TD 6 (블룬스 TD 6)](../games/bloons-td-6.md)**: Dense mode ladder - Easy/Medium/Hard plus modes like Primary Only, Half Cash, Impoppable and CHIMPS (no continues, income, selling or powers); medals per map per mode.
- **[Dead Cells (데드 셀)](../games/dead-cells.md)**: Level generation is about 50/50 random and hand-curated, stitching hand-designed room chunks; enemy placement was reworked to avoid unwinnable combinations. Boss Cells (0-5) add stacking difficulty and new content.
- **[Hades (하데스)](../games/hades.md)**: Accessibility and expert tracks run in parallel. God Mode gives stacking damage resistance on each death (starting around 20%, rising toward a cap); the Pact of Punishment lets players add Heat modifiers one by one for weapon-specific bounties.
- **[Slay the Spire (슬레이 더 스파이어)](../games/slay-the-spire.md)**: Ascension: 20 cumulative difficulty levels unlocked one at a time after a win, each adding one modifier (more elites, less healing, harder bosses).

**같이 쓰면 좋은 패턴:** [선택형 고난도 층](../patterns/opt-in-challenge-layers.md), [눈치 주지 않는 도움 옵션](../patterns/visible-assist-options.md), [한 판 더 (게임 오버 훅)](../patterns/one-more-run.md), [톱니형 난이도와 행운 배치](../patterns/sawtooth-difficulty-pacing.md), [매일 하나씩 추가되는 규칙](../patterns/daily-rule-bulletin.md)

> 패널 토론: Merged a-la-carte difficulty modifiers here because they deliver the same mechanic and feeling.
