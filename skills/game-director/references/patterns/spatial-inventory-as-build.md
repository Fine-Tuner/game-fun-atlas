# 가방 배치가 곧 빌드 (`spatial-inventory-as-build`)
**Spatial inventory as build** — 시그니처 훅 · 재미: 표현, 발견 · 제작 비용: 보통  
패널 점수: 제작 4 · 심리 4 · 이식 5 · 시장 4 (5점 만점)
Items have physical shapes that must fit on a grid, and many of them buff specific neighbours, so how you arrange the bag is the build (Backpack Battles). Placement taps the "everything fits" pleasure of packing and the combo pleasure of a deckbuilder at the same time.

**왜 다른 게임에도 통하나:** Adds a spatial puzzle to any build system and taps packing satisfaction.

**적용법**
- Give each item a simple shape (1x1 to about 2x3) and keep the starting grid small (for example 4x4) so space is the first constraint.
- Mark adjacency effects on the item itself with stars or arrows showing which cells or item types it buffs, readable at a glance.
- Sell items between rounds in a small shop and let the player rearrange freely before each fight.
- Let recipe items placed next to each other merge into a stronger single item, freeing space as a reward.
- Make containers part of the build, bags that add slots and grant effects to whatever sits inside them.

**다른 장르에 옮기면:** In a cooking sim, ingredients have shapes that must fit in a lunchbox, and placing rice next to pickles or fish next to lemon raises the bento's score.

**함정**
- Item text overload; with many interactions new players cannot read the board (a Backpack Battles complaint).
- Dragging and rotating many items is slow on mobile; add snap and auto-arrange.
- A few dominant layouts and shop luck can decide runs; rotate shop pools and balance often.

**잘 맞는 카테고리:** 전략·전술·디펜스, 로그라이트·런 기반

**실제 게임 사례**
- **[Backpack Battles (백팩 배틀)](../games/backpack-battles.md)**: Items have physical shapes on a grid backpack; many items buff neighbours or specific item types marked by stars; bags themselves add slots and some grant effects to items inside.

**같이 쓰면 좋은 패턴:** [웨이브 사이 상점](../patterns/shop-between-waves.md), [숨은 조합 발견](../patterns/hidden-combo-discovery.md), [비동기 대전과 습격](../patterns/async-ghost-pvp.md), [슬롯 예산 로드아웃](../patterns/slot-budget-loadout.md), [손으로 만지는 책상 UI](../patterns/tactile-desk-ui.md)
