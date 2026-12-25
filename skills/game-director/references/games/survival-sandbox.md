# 생존·샌드박스·자동화 게임 분석 (10개)

## dont-starve-together
**Don't Starve Together (돈 스타브 투게더)** · 2014 · Klei Entertainment · survival, roguelike, crafting, co-op
**고유 훅:** Sanity as a survival resource - when it drops, the world visibly warps and shadow creatures become real and can attack, so mental state is a mechanic with its own monsters.
A hand-drawn, Gothic co-op survival game with no tutorial, where three meters (health, hunger, sanity), harsh seasons and permadeath make every day a juggling act and every wipe a funny story.

**첫 5~10분:** Maxwell's mocking line greets you, then nothing else - no tutorial. You pick a character with a quirk (Wilson grows a beard, Willow is fire-immune), gather twigs, grass and flint, and the crafting tab lights up showing what you can make. Dusk tints the screen orange, and if you have no fire when night falls, total darkness and Charlie's attack kill you instantly - most players' first death teaches the rules more powerfully than any tutorial.

**코어 루프:** Gather basic resources and craft tools/fire before night → Manage hunger, health and sanity meters through food, cooking in the Crock Pot, sleeping and items → Build a base with science machines that unlock new recipe tiers when you stand near them → Prepare for seasons (winter freezing, summer overheating, seasonal giants like Deerclops) → Explore caves and ruins, fight bosses, and support teammates (revive with Telltale Hearts) → Die or survive long-term; restart with new world and character knowledge

**재미 요소**
- **[도전] Three always-visible meters (health, hunger, sanity) that drain at different rates and interact - eating raw monster meat feeds you but hurts sanity; darkness damages instantly; cooking recipes in a Crock Pot restore multiple meters.**  
  Juggling several draining resources creates constant low-grade tension and many small trade-off decisions per minute. Because the meters interact, mastery means planning, not just collecting, and failure is always attributable to a choice.  
  패턴: [서로 얽힌 생존 게이지](../patterns/challenge.md#interlocking-survival-meters), [정신력 자원](../patterns/challenge.md#sanity-as-resource)
- **[발견] No tutorial, no achievements, no hand-holding; the crafting menu shows recipes only when you have prototyped them at a science machine; creatures and items behave in unexplained ways.**  
  Klei cut "handhold-y" systems so knowledge itself becomes the progression. Each death teaches a rule, and players carry real learning (not stats) into the next world, which is a strong intrinsic motivator and drives wiki/community culture.  
  패턴: [아는 것이 유일한 진행](../patterns/discovery.md#knowledge-as-progression), [보이지 않는 튜토리얼](../patterns/challenge.md#invisible-tutorial)
- **[도전] Seasonal calendar (autumn, winter, spring, summer) with announced seasonal bosses, temperature systems and resource scarcity that require advance stockpiling.**  
  Seasons create a medium-term deadline and a planning layer - the "ant and grasshopper" fantasy - and turn repeated days into a narrative arc of preparation and test.  
  패턴: [하루 단위 진행](../patterns/submission.md#daily-cycle-pacing), [안전한 집과 위험한 바깥](../patterns/fantasy.md#tension-calm-alternation)
- **[교류] Co-op for up to 6 with character roles (Wickerbottom crafts books, Wigfrid fights, Warly cooks), ghost players who must be revived, and shared base resources.**  
  Asymmetric character perks create natural role division and interdependence; a dead friend haunting the camp as a ghost produces comedy and obligation to help. Shared disasters become stories retold.  
  패턴: [친구끼리 나누는 역할](../patterns/fellowship.md#friend-squad-roles), [구조가 곧 메커니즘](../patterns/fellowship.md#rescue-is-a-mechanic)
- **[감각] Hand-drawn paper-cutout art and animation in a Burton/Gorey style, with expressive idle animations and a creepy-cute world.**  
  The look keeps the unknown alien enough that players cannot predict creatures from genre conventions, sustaining curiosity and dread, while charm softens the harshness of permadeath.  
  패턴: [귀여움과 어둠의 대비](../patterns/fantasy.md#soft-presentation-of-dark-themes)
- **[표현] Over 20 characters with distinct perks and drawbacks, plus a cosmetic skin system and Workshop mods.**  
  Character choice changes how you survive (Webber is friendly with spiders, Wolfgang's strength depends on hunger), giving replay variety and identity.  
  패턴: [친구끼리 나누는 역할](../patterns/fellowship.md#friend-squad-roles)

**수익 모델:** Premium (about 15 USD) with optional cosmetic skins and character packs; core content and big updates (Return of Them, character refreshes) free.

**따라 하면 안 되는 점**
- Very steep and obscure start; new players often quit before understanding systems.
- Late game can become repetitive base maintenance once seasons are solved.
- Inventory management is fiddly and limited.
- Public servers can be griefed (fire, stealing).

**교훈**
- Knowledge can be the main progression; a death that teaches a rule feels fair.
- Interlocking meters create more decisions than independent ones.
- Give each playable character a perk and a drawback to create roles and identity.
- A distinctive, slightly unsettling art style keeps discovery alive by defeating genre expectations.

<sub>근거 3건 확인됨 · status: draft</sub>

---

## factorio
**Factorio (팩토리오)** · 2016 · Wube Software · automation, factory-building, strategy, sandbox
**고유 훅:** The game is about automating yourself out of the game - every hand-crafted item is an invitation to build a machine that makes it forever, and the factory itself is the player's evolving solution to a giant logistics puzzle.
A top-down factory game where you replace your own manual crafting with belts, inserters and assemblers, then scale those systems endlessly while bottlenecks, pollution and native biters keep demanding redesign.

**첫 5~10분:** You crash-land with a pickaxe and quickly mine iron and coal by hand, feeding a stone furnace manually. The first burner drill placed on ore and pointed into a furnace produces iron plates with no input from you - the "aha" of automation within ten minutes. Hand-crafting soon becomes slow enough that you build an assembler and belts to make it for you, and a research screen lights up with dozens of technologies.

**코어 루프:** Hand-mine and hand-craft the first machines → Automate production chains with drills, belts, inserters, furnaces and assemblers → Feed science packs to labs to research new technology, each tier needing a more complex production chain → Find and fix bottlenecks (throughput, power, ratios) and rebuild sections at larger scale → Defend against biters drawn by pollution with turrets and walls, and expand to new ore patches → Launch a rocket (or reach other planets in Space Age), then keep optimising for megabases

**재미 요소**
- **[도전] Every product requires a chain of intermediate products with fixed recipe ratios and crafting times; belts have hard throughput caps (15/30/45 items per second), so growth exposes bottlenecks that must be diagnosed and redesigned.**  
  The game is an endless series of self-revealing puzzles. Each fix creates a new visible bottleneck elsewhere, a perfect "one more fix" engine. Debugging your own system gives the engineer's satisfaction of understanding and control.  
  패턴: [한 판 더 (게임 오버 훅)](../patterns/submission.md#one-more-run), [스스로 드러나는 병목](../patterns/challenge.md#self-revealing-bottlenecks)
- **[감각] Everything visibly moves - items ride belts, inserters swing, trains run - and the developers optimise so huge factories run smoothly ("everything is moving, everything has a purpose").**  
  Watching a self-running machine you designed is intrinsically satisfying; the visible flow makes abstract throughput tangible and lets players spot problems by eye.  
  패턴: [손으로 하다 자동화로](../patterns/submission.md#earned-automation)
- **[몰입·휴식] Growth is exponential - better tech increases expansion speed, which increases growth rate - and the team optimises for "density of fun" (less searching, more designing) via quality-of-life tools like blueprints, copy-paste and robots.**  
  Increasing power compounds, so players feel constant acceleration; QoL tools remove drudgery so time is spent on the satisfying design decisions. This produces flow states measured in hours.  
  패턴: [파워 판타지 상승 곡선](../patterns/fantasy.md#power-fantasy-escalation), [기하급수 가격 곡선](../patterns/challenge.md#geometric-cost-curve), [손으로 하다 자동화로](../patterns/submission.md#earned-automation)
- **[도전] Pollution spreads from the factory and triggers biter attacks; biters evolve over time and with pollution, forcing defences and pollution management.**  
  An external pressure tied to your own growth adds stakes and trade-offs (expand fast versus clean and defend) and prevents purely static optimisation.  
  패턴: [성장이 위협을 부른다](../patterns/challenge.md#growth-generates-threat)
- **[표현] No single correct layout; main bus, city blocks, spaghetti and train networks are all viable; blueprints can be shared as strings; circuit network allows programmable logic.**  
  Solutions are personal and recognisable, which gives pride, shareability and a community of design styles.  
  패턴: [쉬운 겉, 깊은 최적화](../patterns/expression.md#easy-surface-deep-optimisation), [공유할 수 있는 창작물](../patterns/expression.md#shareable-creations)
- **[교류] Lockstep deterministic multiplayer with large co-op factories, plus extensive official mod support.**  
  Shared factories let groups specialise (trains, defence, production) and mods extend the long tail indefinitely.  
  패턴: [친구끼리 나누는 역할](../patterns/fellowship.md#friend-squad-roles)

**수익 모델:** Premium with a strict no-discount policy; one paid expansion (Space Age); weekly Friday Facts dev blogs drive community loyalty.

**따라 하면 안 되는 점**
- Very steep learning curve and long time to "get it"; casual players bounce.
- Biters annoy players who just want to build (many turn them off).
- Late game can become repetitive scaling rather than new problems.
- Sessions consume huge amounts of time, which some players see as a downside.

**교훈**
- Let players replace their own manual labour with systems; automation is a powerful reward.
- Make throughput limits visible so the next problem is always obvious.
- Invest in QoL that removes searching and repetition so time goes to decisions.
- Tie external threat to player growth to create trade-offs.
- Transparent dev blogs build a long-lived, loyal community.

<sub>근거 2건 확인됨 · status: draft</sub>

---

## minecraft
**Minecraft (마인크래프트)** · 2009 · Mojang Studios · sandbox, survival, crafting, open-world
**고유 훅:** Every single thing in the world, terrain included, is the same editable unit (a block you can mine and re-place), so the whole planet is both resource and building material at once.
A procedurally generated world made entirely of breakable, placeable one-metre blocks, where the first night's monsters force you to build, and building never stops being possible.

**첫 5~10분:** You spawn with nothing and no tutorial text. Punching a tree yields wood; the crafting grid turns wood into planks, a table and a pickaxe within about two minutes. The sun moves visibly across a 20-minute day, and the dawning realisation that night (about 10 minutes in) brings zombies, skeletons and creepers turns idle tinkering into an urgent scramble to dig into a hillside or wall up a hut. Surviving that first night is the first self-authored story.

**코어 루프:** Punch or mine blocks to collect raw materials (wood, stone, coal, iron) → Craft better tools on a 3x3 grid, each tier mining faster and unlocking the next material tier → Place blocks to build shelter before nightfall, then light it to stop monsters spawning → Explore caves and biomes for rarer ores (iron, gold, diamond) under increasing danger → Use diamonds, enchanting and the Nether to reach and defeat the Ender Dragon (an optional, soft ending) → Switch to self-set long-term goals - megabuilds, farms, redstone machines, shared servers

**재미 요소**
- **[표현] The world is a uniform voxel grid; any block can be broken and placed back at one-block resolution, in Survival (with gathered resources) or Creative (unlimited, flying).**  
  A single, universally understood verb pair (break/place) gives near-infinite expressive range with almost no rules to learn. Because blocks are coarse, ambition is bounded by imagination rather than art skill, so a child's house and an architect's cathedral feel equally "yours". Ownership of the world is total, which is why players stay for years.
- **[도전] A visible 20-minute day/night cycle; hostile mobs spawn in darkness (light level based), so torches and walls directly control danger. Creepers silently approach and explode, destroying blocks.**  
  Night is a predictable, recurring deadline that gives a goalless sandbox urgency and rhythm. Light as safety is legible (you can see the danger zone), and the creeper attacks the thing you care about most - your build - creating loss aversion that motivates fortifying, which is itself more building.  
  패턴: [하루 단위 진행](../patterns/submission.md#daily-cycle-pacing), [안전한 집과 위험한 바깥](../patterns/fantasy.md#tension-calm-alternation), [성장이 위협을 부른다](../patterns/challenge.md#growth-generates-threat)
- **[발견] Crafting recipes are spatial patterns on a 3x3 grid (a pickaxe looks like a pickaxe), originally undocumented in game; the material ladder wood -> stone -> iron -> diamond -> netherite gates where you can dig.**  
  Recipes are guessable from shape, so discovering them feels like insight rather than lookup. Their original obscurity pushed players to wikis and friends, turning knowledge into social currency. Each tier is a clear, short-term goal with an immediate felt payoff (faster mining, deeper access).  
  패턴: [숨은 조합 발견](../patterns/discovery.md#hidden-combo-discovery), [재료 등급 사다리](../patterns/challenge.md#material-tier-ladder)
- **[발견] Effectively infinite procedurally generated terrain with biomes, cave systems, villages and structures; ore distribution by depth.**  
  The curiosity gap of "what is over that hill / at the bottom of this ravine" never closes. Caves are a tension/release space - darkness, sounds of mobs, then the jolt of spotting diamonds.  
  패턴: [이상한 점이 호기심을 끈다](../patterns/discovery.md#anomaly-as-hook), [깊이가 곧 진행](../patterns/sensation.md#depth-as-progression)
- **[교류] Player-hosted servers and Realms, shared worlds, plus open modding and data/resource packs; the game is the most-watched building block of YouTube gaming culture.**  
  Shared persistent worlds turn individual builds into social display and collaboration; let's-play videos teach the undocumented game and create aspirational goals ("I want to build that").  
  패턴: [공유할 수 있는 창작물](../patterns/expression.md#shareable-creations)
- **[몰입·휴식] Mining and farming are rhythmic, low-stakes repetitive actions with constant small item pickups (pop sound, item flying into inventory).**  
  Once threat is managed, the loop becomes meditative - steady micro-rewards with no fail state, which many players use to unwind.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/sensation.md#juicy-core-verb), [바로 보이는 정리·변화의 쾌감](../patterns/sensation.md#satisfying-visible-cleanup)

**수익 모델:** Premium one-time purchase with free updates; Bedrock edition adds a Marketplace (skins, maps) and Realms subscription for hosted servers, which monetise expression and sharing without touching core fun.

**따라 하면 안 되는 점**
- Very little onboarding; new players without a guide or friend can be lost about what to do and how to craft.
- Combat is shallow and the Ender Dragon "ending" is unclear, so goal-driven players drift away.
- Long-time update cadence focuses on new biomes and mobs while some systems (combat, villagers) feel unfinished to veterans.
- Java/Bedrock split fragments the community and mods.

**교훈**
- Make the world itself your resource and canvas - one consistent unit of interaction multiplies emergent possibilities.
- A recurring, predictable threat (night) gives an open sandbox urgency without imposing goals.
- Let threats damage what the player built; loss aversion around their creations motivates more creation.
- Coarse fidelity can widen the audience by making creation feel achievable to anyone.
- Obscure-but-guessable systems create community knowledge sharing and content.

<sub>근거 3건 확인됨 · status: draft</sub>

---

## palworld
**Palworld (팰월드)** · 2024 · Pocketpair · survival, creature-collector, crafting, open-world, co-op
**고유 훅:** Collected creatures are labour - every Pal has work skills (kindling, watering, mining, transporting) and toils in your base, so collecting directly powers the crafting economy.
A creature-catching survival game where captured monsters fight with you, ride, and staff your base as workers, fusing Pokemon-like collecting with ARK-style survival and a light automation layer.

**첫 5~10분:** After a short character creator you wake on an island, punch Lamballs and Chikipis, and craft your first Pal Spheres within minutes. Throwing a sphere shows a capture percentage and wobble animation. Soon a captured Pal is placed at your Palbox base and starts chopping or carrying on its own while you explore, delivering the core idea - collecting makes your base run - within the first half hour.

**코어 루프:** Weaken and capture Pals with spheres, watching capture odds → Assign Pals to the base where they automatically craft, farm, mine and carry based on work suitability → Unlock technology with points per level and build better stations and gear → Explore the island, fight bosses and Tower lords with your party and mounts → Breed and condense Pals to get better passive skills and stronger workers/fighters → Expand to multiple bases and higher-tier materials; play with friends

**재미 요소**
- **[판타지] Pals have work suitabilities (e.g. Kindling 2, Mining 3) and autonomously operate stations, farms and mines at your base; they get tired, hungry and can become depressed, and are transported or swapped via the Palbox.**  
  Collection gains a second, practical value - every catch makes the base more productive, so even common creatures matter. Watching cute creatures labour while you are away gives an idle/automation satisfaction and a darkly comic tone that players screenshot and share.  
  패턴: [수집한 것이 일꾼](../patterns/fantasy.md#collectibles-as-workforce), [귀여움과 어둠의 대비](../patterns/fantasy.md#soft-presentation-of-dark-themes)
- **[교류] Deliberately provocative juxtapositions - Pokemon-like creatures with firearms, Pal "meat", bodies that stay in the world - chosen because they invite discussion; co-op for up to 4 (32 on servers).**  
  Design decisions were evaluated by "will people talk about this?" Shock-cute contrasts are instantly understandable in a thumbnail, spreading the game through memes and streams before anyone played it.  
  패턴: [한눈에 읽히는 장면](../patterns/fellowship.md#instantly-readable-clip)
- **[발견] 100+ Pals with a Paldeck; each capture grants bonus XP for the first 10 of a species; breeding produces new species and passive-skill inheritance.**  
  A collection checklist with front-loaded XP rewards makes catching duplicates rewarding early, and breeding adds a long-tail optimisation hunt for perfect passives.  
  패턴: [수집 체크리스트](../patterns/discovery.md#collection-checklist)
- **[감각] Mounts (ground, flying, swimming) and Pal partner skills (e.g. a Pal that becomes a gun, a Pal that attacks on command); capture-sphere wobble with percentage readout.**  
  Traversal power growth (first flying mount) is a big felt milestone; the capture readout creates tense, variable-reward moments on every throw.  
  패턴: [파워 판타지 상승 곡선](../patterns/fantasy.md#power-fantasy-escalation), [확률 공개와 행운 자랑](../patterns/discovery.md#show-the-odds), [움직임이 곧 보상](../patterns/sensation.md#movement-as-currency)
- **[도전] Genre mash-up of known loops - creature collecting, survival crafting, base automation, boss raids - each simplified to its most rewarding part.**  
  Players arrive pre-trained by familiar games, so the onboarding cost is low and the novelty comes from the combination rather than new rules.  
  패턴: [이미 아는 규칙 빌려 오기](../patterns/challenge.md#familiar-ruleset-as-onboarding)

**수익 모델:** Premium Early Access at about 30 USD plus Xbox Game Pass; free updates; cosmetic packs later.

**따라 하면 안 되는 점**
- Heavy visual borrowing from Pokemon drew plagiarism accusations and a Nintendo patent lawsuit.
- Early Access bugs, AI pathing problems with base workers, and thin endgame.
- Survival systems and quests are shallow compared with genre leaders.
- Engagement fell sharply after the launch spike.

**교훈**
- Give collectibles a second job (labour, crafting) so every catch has utility.
- Test design ideas by asking whether they are fun to watch and talk about, not just to play.
- Combining proven loops can lower onboarding cost while still feeling novel.
- Contrast (cute vs dark) creates instantly shareable images - but borrowing too closely creates legal risk.

<sub>근거 3건 확인됨 · status: draft</sub>

---

## rimworld
**RimWorld (림월드)** · 2013 · Ludeon Studios · colony-sim, management, survival, story-generator
**고유 훅:** An AI Storyteller (Cassandra, Phoebe, Randy) paces incidents like a dramatist rather than a difficulty curve, and the game is designed backwards from the stories players will tell.
A colony sim built explicitly as a story generator - colonists with traits, moods and relationships are hit by events chosen by an AI Storyteller, so players remember dramas, not efficiency.

**첫 5~10분:** You pick a storyteller and difficulty, then a scenario (three crash-landed survivors). Colonist cards show randomised backstories and traits like Pyromaniac or Bloodlust that you cannot edit. Within minutes you designate a stockpile, zone a field, and draft a bedroom; the first raid or a wandering mad animal tests whether your colonists will cooperate, and the first mental break ("Sam is binge-eating") makes it clear these are people, not units.

**코어 루프:** Give indirect orders (zones, priorities, build designations); colonists act on their own schedules → Keep colonists fed, safe and happy enough to avoid mental breaks → Respond to Storyteller events - raids, sickness, eclipses, traders, wanderers joining → Research technology and expand the base, recruit prisoners, form relationships → Endure cascading disasters as colonists die, grieve, fight or fall in love → Leave the planet by ship (or not) - most games end in a memorable collapse

**재미 요소**
- **[서사] An AI Storyteller selects and paces incidents (raids, plagues, cold snaps, ship parts crashing) based on colony wealth and time since last event; Cassandra builds tension in rising waves, Phoebe gives long breaks, Randy is random.**  
  Events are tuned for dramatic arcs (build-up, crisis, recovery) rather than pure difficulty, so play feels like a story with rising action. Choosing a storyteller lets players choose their tone.  
  패턴: [AI 이야기꾼 감독](../patterns/narrative.md#ai-storyteller-director)
- **[서사] Colonists have fixed traits, backstories, skills, needs and a mood ledger of thoughts (e.g. "ate without table -3", "saw corpse -5"); low mood triggers mental breaks; relationships, rivalries and grief form automatically.**  
  Indirect control gives colonists autonomy, so their behaviour surprises you and feels like personality. Players attach meaning to small signals (apophenia), filling gaps with their own interpretation - which makes events feel personal and memorable.  
  패턴: [마음이 흔들리는 유닛](../patterns/narrative.md#mood-ledger-thoughts), [조종 말고 지휘](../patterns/fantasy.md#command-not-control)
- **[서사] Systems overlap and chain - a raid injures the doctor, an infection spreads, a colonist breaks and sets fire to the freezer, starving everyone in winter.**  
  Interacting incidents produce unique cascades that players retell; failure becomes a story ("losing is fun") rather than just a loss, which lowers the sting and drives sharing on Reddit and YouTube.  
  패턴: [AI 이야기꾼 감독](../patterns/narrative.md#ai-storyteller-director)
- **[도전] Tactical drafted combat with cover and body-part damage (lost limbs, prosthetics, scars), plus base defence design (killboxes, walls, traps).**  
  Granular injury makes every fight consequential and creates persistent narrative marks on characters; designing defences is an optimisation puzzle.  
  패턴: [마음이 흔들리는 유닛](../patterns/narrative.md#mood-ledger-thoughts)
- **[표현] Deep official mod support (Steam Workshop, Harmony) plus paid expansions (Royalty, Ideology, Biotech, Anomaly) that add ideologies and colony identities.**  
  Players shape what kind of story the game tells - a cannibal cult, a noble court - and mods let the community expand the story space indefinitely.  
  패턴: [도덕적 대가가 있는 법과 선택](../patterns/narrative.md#irreversible-moral-tradeoffs)

**수익 모델:** Premium (about 35 USD, never discounted heavily) plus several paid expansions that add story systems.

**따라 하면 안 되는 점**
- Tedious micromanagement of priorities and work tabs at larger colony sizes.
- Storyteller swings can feel unfair (a wipe after many hours).
- Simple graphics and UI put off some newcomers.
- Expensive total cost with all expansions.

**교훈**
- Design backwards from the stories players will retell, not just from difficulty.
- Indirect control plus visible inner states (a mood ledger) makes characters feel alive.
- Sparse presentation can invite players to project meaning (apophenia).
- Make systems interact so failures cascade into memorable stories.
- Let players pick a pacing director to choose their emotional tone.

<sub>근거 4건 확인됨 · status: draft</sub>

---

## satisfactory
**Satisfactory (새티스팩토리)** · 2019 · Coffee Stain Studios · automation, factory-building, first-person, exploration
**고유 훅:** Factory automation experienced from ground level in first person - you physically walk, jetpack and drive through your own sprawling 3D factory, making scale awe-inspiring instead of abstract.
A first-person 3D factory builder on a hand-crafted alien planet, combining Factorio-style production chains with exploration, vertical construction and the spectacle of walking through the machine you built.

**첫 5~10분:** You drop from orbit in a pod onto a lush biome; the HUB tutorial walks you through hand-gathering iron and building the first Miner. Within ten minutes a conveyor carries ingots to a Constructor and you watch your first automated plates pile up. Milestones in the HUB give clear, short goals, and the "FICSIT" corporate humour (an AI voice cheerfully dismissing worker safety) sets a comic tone.

**코어 루프:** Explore biomes to find resource nodes, artifacts and alternate recipes in crash-site hard drives → Build miners, smelters and constructors connected by belts, pipes and power lines → Deliver parts to the HUB for milestones and to the Space Elevator for phase unlocks → Redesign and scale factories vertically using foundations, walls and blueprints → Build logistics (trucks, trains, drones) to link distant resources → Complete Space Elevator phases toward Project Assembly

**재미 요소**
- **[감각] First-person perspective with full 3D construction (foundations, multi-floor factories, conveyor lifts) and personal traversal tools (jetpack, hypertubes, zipline).**  
  Being physically inside your factory turns production numbers into architecture you can walk through; scale produces awe and pride that top-down views cannot. Builders spend hours making factories look good, not just work.
- **[몰입·휴식] Calm atmosphere with light, avoidable combat; no pollution-driven attacks on the factory; building can be dismantled with full refunds.**  
  Removing base threats and making rebuilds free lets players plan and rework without frustration, inviting long, relaxed flow sessions of tinkering.  
  패턴: [부담 없는 고치기](../patterns/expression.md#free-revision)
- **[발견] A hand-crafted (not procedural) map with varied biomes, plus hard drives from crash sites that offer a pick of alternate recipes, and slugs/somersloops that boost production.**  
  Exploration has direct factory payoff - alternate recipes can transform designs - creating a loop between adventuring and optimising; hand-crafted vistas make exploration memorable.  
  패턴: [3지선다 선택](../patterns/expression.md#pick-one-of-few)
- **[도전] Production chains with per-minute rates, overclocking with power shards, and fluids/power networks; milestones gate new machines.**  
  Clear per-minute numbers make ratio planning satisfying; each milestone introduces a new production problem at a digestible pace.  
  패턴: [스스로 드러나는 병목](../patterns/challenge.md#self-revealing-bottlenecks), [재료 등급 사다리](../patterns/challenge.md#material-tier-ladder)
- **[교류] Co-op for up to 4 in a shared world, plus a culture of sharing factory screenshots and blueprints.**  
  Friends split roles (logistics, production, decoration) and visual factories are naturally shareable on social media.  
  패턴: [공유할 수 있는 창작물](../patterns/expression.md#shareable-creations)
- **[서사] The FICSIT corporate framing - a cheerful AI assistant, absurd corporate safety messaging, and a mystery around the planet revealed in 1.0.**  
  Comic tone gives personality to a systems game and gently satirises the player's own exploitative growth.  
  패턴: [점점 황당해지는 규모](../patterns/discovery.md#escalating-scale-reveal)

**수익 모델:** Premium (about 40 USD) with free updates through Early Access to 1.0.

**따라 하면 안 되는 점**
- Late-game production chains become very long and laborious to build.
- Combat and creatures feel underdeveloped and occasionally irritating.
- First-person can make large factory planning harder than a top-down view.
- Performance drops with huge factories.

**교훈**
- Let players inhabit the systems they build; a changed perspective can refresh a known genre.
- Free refunds on dismantling encourage experimentation and redesign.
- Tie exploration rewards to the core optimisation loop.
- Tone (humour) can give personality to an otherwise mechanical game.

<sub>근거 0건 확인됨 · status: draft</sub>

---

## schedule-i
**Schedule I (스케줄 1)** · 2025 · TVGS · business-sim, crafting, automation, co-op, first-person
**고유 훅:** Every production step is a hands-on physical minigame (watering, trimming, packaging, mixing by dragging ingredients) that you later delegate to hired workers, so you personally feel the labour before you automate it.
A first-person, cartoony crime-business sim where you grow, mix and deliver drugs by hand in tactile minigames, then hire dealers and employees to automate an empire across a small town - solo or in co-op.

**첫 5~10분:** You arrive in the town of Hyland Point with almost nothing, follow a phone-based quest to set up a grow tent in a run-down motel room, plant seeds, water with a can and harvest by snipping buds. Packaging into baggies is a drag-and-drop action. The first customer texts you, you walk to meet them while watching for police, and the cash payoff plus a new contact unlocks the loop in under ten minutes.

**코어 루프:** Grow or cook product by hand in first-person minigames → Mix product with store-bought ingredients to add effects that raise its value → Sell to customers via phone texts, matching their preferences and avoiding police → Use profit to buy properties, equipment and hire dealers, botanists, chemists and handlers → Unlock new regions, customers and product types through reputation → Scale and automate the empire; play with friends in co-op

**재미 요소**
- **[감각] Production steps are tactile first-person minigames - pouring soil, watering with a visible pour, snipping buds, dragging product into baggies or jars, adding ingredients at a mixing station.**  
  Turning crafting menus into physical actions makes labour feel satisfying (the job-simulator pleasure), and doing it by hand first makes later automation feel like a real earned relief.  
  패턴: [손으로 하다 자동화로](../patterns/submission.md#earned-automation), [반복 속 작은 실력 테스트](../patterns/challenge.md#micro-skill-inside-routine)
- **[발견] Mixing adds effects to product (e.g. Energizing, Calming); stacking ingredients changes and replaces effects in non-obvious ways, and each effect multiplies sale value.**  
  An experimental recipe space creates hidden-combo discovery and a strong variable reward when a mix's price jumps. Players share recipes, turning discovery into community content.  
  패턴: [숨은 조합 발견](../patterns/discovery.md#hidden-combo-discovery)
- **[판타지] Rise from motel-room grower to kingpin with multiple properties, a fleet of dealers and employees, in a goofy cartoon town with police patrols and curfews.**  
  A taboo, widely recognised fantasy (Breaking Bad) sold with cartoony, non-gritty presentation is both transgressive and approachable; the rags-to-riches arc gives clear aspirational progression.  
  패턴: [파워 판타지 상승 곡선](../patterns/fantasy.md#power-fantasy-escalation), [귀여움과 어둠의 대비](../patterns/fantasy.md#soft-presentation-of-dark-themes)
- **[몰입·휴식] Hiring dealers and employees (botanists, chemists, handlers, cleaners) who take over production and sales for a daily wage; more properties unlock more parallel production.**  
  Delegation turns micro-tasks into management, giving a satisfying "empire runs itself" feeling and a long-term goal for profit; it also mirrors the automation pleasure of Factorio in a friendlier wrapper.  
  패턴: [손으로 하다 자동화로](../patterns/submission.md#earned-automation)
- **[교류] Online co-op where friends split growing, mixing and delivery roles in the same town.**  
  Co-op chaos (police chases, botched deals) is entertaining to share and to stream, a major driver of the viral launch.  
  패턴: [친구끼리 나누는 역할](../patterns/fellowship.md#friend-squad-roles)

**수익 모델:** Premium Early Access at a low price (about 20 USD), with a free demo ("Free Sample"); price may rise after Early Access.

**따라 하면 안 되는 점**
- Repetitive deliveries and walking can become tedious before automation is unlocked.
- Early Access bugs and worker pathing issues.
- Once mixing is solved via guides, discovery fun drops.
- The drug-dealing premise is off-putting or controversial for some audiences and platforms.

**교훈**
- Make crafting physical and tactile; then let players automate what they have done by hand.
- A recipe space with stacking/replacing effects creates discovery and community-shared knowledge.
- Soft, cartoony presentation can make a taboo fantasy broadly approachable.
- Co-op chaos sells a game through streams.

<sub>근거 4건 확인됨 · status: draft</sub>

---

## subnautica
**Subnautica (서브노티카)** · 2014 · Unknown Worlds Entertainment · survival, exploration, crafting, underwater
**고유 훅:** Combat is deliberately absent; the player cannot kill the big predators, so fear of the deep (thalassophobia) and avoidance become the core tension and exploration is the only way forward.
An underwater survival game with no weapons, where depth is the progression axis - each new tool lets you dive deeper into darker, scarier biomes - and the world's story is found, not told.

**첫 5~10분:** Your ship explodes and you wake in a sparking lifepod over a bright, shallow reef. A PDA voice gives short instructions, and the Fabricator turns scanned fish and salvage into water and food within minutes. The shallows are colourful and safe, but looking down shows the reef dropping into dark blue, and the burning wreck of the Aurora on the horizon is an unspoken goal. A radio crackles with distress signals that give gentle directions without a quest log.

**코어 루프:** Swim out from base to gather materials and scan fragments within your oxygen limit → Return to craft better tools (oxygen tanks, fins, Seaglide, vehicles) and decode blueprints from scanned fragments → Build and expand habitats as forward bases → Follow radio signals and data logs to new biomes and story locations → Upgrade vehicles' depth ratings (Seamoth, Cyclops, Prawn suit) to reach deeper, more dangerous zones → Uncover the planet's mystery and build the means to escape

**재미 요소**
- **[도전] No lethal weapons (only a knife, a stasis rifle and repulsion tools); leviathans like the Reaper are unkillable in practice, so the player must avoid, flee or sneak.**  
  Removing combat removes the power fantasy that usually neutralises fear, so dread persists through the whole game. The director chose this partly for values reasons (not adding more guns), and it forces creative, non-violent problem-solving and stealthy route planning.  
  패턴: [싸울 수 없어서 무섭다](../patterns/challenge.md#no-combat-keeps-fear)
- **[감각] Depth as the main progression axis, with light falloff, darker biomes, distant roars and huge silhouettes; oxygen meter and vehicle depth ratings (crush depth warnings) limit how deep you can go.**  
  The design deliberately embraces real phobias (deep water, darkness, big creatures). Each depth upgrade is both empowering and terrifying - the reward for progress is access to scarier places - giving a sustained tension/release rhythm between safe base and dark unknown.  
  패턴: [깊이가 곧 진행](../patterns/sensation.md#depth-as-progression)
- **[발견] Blueprints are unlocked by scanning scattered fragments of tools and vehicles; tooltips describe items mysteriously; no map or waypoints except beacons the player places.**  
  Progress is tied to exploring, not to grinding; every wreck could hold a fragment, which makes exploration itself the reward. Lack of a map builds genuine spatial knowledge and the pride of navigation.  
  패턴: [아는 것이 유일한 진행](../patterns/discovery.md#knowledge-as-progression), [이상한 점이 호기심을 끈다](../patterns/discovery.md#anomaly-as-hook)
- **[서사] Timed radio distress signals and PDA data logs reveal coordinates and story, steering players to new biomes without a quest log; the story (the Aurora, the Precursors, a disease) is environmental.**  
  Radio signals add structure to the sandbox while keeping the player's sense of self-direction; found story creates curiosity gaps that pull players into deeper, scarier areas they would otherwise avoid.  
  패턴: [이상한 점이 호기심을 끈다](../patterns/discovery.md#anomaly-as-hook)
- **[표현] Modular habitat building (corridors, rooms, windows, aquariums, grow beds) anywhere on the seabed, with hull integrity considerations.**  
  A safe, personalised home in a hostile ocean is an emotional anchor; base windows looking out on creatures make the safe/danger contrast vivid.  
  패턴: [안전한 집과 위험한 바깥](../patterns/fantasy.md#tension-calm-alternation)

**수익 모델:** Premium (about 30 USD); developed openly in Early Access with in-game feedback tools.

**따라 하면 안 되는 점**
- Performance and pop-in issues, especially on console at launch.
- Late game can feel like a long material grind for the final builds.
- Fear of the deep is too intense for some players, who quit.
- Inventory and storage management becomes tedious.

**교훈**
- Removing the player's ability to fight back can keep fear and wonder alive for the whole game.
- Make a single spatial axis (depth, darkness, distance) the progression path so progress is felt physically.
- Gate unlocks behind exploration (scanning fragments) rather than grinding.
- Use diegetic signals to give direction without a quest log.

<sub>근거 4건 확인됨 · status: draft</sub>

---

## terraria
**Terraria (테라리아)** · 2011 · Re-Logic · sandbox, action-adventure, crafting, side-scroller
**고유 훅:** Sandbox building fused with a dense, deliberately ordered boss ladder - killing the Wall of Flesh literally transforms the world into Hardmode, re-seeding new ores and enemies into the map you already know.
A 2D side-view sandbox that hangs a long, boss-gated action-RPG progression (80+ bosses and events, thousands of items) on dig-and-build crafting, so every new ore leads to a new fight and new loot.

**첫 5~10분:** You start with a copper shortsword, pickaxe and axe next to a friendly Guide NPC who tells you crafting recipes for anything you show him. Within minutes you chop trees, build a wooden box with a door and torch, and the first night brings zombies and flying eyeballs to your door. Digging down reveals copper and iron immediately, and the first life crystal or chest find signals that the world is stuffed with loot.

**코어 루프:** Dig, explore biomes and caves, and fight enemies to gather ores, drops and chest loot → Craft better weapons, armour and accessories at crafting stations (each station unlocks new recipe sets) → Build housing to attract NPCs who sell items and services → Summon or encounter the next boss/event using crafted items; win to unlock materials and world changes → Defeat the Wall of Flesh to flip the world into Hardmode with new ores, enemies and biomes spread → Push to Moon Lord, then replay with new classes, seeds, difficulties or mods

**재미 요소**
- **[도전] A sequential boss ladder (Eye of Cthulhu, Eater of Worlds/Brain, Skeletron, Wall of Flesh, mechanical bosses, Plantera, Golem, Moon Lord) where each boss drops materials needed for the gear to beat the next; many bosses are summoned with crafted items, so the player chooses when to fight.**  
  Bosses act as clear milestones in an otherwise open sandbox, giving a readable progress bar. Summon items let the player prepare (build an arena, craft potions) and pick the moment, so failure feels like under-preparation, and victory validates the whole build/prep cycle.  
  패턴: [단계형 난이도 사다리](../patterns/challenge.md#incremental-difficulty-ladder), [재료 등급 사다리](../patterns/challenge.md#material-tier-ladder), [플레이어가 부르는 보스](../patterns/challenge.md#player-summoned-boss)
- **[발견] Defeating the Wall of Flesh converts the existing world to Hardmode - new ores spawn when altars are smashed, Hallow and Corruption/Crimson stripes spread, new enemies replace old ones.**  
  The familiar map becomes unfamiliar overnight, renewing exploration value without new real estate. It reframes the "end" as the midpoint, a big reveal that doubles the perceived size of the game.  
  패턴: [엔딩 뒤에도 커지는 게임](../patterns/discovery.md#the-game-keeps-getting-bigger)
- **[발견] Thousands of items with random drop chances, rare accessories from chests and enemies, and deep accessory combination chains crafted at the Tinkerer's Workshop.**  
  Variable-ratio rewards from killing and chest-opening keep each excursion exciting; combining accessories gives "aha" moments of hidden synergy and a long collection tail.  
  패턴: [숨은 조합 발견](../patterns/discovery.md#hidden-combo-discovery), [수집 체크리스트](../patterns/discovery.md#collection-checklist)
- **[표현] Four combat classes (melee, ranged, magic, summoner) defined purely by gear choices, plus free 2D building with walls, furniture, paint and housing rules for NPCs.**  
  Class identity emerges from loot choices rather than menus, so each playthrough feels different; building has functional purpose (NPC housing, boss arenas) that ties expression to progression.  
  패턴: [슬롯 예산 로드아웃](../patterns/expression.md#slot-budget-loadout), [욕구는 벌이 아니라 버프](../patterns/challenge.md#needs-as-buffs)
- **[교류] Drop-in co-op on shared worlds with characters portable between worlds.**  
  Friends can split roles (builder, fighter, explorer) and boss fights become shared spectacles; character portability means progress follows you.
- **[교류] Years of large free content updates (1.2, 1.3, 1.4 Journey's End) and official modding support (tModLoader on Steam).**  
  Each update is an event that brings old friend groups back for a fresh run; generosity builds strong goodwill and word of mouth.  
  패턴: [규칙은 그대로, 내용은 순환](../patterns/discovery.md#rotating-setting-same-rules)

**수익 모델:** Premium, low price (about 10 USD on PC), no DLC or microtransactions; all major content added free.

**따라 하면 안 되는 점**
- Progression is opaque without the wiki; the Guide NPC helps with recipes but not with what to do next.
- Pre-Hardmode early game can feel slow and grindy before the loot cadence picks up.
- Hardmode's spreading Corruption/Hallow can damage carefully built areas, frustrating builders.
- 2D pixel presentation and dense UI put off some newcomers in screenshots.

**교훈**
- Put a clear milestone ladder (bosses) inside an open sandbox to give direction without removing freedom.
- Let players choose when to trigger the big challenge and prepare for it; preparation is half the fun.
- Transform the existing world at the midpoint instead of always adding new maps.
- Define classes through what players find and equip, not through a menu choice.
- Free updates as return events build long-tail sales and goodwill.

<sub>근거 1건 확인됨 · status: draft</sub>

---

## valheim
**Valheim (발헤임)** · 2021 · Iron Gate Studio · survival, crafting, co-op, open-world, action
**고유 훅:** Survival needs are framed entirely as rewards - food raises max health and stamina, a warm furnished home grants the Rested buff - so the "survival" chores feel like preparation for adventure rather than upkeep.
A Viking co-op survival game that strips out punishing needs (no hunger damage, no thirst) and replaces them with buffs for eating and resting, sending small groups on biome-by-biome expeditions gated by boss trophies and ore.

**첫 5~10분:** A raven-delivered intro drops you on a stone altar in the calm Meadows. Huginn the raven pops up with short hints as you pick up stones and branches, craft a club and hammer, and place a workbench that unlocks building. You eat berries and mushrooms and immediately see your health bar grow, then build a lean-to with a fire, sit by it, and receive the Rested buff. The first boss altar (Eikthyr) is pointed out early, giving a goal within the first hour.

**코어 루프:** Eat up to three foods to raise max health/stamina, then venture out from a Rested state → Explore a biome, gather materials and fight its creatures → Return home (by boat, portal or on foot) to craft and upgrade gear at stations whose level depends on surrounding upgrades → Find and summon the biome's boss with collected offerings; its trophy/drop unlocks the tool needed for the next biome's resources → Build and furnish bases that raise Comfort and the Rested duration → Push into the next, more dangerous biome (Meadows -> Black Forest -> Swamp -> Mountain -> Plains -> Mistlands -> Ashlands)

**재미 요소**
- **[도전] Food has no starvation penalty; each of three food slots adds max health/stamina for a timed duration that decays, and Comfort around beds/fires extends the Rested buff (faster stamina regen, skill gain) from roughly 8 minutes upward by comfort level.**  
  Positive reinforcement instead of punishment turns upkeep into a pre-expedition ritual players want to perform. Players feel stronger for engaging with systems rather than nagged when they forget, which keeps the tone adventurous and lowers churn from tedium.  
  패턴: [욕구는 벌이 아니라 버프](../patterns/challenge.md#needs-as-buffs)
- **[발견] Procedurally generated seeds with biomes of clearly tiered danger; metal ores cannot pass through portals, forcing ore to be carried by boat or cart over land and sea.**  
  The portal restriction turns resource gathering into planned journeys with real logistics and risk, generating memorable co-op stories (a boat full of iron, a storm, a sea serpent). Visible but unreachable dangers (looming mountains, plains) create anticipation.  
  패턴: [운반 제약이 여정을 만든다](../patterns/narrative.md#logistics-restriction-creates-journeys), [재료 등급 사다리](../patterns/challenge.md#material-tier-ladder)
- **[도전] Stamina-based melee with parry, block and dodge; bosses are summoned at altars with offerings found in the world; boss trophies hung at the start altar grant a selectable power.**  
  Souls-lite combat with clear tells rewards skill over grind; summoning means players choose when to commit, and the trophy ritual is a tangible, shared memory marker.  
  패턴: [플레이어가 부르는 보스](../patterns/challenge.md#player-summoned-boss)
- **[감각] Low-poly models with modern lighting, volumetric fog, dynamic weather and water; boat sailing with sail physics and waves.**  
  The look is cheap to produce but atmospherically rich; sailing into a storm at sunset is a frequent "screenshot moment" that sells the fantasy and spreads on social media.  
  패턴: [허우적대는 몸 개그](../patterns/sensation.md#clumsy-body-comedy)
- **[표현] Freeform structural building with structural integrity (colour-coded stability), roof requirements for fires, and comfort items that have mechanical value.**  
  Building has stakes (collapse, rain, smoke) and functional payoff (Comfort), so decorating is never purely cosmetic; groups take pride in shared longhouses.  
  패턴: [욕구는 벌이 아니라 버프](../patterns/challenge.md#needs-as-buffs)
- **[교류] Up to 10 players on a dedicated or hosted world; characters are portable between worlds; enemy difficulty scales with nearby players.**  
  Shared expeditions and shared bases make the game a social hangout; the viral spread came largely from friend groups pulling each other in.

**수익 모델:** Premium, about 20 USD; no microtransactions; biome updates delivered free during a long Early Access.

**따라 하면 안 되는 점**
- Very slow Early Access update cadence after the viral launch frustrated players.
- Late-game grinding for materials and long sailing trips can feel tedious.
- Some biomes (Swamp, Mistlands) frustrate with visibility and difficulty spikes.
- Death penalty (corpse run plus skill loss) can be harsh for solo players.

**교훈**
- Reward players for engaging with maintenance systems instead of punishing neglect.
- Constrain one logistic (e.g. no teleporting ore) to create journeys and stories.
- Let players choose when to start the big fight via summonable bosses.
- Strong lighting and atmosphere can carry cheap, stylised assets.
- Small co-op groups spread a game faster than marketing.

<sub>근거 0건 확인됨 · status: draft</sub>
