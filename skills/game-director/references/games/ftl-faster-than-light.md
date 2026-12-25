# FTL: Faster Than Light (FTL)
2012 · Subset Games · roguelite, real-time-with-pause, ship-management, strategy · [전략·전술·디펜스](strategy-tactics.md)
**고유 훅:** You command the ship as a set of rooms and systems from a cutaway view - combat is about which systems get power and which crew run where, so the Star Trek captain's "divert power to shields" fantasy is literally the core input.
A roguelike where you are the starship captain, not the pilot - you split reactor power, send crew to put out fires and repair breaches, and pause real-time battles to give orders while a rebel fleet chases you across eight sectors.

**대상:** PC strategy and sci-fi players who like hard, short roguelike runs (about 1-2 hours) and emergent disaster stories.

**첫 5~10분:** The first beacon gives a text event and an easy fight; you learn to pause, click a weapon, target an enemy room, and watch shields drop. Within minutes a fire or hull breach forces you to move crew between rooms, and you realise the ship itself is the character you are keeping alive.

**코어 루프:** Jump to a beacon on the sector map, spending fuel while the rebel fleet advances behind you → Resolve a text event (often a choice, with blue options unlocked by specific crew, systems or gear) → Fight in pausable real time - assign reactor power, target enemy rooms, manage crew for fires, breaches and boarders → Collect scrap, fuel, missiles, drones, crew and equipment; shop at stores → Upgrade reactor and systems between fights, deciding between defence and offence → Reach the exit beacon before the fleet catches you; repeat for eight sectors and fight the multi-phase flagship → Die or win, unlock new ships and layouts via quests and achievements

**재미 요소**
- **[판타지] Cutaway ship view with rooms (shields, engines, weapons, oxygen, medbay, piloting); reactor power is a limited pool of bars dragged between systems; combat can be paused at any time to issue orders.**  
  The designers wanted players to feel like a captain giving orders, not a soldier. Pause plus power bars converts frantic sci-fi battle into a sequence of command decisions, which delivers the captain fantasy to people without twitch skill.  
  패턴: [조종 말고 지휘](../patterns/command-not-control.md), [동력 배분](../patterns/power-budget-allocation.md)
- **[서사] Cascading ship damage - hits cause fires that spread, hull breaches that vent oxygen, injured crew, disabled systems; boarders move room to room.**  
  Failure arrives as a chain of small, legible disasters rather than a single number dropping, so every run produces a retellable story ("the fire took out medbay, then oxygen..."). Players remember their ships like characters.  
  패턴: [AI 이야기꾼 감독](../patterns/ai-storyteller-director.md)
- **[도전] Rebel fleet advances one step per jump across a sector of about 20 beacons; fuel is consumed per jump.**  
  A visible advancing threat makes every detour a priced decision - explore for scrap or run for the exit. It creates constant gentle time pressure without a real-time clock and prevents grinding.  
  패턴: [경로 선택 지도](../patterns/route-choice-map.md), [행동마다 다가오는 파멸](../patterns/advancing-doom-front.md)
- **[발견] Text events with conditional blue options that only appear if you carry a specific crew species, system or weapon.**  
  Blue options reward past build choices with a special payoff and plant a curiosity gap ("what would that option have done with a Rock crew?"), giving event text replay value and making crew composition matter outside combat.  
  패턴: [빌드가 여는 이벤트 선택지](../patterns/build-gated-event-options.md)
- **[도전] Deliberately hard normal difficulty, permadeath, and a three-phase flagship boss in the final sector.**  
  The team chose a low win rate as a throwback to hard games; a rare win carries weight and fuels word of mouth, and short runs keep losses from feeling like wasted evenings.
- **[표현] Ship unlocks with alternate layouts (A/B/C) earned through ship-specific quests and achievements; eight crew species with distinct traits.**  
  Each ship forces a different strategy (boarding, drones, ion, cloaking), so unlocks change how you play rather than raising power, sustaining replay.  
  패턴: [도전 과제로 해금](../patterns/achievement-gated-unlocks.md), [런 사이 영구 해금](../patterns/meta-unlocks.md)

**수익 모델:** Premium (about $10), no microtransactions; the Advanced Edition was a free update for existing owners.

**성과**
- Kickstarter raised over $200,000 against a $10,000 goal (about 10,000 backers)
- IGF Excellence in Design and Audience Award, GDC Best Debut 2013, Metacritic 84 (PC) / 88 (iPad)

**따라 하면 안 되는 점**
- Very high and swingy difficulty - early sectors can doom a run through bad shop or event RNG.
- Unlocking some ships is hard because the required quests depend on random events (developers acknowledged this).
- Late game can converge on a few dominant strategies (e.g. shields plus beam weapons).

**교훈**
- Pick one feeling (here, being the captain) and cut every system that does not serve it.
- Pause-able real time lets non-twitch players enjoy hectic scenes as a series of decisions.
- A visible advancing threat makes exploration a priced choice without a stopwatch.
- Let past build choices unlock special options in narrative events.

<sub>근거 5건 확인됨 · status: draft · 원본: data/games/ftl-faster-than-light.yaml</sub>
