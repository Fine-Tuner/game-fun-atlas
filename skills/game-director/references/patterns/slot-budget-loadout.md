# 슬롯 예산 로드아웃 (`slot-budget-loadout`)
**Slot-budget loadout** — 기본기 · 재미: 표현, 도전 · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 3 · 시장 4 (5점 만점)
Passive modifiers, cards or gear cost slots from a small, expandable budget, so a build is a set of trade-offs and the player's identity comes from what they equip. Variants: tiny decks where each card is weighty (Clash Royale's 8 cards), gear that defines the class (Terraria, Silksong's Crests), and previewing upcoming enemies before the loadout locks (Plants vs. Zombies).

**왜 다른 게임에도 통하나:** A budget makes small content pieces strategic in any build system.

**적용법**
- Start with about 3 slots (or a 10-point budget) and expand slowly to around 8-11 as a reward.
- Price each modifier 1-5 slots by power, so cheap utilities compete with expensive game-changers.
- Show the coming encounter's enemies on the loadout screen before it locks, so choosing is a planning puzzle.
- Allow changes at checkpoints or between runs, so a stuck player can reattempt a boss with a different kit.
- Optionally allow overcharging past the limit at a heavy cost (e.g. taking double damage).
- Rotate encounter demands so no single build dominates.

**다른 장르에 옮기면:** In a cooking competition game, the chef packs a six-slot knife roll after the judges announce the theme, and the kit locks when the round starts.

**함정**
- One dominant build collapses the choice; rotate encounter demands.
- Optimal loadouts get solved and copied; keep enough variety.
- If slot items can be levelled with money in PvP, the budget stops being fair (Clash Royale's pay-to-win perception).
- Too many small passives with tiny effects make the choice feel meaningless.

**잘 맞는 카테고리:** 로그라이트·런 기반, 액션·메트로배니아·플랫포머, 방치·증분·데스크톱, 생존·샌드박스·자동화, 모바일 캐주얼·경쟁, 전략·전술·디펜스

**실제 게임 사례**
- **[Balatro (발라트로)](../games/balatro.md)**: Score = chips x mult. Jokers (5 slots by default) add flat chips, add +Mult, or multiply xMult, and many react to conditions (suit, hand type, discards, money, card position). Slot order matters because xMult applied after +Mult is far stronger.
- **[Clash Royale (클래시 로얄)](../games/clash-royale.md)**: 8-card decks (versus 30-40 in typical card games) drawn from 100+ cards, with frequent balance changes; card Evolutions and Tower Troops added new twists to owned cards.
- **[Cuphead (컵헤드)](../games/cuphead.md)**: Two weapon slots and one charm slot bought with coins from run-and-gun stages; simple, regular and expert difficulty per boss; letter grades up to S (and P for pacifist run-and-gun stages).
- **[Hades II (하데스 2)](../games/hades-ii.md)**: Arcana cards on the Altar of Ashes are passive effects (restore Magick, start with gold, bonuses for unused cards) and each costs Grasp; Melinoë starts with 10 Grasp, so players compose a loadout under a budget before every run.
- **[Hollow Knight: Silksong (할로우 나이트: 실크송)](../games/hollow-knight-silksong.md)**: Crests change attack speed, range and the down-strike angle, set how many blue, yellow and red Tool slots you have, and add a unique mechanic each. Red Tools are active with limited charges; blue/yellow are passive.
- **[Hollow Knight (할로우 나이트)](../games/hollow-knight.md)**: Charms equip into a limited number of notches (starting at 3, expandable to 11); each charm costs 1-5 notches and can be overcharmed at the cost of taking double damage. Charms change heal speed, spell damage, nail range, summons, and more.

**같이 쓰면 좋은 패턴:** [동력 배분](../patterns/power-budget-allocation.md), [3지선다 선택](../patterns/pick-one-of-few.md), [적 의도 공개](../patterns/telegraphed-intent.md), [대가가 붙은 강력한 보상](../patterns/power-with-a-drawback.md), [가방 배치가 곧 빌드](../patterns/spatial-inventory-as-build.md)

> 패널 토론: Merged gear-defined class and moveset, tiny deck, big identity, preview enemy roster before loadout here because they deliver the same mechanic and feeling.
