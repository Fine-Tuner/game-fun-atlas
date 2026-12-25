# Slay the Spire (슬레이 더 스파이어)
2017 · Mega Crit · roguelite, deckbuilder, turn-based · [로그라이트·런 기반](roguelite.md)
**고유 훅:** Enemy intent icons show the exact next action and damage number, turning a random card game into a solvable turn-by-turn puzzle where every loss feels like your own misplay.
Fused roguelike runs with deckbuilding and made every fight a fully-informed puzzle by showing what each enemy will do next, while relics and synergies let each run's deck become a personal combo machine.

**대상:** Strategy and card-game players, from casual deckbuilder newcomers to optimizers grinding Ascension 20; runs of 45-90 minutes.

**첫 5~10분:** Neow offers a starting blessing, the act map appears with every node type visible, and the first fight shows a Jaw Worm with a sword icon and '11' above its head. You immediately understand the puzzle: block 11 or kill it first. After the win, three new cards are offered and you can skip. Within ten minutes you have chosen a path, gained a relic that changes a rule, and lost or won a fight because of your own plan, which makes the game feel fair from the start.

**코어 루프:** Choose a path on a branching act map (monster, elite, event '?', shop, rest site, treasure) → Play turn-based card combat with 3 energy per turn against enemies whose intent is shown → After a win, pick 1 of 3 card rewards or skip; collect gold and potions → Gain relics (from elites, chests, shops, bosses) that bend the rules of your deck → At rest sites heal or upgrade a card; in shops buy or remove cards → Beat the act boss and choose 1 of 3 boss relics with strong upsides and downsides; three acts per run → Win or die, then fill the unlock bar for new cards/relics and climb Ascension levels

**재미 요소**
- **[도전] Intent icons above each enemy show its next action (attack with damage value and hit count, block, buff, debuff, unknown). Players plan block and damage against exact numbers each turn.**  
  Information converts luck into planning: the player can calculate the right answer, so a loss is traced to a decision, which drives retries instead of rage-quits. Each turn becomes a satisfying small optimization puzzle.  
  패턴: [적 의도 공개](../patterns/telegraphed-intent.md)
- **[표현] Card rewards are pick-1-of-3 with an explicit Skip; shops sell card removal; 75+ cards per character with archetypes (strength, exhaust, poison, shivs, orbs, stances).**  
  Saying no is a real decision, so deck building is about restraint and focus; the developers design for combos and treat a strong deck as a Rube Goldberg machine, which rewards mastery with explosive turns.  
  패턴: [3지선다 선택](../patterns/pick-one-of-few.md)
- **[도전] Each act shows a full branching map up front with node types (elites marked, rest sites, shops, unknown events); path inspired by FTL.**  
  Routing is risk/reward planning (fight elites for relics while HP allows, or path to rest sites), giving the run a strategic arc and a sense of authorship over the difficulty.  
  패턴: [경로 선택 지도](../patterns/route-choice-map.md)
- **[발견] Relics (around 180) are passive rule-changers; boss relics offer big power with drawbacks (e.g. extra energy but cannot see intents or cannot rest).**  
  Relics make each run's ruleset slightly different, creating 'this run is special' moments; boss relic trade-offs are memorable high-stakes decisions.  
  패턴: [대가가 붙은 강력한 보상](../patterns/power-with-a-drawback.md)
- **[도전] Ascension: 20 cumulative difficulty levels unlocked one at a time after a win, each adding one modifier (more elites, less healing, harder bosses).**  
  A granular ladder gives experts long-term goals without new content and lets each step feel achievable.  
  패턴: [단계형 난이도 사다리](../patterns/incremental-difficulty-ladder.md)
- **[도전] Balance tuned with telemetry from every run: pick rate when offered, what was skipped for it, presence in winning decks, damage taken per enemy. Weekly Early Access patches (e.g. Dual Wield nerfed after enabling infinites; Awakened One retuned).**  
  Players experience a pool where almost every card is a live option and enemies test different strategies, so many archetypes feel viable and runs stay varied.
- **[발견] Unlock bar after each run fills toward new cards, relics and characters; a fourth character and a hidden Act 4 require keys.**  
  Losing runs still pay out progress and a secret act rewards curious players, keeping 'one more run' alive.  
  패턴: [런 사이 영구 해금](../patterns/meta-unlocks.md), [엔딩 뒤에도 커지는 게임](../patterns/the-game-keeps-getting-bigger.md)

**수익 모델:** Premium one-time purchase (~$25); free content updates (Watcher character), no microtransactions.

**성과**
- Sold more than 1.5 million copies by early 2019 after a slow start (about 800 copies in the first three days); a Chinese streamer drove a surge and China made up 30% of sales
- Widely credited with launching the roguelike deckbuilder genre wave

**따라 하면 안 되는 점**
- Simple, static art and animation were criticized early on as looking unpolished.
- Some character archetypes and Ascension 20 Heart runs can feel dependent on offered cards.
- Long runs (an hour or more) make losses in Act 3 painful.

**교훈**
- Showing the enemy's next move removes randomness frustration while keeping difficulty — information is a design tool.
- Make skipping a reward a valid choice; restraint creates identity.
- Show the whole route up front so players plan risk instead of reacting to it.
- Collect per-decision telemetry (offered vs. picked vs. won) from day one and balance from it.

<sub>근거 3건 확인됨 · status: draft · 원본: data/games/slay-the-spire.yaml</sub>
