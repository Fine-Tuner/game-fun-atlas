# 전략·전술·디펜스 플레이북 (Strategy, Tactics and Defense)

## 플레이어가 이 장르에 오는 이유
Players come to feel clever under pressure: to look at a situation that is visibly getting worse (a Vek aimed at a building, balloons heading for the exit, a rebel fleet one jump behind, a generator running out of coal, a station about to overcrowd) and find the move that defuses it. The hits make the threat readable before it lands, so every loss reads as "I could have seen that" and every save reads as "I saw it". On top of that sits the fantasy of command - the captain diverting power to shields, the monarch dropping coins to hire archers, the steward signing a law - where the player decides and semi-autonomous things execute. Sessions are short and self-contained (a 20-40 minute Into the Breach timeline, a 15-minute Mini Metro city, a 2-hour Against the Storm settlement), each ending in a clear win or a collapse the player can retell, and the next run reshuffles the tools so the same mind gets a new problem.

## 코어 루프 원형
### Telegraphed puzzle-battle run
Turn-based or pausable combat where you can afford perfect or near-perfect information and want short, retellable runs. Best for small teams: one screen per battle, a small unit count, and depth from tool interactions rather than content volume.

30 seconds: read every enemy's declared target and order, then move/push/block so threats cancel each other → Session: survive a fixed 4-5 turn battle with a bonus objective, pick the next node on a map that trades safety for reward, spend on upgrades → Long-term: a 20-40 minute run ends in win or loss; one survivor or meta currency carries over and unlocks new squads/ships with different toolkits  
예: Into the Breach (인투 더 브리치), FTL: Faster Than Light (FTL), Darkest Dungeon (다키스트 던전)

### Build-then-test defense waves
When the core pleasure is preparation paying off and you want a broad audience. The calm build phase carries all decisions; the wave phase is watched and judged. Works on mobile and with one hand; scales well with live updates of new units and maps.

30 seconds: collect the visible currency (sun, pop cash, coins) and place or upgrade one defender against the incoming wave → Session: survive a wave ladder (20-100 rounds or a night) where new enemy properties demand a different counter; buy and rearrange between waves → Long-term: unlock a new plant/tower/hero after nearly every level, climb a mode and medal grid, take on events and co-op  
예: Plants vs. Zombies (식물 대 좀비), Bloons TD 6 (블룬스 TD 6), Kingdom Two Crowns (킹덤 투 크라운), Backpack Battles (백팩 배틀)

### Finite settlement under a clock
When you want city-builder or management depth without the boring solved late game. Give the sandbox a finish line and a personified clock; deny the full toolset so each run is improvised.

30 seconds: assign workers or place a building to fix the most visible bottleneck (cold, hunger, overcrowding, a species' need) → Session: race a goal bar against a doom bar through seasons, storms or weekly upgrades; take 1-of-few blueprints or sign a law to solve a crisis at a cost → Long-term: the settlement ends (win, exile, overcrowding) after 15 minutes to 2 hours; meta upgrades, higher difficulty levels and new maps/biomes reopen the loop  
예: Against the Storm (어게인스트 더 스톰), Frostpunk (프로스트펑크), Mini Metro (미니 메트로)

### Systems captain under cascading failure
When the fantasy is leading a fragile machine or group rather than piloting a hero. Requires pause or turn structure so non-twitch players can handle chaos as a series of decisions.

30 seconds: pause, drag power bars or reassign crew to the room that is on fire, breached or boarded → Session: jump beacon to beacon ahead of an advancing threat, resolve text events whose best options depend on your build, shop and upgrade → Long-term: eight sectors to a multi-phase boss; ship layouts and crew species unlock through quests  
예: FTL: Faster Than Light (FTL), Darkest Dungeon (다키스트 던전), Kingdom Two Crowns (킹덤 투 크라운)

## 필수 패턴 (기본기)
- [적 의도 공개](../patterns/telegraphed-intent.md)
- [욕심과 안전 사이](../patterns/greed-vs-tempo.md)
- [3지선다 선택](../patterns/pick-one-of-few.md)
- [특정 대응이 필요한 적 속성](../patterns/counter-property-enemies.md)
- [단계형 난이도 사다리](../patterns/incremental-difficulty-ladder.md)
- [보이지 않는 튜토리얼](../patterns/invisible-tutorial.md)
- [한 판 더 (게임 오버 훅)](../patterns/one-more-run.md)
- [행동마다 다가오는 파멸](../patterns/advancing-doom-front.md)
- [한 번뿐인 안전망](../patterns/single-undo-per-encounter.md)
- [런 사이 영구 해금](../patterns/meta-unlocks.md)

## 시그니처 패턴 (차별화 후보)
- [피해보다 밀어내기](../patterns/displacement-over-damage.md)
- [내 유닛보다 지켜야 할 것](../patterns/protect-the-bystanders.md)
- [동력 배분](../patterns/power-budget-allocation.md)
- [조종 말고 지휘](../patterns/command-not-control.md)
- [도덕적 대가가 있는 법과 선택](../patterns/irreversible-moral-tradeoffs.md)
- [마음이 흔들리는 유닛](../patterns/mood-ledger-thoughts.md)
- [가방 배치가 곧 빌드](../patterns/spatial-inventory-as-build.md)
- [동작 하나로 하는 게임](../patterns/one-verb-interface.md)
- [부족한 연결 수단](../patterns/scarce-connectors.md)
- [화면이 곧 해금](../patterns/interface-as-progression.md)
- [죽음이 이야기를 진행시킨다](../patterns/death-advances-story.md)
- [갈래 수가 제한된 강화 경로](../patterns/capped-branch-upgrades.md)
- [기한이 있는 약속](../patterns/deadline-promises.md)

## 잘 맞는 조합
- [적 의도 공개](../patterns/telegraphed-intent.md) + [피해보다 밀어내기](../patterns/displacement-over-damage.md) + [내 유닛보다 지켜야 할 것](../patterns/protect-the-bystanders.md): Into the Breach's engine. Visible targets make the board a puzzle, push/pull tools make the enemy's own attacks the solution, and putting health on buildings instead of mechs makes players body-block and sacrifice units. Each piece alone is ordinary; together every turn has an "aha".
- [행동마다 다가오는 파멸](../patterns/advancing-doom-front.md) + [경로 선택 지도](../patterns/route-choice-map.md) + [욕심과 안전 사이](../patterns/greed-vs-tempo.md): FTL's rebel fleet and Against the Storm's Impatience bar price every detour without a stopwatch. The branching map shows what each node offers, so the player feels the cost of one more beacon or one more dangerous glade as a choice they made, not a timer that beat them.
- [특정 대응이 필요한 적 속성](../patterns/counter-property-enemies.md) + [슬롯 예산 로드아웃](../patterns/slot-budget-loadout.md) + [적 의도 공개](../patterns/telegraphed-intent.md): Plants vs. Zombies shows the zombie roster before seed selection and Bloons announces camo and lead rounds. Previewing threats before a limited loadout turns composition into the main decision and makes hard counters feel fair instead of gotcha.
- [3지선다 선택](../patterns/pick-one-of-few.md) + [끝이 있는 방치형](../patterns/finite-idle-with-ending.md) + [단계형 난이도 사다리](../patterns/incremental-difficulty-ladder.md): Against the Storm drafts blueprints from a catalogue you never own, ends each settlement before it is solved, and adds Prestige levels one modifier at a time. Short runs let designers ship overpowered tools safely, and the ladder gives experts a reason to replay the same systems.
- [마음이 흔들리는 유닛](../patterns/mood-ledger-thoughts.md) + [소모되는 용병 명단](../patterns/expendable-roster.md) + [상황에 반응하는 대사와 표정](../patterns/reactive-dialogue-priority-queue.md): Darkest Dungeon's stress numbers, permadeath with a stagecoach of fresh recruits, and a narrator who reacts to crits turn random swings into stories. Units with moods generate drama; a cheap roster keeps losses painful but survivable.
- [동작 하나로 하는 게임](../patterns/one-verb-interface.md) + [조종 말고 지휘](../patterns/command-not-control.md) + [안전한 집과 위험한 바깥](../patterns/tension-calm-alternation.md): Kingdom Two Crowns runs a whole kingdom through dropping coins on markers; subjects act on their own and the night tests what the day funded. Low input, high consequence, and a readable build-then-test rhythm without menus.
- [한 번뿐인 안전망](../patterns/single-undo-per-encounter.md) + [적 의도 공개](../patterns/telegraphed-intent.md) + [죽음이 이야기를 진행시킨다](../patterns/death-advances-story.md): Into the Breach gives one Reset Turn per battle and Plants vs. Zombies one lawnmower per lane: with perfect information a single misclick would otherwise end a run unfairly, so one valve forgives the hand without forgiving the plan. When the timeline still falls, a pilot travels to the next one, so even a total loss continues the story.

## 첫 10분 설계
- Minute 0-1: one unit, one lane or one line, one enemy. Plants vs. Zombies opens with a single lane and one peashooter; Mini Metro with three stations. The first input produces visible movement within 10 seconds.
- Minute 1-3: show the threat before it acts. Into the Breach has a Vek target a building in the first mission so the player shoves it into another Vek's line; that single save is the moment the game clicks. Design the first fight so the clever move is the obvious one.
- Minute 2-4: make the economy a physical thing the player touches - click falling sun, watch pop cash tick up, drop a coin with a clink. Make the investment choice cheap early (PvZ halved Sunflower cost) so new players learn to build economy before defense.
- Minute 3-5: introduce the clock as a visible bar or front next to the goal (Reputation beside Impatience, rebel fleet on the sector map, overcrowding ring on a station). The player should know both how to win and what is coming before minute five.
- Minute 4-6: first pick-one-of-few choice or new toy. A seed packet after level 1, a weekly 1-of-2 upgrade in Mini Metro, a blueprint draft in Against the Storm - the player starts owning a plan.
- Minute 5-8: first counter-property surprise that the previous tool cannot answer (camo or lead balloons, a shielded zombie, a fire in a room). Preview it one beat earlier so the lesson is 'switch tools', not 'you lost'.
- Minute 6-10: first real crisis that can be survived with a sacrifice - a lawnmower lane save, the one Reset Turn, losing a mech that returns next battle, a first law that solves hunger at a moral cost. The player learns the rescue valves exist and that efficiency has a price.
- Teach with zero or near-zero text: tips only when the player errs, about eight words max, and a hover preview of every attack's result (push arrows, damage numbers). Kingdom proves wordless works but its opacity sends players to wikis, so keep at least a ghost guide.
- If a run can end in the first ten minutes, frame the loss in fiction and put the player back in play in seconds (Into the Breach's time-travel pilot, Kingdom's heir), with a line showing how far they got.

## 세션·리텐션
- Size runs to one sitting: 15 minutes (Mini Metro), 20-40 minutes (Into the Breach), about 2 hours (Against the Storm settlement). A finite run with a clear end is the retention unit; never let a run become a solved sandbox.
- Use a mode and difficulty ladder that adds one modifier per step (Bloons' Easy to CHIMPS medal grid, Against the Storm's Prestige 1-20, Into the Breach's Unfair) so the same content serves beginners and experts for hundreds of hours.
- Unlock new toolkits, not stat bonuses: squads with different weapons, ship layouts A/B/C, new species, new tower paths. Each unlock should change which plans are possible, so meta progress feeds curiosity rather than trivialising difficulty.
- Gate some unlocks behind stated achievement challenges that teach a playstyle (win with a squad, finish a ship quest), but avoid gating behind random events - FTL's devs admitted RNG-dependent ship quests frustrated players.
- Ship free updates of units, maps and modes for years: Bloons, Kingdom, FTL Advanced Edition and Into the Breach Advanced Edition all extended tails this way. Deterministic tactics exhaust fast; plan the second content drop before launch.
- Add daily challenges or rotating seeded scenarios (Bloons dailies, Mini Metro daily challenges) for a reason to open the game every day without an energy system.
- Let failure persist something: one surviving pilot, an heir with a decayed realm, meta currency, a recipe book of discovered combinations. Decay progress on loss instead of wiping it.
- Post-campaign, reveal more modes built from existing assets (PvZ Minigames, Puzzle, Survival, Zen Garden) so finishing the campaign opens a second game.

## 수익화
- Premium is the genre default and the source of its goodwill: FTL ($10), Into the Breach ($15), Mini Metro ($10), Kingdom ($20), Frostpunk and Darkest Dungeon ($25-30), all with no microtransactions.
- Paid expansions that add new mechanics or campaigns sell well on a premium base (Darkest Dungeon's Crimson Court, Frostpunk's The Last Autumn, Against the Storm's Keepers of the Stone, Kingdom's Norse Lands); keep a parallel stream of free updates so owners never feel nickel-and-dimed.
- Major free 'Advanced Edition' updates (FTL, Into the Breach) re-trigger press coverage and sales for the base game; treat them as marketing spend.
- Early Access with a cheap price works when the core loop is already fun and the plan is to add classes/biomes (Against the Storm two years, Backpack Battles at about $13).
- What backfired: Bloons TD 6's IAP on a paid app (double cash, powers, Monkey Money) is the genre's most cited complaint - convenience and power purchases on a premium game read as freemium. If you sell anything in-game, sell cosmetics (hero skins) only.
- Never sell difficulty bypasses, continues or rerolls in a tactics game: the entire promise is that wins are earned by reading the board. Selling power deletes the player promise.
- Mobile can stay premium: Mini Metro and Plants vs. Zombies sold well as paid mobile apps. Later PvZ entries moving to free-to-play are remembered as worse for it.

## 입소문·바이럴
- Design the save moment to read in a 5-second clip: a pushed Vek killing another Vek, a tier-5 or Paragon transformation, a generator overdriving before the Great Storm, an overstuffed backpack auto-fighting. Non-players should understand 'that was clever' or 'that was a disaster' without rules.
- Streamers love games where chat can back-seat the decision: telegraphed boards (Into the Breach), branching FTL events, Frostpunk laws ('sign child labour?') and Darkest Dungeon afflictions give chat something to argue about each minute.
- Moral dilemmas and cascading failures produce retellable stories ('I let the sick die to save coal', 'my crusader went abusive and killed the run'); give players a summary or epilogue screen that judges their choices so the story is screenshot-ready.
- A free demo before launch built Backpack Battles' momentum (18,000 concurrent demo players, strong in Germany and Japan); for tactics games, the first run is the best ad.
- Store page: one screenshot that shows the whole rule (a metro map, a lane grid with plants, an 8x8 board with attack arrows, a backpack grid). If the rule is not visible in one frame, the capsule will not convert.
- Co-op and creator tools extend reach: Bloons' 4-player co-op and map editor, Kingdom's split-screen co-op with coin throwing.
- Real-world familiarity sells: Mini Metro's real city maps (London, New York) let players share 'my Paris' and give each update a press hook.

## 흔한 실패
- Unreadable board: too many symbols, hidden resolution order or environmental effects without previews. Into the Breach still gets misread complaints after heavy clarity work; cut features that hurt readability, even good ones.
- Solved-once content: deterministic scenarios and scripted events (Frostpunk's main scenario, Into the Breach's maps) lose replay value once known. Budget for procedural variation, a modifier ladder or new toolkits.
- Dominant strategy collapse: shields plus beams in FTL, a few dominant setups in Bloons Endless and PvZ Survival, easiest Reputation sources in Against the Storm. Rotate encounter demands and use counter-property enemies so no single build answers everything.
- RNG that dooms a run before the player can act: FTL's early shop/event luck, Darkest Dungeon's crit chains and heart attacks (made optional after Early Access backlash), Backpack Battles' shop rolls. Give rerolls, pity, or a single undo; random rewards are fine, random unavoidable losses are not.
- Onboarding wall: Against the Storm's interlocking systems and Backpack Battles' item text overwhelm newcomers. Introduce one system per run or level, not all at once.
- Grind padding in the meta: Darkest Dungeon's repeat expeditions to level replacement heroes; recovery bookkeeping becomes chores. Keep downtime between runs short and meaningful.
- Agency removal that feels like punishment: afflictions acting on their own, villagers who cannot be directly commanded, irreversible laws without warning. Telegraph when control will be lost and why, and give a counter (destress, recall, undo in the sequel).
- Slog late game: Bloons round 100+ blimp spam and lag, Kingdom's long rides back after a bad night. Cap session length, add fast-forward and end the run before it becomes maintenance.
- Inevitable loss with no win state (Mini Metro normal mode) frustrates some players; offer a target score, medal or endless toggle so the session has a finish line.
- Opaque wordless design that only works with a wiki (Kingdom). Wordless is fine if every object answers the core verb visibly and a ghost guide covers the first island.

## 아직 덜 파인 차별화 아이디어
- Telegraphed defense lanes: graft Into the Breach's declared attacks onto Plants vs. Zombies lanes - each zombie shows which plant it will bite and when, and plants push zombies between lanes. Patterns: telegraphed-intent, displacement-over-damage, counter-property-enemies, slot-budget-loadout. Lane defense has never been a perfect-information puzzle.
- Backpack starship: FTL's room-and-power cutaway built as a Backpack Battles grid - rooms are shaped items, adjacency powers neighbours, and you fight async ghosts of other players' ships at the same sector. Patterns: spatial-inventory-as-build, power-budget-allocation, async-ghost-pvp, watch-the-machine-run.
- Your growth summons the siege: a Mini Metro-style network where every new connection raises noise that draws the night's attackers toward the busiest stations, so expansion and defense are one decision. Patterns: growth-generates-threat, scarce-connectors, tension-calm-alternation, free-revision.
- Laws on a lawn: a short tower-defense run where between waves you sign one irreversible doctrine (sacrifice a lane for double sun, conscript Sunflowers as walls) and an epilogue judges you. Patterns: irreversible-moral-tradeoffs, shop-between-waves, finite-idle-with-ending, sacrifice-economy.
- Legacy ghosts in the breach: when your squad's timeline falls, its final board state becomes an enemy squad or a defended city in other players' runs. Patterns: legacy-from-past-runs, async-ghost-pvp, telegraphed-intent, death-advances-story.
- Shared daily siege: one seeded Kingdom-style night per day, identical for everyone, scored by coins kept and walls standing, with a friend's score shown on the game-over screen. Patterns: shared-daily-seed, single-number-to-beat, one-verb-interface, one-more-run.
- Stressed towers: defenders with Darkest Dungeon-style moods - a tower that watched three balloons leak becomes Fearful and fires slower, one that gets a big multi-pop becomes Heroic; a reactive narrator calls it. Patterns: mood-ledger-thoughts, reactive-dialogue-priority-queue, counter-property-enemies, power-fantasy-escalation.
- Interest-bearing war chest: an auto-battler where unspent gold earns interest but the enemy's next-round composition is telegraphed, so saving vs. countering is a readable tempo decision. Patterns: interest-on-savings, telegraphed-intent, shop-between-waves, greed-vs-tempo.

## 디렉터 체크리스트
- [ ] Can a player see what every enemy will do next turn or wave (target, magnitude, order) before committing?
- [ ] Is there at least one tool that wins by redirecting or exploiting enemy behaviour rather than raw damage?
- [ ] Is the loss condition visible as a small, legible number or bar that drops in steps the player feels (7 grid points, not 500 HP)?
- [ ] Does every run end on its own (goal bar, final storm, boss, overcrowding) within one sitting, before the strategy is solved?
- [ ] Is there a visible advancing threat that prices exploration and greed without a hidden timer?
- [ ] Does the player draft from a pool they never fully own, so two runs demand different plans?
- [ ] Does each new enemy type require a specific counter that is previewed before the loadout or wave?
- [ ] Can a new player reach the first clever save within 3 minutes with no more than about eight words of tutorial text?
- [ ] Is there exactly one rescue valve per battle or lane (reset turn, lawnmower, retreat) so misclicks are recoverable once?
- [ ] Does the difficulty ladder add one named modifier per step, so experts have hundreds of hours of goals in the same content?
- [ ] Does unlocking new content add new toolkits or rules rather than flat stat boosts?
- [ ] Does one store screenshot show the whole rule (metro map, lane grid, 8x8 board with attack arrows, backpack grid)?

## 참고 게임
- [Into the Breach (인투 더 브리치)](../games/into-the-breach.md) — The enemy declares every attack and its exact target tile before you move, and your best tool is not damage but displacement - you win by redirecting their attacks onto each other, not by out-damaging them.
- [FTL: Faster Than Light (FTL)](../games/ftl-faster-than-light.md) — You command the ship as a set of rooms and systems from a cutaway view - combat is about which systems get power and which crew run where, so the Star Trek captain's "divert power to shields" fantasy is literally the core input.
- [Plants vs. Zombies (식물 대 좀비)](../games/plants-vs-zombies.md) — Tower defense rebuilt for people who never played strategy - a fixed grid of lanes, a visible economy unit (sun) you click to collect, and a new plant or twist nearly every level, all taught without a single tutorial screen.
- [Against the Storm (어게인스트 더 스톰)](../games/against-the-storm.md) — It takes away the city-builder's endless late game - every settlement ends when Reputation is full, and you never get the full building list, so the fun is improvising production chains from whatever blueprints the draft gives you.
- [Bloons TD 6 (블룬스 TD 6)](../games/bloons-td-6.md) — Depth through upgrade combinatorics instead of tower count - each tower's 3 paths x 5 tiers with one path to tier 5 and another to tier 2 make every tower a mini build puzzle, crowned by expensive tier-5 and Paragon spikes.
- [Frostpunk (프로스트펑크)](../games/frostpunk.md) — Laws in a Book of Laws are irreversible moral trade-offs (child labour, sawdust in food, militias) presented as practical fixes, so players slide step by step into authoritarianism and only notice afterwards.
- [Darkest Dungeon (다키스트 던전)](../games/darkest-dungeon.md) — Your heroes' willingness to fight is a separate stat from their ability to fight - the Stress and Affliction system makes party members act on their own when broken, so you lead fragile people, not obedient units.
- [Mini Metro (미니 메트로)](../games/mini-metro.md) — The game is a living transit diagram - the interface, the art and the rules are the same thing (a Beck-style metro map), and you can rip up and redraw any line at any moment while the trains keep running.
- [Kingdom Two Crowns (킹덤 투 크라운)](../games/kingdom-two-crowns.md) — The entire economy and interface is one physical coin pouch and one "drop coin" button on a 1D strip of land - no menus, no numbers, no text tutorial - so strategy is learned purely by experimenting with where you drop gold.
- [Backpack Battles (백팩 배틀)](../games/backpack-battles.md) — Spatial inventory Tetris is the build system - item shape, placement and adjacency (stars and recipes) decide combat power, so organising a backpack becomes the deck-building.
