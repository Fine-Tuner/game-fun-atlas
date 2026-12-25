# Dead Cells (데드 셀)
2017 · Motion Twin · roguelite, metroidvania, action-platformer · [로그라이트·런 기반](roguelite.md)
**고유 훅:** Metroidvania progression inside a roguelite—permanent movement runes (vine, teleport, ground smash) unlock new branching paths through randomly assembled biomes, so each run gets longer and wider instead of just stronger.
A 'roguevania' that fuses permadeath runs with Metroidvania ability gates and tight, forgiving 2D combat, where cells banked between biomes buy permanent unlocks and runes permanently open new routes.

**대상:** Action-platformer and Souls-like fans who want fast, skillful 2D combat in 20-60 minute runs; mobile and console players looking for a deep pick-up action game.

**첫 5~10분:** A blob of cells slithers into a corpse and you are fighting in the Prisoners' Quarters within seconds. Movement feels instantly good (forgiving ledge grabs, roll through enemies, fast attacks), weapon drops appear in the first rooms, and enemies have readable wind-ups. The first death sends you back to the start, but the cells you banked at the Collector already unlock a health flask upgrade or new weapon blueprints, so the restart feels like progress.

**코어 루프:** Fight and platform through a hand-built-chunk, procedurally stitched biome with two weapons and two skills → Collect gold, scrolls of power (scaling Brutality, Tactics or Survival), new gear and blueprints → Survive to the biome exit to bank cells and blueprints with the Collector; die before and they are lost → Pick the next biome from branching exits, some requiring runes or Boss Cells → Defeat bosses; on death, spend banked cells on permanent unlocks and restart → Gain runes that open new routes and raise Boss Cell difficulty for new content

**재미 요소**
- **[감각] Forgiving controls by design. Jumps and landings near ledges tolerate pixel-level misses, attacks allow free direction change and auto-aim, and rolling passes through enemies. The team locked control feel before designing enemies.**  
  Deaths come from enemies and level design, never from fighting the controls, so failure reads as fair and the moment-to-moment flow feels fluid and powerful.  
  패턴: [너그러운 입력 판정](../patterns/forgiving-input.md)
- **[도전] Cells dropped by enemies can only be banked at the end of a biome; dying first loses them. Blueprints must also be carried out of the level.**  
  Carrying unbanked rewards creates loss aversion and rising tension in each biome, then a release at the exit door; every stretch of level has stakes.  
  패턴: [들고 돌아와야 내 것](../patterns/extract-or-lose-it.md)
- **[발견] Runes, each requiring the previous one, grant new traversal (vine, teleport, ram, spider) and open alternate biome branches; progression stays mostly one-directional with branching routes.**  
  Permanent ability unlocks give the Metroidvania 'now I can go there' payoff across runs, so knowledge plus abilities expand the world rather than only adding stats.  
  패턴: [런 사이 영구 해금](../patterns/meta-unlocks.md), [경로 선택 지도](../patterns/route-choice-map.md)
- **[표현] About 50+ weapons with distinct animations; scrolls raise one of three color-coded stats (Brutality red, Tactics purple, Survival green) and gear scales with its colors, pushing each run toward a build identity.**  
  Fewer but more impactful items make each run feel different while three colors keep decisions readable mid-action.  
  패턴: [테마가 있는 힘의 출처](../patterns/themed-power-sources.md)
- **[도전] Level generation is about 50/50 random and hand-curated, stitching hand-designed room chunks; enemy placement was reworked to avoid unwinnable combinations. Boss Cells (0-5) add stacking difficulty and new content.**  
  Variety without unfairness keeps runs fresh while preserving trust; Boss Cells provide a long, clear mastery ladder.  
  패턴: [손으로 만든 조각 무작위 조립](../patterns/random-section-assembly.md), [단계형 난이도 사다리](../patterns/incremental-difficulty-ladder.md)
- **[교류] Early access from May 2017 launched with polished core combat and about half the content; the designer estimated 40-50% of final features came from community feedback; 35 free updates followed launch.**  
  Players watched their requests appear, building loyalty and repeated return spikes with each update.

**수익 모델:** Premium one-time purchase with free updates and paid DLC biomes; mobile is premium.

**성과**
- Over 10 million copies sold by June 2023 (2 million by May 2019, 5 million by March 2021)
- Best Action Game at The Game Awards 2018 and Golden Joystick Best Indie Game 2018

**따라 하면 안 되는 점**
- Early biomes become repetitive after dozens of runs before new runes unlock.
- Boss Cell difficulty spikes are steep and some unlocks require long grinds of cells.
- Some players find random weapon drops can leave a run without a viable build.

**교훈**
- Polish the parts that are not the challenge; forgiving inputs make hard games feel fair.
- Make rewards bankable only at checkpoints to create tension within a level.
- Let meta-progression unlock new routes and abilities, not just numbers.
- Combine hand-made chunks with random stitching for variety without unfair layouts.

<sub>근거 7건 확인됨 · status: draft · 원본: data/games/dead-cells.yaml</sub>
