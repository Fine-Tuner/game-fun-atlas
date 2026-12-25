# 확률 공개와 행운 자랑 (`show-the-odds`)
**Show the odds, broadcast the luck** — 장르 특화 · 재미: 발견, 도전, 감각 · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 2 · 시장 5 (5점 만점)
Display the exact rarity of every result as '1 in X' (or a capture percentage) and broadcast ultra-rare outcomes to the whole server, so players can measure their luck and it becomes public status. Variants are capture-chance readouts before a throw (Palworld) and tiered server announcements up to a server-wide cutscene (Pet Simulator 99).

**왜 다른 게임에도 통하나:** Numbers make luck legible and shareable, and honesty builds trust.

**적용법**
- Publish exact drop tables and show the odds on every result screen, collection entry and pre-action readout.
- Tier announcements by rarity: a personal popup, then a chat line, a server banner and a full cutscene for the rarest.
- Let players share a card showing the item, its odds and their name.
- Automatically test outcome distributions against the published tables before and after every patch.
- If odds were ever wrong, announce the fix publicly and compensate players.

**다른 장르에 옮기면:** In a crafting RPG, show '1 in X' on every masterwork forge result and announce legendary crafts in the town square.

**함정**
- Honest odds expose how unlikely paid targets are; the design has to survive that.
- Displayed odds that differ from real ones destroy trust: MapleStory Idle RPG refunded all payments after an undisclosed odds bug.
- Tradable rare drops invite bot farming and gambling-adjacent concerns.
- Ethics: publishing exact rates and pity is a legal requirement in many regions, not only a feature; do not sell better odds to minors.

**잘 맞는 카테고리:** 생존·샌드박스·자동화, 모바일 RPG·방치형·수집형, 방치·증분·데스크톱, 로블록스, 코지·생활·직업 시뮬

**실제 게임 사례**
- **[Bongo Cat (Steam) (봉고 캣)](../games/bongo-cat.md)**: Item drops use explicit rarity odds (Common 90%, Uncommon 9.5%, Rare 0.49%, Epic 0.01%, Legendary 1 in 500,000) and items are tradable on the Steam market.
- **[Fish It! (피쉬 잇!)](../games/fish-it.md)**: Over one million fish variations from species, mutations and rarity modifiers, each shown with '1 in X' odds.
- **[Palworld (팰월드)](../games/palworld.md)**: Mounts (ground, flying, swimming) and Pal partner skills (e.g. a Pal that becomes a gun, a Pal that attacks on command); capture-sphere wobble with percentage readout.
- **[Pet Simulator 99 (펫 시뮬레이터 99)](../games/pet-simulator-99.md)**: Egg hatching with long-odds tiers; Huge, Titanic and Gargantuan pets are announced to the server and a Gargantuan hatch plays a server-wide cutscene.

**같이 쓰면 좋은 패턴:** [변종·돌연변이 수집](../patterns/variant-and-mutation-collection.md), [서버 전체 이벤트](../patterns/world-jackpot-event.md), [수집 체크리스트](../patterns/collection-checklist.md), [모두가 보는 공간의 지위 표시](../patterns/visible-status-in-shared-spaces.md), [플레이어 간 거래 경제](../patterns/player-trading-economy.md)

> 패널 토론: Transfer scored it 2 against market's 5; kept as situational because it is strong in the genres it fits, even if narrow; merged public jackpot announcement here because they deliver the same mechanic and feeling.
