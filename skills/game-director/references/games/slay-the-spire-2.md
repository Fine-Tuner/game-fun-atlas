# Slay the Spire 2 (슬레이 더 스파이어 2)
2026 · Mega Crit · roguelite, deckbuilder, turn-based, co-op · [로그라이트·런 기반](roguelite.md)
**고유 훅:** Co-op deckbuilding for up to four players where each player runs their own deck in a shared fight, with multiplayer-only cards built around team synergies; plus Ancients who replace boss relics with non-skippable, trade-off-heavy act-start boons.
The sequel keeps the intent-driven deckbuilding core and adds Ancients who offer act-opening boons, card Enchantments, two new characters, alternate acts and up-to-4-player co-op with team-synergy cards.

**대상:** The original's large fanbase plus newcomers (about 39% of Steam buyers had not played the first game on Steam) and friend groups wanting a co-op strategy game.

**첫 5~10분:** It deliberately feels like coming home: Neow greets you, the familiar map and intent icons appear and an Ironclad starter deck plays the same way. Novelty is seeded quickly—a new character like the Necrobinder fights alongside a summoned hand, Osty, and Doom marks enemies for execution—and the first act may be one of two alternate zones. Veterans are hooked by recognition; newcomers get the proven onboarding of the first game.

**코어 루프:** Meet an Ancient at the start of an act; choose one of its offered boons (heals you toward full) → Route through a branching act map of fights, elites, events, shops and rest sites → Play intent-telegraphed card combat (solo, or alongside up to three friends' decks in co-op) → Pick 1 of 3 card rewards, gain relics, and apply Enchantments that modify individual cards → Defeat the act boss; continue through three acts with alternate act variants → End the run and progress the Timeline, unlocking characters and content

**재미 요소**
- **[도전] The original's intent icons, 3-energy turns and pick-1-of-3 rewards carry over almost unchanged; one critic beat the game with a deck strategy from the first game.**  
  The fully-informed combat puzzle remains the central pleasure; the familiarity gave players instant competence and trust, which the developer likened to comforting chicken noodle soup.  
  패턴: [적 의도 공개](../patterns/telegraphed-intent.md), [3지선다 선택](../patterns/pick-one-of-few.md)
- **[표현] Ancients appear at each act's entrance (Neow in Act 1; pools of three for Acts 2 and 3, plus a rare wanderer) and offer boons that replace boss relics. The choice cannot be skipped, and many boons carry costs, e.g. Tezcatara can collapse the next act's map to a single path, grant four Wax Relics that melt after three combats each, or make Strikes cheaper but unremovable.**  
  A forced, characterful trade-off at the start of each act creates a run-defining decision and a fresh mini-identity every act, while the act-pool randomness keeps the set of temptations varied.  
  패턴: [대가가 붙은 강력한 보상](../patterns/power-with-a-drawback.md), [3지선다 선택](../patterns/pick-one-of-few.md)
- **[표현] Enchantments are modifiers attached to individual cards (e.g. more damage at a cost of max HP), mainly granted by Ancients and rare events, layering a second axis of customization onto upgrades.**  
  Personalizing specific cards makes the deck feel uniquely yours and multiplies combinatorics without adding new cards to learn. _(가설)_  
  패턴: [대가가 붙은 강력한 보상](../patterns/power-with-a-drawback.md)
- **[교류] Online co-op for up to 4 players via Steam friend invites; each player has their own deck, co-op-only cards create team synergies, and a fallen player returns at 1 HP after the fight if a teammate survives.**  
  Turns a solitary puzzle into a shared one: players discuss turns, sacrifice for each other and celebrate combos together, and the revive rule keeps everyone in the session.  
  패턴: [맞물리는 협동 능력](../patterns/interlocking-abilities.md)
- **[발견] Two new characters with new resources: the Necrobinder fights alongside Osty, a reanimated hand, and uses Doom to execute enemies once Doom equals their HP; the Regent banks Stars across turns and forges the Sovereign Blade. Alternate acts and Timeline unlocks pace content.**  
  New resource economies change what a 'good turn' is, so veterans get a fresh puzzle inside a familiar frame.  
  패턴: [캐릭터마다 다른 규칙](../patterns/character-as-ruleset.md), [런 사이 영구 해금](../patterns/meta-unlocks.md)

**수익 모델:** Premium early access purchase ($24.99) with a planned price increase at 1.0; no microtransactions.

**성과**
- Sold 3 million copies in its first week (25 million runs); Alinea estimated 4.6M copies and $92M+ Steam revenue within two weeks
- Concurrent Steam peak reported between 430,000 and 575,000, many times the original's lifetime peak; Steam reviews Very Positive (93%)

**따라 하면 안 되는 점**
- Core gameplay is close to the first game; some critics call it more a remake than a sequel.
- Co-op is seen as needing more co-op-specific cards and relics, and has no public matchmaking.
- Early access balance swings and an unfinished true ending.

**교훈**
- In a sequel to a beloved system, keep the core verbs identical and innovate at the edges (characters, act-start choices, co-op).
- Make big boons cost something and refuse the skip button; forced trade-offs create stories.
- Co-op can work for turn-based puzzles if each player keeps ownership of their own build.
- Early access with telemetry and an in-game feedback tool can work even at blockbuster scale.

<sub>근거 7건 확인됨 · status: draft · 원본: data/games/slay-the-spire-2.yaml</sub>
