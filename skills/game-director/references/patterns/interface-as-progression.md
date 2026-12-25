# 화면이 곧 해금 (`interface-as-progression`)
**Interface as progression** — 기본기 · 재미: 발견, 표현 · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 4 · 시장 4 (5점 만점)
The game starts with one button, and new panels, resources and verbs appear only as they are earned, so the interface itself becomes a map of what the player has discovered. Every reveal reopens the question of what the game even is; a common variant is a skill tree that unfolds outward, showing each node's neighbours only once it is bought.

**왜 다른 게임에도 통하나:** A curiosity gap about what the game even is keeps players across many genres.

**적용법**
- Ship a near-empty screen with one verb and one number, and reveal the second element within the first 60 seconds.
- Reveal a new panel every few minutes early, then one per phase, each adding a new lever and usually a new resource.
- Keep future systems hidden or shown only as locked silhouettes (a visible but locked World button) rather than announcing them.
- Time each reveal for when the current system starts to plateau, so fresh cheap upgrades reset the power curve.
- Make later reveals reframe the game (from business to computing to space) rather than only adding another currency.

**다른 장르에 옮기면:** In a horror adventure, the HUD starts blank and the map, inventory and heartbeat monitor appear only as you find the in-world devices that provide them.

**함정**
- Players may think the game is shallow before the first reveal; the first one must come fast.
- Late reveals that only add a currency feel like padding.
- Stacking a launch event and pass on every new system leads to UI overload and pop-up clutter (Legend of Mushroom).
- Ads or store pages that show features hidden deep in the reveal order mislead players (a Whiteout Survival complaint).

**잘 맞는 카테고리:** 모바일 RPG·방치형·수집형, 모바일 캐주얼·경쟁, 방치·증분·데스크톱, 전략·전술·디펜스

**실제 게임 사례**
- **[Legend of Mushroom (버섯커 키우기)](../games/legend-of-mushroom.md)**: 11 power verticals (gear, mounts, artifacts, relics, skills/pals, hero level, lamp level, guild level, tech, prayer garden, souls) unlock one by one over the first 14 real days, each with its own launch event and pass.
- **[Nodebuster](../games/nodebuster.md)**: A large visual skill tree that unfolds outward as you buy nodes, introducing new currencies (nodes, processors, netcoin) and systems (milestones, crypto mine, lab).
- **[Plants vs. Zombies (식물 대 좀비)](../games/plants-vs-zombies.md)**: Hidden tutorial - the first level teaches plants shoot right and zombies walk left by doing; mechanics are spread out (money appears only after 10 levels, Zen Garden near the end); tips appear only when a player makes a mistake; on-screen text kept to about eight words.
- **[Universal Paperclips (유니버설 페이퍼클립)](../games/universal-paperclips.md)**: The UI starts as one button and progressively reveals new panels (Business, Manufacturing, Computational Resources, Investments, Strategic Modeling, Power, Space Exploration), each adding a new lever and a new resource.
- **[Whiteout Survival (화이트아웃 서바이벌)](../games/whiteout-survival.md)**: Staged reveal. The first ~90 minutes have no map navigation; the World button is visible but locked, hero team battles arrive ~20 minutes in, and alliances and 4X systems unfold afterward.

**같이 쓰면 좋은 패턴:** [엔딩 뒤에도 커지는 게임](../patterns/the-game-keeps-getting-bigger.md), [끝이 있는 방치형](../patterns/finite-idle-with-ending.md), [보이지 않는 튜토리얼](../patterns/invisible-tutorial.md), [적은 조작, 큰 결과](../patterns/low-input-high-output.md)

> 패널 토론: Merged unfolding skill tree map here because it delivers the same mechanic and feeling. The three-path upgrade tree with crosspath cap (Bloons TD 6) was also merged but is a different mechanic (a build-choice limit, not a reveal) and should probably become its own pattern.
