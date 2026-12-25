# 변종·돌연변이 수집 (`variant-and-mutation-collection`)
**Variant and mutation collection** — 시그니처 훅 · 재미: 발견 · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 3 · 이식 4 · 시장 5 (5점 만점)
Collectibles randomly gain visible mutations or variants (glowing, frozen, giant, shiny) that multiply their value, layered on a predictable base loop. The predictable base keeps the gamble feeling like a bonus, and combining species, size and mutation means any catch might be unique (Fisch claims 400,000+ variations for some fish).

**왜 다른 게임에도 통하나:** Adds jackpot excitement without making the core loop feel like gambling you can lose.

**적용법**
- Keep the base loop and its yield predictable (a fruit always grows, a fish always bites).
- Add 2-5 mutation types with clear visuals and stacking multipliers (e.g. Frozen x10, Shocked x50).
- Combine mutations with size and weight rolls so variety multiplies without new species.
- Tie some mutations to conditions players can partly plan around (weather, night, incubators) and announce shared events.
- Use shader tints, particles and scale for mutations so each needs no new art.

**다른 장르에 옮기면:** In a dungeon crawler, let monsters occasionally drop a giant or golden variant of their usual loot with a visible aura and a multiplied sell value.

**함정**
- Too many invisible multipliers confuse young players.
- Duplication bugs on mutated items can wreck a trading economy (as in Grow a Garden).
- Variants that are not visible feel meaningless.
- Ethics: selling luck boosts for mutations is loot-box-like; avoid targeting minors.

**잘 맞는 카테고리:** 모바일 캐주얼·경쟁, 로블록스

**실제 게임 사례**
- **[Fisch (피쉬)](../games/fisch.md)**: An ever-expanding bestiary; some fish have over 400,000 possible variations from size, weight and mutation.
- **[Fish It! (피쉬 잇!)](../games/fish-it.md)**: Over one million fish variations from species, mutations and rarity modifiers, each shown with '1 in X' odds.
- **[Grow a Garden (그로우 어 가든)](../games/grow-a-garden.md)**: Weather events (rain, frost, thunderstorms and developer-triggered "admin abuse" events) apply random mutations to growing fruit that multiply its sell value; mutated fruit is visibly different (glowing, frozen, shocked).
- **[Pet Simulator 99 (펫 시뮬레이터 99)](../games/pet-simulator-99.md)**: Pet variants (Golden, Rainbow, Shiny) and equipped loadouts are visible following the player around the world.
- **[Pokémon GO (포켓몬 GO)](../games/pokemon-go.md)**: Pokédex collection with regional exclusives, shiny variants (rare colour odds), evolutions and costumed event Pokémon.
- **[Steal An Egg (스틸 언 에그)](../games/steal-an-egg.md)**: Eggs grow on a timer in your pen and hatch into pets of random rarity; egg size affects pet weight; incubator mutations (e.g. 2.5% Spirit); eggs grow 30x faster at night; collected eggs vanish from the shared spawn across servers.

**같이 쓰면 좋은 패턴:** [확률 공개와 행운 자랑](../patterns/show-the-odds.md), [서버 전체 이벤트](../patterns/world-jackpot-event.md), [수집 체크리스트](../patterns/collection-checklist.md), [플레이어 간 거래 경제](../patterns/player-trading-economy.md), [반복 속 작은 실력 테스트](../patterns/micro-skill-inside-routine.md)
