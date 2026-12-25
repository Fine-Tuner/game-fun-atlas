# 생존·샌드박스·자동화 플레이북 (Survival, sandbox and automation)

## 플레이어가 이 장르에 오는 이유
Players come to turn a hostile, empty place into one they own. The felt arc is "I arrived with nothing, and now this world runs on my plans": the first night survived in a dirt hut (Minecraft), the first burner drill feeding a furnace with no hands on it (Factorio), the first Pal chopping wood while you explore (Palworld), the boat full of iron that made it home through a storm (Valheim). Underneath sit three pleasures that the hits stack differently - legible pressure (night, hunger, biters, the deep) that gives a goalless world urgency; compounding mastery, where every tier, blueprint or worker frees attention for a bigger problem; and authored stories, where the player (or their friends, or an AI storyteller) is the author of what happened. Players forgive ugly art and steep starts; they do not forgive losing hours to something they could not read, or a world that stops changing once they have mastered it.

## 코어 루프 원형
### Night-pressure gather-build-explore
When the core verb is physical and moment-to-moment (mining, chopping, fighting) and you want an open world with a rhythm. The recurring deadline (night, winter, a summoned boss) is what keeps the sandbox from going slack; pick this if you can make the world itself both resource and canvas.

30s: break or harvest a node (tree, rock, ore) with a juicy hit and a pickup pop; glance at the sun, meters or the next tool cost → Session: craft the next material tier, fortify or light the base before night or season, push one dangerous trip (cave, new biome, boss) and return to bank loot → Long-term: climb the material ladder through bosses or biomes toward a soft ending, then switch to self-set goals (megabuilds, servers, new seed, new character)  
예: Minecraft (마인크래프트), Terraria (테라리아), Valheim (발헤임), Don't Starve Together (돈 스타브 투게더)

### Automate-yourself-out (factory / delegation)
When your audience likes debugging and watching systems run. Requires that every output is visible as moving objects or working characters, that ratios and caps are readable, and that rebuilding is cheap. Schedule I shows the friendly version: do it by hand as a tactile minigame first, then hire someone to do it.

30s: place or rewire a machine, watch items flow, spot the idle machine or full belt that is the next bottleneck → Session: hand-craft a new product a few times, then build the chain that makes it forever; hit a milestone or research tier that demands a longer chain → Long-term: scale to a megabase or empire, add logistics (trains, drones, dealers), reach the launch/elevator/kingpin goal, then optimise for its own sake  
예: Factorio (팩토리오), Satisfactory (새티스팩토리), Schedule I (스케줄 1), Palworld (팰월드)

### Depth-axis expedition
When you want a finite, premium, story-forward survival game with a real ending. Works best with a hand-made or tightly authored world, a single spatial axis that gets visibly harsher, and found (not told) story. Good fit for teams that can build atmosphere but not endless systemic content.

30s: swim or walk out from safety, scan or grab one thing, watch the oxygen/light/crush meter → Session: return, craft the upgrade that extends the axis (tank, depth module, vehicle), follow one signal or landmark to a new biome → Long-term: reach the extreme of the axis where the story and best resources sit, solve the mystery and leave  
예: Subnautica (서브노티카), Valheim (발헤임)

### Indirect-control colony storyteller
When the selling point is emergent drama, not efficiency. You need characters with fixed traits and visible inner states, systems that chain into each other, and a pacing director. Top-down, low-fidelity art is fine and even helps players project meaning.

30s: set a zone, priority or order; read a colonist's mood line or an incoming event alert → Session: weather one director-paced crisis (raid, plague, cold snap, mental break), recover, expand the colony → Long-term: the colony either escapes (ship) or collapses into a story you retell; start a new colony with different traits, storyteller or ideology  
예: RimWorld (림월드), Don't Starve Together (돈 스타브 투게더)

## 필수 패턴 (기본기)
- [재료 등급 사다리](../patterns/material-tier-ladder.md)
- [모으고 바꾸는 두 단계](../patterns/gather-then-convert.md)
- [안전한 집과 위험한 바깥](../patterns/tension-calm-alternation.md)
- [하루 단위 진행](../patterns/daily-cycle-pacing.md)
- [아는 것이 유일한 진행](../patterns/knowledge-as-progression.md)
- [손으로 하다 자동화로](../patterns/earned-automation.md)
- [부담 없는 고치기](../patterns/free-revision.md)
- [성장이 위협을 부른다](../patterns/growth-generates-threat.md)

## 시그니처 패턴 (차별화 후보)
- [욕구는 벌이 아니라 버프](../patterns/needs-as-buffs.md)
- [운반 제약이 여정을 만든다](../patterns/logistics-restriction-creates-journeys.md)
- [플레이어가 부르는 보스](../patterns/player-summoned-boss.md)
- [깊이가 곧 진행](../patterns/depth-as-progression.md)
- [싸울 수 없어서 무섭다](../patterns/no-combat-keeps-fear.md)
- [모은 캐릭터가 일꾼](../patterns/collectibles-as-workforce.md)
- [AI 이야기꾼 감독](../patterns/ai-storyteller-director.md)
- [마음이 흔들리는 유닛](../patterns/mood-ledger-thoughts.md)
- [정신력 자원](../patterns/sanity-as-resource.md)
- [엔딩 뒤에도 커지는 게임](../patterns/the-game-keeps-getting-bigger.md)
- [친구끼리 나누는 역할](../patterns/friend-squad-roles.md)
- [공유할 수 있는 창작물](../patterns/shareable-creations.md)
- [들어오면 맞춰지는 협동](../patterns/scaled-drop-in-co-op.md)
- [내가 만든 것을 구경하는 재미](../patterns/build-as-spectacle.md)

## 잘 맞는 조합
- [재료 등급 사다리](../patterns/material-tier-ladder.md) + [플레이어가 부르는 보스](../patterns/player-summoned-boss.md) + [운반 제약이 여정을 만든다](../patterns/logistics-restriction-creates-journeys.md): Valheim's spine. The boss drop is the key to the next ore, the ore cannot be portalled, so every tier ends with a planned journey home that friends remember. The ladder gives direction, the summon gives the player control over when the spike happens, and the cargo rule turns a crafting step into an adventure.
- [손으로 하다 자동화로](../patterns/earned-automation.md) + [스스로 드러나는 병목](../patterns/self-revealing-bottlenecks.md) + [부담 없는 고치기](../patterns/free-revision.md): The factory "one more fix" engine. Hand-crafting makes automation feel like relief, visible flows show the next jam without a tutorial, and 100% refunds (Satisfactory) mean the player redesigns instead of living with a mistake. Remove any one and the loop becomes either drudgery or a spreadsheet.
- [하루 단위 진행](../patterns/daily-cycle-pacing.md) + [성장이 위협을 부른다](../patterns/growth-generates-threat.md) + [안전한 집과 위험한 바깥](../patterns/tension-calm-alternation.md): Night or pollution makes the sandbox breathe: calm daytime building, then a predictable threat that attacks the thing you built (creepers, biters). Loss aversion around your own creations drives more building, which is the core activity anyway.
- [AI 이야기꾼 감독](../patterns/ai-storyteller-director.md) + [마음이 흔들리는 유닛](../patterns/mood-ledger-thoughts.md) + [조종 말고 지휘](../patterns/command-not-control.md): RimWorld's story generator. Indirect orders let colonists surprise you, the mood ledger explains why they broke, and the director paces crises into rising action and recovery. Failure becomes a retellable cascade rather than a lost save.
- [모은 캐릭터가 일꾼](../patterns/collectibles-as-workforce.md) + [수집 체크리스트](../patterns/collection-checklist.md) + [손으로 하다 자동화로](../patterns/earned-automation.md): Palworld's fusion: every catch fills a dex slot and also staffs the base, so common creatures still matter and exploration directly increases production. Visible workers doing chores are both automation and screenshot bait.
- [깊이가 곧 진행](../patterns/depth-as-progression.md) + [싸울 수 없어서 무섭다](../patterns/no-combat-keeps-fear.md) + [이상한 점이 호기심을 끈다](../patterns/anomaly-as-hook.md): Subnautica's dread engine. Each upgrade extends the axis into darker water, the player cannot kill what lives there, and a radio signal or visible wreck pulls them in anyway. Progress is felt as courage, not stats.

## 첫 10분 설계
- Minute 0-1: spawn with nothing and one visible pull - a burning wreck on the horizon (Subnautica), a boss altar (Valheim), a sun visibly moving (Minecraft). No text wall; at most one short voice or companion line (Huginn, PDA, Maxwell).
- Minute 1-3: the first verb must pay instantly. Punching a tree yields wood, the crafting list lights up with what you can now make. First tool by minute 2-3, and it must mine visibly faster than hands.
- Minute 3-6: teach the pressure by showing it, not explaining it - dusk tints the screen, a meter starts draining, the oxygen bar ticks. The player should feel the deadline before they read about it.
- Minute 5-10: deliver the genre's signature payoff inside ten minutes. Factorio: first burner drill feeding a furnace with no hands. Schedule I: first sale and cash. Palworld: first captured creature working at the base. Valheim: eating food and watching max health grow, then Rested by a fire.
- By minute 10: the first threat arrives on a timetable the player could have predicted (first night, first raid, first mad animal). Surviving it, or dying to it with an obvious cause, is the first self-authored story. A death here must teach one rule, never cost more than a few minutes.
- Give a short-goal rail without a quest log: HUB milestones (Satisfactory), radio signals (Subnautica), a Guide NPC who explains recipes for what you hold (Terraria). Keep the world open around the rail.
- Show the next tier before the player can reach it - a mountain on the skyline, a darker drop-off, a greyed recipe - so curiosity is seeded before the first session ends.

## 세션·리텐션
- Design sessions around a return-to-base rhythm: go out under a budget (oxygen, stamina, food buffs, night), bank loot at home, craft, repeat. A natural stopping point arrives every 15-30 minutes, but the next goal is always visible.
- Use boss or biome milestones as chapter breaks in an open world; Terraria's sequential boss ladder and Valheim's trophies tell lapsed players exactly where they left off.
- Transform the known world at the midpoint instead of only adding maps: Terraria's Hardmode re-seeds ores and enemies into the map you already know, doubling perceived size.
- Big free updates are the retention engine for the category's hits (Terraria 1.2-1.4, Valheim biomes, DST character refreshes). Each one is a reason for an old friend group to start a fresh world.
- Support the long tail through player-set goals: blueprints, building, mods, servers. Factorio and Minecraft live for a decade because the endgame is whatever the player decides to build.
- Make character progress portable across worlds (Terraria, Valheim) so a friend's new server is an invite, not a reset.
- Endgame drift is the main churn point (Ender Dragon unclear, Satisfactory late chains laborious, DST base maintenance). Put a final escalation or an ending before the grind becomes the only content.

## 수익화
- Price per friend group, not per player: Terraria at about 10 USD with no paid DLC sold 35M+, and Valheim and Schedule I at about 20 USD spread because each buyer recruits a server. The exception proves the rule: Factorio never discounts and relies on a solo-optimiser audience with a decade-long tail.
- Early Access works when the survival loop is complete but the tier ladder is not: ship the full first-night-to-first-boss arc and add biomes, depths or tiers in public (Valheim, Subnautica, Satisfactory, Palworld, Schedule I all launched this way).
- Paid expansions that add story systems or new spaces are accepted when the base game is complete: RimWorld's Royalty/Ideology/Biotech, Factorio's Space Age (400k copies in under a week).
- Cosmetics and hosting are safe secondary revenue: DST skins, Minecraft Marketplace skins and Realms subscriptions monetise expression and sharing without touching survival balance.
- A free demo or sample (Schedule I's Free Sample) lowers the barrier for a premise people want to try once.
- What backfired: slow update cadence after a viral launch (Valheim) burned goodwill more than any price; RimWorld's total cost with all expansions is a recurring complaint; Palworld's close visual borrowing brought a patent lawsuit. Never sell resources, time skips or survival relief - pay-to-skip in a game about earning mastery destroys the promise.

## 입소문·바이럴
- Design for the 'look what happened' clip: a creeper blowing up a build, a boat full of iron lost to a sea serpent, a Reaper leviathan appearing behind the Seamoth, a colonist setting fire to the freezer. Threats that hit player-made things produce the most shareable moments.
- Ask Palworld's question of every feature: will people talk about this? Cute-versus-dark contrasts ('Pokemon with guns', a taboo business made cartoony in Schedule I) read in a single thumbnail.
- Co-op is the distribution channel. Valheim and Schedule I spread through friend groups pulling each other in; support 4-10 players, drop-in join and characters that travel between worlds.
- Streamer-friendly means readable from a distance: big silhouettes, legible danger, jump-scare reactions (Subnautica), chaos with friends (Schedule I police chases).
- Make creations exportable and showable: Factorio blueprint strings, Satisfactory factory screenshots, Minecraft builds and servers. Builders market the game for you.
- Obscure-but-guessable systems create wiki and guide culture (Minecraft recipes, Schedule I mixing recipes, DST). Knowledge becomes social currency - but leave enough unsolved that guides do not kill discovery at launch.
- Store page: lead with the screenshot moment (Valheim sailing into a storm at sunset, a sprawling Satisfactory factory) and the one-line hook, not a feature list.

## 흔한 실패
- Obscure start with no rail: Minecraft, DST, Factorio and Terraria all report new players quitting before they understand what to do. Hard is fine; lost is not. Give one diegetic next goal at all times.
- Chores as punishment: hunger, thirst, repair bills and spoilage that only take things away. Valheim's success came from cutting starvation damage; reward upkeep instead.
- Meter pile-up: Don't Starve Together stacks hunger, health, sanity, temperature and wetness, and its new players often quit before understanding them. Introduce one meter per milestone and show what each one changes when it drops.
- Public-server griefing: Don't Starve Together bases get burned and looted by strangers. Give hosts permissions, protected storage or private worlds before opening public servers.
- Tedium before automation: Schedule I's repetitive deliveries and walking before workers unlock; Satisfactory's late chains. The manual phase must be short and tactile.
- Long uneventful journeys and material grinds in the late game (Valheim sailing, Subnautica final builds). Restricted logistics only work if the route has incidents.
- Threat that punishes the core fantasy: biters annoying pure builders (Factorio), Hardmode spread damaging builds (Terraria). Offer a peaceful or tunable mode.
- Worker and pathing AI bugs break automation fantasies instantly (Palworld, Schedule I). Budget engineering time for worker AI before content.
- Unfair-feeling wipes after hours of play (RimWorld storyteller swings, Valheim solo death penalty). Telegraph disasters and cap loss to something recoverable.
- Inventory and storage friction (DST, Subnautica) silently eats session time; it is the most common quality-of-life complaint across the category.
- Viral launch, then a hollow endgame or slow updates: Palworld engagement fell sharply after its spike and Valheim's long gaps between biomes frustrated players. Each update should send existing worlds somewhere new (a biome, tier or boss), because friend groups return for a fresh destination, not a patch list.
- Combat bolted on as an afterthought (Satisfactory creatures, Minecraft combat) - either make it good or make it avoidable.

## 아직 덜 파인 차별화 아이디어
- Extraction survival on your own map: graft extract-or-lose-it and noise-attracts-threat onto a Minecraft-style world. Each night the base is safe, but ore only counts once carried home, and digging is loud. Turns every mining trip into Lethal Company-style tension without a separate dungeon.
- Proximity-voice colony: combine proximity-voice-as-mechanic with shared-fragile-base and friend-squad-roles. One player must stay at the fire to keep it lit, and teammates out of earshot can only coordinate by returning. Co-op survival where communication itself is a scarce resource.
- Storyteller-run factory: put ai-storyteller-director over a Factorio-style automation loop instead of flat pollution waves. Crises (power blackouts, a worker strike, a supply shock) arrive in dramatic arcs, so megabase stories get retold like RimWorld colony collapses.
- Workforce with feelings: graft mood-ledger-thoughts and care-builds-attachment onto collectibles-as-workforce. Palworld-style workers whose visible thoughts ('carried ore in the rain -3') make base layout a care puzzle, with a softer, cozy framing that avoids the dark-labour backlash.
- Spatial backpack expeditions: use spatial-inventory-as-build plus logistics-restriction-creates-journeys. What fits in your pack is your loadout and your haul, so packing for a Valheim-style trip is a Tetris decision and greed on the way home has physical cost. It also turns the category's most hated chore, inventory, into the game.
- Small finite survival with a daily seed: combine shared-daily-seed with small-dense-world and finite-idle-with-ending. A 20-minute survival run on a hand-made island that everyone plays with the same seed each day, scored by days survived. A tiny team can ship it, and it shares well as a single number.
- Legacy settlers: legacy-from-past-runs plus failure-is-content in a DST-style permadeath world. Your dead survivor's base ruins, ghost and journal appear in the next world, so wipes leave artefacts instead of only knowledge.
- Earned automation as tactile desk work: tactile-desk-ui plus micro-skill-inside-routine plus watch-the-machine-run. Schedule I's hands-on crafting moved to a single workbench screen where each automated machine replays your best manual run visibly, so automation is literally your own performance on loop.

## 디렉터 체크리스트
- [ ] Does the first craftable tool arrive within 3 minutes and make the core verb visibly faster?
- [ ] Is there a predictable, recurring threat (night, season, pollution, raid) that the player can see coming and prepare for?
- [ ] Does that threat ever damage something the player built, so building and defending are the same activity?
- [ ] Is every material tier gated by the previous tier's tool or boss, with the next tier visible before it is reachable?
- [ ] Are survival needs rewarded when met (buffs) rather than only punished when missed?
- [ ] Can the player always answer 'what should I do next?' from something diegetic - a landmark, a signal, a milestone, a greyed recipe?
- [ ] Does the player do each task by hand at least a few times before they can automate or delegate it, and is the automated output visibly piling up?
- [ ] Is deconstruction fully refunded and fast, so redesign is encouraged?
- [ ] Does death cost minutes, not hours, and teach one nameable rule?
- [ ] Can 2-10 friends drop into the same world, and do their roles naturally split?
- [ ] Can players export or show what they built (blueprint strings, seeds, server invites, factory screenshots), so builders market the game?
- [ ] Is there a planned midpoint transformation or ending so the late game is not just longer chains?

## 참고 게임
- [Minecraft (마인크래프트)](../games/minecraft.md) — Every single thing in the world, terrain included, is the same editable unit (a block you can mine and re-place), so the whole planet is both resource and building material at once.
- [Terraria (테라리아)](../games/terraria.md) — Sandbox building fused with a dense, deliberately ordered boss ladder - killing the Wall of Flesh literally transforms the world into Hardmode, re-seeding new ores and enemies into the map you already know.
- [Factorio (팩토리오)](../games/factorio.md) — The game is about automating yourself out of the game - every hand-crafted item is an invitation to build a machine that makes it forever, and the factory itself is the player's evolving solution to a giant logistics puzzle.
- [Valheim (발헤임)](../games/valheim.md) — Survival needs are framed entirely as rewards - food raises max health and stamina, a warm furnished home grants the Rested buff - so the "survival" chores feel like preparation for adventure rather than upkeep.
- [RimWorld (림월드)](../games/rimworld.md) — An AI Storyteller (Cassandra, Phoebe, Randy) paces incidents like a dramatist rather than a difficulty curve, and the game is designed backwards from the stories players will tell.
- [Subnautica (서브노티카)](../games/subnautica.md) — Combat is deliberately absent; the player cannot kill the big predators, so fear of the deep (thalassophobia) and avoidance become the core tension and exploration is the only way forward.
- [Don't Starve Together (돈 스타브 투게더)](../games/dont-starve-together.md) — Sanity as a survival resource - when it drops, the world visibly warps and shadow creatures become real and can attack, so mental state is a mechanic with its own monsters.
- [Satisfactory (새티스팩토리)](../games/satisfactory.md) — Factory automation experienced from ground level in first person - you physically walk, jetpack and drive through your own sprawling 3D factory, making scale awe-inspiring instead of abstract.
- [Palworld (팰월드)](../games/palworld.md) — Collected creatures are labour - every Pal has work skills (kindling, watering, mining, transporting) and toils in your base, so collecting directly powers the crafting economy.
- [Schedule I (스케줄 1)](../games/schedule-i.md) — Every production step is a hands-on physical minigame (watering, trimming, packaging, mixing by dragging ingredients) that you later delegate to hired workers, so you personally feel the labour before you automate it.
