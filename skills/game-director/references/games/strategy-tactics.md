# 전략·전술·디펜스 게임 분석 (10개)

## against-the-storm
**Against the Storm (어게인스트 더 스톰)** · 2021 · Eremite Games (publisher Hooded Horse) · city-builder, roguelite, resource-management
**고유 훅:** It takes away the city-builder's endless late game - every settlement ends when Reputation is full, and you never get the full building list, so the fun is improvising production chains from whatever blueprints the draft gives you.
A roguelite city-builder where each town is a 1-2 hour run - you get a random handful of buildings and species, race the Queen's Impatience bar to earn Reputation, then abandon the town and carry upgrades to the next one.

**첫 5~10분:** You place a hearth, woodcutters and a camp in a small clearing, see three species with distinct needs, and are offered a pick of building blueprints. A Reputation bar and a Queen's Impatience bar appear side by side, so the goal and the clock are clear within minutes.

**코어 루프:** Embark from the world map with chosen starting goods and settlers into a biome with modifiers → Cut forest and open glades (small, dangerous, forbidden) to find resources and events, raising Hostility → Pick 1 of a few blueprints at milestones and chain production with what you get → Satisfy each species' needs (food, housing, services) to raise Resolve → Complete Queen's orders, Resolve and glade events to fill Reputation before Impatience fills → Survive the drizzle-clearance-storm season cycle and pick Cornerstone perks each year → Win the settlement, spend meta currency on permanent upgrades, push the Blightstorm cycle and seal

**재미 요소**
- **[도전] Two competing bars - Reputation (win at full) and Queen's Impatience (lose at full); earning Reputation slows Impatience.**  
  A clear finish line and a clear clock replace the city-builder's vague "keep growing" goal. The developers note the Queen's fiction made players react emotionally to what is mechanically just two bars - one streamer pleaded with the timer.  
  패턴: [행동마다 다가오는 파멸](../patterns/challenge.md#advancing-doom-front)
- **[표현] You never have every building - blueprints are drafted (pick one of several) during a run, and only three of seven species appear per settlement.**  
  Restriction forces creative production chains ("no bakery, so how do I make complex food?"). The developers describe it as making the most of the cards you are dealt - the Slay the Spire draft applied to a city.  
  패턴: [3지선다 선택](../patterns/expression.md#pick-one-of-few)
- **[도전] Short runs (about two hours) and seasonal storms that disrupt stability before boredom sets in; tools last only minutes so designers can make them overpowered or situational.**  
  Removing the late-game plateau keeps every session in the tense middle part of city building. Because nothing lasts, overpowered perks become exciting gambles rather than balance problems.  
  패턴: [끝이 있는 방치형](../patterns/narrative.md#finite-idle-with-ending), [3지선다 선택](../patterns/expression.md#pick-one-of-few)
- **[발견] Glades in the forest hide resources, ruins and events; dangerous and forbidden glades give bigger rewards but raise Hostility and spawn threats.**  
  Opening a glade is a push-your-luck reveal - a curiosity gap with a priced risk - which keeps exploration exciting inside a builder.  
  패턴: [욕심과 안전 사이](../patterns/challenge.md#greed-vs-tempo)
- **[판타지] Seven fantasy species (humans, beavers, lizards, harpies, foxes, frogs, bats) with distinct needs and work bonuses.**  
  Species turn abstract needs into personalities, and juggling incompatible preferences (one wants rain, one hates it) creates character-driven puzzles.  
  패턴: [마음이 흔들리는 유닛](../patterns/narrative.md#mood-ledger-thoughts)
- **[도전] Meta layer - a world map campaign (Blightstorm cycle) with biome modifiers, permanent upgrades bought between runs, and Prestige difficulty levels.**  
  Each settlement feeds a longer goal, and permanent boosts framed as a returning hero's purchases make losses still productive.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [단계형 난이도 사다리](../patterns/challenge.md#incremental-difficulty-ladder), [경로 선택 지도](../patterns/challenge.md#route-choice-map)

**수익 모델:** Premium (about $30) with a paid expansion (Keepers of the Stone); developed in Early Access for two years.

**따라 하면 안 되는 점**
- Steep learning curve; many interlocking systems overwhelm newcomers.
- Runs can feel samey once dominant strategies are found; players may grab the easiest Reputation sources rather than commit (developers admit this).
- Losing settlements is less tense than losing a single long-built city, which some city-builder fans miss.

**교훈**
- Give a sandbox genre a finish line and a clock to keep sessions in the tense middle.
- Personify the timer; fiction makes a bar feel like a person you must please.
- Deny the full toolset and draft it so each run demands improvisation.
- When runs are short, you can safely give players overpowered tools.

<sub>근거 6건 확인됨 · status: draft</sub>

---

## backpack-battles
**Backpack Battles (백팩 배틀)** · 2024 · PlayWithFurcifer · autobattler, inventory-management, asynchronous-pvp, roguelite
**고유 훅:** Spatial inventory Tetris is the build system - item shape, placement and adjacency (stars and recipes) decide combat power, so organising a backpack becomes the deck-building.
An asynchronous PvP autobattler where your build is a grid backpack - you buy oddly shaped items from a shop, fit and arrange them for adjacency bonuses and recipes, then watch your bag fight another player's recorded bag.

**첫 5~10분:** You pick a class, get a small bag and a handful of gold, and the shop offers a wooden sword, a banana and a stone. You drag them into the grid, see a star highlight where items synergise, then watch an auto-fight against another player's bag. Within a few rounds you combine two items into a stronger recipe.

**코어 루프:** Buy items and bags from a small shop each round; reroll or reserve items with gold → Fit items into the backpack grid; bags expand space; arrange for adjacency (star) effects → Combine recipe items placed together into upgraded items in the next shop phase → Watch an automatic fight against another player's snapshot from the same round; stamina, cooldowns and status effects resolve → Win to progress toward 10 wins; losses cost lives (5 losses ends the run) → Unlock recipes and climb ranked; try other classes and subclasses

**재미 요소**
- **[표현] Items have physical shapes on a grid backpack; many items buff neighbours or specific item types marked by stars; bags themselves add slots and some grant effects to items inside.**  
  Spatial optimisation taps the satisfying "everything fits" feeling of packing, while adjacency makes every placement a decision; finding a layout that triggers many stars produces the pleasure of solving a jigsaw and building a combo at once.  
  패턴: [가방 배치가 곧 빌드](../patterns/expression.md#spatial-inventory-as-build)
- **[발견] Recipe combinations (e.g. a weapon next to a whetstone) merge into new items; discovered recipes are saved to a recipe book for future runs.**  
  Hidden recipes reward experimentation and create a collection to fill; the merge moment is a mini jackpot because it upgrades power and frees space.  
  패턴: [숨은 조합 발견](../patterns/discovery.md#hidden-combo-discovery), [수집 체크리스트](../patterns/discovery.md#collection-checklist)
- **[교류] Asynchronous PvP - you fight recorded builds of real players at the same round, so you plan at your own pace and never interact directly.**  
  Real opponents keep the meta alive and surprising, while removing time pressure and toxic contact makes PvP comfortable for players who avoid live competition. The developers credit async play as a major reason for the demo's success.  
  패턴: [비동기 대전과 습격](../patterns/fellowship.md#async-ghost-pvp)
- **[도전] Shop with gold economy, rerolls and reservation; developers describe buying as low-risk because items can be sold back; let-the-shop-decide builds are viable.**  
  Low cost of trying items encourages experimentation and adaptive builds, and players can pivot around what the shop offers - the autobattler draft tension with a forgiving floor.  
  패턴: [3지선다 선택](../patterns/expression.md#pick-one-of-few), [웨이브 사이 상점](../patterns/expression.md#shop-between-waves)
- **[도전] Auto-combat resolves item cooldowns, stamina (weapons cost stamina per hit; too many weapons drain it) and status effects like poison, regeneration and luck.**  
  Watching your bag fight is the payoff and the debugging session - you see which item underperformed and fix it next round, a tight build-test loop.  
  패턴: [콤보가 한 단계씩 터지는 연출](../patterns/sensation.md#watch-the-machine-run)
- **[감각] Tactile objects you pick up and drag with Hearthstone-inspired visuals and sound; anime-influenced art.**  
  Items feel like physical things you handle, making shopping and arranging satisfying in itself.  
  패턴: [손으로 만지는 책상 UI](../patterns/sensation.md#tactile-desk-ui)

**수익 모델:** Premium (about $13) Early Access, no microtransactions; frequent free class and item updates.

**따라 하면 안 되는 점**
- Balance swings - dominant builds and luck in shop rolls or matchups decide many runs.
- Asynchronous ghosts mean no adaptation from the opponent and limited counterplay, which some find less satisfying than live PvP.
- Complex item text and many interactions overwhelm new players.

**교훈**
- Spatial arrangement can replace card lists as a build system; shape and adjacency add a second dimension to choice.
- Asynchronous ghost opponents give PvP freshness without PvP stress.
- Make shop experimentation cheap so players pivot rather than lock in early.
- A free demo plus streamer-friendly visuals can build momentum before launch.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## bloons-td-6
**Bloons TD 6 (블룬스 TD 6)** · 2018 · Ninja Kiwi · tower-defense, strategy, co-op
**고유 훅:** Depth through upgrade combinatorics instead of tower count - each tower's 3 paths x 5 tiers with one path to tier 5 and another to tier 2 make every tower a mini build puzzle, crowned by expensive tier-5 and Paragon spikes.
A cartoon tower defense where monkeys pop waves of balloons; every tower has three upgrade paths of five tiers with a crosspath limit, so a small cast of towers becomes hundreds of builds, refreshed by years of free updates and live events.

**첫 5~10분:** A simple track, a Dart Monkey, and red balloons that pop with a satisfying sound; within minutes you buy your first upgrade, see the monkey visibly change, and press fast-forward. By round 20 camo or lead balloons force you to buy a different tower, teaching that coverage matters.

**코어 루프:** Place monkey towers and a hero beside the track; balloons follow the path in rounds → Pop balloons to earn cash; upgrade towers along chosen paths and crosspaths → Adapt to balloon properties (camo, lead, purple, ceramic, regrow, MOAB-class blimps) → Survive to the round target (40/60/80/100) on a difficulty and mode → Earn XP, Monkey Money and Monkey Knowledge points; unlock upgrades and maps → Play events - daily challenges, races, boss events, odysseys, contested territory, community maps

**재미 요소**
- **[표현] Every tower has three upgrade paths with five tiers; you can upgrade one path to tier 5 and a second path up to tier 2 (crosspathing), with each path changing behaviour, not just stats.**  
  Players feel clever choosing a crosspath (e.g. a 0-2-5 vs 2-0-5) for a specific threat, and each tower holds multiple identities. Fifteen upgrades per tower versus eight in BTD5 made existing towers deeper rather than adding more towers to learn.  
  패턴: [화면이 곧 해금](../patterns/discovery.md#interface-as-progression)
- **[감각] Balloons pop with crisp sounds and layer-peeling colour changes (red-blue-green-yellow-pink), cash ticks up per pop, tier-5 upgrades produce dramatic visual transformations, fast-forward speeds play.**  
  Hundreds of tiny satisfying pops per round give constant micro-rewards; watching a wave melt against your defence is a cathartic power fantasy.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/sensation.md#juicy-core-verb), [파워 판타지 상승 곡선](../patterns/fantasy.md#power-fantasy-escalation)
- **[도전] Balloon properties require specific counters - camo needs detection, lead needs explosive or sharp-enough damage, purple is immune to magic, MOAB-class blimps need heavy damage; boss Bloons appear every 20 rounds from round 40 in boss events.**  
  Rock-paper-scissors threats force diverse builds and telegraph upcoming needs, so planning ahead pays off; failing to a camo wave teaches a lesson rather than feeling random.  
  패턴: [적 의도 공개](../patterns/challenge.md#telegraphed-intent), [특정 대응이 필요한 적 속성](../patterns/challenge.md#counter-property-enemies)
- **[도전] Dense mode ladder - Easy/Medium/Hard plus modes like Primary Only, Half Cash, Impoppable and CHIMPS (no continues, income, selling or powers); medals per map per mode.**  
  Players self-select difficulty; the medal grid gives completionists hundreds of goals, and CHIMPS gives experts pure skill tests.  
  패턴: [단계형 난이도 사다리](../patterns/challenge.md#incremental-difficulty-ladder), [수집 체크리스트](../patterns/discovery.md#collection-checklist)
- **[교류] Four-player co-op with split cash, plus a map and challenge editor; race events and leaderboards.**  
  Shared defence lets friends divide roles, and the creator tools turn players into content makers, sustaining a community long after launch.  
  패턴: [공유할 수 있는 창작물](../patterns/expression.md#shareable-creations)
- **[발견] Heroes that level up during a match, Monkey Knowledge skill tree, and Paragons that fuse three tier-5s of a tower into one; frequent free updates add towers, heroes, maps and paragons.**  
  Long-term progression and regular new toys bring lapsed players back; the Paragon creates an aspirational, expensive late-game spike.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [숨은 조합 발견](../patterns/discovery.md#hidden-combo-discovery)

**수익 모델:** Paid app (a few dollars on mobile, around $14 on PC) plus optional IAP - Monkey Money, powers, insta monkeys, double cash, hero skins - and paid DLC (Rogue Legends). Premium price funds goodwill; IAP rides on progression and convenience, which some critics call freemium-like.

**따라 하면 안 되는 점**
- Monetization criticised as freemium-like on a paid game (double cash, powers, Monkey Money).
- Some critics found limited replayability or too much reliance on older series mechanics.
- Late-game rounds (100+) can become a slog against blimp spam and laggy performance.

**교훈**
- Deepen a small cast with branching upgrade paths rather than adding more units.
- Give enemies properties that demand specific counters so composition matters.
- Offer a wide mode and medal grid so every skill level finds a goal.
- Ship creator tools and regular free updates to sustain a multi-year community.

<sub>근거 4건 확인됨 · status: draft</sub>

---

## darkest-dungeon
**Darkest Dungeon (다키스트 던전)** · 2015 · Red Hook Studios · turn-based-rpg, roguelite, party-management, gothic-horror
**고유 훅:** Your heroes' willingness to fight is a separate stat from their ability to fight - the Stress and Affliction system makes party members act on their own when broken, so you lead fragile people, not obedient units.
A gothic turn-based party RPG where heroes break psychologically - a stress meter fills from horror and darkness, and at 100 heroes gain afflictions that make them disobey, insult allies or panic, all narrated by a sardonic Ancestor.

**첫 5~10분:** A scripted opening road walks two heroes through combat and a torch-lit corridor while the Narrator intones. You see stress numbers pop up from a crit, learn rank positions, then arrive at the ruined Hamlet and recruit more heroes from the stagecoach - an expendable roster from the start.

**코어 루프:** Pick four heroes from the roster and set their ranks (1-4) and provisions (torches, food, shovels) → Explore a procedurally generated dungeon room by room, managing torchlight and curios → Fight turn-based battles where skills require and target specific ranks; manage HP and stress → Camp to heal and reduce stress with class camping skills; retreat or push on → Return to the Hamlet; pay gold to destress heroes (Abbey/Tavern), treat quirks, upgrade gear and skills → Replace dead or broken heroes with fresh recruits; repeat toward the Darkest Dungeon finale

**재미 요소**
- **[서사] Stress meter (visible numbers like +20 Stress) rises from crits, darkness, curios and allies dying; at 100 an Affliction check usually yields an affliction (Selfish, Abusive, Hopeless, Paranoid, Fearful, Masochistic, Irrational) and occasionally a Virtue (Stalwart, Courageous, Focused, Powerful, Vigorous).**  
  Heroes acting on their own - refusing heals, passing turns, stressing allies with barks - turns the party into characters and every run into an emergent story. The rare Virtue roll at the breaking point creates a jackpot moment of heroism that players remember.  
  패턴: [마음이 흔들리는 유닛](../patterns/narrative.md#mood-ledger-thoughts)
- **[감각] A sardonic Narrator (Wayne June) comments on crits, deaths and victories; he gets excited only for big hits and mass kills.**  
  Voice-over turns dice outcomes into drama; scarce praise makes those lines feel like a reward, and mockery on failure makes losses entertaining and quotable.  
  패턴: [상황에 반응하는 대사와 표정](../patterns/narrative.md#reactive-dialogue-priority-queue)
- **[도전] Rank system - four positions; each skill can only be used from certain ranks and hits certain enemy ranks; enemies can shuffle or kill to disrupt formation.**  
  Party composition and order become a puzzle; being knocked out of position forces adaptation, giving tactical depth with a tiny action set.  
  패턴: [피해보다 밀어내기](../patterns/challenge.md#displacement-over-damage)
- **[도전] Torch light meter (100 to 0) - lower light raises stress and enemy surprise but increases loot and crit; provisions bought before each expedition.**  
  A self-set difficulty dial turns every torch into a push-your-luck decision; players feel complicit in their own risk, so disasters feel earned.  
  패턴: [욕심과 안전 사이](../patterns/challenge.md#greed-vs-tempo)
- **[도전] Permadeath with an expendable roster - new recruits arrive by stagecoach each week; destressing in the Hamlet costs gold and benches heroes for a week.**  
  Heroes are precious yet replaceable, creating painful sacrifice choices (send a stressed veteran or a green recruit?), and the Hamlet makes recovery an economy rather than a free reset.  
  패턴: [소모되는 용병 명단](../patterns/challenge.md#expendable-roster)
- **[판타지] Lovecraftian woodcut-inspired art, Ancestor backstory, and a game that admits it will punish you ("no matter how well you plan").**  
  The bleak framing sets expectations so loss feels thematic rather than unfair; players embrace the fantasy of desperate leadership in a cursed estate.  
  패턴: [죽음이 이야기를 진행시킨다](../patterns/narrative.md#death-advances-story)

**수익 모델:** Premium (about $25) with paid DLC (The Crimson Court, The Color of Madness) and a free PvP mode.

**따라 하면 안 되는 점**
- Grind - repeated expeditions to level replacement heroes and earn gold feel padded mid-campaign.
- RNG swings (crit chains, heart attacks) can wipe a well-planned party; Early Access backlash made corpses and heart attacks optional.
- Afflictions take agency away, which some players find more frustrating than dramatic.

**교훈**
- Separate a unit's will to act from its power to act; units with moods generate stories.
- Expose the stress numbers - visible pressure is manageable pressure.
- A reactive narrator multiplies the drama of random outcomes.
- Let players set their own risk dial (light, provisions) so disasters feel self-inflicted.

<sub>근거 6건 확인됨 · status: draft</sub>

---

## frostpunk
**Frostpunk (프로스트펑크)** · 2018 · 11 bit studios · city-builder, survival, society-sim, narrative
**고유 훅:** Laws in a Book of Laws are irreversible moral trade-offs (child labour, sawdust in food, militias) presented as practical fixes, so players slide step by step into authoritarianism and only notice afterwards.
A survival city-builder in a frozen 1886 where keeping a coal generator lit is only half the game - the other half is signing laws that trade people's dignity for survival, while hope and discontent meters judge you on the way to a final Great Storm.

**첫 5~10분:** You arrive at a crater with a dead generator and freezing people. Within minutes you gather coal, light the generator, and assign workers; then the first law prompt and the first sick citizens arrive, and the game makes clear that efficiency and decency will pull in opposite directions.

**코어 루프:** Gather coal, wood, steel and food and place buildings in rings around the generator's heat radius → Balance heat - generator level and overdrive versus coal supply and explosion risk - as temperature drops → Respond to citizen demands and promises with deadlines, keeping hope up and discontent down → Sign a law from the Book of Laws to solve a pressure (shifts, food, sick, dead), accepting its moral cost → Research technology and send scouts to find survivors and resources → Survive scripted cold snaps and commit to Order or Faith paths as crises deepen → Endure the final Great Storm; see an epilogue that replays and judges your choices

**재미 요소**
- **[서사] Book of Laws - permanent laws on a cooldown that solve practical problems (e.g. emergency shifts, child labour, extended shifts, food additives, corpse disposal) at a moral and hope cost; later Order or Faith branches lead to totalitarian rule if pushed far.**  
  Each law is reasonable in context, so the player rationalises one small step at a time - the developers call it a boiled-frog effect. The horror arrives when the player realises what kind of leader they became, which is a narrative created entirely by their own choices.  
  패턴: [도덕적 대가가 있는 법과 선택](../patterns/narrative.md#irreversible-moral-tradeoffs)
- **[도전] Hope and Discontent meters; if hope falls too low or discontent rises too high, the people exile you (game over).**  
  A second fail state that is social rather than material means you cannot simply optimise production; you must also manage morale, which makes cruel efficiency self-defeating and keeps decisions torn.  
  패턴: [도덕적 대가가 있는 법과 선택](../patterns/narrative.md#irreversible-moral-tradeoffs)
- **[도전] Central generator heat radius on a circular grid; overdriving raises stress and risks explosion; scripted temperature drops escalate across the scenario.**  
  One shared heat source makes the city a single organism whose geometry matters, and temperature drops on a known schedule create dread and planning windows - the player braces for the next cold step.  
  패턴: [안전한 집과 위험한 바깥](../patterns/fantasy.md#tension-calm-alternation), [끝이 있는 방치형](../patterns/narrative.md#finite-idle-with-ending)
- **[도전] Citizen demands arrive as promises with deadlines (e.g. build shelters in 2 days); keeping them raises hope, breaking them costs discontent.**  
  Promises turn abstract morale into concrete short-term goals, creating mini tension-release arcs inside the long scenario and letting the player choose which fires to fight.  
  패턴: [도덕적 대가가 있는 법과 선택](../patterns/narrative.md#irreversible-moral-tradeoffs)
- **[서사] Finite scenario (about 40+ in-game days in A New Home) climaxing in the Great Storm; the team chose not to allow building after the storm.**  
  A known climax gives the whole city a purpose and a story arc; ending at the peak preserves the catharsis instead of diluting it with an endless sandbox.  
  패턴: [끝이 있는 방치형](../patterns/narrative.md#finite-idle-with-ending)
- **[감각] Oppressive art and audio - frost creeping across the screen edges as temperature drops, citizen chatter, the generator's roar, a dramatic score.**  
  The interface itself feels cold; sensory pressure makes numbers emotional and amplifies the relief of a warm, lit city.  
  패턴: [세계 안에 녹인 최소 UI](../patterns/sensation.md#diegetic-minimal-ui)

**수익 모델:** Premium with paid expansions (The Last Autumn, On The Edge) plus free scenarios and endless mode updates.

**따라 하면 안 되는 점**
- Limited replayability of the main scenario once its scripted events are known.
- Moral choices can be gamed once players learn the numbers, turning dilemmas into optimisation.
- Laws are irreversible in the original, which some found punishing (the sequel let players undo laws).

**교훈**
- Present morally costly options as practical problem-solvers and let players slide into them; the realisation is the story.
- Add a social fail state next to the resource one so pure efficiency is not optimal.
- A known final catastrophe gives a builder game a dramatic arc and a natural ending.
- Turn morale into concrete deadline promises the player can keep or break.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## ftl-faster-than-light
**FTL: Faster Than Light (FTL)** · 2012 · Subset Games · roguelite, real-time-with-pause, ship-management, strategy
**고유 훅:** You command the ship as a set of rooms and systems from a cutaway view - combat is about which systems get power and which crew run where, so the Star Trek captain's "divert power to shields" fantasy is literally the core input.
A roguelike where you are the starship captain, not the pilot - you split reactor power, send crew to put out fires and repair breaches, and pause real-time battles to give orders while a rebel fleet chases you across eight sectors.

**첫 5~10분:** The first beacon gives a text event and an easy fight; you learn to pause, click a weapon, target an enemy room, and watch shields drop. Within minutes a fire or hull breach forces you to move crew between rooms, and you realise the ship itself is the character you are keeping alive.

**코어 루프:** Jump to a beacon on the sector map, spending fuel while the rebel fleet advances behind you → Resolve a text event (often a choice, with blue options unlocked by specific crew, systems or gear) → Fight in pausable real time - assign reactor power, target enemy rooms, manage crew for fires, breaches and boarders → Collect scrap, fuel, missiles, drones, crew and equipment; shop at stores → Upgrade reactor and systems between fights, deciding between defence and offence → Reach the exit beacon before the fleet catches you; repeat for eight sectors and fight the multi-phase flagship → Die or win, unlock new ships and layouts via quests and achievements

**재미 요소**
- **[판타지] Cutaway ship view with rooms (shields, engines, weapons, oxygen, medbay, piloting); reactor power is a limited pool of bars dragged between systems; combat can be paused at any time to issue orders.**  
  The designers wanted players to feel like a captain giving orders, not a soldier. Pause plus power bars converts frantic sci-fi battle into a sequence of command decisions, which delivers the captain fantasy to people without twitch skill.  
  패턴: [조종 말고 지휘](../patterns/fantasy.md#command-not-control), [동력 배분](../patterns/challenge.md#power-budget-allocation)
- **[서사] Cascading ship damage - hits cause fires that spread, hull breaches that vent oxygen, injured crew, disabled systems; boarders move room to room.**  
  Failure arrives as a chain of small, legible disasters rather than a single number dropping, so every run produces a retellable story ("the fire took out medbay, then oxygen..."). Players remember their ships like characters.  
  패턴: [AI 이야기꾼 감독](../patterns/narrative.md#ai-storyteller-director)
- **[도전] Rebel fleet advances one step per jump across a sector of about 20 beacons; fuel is consumed per jump.**  
  A visible advancing threat makes every detour a priced decision - explore for scrap or run for the exit. It creates constant gentle time pressure without a real-time clock and prevents grinding.  
  패턴: [경로 선택 지도](../patterns/challenge.md#route-choice-map), [행동마다 다가오는 파멸](../patterns/challenge.md#advancing-doom-front)
- **[발견] Text events with conditional blue options that only appear if you carry a specific crew species, system or weapon.**  
  Blue options reward past build choices with a special payoff and plant a curiosity gap ("what would that option have done with a Rock crew?"), giving event text replay value and making crew composition matter outside combat.  
  패턴: [숨은 조합 발견](../patterns/discovery.md#hidden-combo-discovery), [빌드가 여는 이벤트 선택지](../patterns/discovery.md#build-gated-event-options)
- **[도전] Deliberately hard normal difficulty, permadeath, and a three-phase flagship boss in the final sector.**  
  The team chose a low win rate as a throwback to hard games; a rare win carries weight and fuels word of mouth, and short runs keep losses from feeling like wasted evenings.  
  패턴: [한 판 더 (게임 오버 훅)](../patterns/submission.md#one-more-run), [죽음이 이야기를 진행시킨다](../patterns/narrative.md#death-advances-story)
- **[표현] Ship unlocks with alternate layouts (A/B/C) earned through ship-specific quests and achievements; eight crew species with distinct traits.**  
  Each ship forces a different strategy (boarding, drones, ion, cloaking), so unlocks change how you play rather than raising power, sustaining replay.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks)

**수익 모델:** Premium (about $10), no microtransactions; the Advanced Edition was a free update for existing owners.

**따라 하면 안 되는 점**
- Very high and swingy difficulty - early sectors can doom a run through bad shop or event RNG.
- Unlocking some ships is hard because the required quests depend on random events (developers acknowledged this).
- Late game can converge on a few dominant strategies (e.g. shields plus beam weapons).

**교훈**
- Pick one feeling (here, being the captain) and cut every system that does not serve it.
- Pause-able real time lets non-twitch players enjoy hectic scenes as a series of decisions.
- A visible advancing threat makes exploration a priced choice without a stopwatch.
- Let past build choices unlock special options in narrative events.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## into-the-breach
**Into the Breach (인투 더 브리치)** · 2018 · Subset Games · tactics, turn-based, roguelite, puzzle
**고유 훅:** The enemy declares every attack and its exact target tile before you move, and your best tool is not damage but displacement - you win by redirecting their attacks onto each other, not by out-damaging them.
Turn-based mech tactics on an 8x8 board where every enemy attack is shown before it lands, so each turn is a solvable puzzle about pushing monsters into each other while protecting the city that is your real health bar.

**첫 5~10분:** A short tutorial battle teaches move, attack and push on one screen; within the first mission you see a Vek target a building, shove it so its attack hits another Vek instead, and the game clicks. Losing is framed by time travel, so the first death sends a pilot back to a new timeline rather than to a menu.

**코어 루프:** Read the board - every Vek shows its attack tile, damage and resolution order; emerging Vek are marked on the ground → Move three mechs and use push, pull and blocking to redirect or cancel attacks (one Reset Turn per battle as a safety valve) → Survive a fixed number of turns (usually 4-5) while completing a bonus objective for rewards → Pick the next battle on an island map, trading safety for reputation, power or cores → Spend reputation on power grid, cores and weapons; level up pilots → Clear 2-4 corporate islands in any order, then the final volcano mission → Win or lose, send one pilot back in time and unlock new squads and pilots via achievements

**재미 요소**
- **[도전] Every Vek attack is telegraphed with its target tile and damage, and attacks resolve in a displayed numbered order; maps are 8x8 so the whole fight fits on one screen.**  
  Perfect information turns a strategy game into a deterministic puzzle. The player never feels cheated because the threat was visible; the felt emotion is the "aha" of finding a move that defuses three threats at once, and every loss reads as a solvable mistake.  
  패턴: [적 의도 공개](../patterns/challenge.md#telegraphed-intent)
- **[도전] The run's health is a shared Power Grid (max 7 points) that drops when civilian buildings take damage; mechs fully heal after every battle and a destroyed mech returns next battle with an AI pilot.**  
  Moving the loss condition from your units to bystanders flips the usual tactics instinct. Mechs become tools you are willing to sacrifice, so players take bold body-block plays; the felt tension is protectiveness rather than self-preservation. Keeping the grid short (7) makes every single point matter.  
  패턴: [내 유닛보다 지켜야 할 것](../patterns/challenge.md#protect-the-bystanders)
- **[발견] Weapons mostly push, pull, swap or block rather than just deal damage; terrain (water, chasms, mountains), fire, smoke and acid interact with displacement.**  
  Damage is weak, so players look for leverage - shoving a Vek into water, into another Vek's line of fire, or onto an emerging spawn. Discovering these chain interactions gives the pleasure of judo, using the enemy's power against itself.  
  패턴: [피해보다 밀어내기](../patterns/challenge.md#displacement-over-damage)
- **[도전] Battles last a fixed 4-5 turns with a "survive" goal plus optional bonus objectives; one Reset Turn per battle rewinds the current turn.**  
  A short turn limit forces aggressive play and keeps battles to minutes, unlike XCOM's long attrition. The single Reset Turn forgives misclicks without removing stakes, so experimentation feels safe once per fight.  
  패턴: [적 의도 공개](../patterns/challenge.md#telegraphed-intent), [한 번뿐인 안전망](../patterns/challenge.md#single-undo-per-encounter)
- **[서사] Time-travel framing - when a timeline is lost, the player picks one surviving pilot (with XP) to jump to a new timeline; islands can be cleared in any order.**  
  Permadeath becomes a story beat instead of a punishment screen, and carrying a veteran pilot gives a thread of continuity that softens restarting.  
  패턴: [한 판 더 (게임 오버 훅)](../patterns/submission.md#one-more-run), [죽음이 이야기를 진행시킨다](../patterns/narrative.md#death-advances-story)
- **[표현] 8+ mech squads (more in Advanced Edition) with very different toolkits, unlocked by achievement coins; pilots have unique passive abilities.**  
  Each squad rewrites the puzzle grammar (e.g. a squad that relies on swapping vs one relying on fire), so replays feel like learning a new language, and achievement-locked squads give a clear next goal.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [도전 과제로 해금](../patterns/challenge.md#achievement-gated-unlocks)
- **[감각] UI shows animated tooltips where the player's own unit demonstrates a weapon; hovering previews push arrows and resulting damage.**  
  Showing instead of telling reduces cognitive load so the brain spends effort on planning, not decoding rules. The team cut cool weapons that testers could not read.  
  패턴: [적 의도 공개](../patterns/challenge.md#telegraphed-intent)

**수익 모델:** Premium (about $15), no microtransactions; a free Advanced Edition update in 2022 added squads, enemies and Unfair difficulty.

**따라 하면 안 되는 점**
- Short campaign; some players exhaust the variety of maps and enemies quickly once solved.
- Deterministic puzzles can feel solved rather than played for players who like improvisation under uncertainty.
- Small hard-to-read cases (attack order, environmental effects) cause frustrating misreads despite heavy clarity work.

**교훈**
- Show the enemy's next move and let difficulty come from combining threats; perfect information makes losses feel fair.
- Make the thing the player protects not the player's units - it changes what risk feels like.
- Give tools that redirect threats rather than only removing them; leverage feels smarter than damage.
- Keep health pools and numbers small so each point is felt.
- Cut features that hurt readability, even good ones.

<sub>근거 7건 확인됨 · status: draft</sub>

---

## kingdom-two-crowns
**Kingdom Two Crowns (킹덤 투 크라운)** · 2018 · Noio, Coatsink (publisher Raw Fury) · side-scrolling-strategy, base-defense, roguelite, co-op
**고유 훅:** The entire economy and interface is one physical coin pouch and one "drop coin" button on a 1D strip of land - no menus, no numbers, no text tutorial - so strategy is learned purely by experimenting with where you drop gold.
A wordless side-scrolling kingdom builder where your only verb is dropping physical coins from a pouch as a monarch on horseback - hiring, building and arming subjects by day, then watching them hold the walls against the Greed at night.

**첫 5~10분:** You ride in with a handful of coins and no instructions. Glowing coin markers appear over a campfire and vagrants; dropping coins hires a villager, then you find a hammer stall and an archer stall. The first night the Greed come out of the woods and your two archers barely hold; you learn the rules by survival.

**코어 루프:** Ride left and right along a 1D kingdom collecting coins from archers' hunting, farms and chests → Drop coins at markers to recruit vagrants, buy tools that assign jobs, and build walls and towers → Expand outwards by day while managing the shrinking safe zone at night → Defend against Greed waves at night; lost coins, tools and walls are the punishment → Unlock mounts, hermits and statues with gems; repair the boat → Sail to the next of five islands with a chosen crew, eventually destroying Greed portals → Losing the crown passes rule to an heir; partial progress persists

**재미 요소**
- **[발견] No text tutorial and almost no UI - only a coin pouch, glowing coin slots over interactable objects, and a ghost guide on the first island; what each building or shrine does is learned by paying and seeing.**  
  Every purchase is a small experiment with a visible outcome, so the player's mental model is self-built, which makes knowledge feel earned and owned. The mystery of unexplained shrines and hermits creates a steady curiosity gap.  
  패턴: [보이지 않는 튜토리얼](../patterns/challenge.md#invisible-tutorial), [동작 하나로 운영하는 경제](../patterns/discovery.md#one-verb-interface)
- **[감각] Coins are physical 1:1 objects - they fill the pouch, drop one by one onto markers with a clink, and overflow coins spill into the water and are lost.**  
  Spending feels tactile and weighty because you watch each coin leave. The overflow rule creates loss aversion that pushes players to spend rather than hoard.  
  패턴: [동작 하나로 운영하는 경제](../patterns/discovery.md#one-verb-interface)
- **[판타지] Indirect control - you never command subjects directly; you only fund jobs (bow, hammer, scythe) and they act autonomously, defending walls at night.**  
  You feel like a monarch rather than a general - your power is patronage. Watching your archers hold the wall you paid for creates pride and anxious spectatorship.  
  패턴: [조종 말고 지휘](../patterns/fantasy.md#command-not-control), [콤보가 한 단계씩 터지는 연출](../patterns/sensation.md#watch-the-machine-run)
- **[도전] Day/night cycle with Greed attacks from both sides at night; Greed steal coins, tools and finally the crown; unprotected villagers revert to vagrants.**  
  Night is a recurring exam on your daytime investments; tension rises at dusk and releases at dawn, a reliable rhythm that makes each day's plan matter.  
  패턴: [하루 단위 진행](../patterns/submission.md#daily-cycle-pacing), [안전한 집과 위험한 바깥](../patterns/fantasy.md#tension-calm-alternation)
- **[교류] Two-player split-screen (and online) co-op; players share coins by throwing them and lose only when both crowns are taken.**  
  Dividing labour (one defends, one explores) and handing gold to a partner creates lightweight cooperation that suits mixed-skill couples.
- **[도전] Losing the crown passes to an heir who inherits a partly decayed realm; the sequel shifted focus toward protecting what you built.**  
  Partial persistence softens roguelike loss so players keep investing; decay rather than wipe means failure stings without erasing hours of work.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [죽음이 이야기를 진행시킨다](../patterns/narrative.md#death-advances-story)

**수익 모델:** Premium (about $20) with paid campaign DLC (Norse Lands, Call of Olympus) alongside free crossover and challenge updates.

**따라 하면 안 되는 점**
- Slow pace and long rides back and forth; rebuilding after a bad night is tedious.
- Lack of direct control over villagers frustrates players who want to fix problems.
- Opaque mechanics push many players to wikis, undermining the wordless design.
- Co-op can reduce the stress central to the experience.

**교훈**
- One physical verb (drop a coin) can carry a whole strategy game if every object answers it visibly.
- Make currency tangible and cap it so players spend instead of hoard.
- Use a day/night rhythm as build-then-test pacing.
- On failure, decay progress instead of wiping it.

<sub>근거 6건 확인됨 · status: draft</sub>

---

## mini-metro
**Mini Metro (미니 메트로)** · 2014 · Dinosaur Polo Club · puzzle-strategy, transit-sim, minimalist, management
**고유 훅:** The game is a living transit diagram - the interface, the art and the rules are the same thing (a Beck-style metro map), and you can rip up and redraw any line at any moment while the trains keep running.
A minimalist subway-map puzzle where you draw colored lines between shape-coded stations in a growing city, redraw them live as demand shifts, and survive as long as possible before one station overcrowds.

**첫 5~10분:** Three stations (circle, triangle, square) appear; you drag a line between them and a train starts moving passengers immediately. Within a minute a new station pops up, then a river; within five minutes passengers pile up and you are re-routing lines and waiting for the next weekly upgrade.

**코어 루프:** New stations of different shapes spawn as the city grows; passengers appear as small shapes wanting any station of that shape → Draw, extend and redraw lines by dragging; place trains and carriages; cross rivers with limited tunnels or bridges → Watch passenger buildup and overcrowding timers on stations → Each week, choose one of two upgrades (new line, carriage, interchange, extra tunnel) → Survive until one station stays overcrowded too long; score is passengers delivered → Retry or try another of 30+ real cities, daily challenges and harder modes

**재미 요소**
- **[몰입·휴식] Clean flat visuals in the style of real metro maps, no menus or hidden stats, and procedural audio by Disasterpeace where each station and train contributes notes to an evolving minimalist score.**  
  The calm aesthetic lowers the threat of a management game so it feels like doodling; the music grows out of your own network, so the act of building is literally composing. Players enter a flow state where the stress of overcrowding is wrapped in a soothing surface.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/sensation.md#juicy-core-verb), [제약에서 나온 독특한 화풍](../patterns/sensation.md#distinctive-constrained-art-style)
- **[도전] Limited line, train and tunnel supply; stations hold about six passengers before an overcrowding timer starts; game over when the timer completes.**  
  Scarcity makes every line a trade-off and the visible timer creates rising tension with clear cause. Losing is always a specific station you saw coming, so players immediately want to retry with a better layout.  
  패턴: [한 판 더 (게임 오버 훅)](../patterns/submission.md#one-more-run), [행동마다 다가오는 파멸](../patterns/challenge.md#advancing-doom-front), [부족한 연결 수단](../patterns/challenge.md#scarce-connectors)
- **[표현] Lines can be redrawn at any time by dragging endpoints or segments; trains finish their journey then follow the new route.**  
  Unlimited non-destructive editing invites constant tinkering and turns mistakes into fixable drafts, giving a strong sense of agency and authorship over "my network".  
  패턴: [부담 없는 고치기](../patterns/expression.md#free-revision)
- **[도전] Weekly upgrade - each in-game week the player picks one of two random assets (line, carriage, interchange, tunnel/bridge).**  
  A regular, small strategic decision paces the session and offers relief exactly when pressure peaks; the two-option choice is quick but meaningful.  
  패턴: [3지선다 선택](../patterns/expression.md#pick-one-of-few)
- **[발견] 30+ real-world city maps (London, Paris, New York with historic variants) with distinct rivers and geography; rare unique shapes (star, diamond, cross) appear late.**  
  Real cities add recognisable fantasy ("I'm designing the Tube") and each map's geography forces new patterns, extending variety cheaply.  
  패턴: [수집 체크리스트](../patterns/discovery.md#collection-checklist), [이미 아는 규칙 빌려 오기](../patterns/challenge.md#familiar-ruleset-as-onboarding)

**수익 모델:** Premium (about $10 PC, a few dollars on mobile) with free city updates; a premium mobile title that still sold comparably to PC.

**따라 하면 안 되는 점**
- Can become repetitive; each session plays similarly once core strategies are learned.
- End state feels inevitable - you always eventually lose in normal mode, which some find unsatisfying.
- Limited depth in transit simulation for players expecting a fuller management game.

**교훈**
- When the visuals are the rules, readability becomes the main design tool - no menus, everything visible.
- Let players edit their structure freely while the simulation runs; low-cost undo invites experimentation.
- Generate audio from the player's own actions to make building feel like creating.
- Use a regular small choice (pick 1 of 2 each week) as both pacing and relief.

<sub>근거 4건 확인됨 · status: draft</sub>

---

## plants-vs-zombies
**Plants vs. Zombies (식물 대 좀비)** · 2009 · PopCap Games · tower-defense, lane-defense, casual-strategy
**고유 훅:** Tower defense rebuilt for people who never played strategy - a fixed grid of lanes, a visible economy unit (sun) you click to collect, and a new plant or twist nearly every level, all taught without a single tutorial screen.
A five-lane defence game that turned casual players into strategists - collect falling sun, plant sunflowers and peashooters, and hold off funny zombies, with a new plant unlocked almost every level and a tutorial hidden inside play.

**첫 5~10분:** Level 1 has one lane and one plant; clicking falling sun and placing a peashooter is all you do, and a zombie lumbers in from the right. Within ten minutes you have Sunflowers, more lanes, a lawnmower save, a new seed packet reward after each level, and a sense that each level will hand you a new toy.

**코어 루프:** Pick seed packets for the level after seeing which zombie types are coming → Collect falling sun and sun from Sunflowers by clicking → Spend sun to place plants on a 5- or 6-lane grid; each seed has a recharge timer → Hold lanes against escalating waves, flag waves and special zombies; lawnmowers are one-time last saves → Win the level, unlock a new plant or item, and move through day, night, pool, fog and roof stages → Unlock minigames, puzzles, survival and the Zen Garden; spend coins at Crazy Dave's shop

**재미 요소**
- **[도전] Hidden tutorial - the first level teaches plants shoot right and zombies walk left by doing; mechanics are spread out (money appears only after 10 levels, Zen Garden near the end); tips appear only when a player makes a mistake; on-screen text kept to about eight words.**  
  Players learn without feeling taught, so they never hit a wall of rules. Spreading mechanics keeps the novelty curve steady for 50 levels, and adaptive tips avoid patronising skilled players.  
  패턴: [보이지 않는 튜토리얼](../patterns/challenge.md#invisible-tutorial), [단계형 난이도 사다리](../patterns/challenge.md#incremental-difficulty-ladder)
- **[발견] A new plant (or tool) is unlocked after nearly every Adventure level, delivered as a seed packet the player clicks to collect.**  
  A guaranteed new toy every few minutes creates anticipation ("what's next?") and constantly refreshes the strategy space, a steady drip of novelty that sustains the whole 50-level campaign.  
  패턴: [수집 체크리스트](../patterns/discovery.md#collection-checklist), [매 판 새 장난감](../patterns/discovery.md#new-toy-every-level)
- **[도전] Sun economy - sun falls from the sky (day) and is generated by Sunflowers; Sunflowers were made cheap (cost halved) so new players invest in economy first.**  
  A visible, clickable economy teaches the core strategy lesson - invest early, profit later - in a tactile way. The tension between planting economy and planting defence is the heart of each opening.  
  패턴: [욕심과 안전 사이](../patterns/challenge.md#greed-vs-tempo)
- **[도전] Pre-level seed selection screen shows the zombie types in the level; you choose a limited number of seed slots (6 at start, expandable to 10).**  
  Seeing the enemy roster turns loadout choice into a planning puzzle with fair information, the TD equivalent of telegraphed intent; limited slots force trade-offs.  
  패턴: [적 의도 공개](../patterns/challenge.md#telegraphed-intent), [슬롯 예산 로드아웃](../patterns/expression.md#slot-budget-loadout)
- **[감각] Every plant and zombie visually explains its function (Peashooter's big mouth, Screen-Door Zombie's shield, Wall-nut's worried face); humour through Crazy Dave, zombie notes and a credits song.**  
  Readable silhouettes reduce cognitive load and charm keeps a mass audience engaged; humour makes losing to zombies funny rather than frustrating.  
  패턴: [특정 대응이 필요한 적 속성](../patterns/challenge.md#counter-property-enemies), [귀여움과 어둠의 대비](../patterns/fantasy.md#soft-presentation-of-dark-themes)
- **[도전] Each lane has a one-use lawnmower that clears it when a zombie reaches the end; flag waves are announced with a warning.**  
  A visible second chance lets new players survive mistakes while still feeling the near-miss; announced huge waves create dread and a satisfying hold.  
  패턴: [한 번뿐인 안전망](../patterns/challenge.md#single-undo-per-encounter), [안전한 집과 위험한 바깥](../patterns/fantasy.md#tension-calm-alternation)
- **[표현] Post-campaign modes - Minigames (e.g. Wall-nut Bowling, Zombotany), Puzzle (Vasebreaker, I, Zombie), Survival and the Zen Garden.**  
  Remixing the same assets into new rule sets extends play cheaply and lets players see the system from new angles, including playing as the zombies.  
  패턴: [엔딩 뒤에도 커지는 게임](../patterns/discovery.md#the-game-keeps-getting-bigger)

**수익 모델:** Premium (about $20 PC at launch, cheaper on mobile); in-game coins are earned only. Later series entries moved to free-to-play.

**따라 하면 안 되는 점**
- Uneven difficulty; some find it too easy for veterans until late modes.
- Late Adventure stages (roof, fog) can feel like a sudden complexity jump.
- Repetition in Survival Endless relies on a few dominant setups.

**교훈**
- Teach by letting players act in a safe space; keep text to a few words and only show tips when needed.
- Unlock one new tool per level to keep novelty steady.
- Make the economy visible and tactile so invest-vs-defend is felt, not read.
- Let units' visuals explain their function.
- Show the enemy roster before loadout choice.

<sub>근거 6건 확인됨 · status: draft</sub>
