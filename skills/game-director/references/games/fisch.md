# Fisch (피쉬)
2024 · WoozyNate (ownership passed to DoBig Studios Nov 2024, returned to the creator Aug 2025) · fishing, collecting, exploration, simulator · [로블록스](roblox.md)
**고유 훅:** A real skill minigame (timed cast and a reel bar you must keep over a darting fish) inside a Roblox collecting sim, so every rare catch feels earned, not just rolled.
An open-world fishing game with a skill-based cast and reel minigame, an ever-growing bestiary across islands, and fish with hundreds of thousands of mutation and size variations; positioned as a less grindy alternative to Roblox simulators.

**대상:** Roblox players 10-16 who like exploring and collecting, plus older players who enjoy skill and lore; also chill players who fish with friends.

**첫 5~10분:** You start at a harbour town with a basic rod. Hold to charge a cast, wait for a bite, then a reel bar appears and you keep a slider on a moving fish icon. Your first catch shows size, weight and maybe a mutation, then you sell it, buy a better rod and see a boat and other islands calling on the horizon.

**코어 루프:** Charge and time a cast; wait for a bite → Play the reel minigame (keep the catch bar over the moving fish) to land it → Log the fish in the bestiary with size, weight, mutation and rarity → Sell or appraise catches for money; buy rods, bait and boats → Travel to new islands and biomes with new fish, puzzles and lore → Enchant rods and chase event bosses and limited fish in weekly updates

**재미 요소**
- **[도전] Cast power bar plus a reel minigame where a player-controlled bar must stay over a fish icon that darts faster for rarer fish; rods change bar size and control.**  
  Skill makes rarity feel earned and gives a mastery curve; upgrading rods visibly makes the minigame easier, so gear feels meaningful. It was the explicit middle ground between grindy fishing sims and pure skill.  
  패턴: [반복 속 작은 실력 테스트](../patterns/micro-skill-inside-routine.md)
- **[발견] An ever-expanding bestiary; some fish have over 400,000 possible variations from size, weight and mutation.**  
  A checklist plus near-infinite variation means every catch might be unique; completionists and luck-chasers both have goals, and rare variants are screenshot material.  
  패턴: [수집 체크리스트](../patterns/collection-checklist.md), [변종·돌연변이 수집](../patterns/variant-and-mutation-collection.md)
- **[발견] Open world of islands and biomes reached by boat, with hidden areas, puzzles and lore; update names (e.g. Mariana, Astral, Skycrest) add new regions.**  
  Exploration gives a reason to travel beyond the best grinding spot and gives updates a place to live, creating 'new map' excitement every few weeks. _(가설)_  
  패턴: [사물과 장소에 담긴 이야기](../patterns/environmental-lore-fragments.md)
- **[교류] Shared servers where players fish side by side and limited event bosses or rare spawns appear for everyone.**  
  Fishing is a low-attention activity, so players chat while they play; shared rare spawns create crowd moments. _(가설)_  
  패턴: [먼저 어울리는 공간](../patterns/activity-as-social-excuse.md), [서버 전체 이벤트](../patterns/world-jackpot-event.md)

**수익 모델:** Free to play with game passes, Robux rods and cosmetics, and limited-stock paid items. The DoBig period showed the danger; a limited item whose stock was raised after selling out angered players and helped push some to the simpler competitor Fish It!. After the creator returned, intrusive monetization was reduced.

**성과**
- Peaked at 500,000+ concurrent players in late 2024, then about 150,000 daily.
- About 4 billion lifetime visits; estimated US$3-6m monthly (third-party estimate).
- After acquisition by DoBig (Nov 2024), harsher monetization and limited-stock sales caused a player drop; the game returned to its creator in Aug 2025 and recovered with quality-of-life updates.

**따라 하면 안 되는 점**
- Monetization changes under the acquiring studio (limited stock raised after selling out) broke trust.
- Some players found the reel minigame tedious when grinding large numbers of fish.
- A simpler, luck-based clone (Fish It!) overtook it with younger players, showing a skill barrier can cap reach.

**교훈**
- A light skill check inside a collection game makes rare rewards feel earned.
- Combinatorial variants (size, weight, mutation) let a modest species list feel endless.
- Fake scarcity (raising limited stock) destroys trust faster than any content can rebuild it.
- If your core needs skill, expect a low-skill competitor to take the youngest audience; consider an auto mode.

<sub>근거 4건 확인됨 · status: draft · 원본: data/games/fisch.yaml</sub>
