# 경로 선택 지도 (`route-choice-map`)
**Route choice map** — 기본기 · 재미: 도전, 표현, 발견 · 제작 비용: 보통  
패널 점수: 제작 4 · 심리 4 · 이식 3 · 시장 4 (5점 만점)
Each stage or act shows a branching map with visible node types (fight, elite, shop, rest, event), so the player plans a route that balances risk against reward and feels like the author of their own difficulty. A variant opens new branches only when the player has earned an ability across runs (Dead Cells' runes), so the map itself expands.

**왜 다른 게임에도 통하나:** Visible branching routes add planning to any run-based or campaign structure.

**적용법**
- Generate a map of 10-15 rows with 2-4 choices per step and show the whole act (or at least 3-4 nodes ahead) before the player commits.
- Mark node types with clear icons and keep the set small (5-6 types plus an unknown event).
- Give risky nodes unique run-changing rewards (an elite drops a relic) and make safe nodes recover resources, so the right route depends on current health and build.
- Always offer both a safe and a risky path to the same destination, with converging points so no choice locks the player out.
- Optionally add branches that visibly require an ability earned in earlier runs, so returning players see new routes open.

**다른 장르에 옮기면:** In a cosy delivery game, each morning shows the town's roads with icons for gossip, shortcuts, muddy paths and bakeries, and you pick a route that gets the parcels there warm.

**함정**
- If one route is always optimal (always fight every elite), the map becomes a formality.
- Too many node types confuse new players.
- Ability-gated branches can force long grinds before new routes appear (a Dead Cells complaint).

**잘 맞는 카테고리:** 로그라이트·런 기반, 전략·전술·디펜스

**실제 게임 사례**
- **[Dead Cells (데드 셀)](../games/dead-cells.md)**: Runes, each requiring the previous one, grant new traversal (vine, teleport, ram, spider) and open alternate biome branches; progression stays mostly one-directional with branching routes.
- **[FTL: Faster Than Light (FTL)](../games/ftl-faster-than-light.md)**: Rebel fleet advances one step per jump across a sector of about 20 beacons; fuel is consumed per jump.
- **[Hades II (하데스 2)](../games/hades-ii.md)**: Two routes branch from the hub, each with four regions and their own bosses and resources; some regions break the two-door formula (Ephyra lets you pick several of ten reward rooms in an open city layout).
- **[Hades (하데스)](../games/hades.md)**: Each Olympian god has a themed Boon set (Zeus chain lightning, Poseidon knockback, Aphrodite Weak) that slots into attack, special, cast, dash or call; Duo Boons require prerequisites from two gods; the door shows which god is next so builds can be steered.
- **[Slay the Spire (슬레이 더 스파이어)](../games/slay-the-spire.md)**: Each act shows a full branching map up front with node types (elites marked, rest sites, shops, unknown events); path inspired by FTL.

**같이 쓰면 좋은 패턴:** [3지선다 선택](../patterns/pick-one-of-few.md), [행동마다 다가오는 파멸](../patterns/advancing-doom-front.md), [욕심과 안전 사이](../patterns/greed-vs-tempo.md), [눈에 보이는 진행 사다리 지도](../patterns/visible-ladder-map.md), [빌드가 여는 이벤트 선택지](../patterns/build-gated-event-options.md)

> 패널 토론: Merged ability-gated run routes here because they deliver the same mechanic and feeling.
