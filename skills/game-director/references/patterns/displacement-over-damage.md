# 피해보다 밀어내기 (`displacement-over-damage`)
**Displacement over damage** — 시그니처 훅 · 재미: 도전, 발견, 표현 · 제작 비용: 보통  
패널 점수: 제작 3 · 심리 4 · 이식 4 · 시장 2 (5점 만점)
Tools mostly push, pull, swap or block instead of dealing damage, so the core skill is moving enemies into hazards, into each other's attacks or out of position, like judo. A formation variant (Darkest Dungeon) makes position itself a resource: skills only work from certain ranks, and being shoved scrambles your plan.

**왜 다른 게임에도 통하나:** Using the enemy's power against itself feels clever in any genre with positioning.

**적용법**
- Keep direct damage low and enemy HP small so position decides fights more than numbers.
- Fill a small board (about 8x8) with lethal or useful terrain (water, chasms, fire, mines) and let enemy attacks hit their own allies.
- Give most actions a displacement effect: push one tile, pull, swap places or block a tile.
- Preview final positions, collisions and damage on hover before the player commits.
- For the formation variant, give each side a short line (e.g. 4 ranks) where skills require certain ranks, and let some enemy attacks shuffle the order.

**다른 장르에 옮기면:** In a party brawler, remove damage entirely so players score only by shoving rivals' carts into ring-out hazards.

**함정**
- Chain interactions become hard to read without full previews; misread attack order feels unfair (an Into the Breach criticism).
- Players who expect damage-based combat may find it unintuitive at first.
- Formation shuffles that remove every usable skill feel like lost agency rather than a puzzle.

**잘 맞는 카테고리:** 전략·전술·디펜스

**실제 게임 사례**
- **[Darkest Dungeon (다키스트 던전)](../games/darkest-dungeon.md)**: Rank system - four positions; each skill can only be used from certain ranks and hits certain enemy ranks; enemies can shuffle or kill to disrupt formation.
- **[Into the Breach (인투 더 브리치)](../games/into-the-breach.md)**: Weapons mostly push, pull, swap or block rather than just deal damage; terrain (water, chasms, mountains), fire, smoke and acid interact with displacement.

**같이 쓰면 좋은 패턴:** [적 의도 공개](../patterns/telegraphed-intent.md), [한 번뿐인 안전망](../patterns/single-undo-per-encounter.md), [내 유닛보다 지켜야 할 것](../patterns/protect-the-bystanders.md), [특정 대응이 필요한 적 속성](../patterns/counter-property-enemies.md), [퍼즐 하나에 깨달음 하나](../patterns/one-insight-per-puzzle.md)

> 패널 토론: Merged positional skill requirements here because they deliver the same mechanic and feeling.
