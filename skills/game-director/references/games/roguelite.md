# 로그라이트·런 기반 게임 분석 (12개)

## balatro
**Balatro (발라트로)** · 2024 · LocalThunk · roguelite, deckbuilder, card-game, score-attack
**고유 훅:** Uses poker hands everyone already knows as the input, then hands the player a multiplicative scoring formula (chips x mult) plus 150 rule-bending Jokers, so the real game is building a score machine that eventually breaks the numbers.
A solo-made poker roguelike where you play familiar poker hands to beat escalating score targets, and Jokers turn the chips x mult formula into exponential, game-breaking combo engines.

**첫 5~10분:** Within seconds you are dealt 8 cards and asked to play a poker hand against a visible chip target (Small Blind 300). The rules are already in your head because they are poker. After the first blind a shop offers Jokers; buying one and watching it add red +Mult numbers with rising clinks on the next hand is the 'aha'. By the first Boss Blind (a rule twist such as 'all Hearts are debuffed') the player already understands the whole loop and wants to see what the next Joker does.

**코어 루프:** Draw 8 cards; choose up to 5 to play as a poker hand or discard (limited hands and discards per blind) → Watch the scoring sequence add chips and mult card by card, Joker by Joker, against the blind's target → Beat Small Blind, Big Blind (or skip them for a Tag) and the rule-changing Boss Blind of each ante → Spend money (with interest on savings) in the shop on Jokers, Planet, Tarot and Spectral cards, booster packs and vouchers → Reshape the deck (destroy, copy, enhance cards) and level up the hand type you are committed to → Clear ante 8 to win, then push endless antes or replay on higher Stakes with other decks; unlock Jokers and decks

**재미 요소**
- **[감각] Scoring is resolved as a visible, sequential animation. Each card pops blue chip values, each Joker triggers in slot order with red +Mult or xMult, the counter ticks up with escalating pitch, and big totals set the score display on fire. The score is not previewed before you commit the hand.**  
  The hidden preview turns every played hand into a small suspense reveal. The player has built a 'Rube Goldberg machine' and now gets to watch it run, with rising audio and fire as tension-release. The developer explicitly chose this suspense over a calculator-like preview.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/sensation.md#juicy-core-verb), [콤보가 한 단계씩 터지는 연출](../patterns/sensation.md#watch-the-machine-run)
- **[표현] Score = chips x mult. Jokers (5 slots by default) add flat chips, add +Mult, or multiply xMult, and many react to conditions (suit, hand type, discards, money, card position). Slot order matters because xMult applied after +Mult is far stronger.**  
  Additive bonuses are forgettable; multiplicative stacking creates 'what if' spikes where one new Joker doubles or squares the output. Players feel like inventors finding an engine, and each run's engine (flush build, high-card build, Steel King build) becomes a personal identity.  
  패턴: [숨은 조합 발견](../patterns/discovery.md#hidden-combo-discovery), [파워 판타지 상승 곡선](../patterns/fantasy.md#power-fantasy-escalation), [곱셈 점수 엔진](../patterns/expression.md#multiplicative-scoring-engine)
- **[도전] Poker hand vocabulary (blinds, antes, chips, discards) is reused as onboarding, even though rules differ (based on the Asian game Big Two). A run is 8 antes of three blinds each, with targets that climb steeply and a Boss Blind that disables a strategy.**  
  Familiarity removes the learning wall that most deckbuilders have (no new keywords or HP/mana to learn), so the first decision is instant. Exponential targets then force players to grow their engine faster than the targets, a clear and constant pressure.  
  패턴: [이미 아는 규칙 빌려 오기](../patterns/challenge.md#familiar-ruleset-as-onboarding), [곱셈 점수 엔진](../patterns/expression.md#multiplicative-scoring-engine)
- **[도전] Economy layer. Money earned per blind plus $1 interest per $5 held (capped), unused hands pay out, rerolls cost increasing money, and skipping a blind trades a fight's money for a Tag (free pack, double next Tag, etc.).**  
  Saving vs. spending is a constant, legible temptation (classic auto-battler economy), so even the shop is a decision with tension. Skipping blinds is a push-your-luck bet that experts love.  
  패턴: [저축 이자](../patterns/challenge.md#interest-on-savings), [3지선다 선택](../patterns/expression.md#pick-one-of-few)
- **[발견] Around 150 Jokers, plus Tarot/Planet/Spectral consumables, card enhancements, editions and seals, unlocked over time and recorded in a collection; rare Legendary Jokers only come from a Spectral card.**  
  A huge, partly hidden pool means early runs keep revealing new rules; the collection grid shows blanks to fill, feeding a long tail of 'one more run' to see a combo or unlock a deck.  
  패턴: [수집 체크리스트](../patterns/discovery.md#collection-checklist), [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [한 판 더 (게임 오버 훅)](../patterns/submission.md#one-more-run)
- **[몰입·휴식] Turn-based, untimed play with a lo-fi CRT look and a looping chill soundtrack; a run takes roughly 30-60 minutes and can be paused at any decision.**  
  Low pressure and no reflex demands make it a 'solitaire with modern bells and whistles' that fits commutes and second screens, which helped the mobile release sell about half of the 5 million copies.  
  패턴: [한 판 더 (게임 오버 훅)](../patterns/submission.md#one-more-run)

**수익 모델:** Premium one-time purchase (~$15) with free content updates and crossover Joker packs; mobile is premium or Apple Arcade, no microtransactions.

**따라 하면 안 되는 점**
- Score is hidden but calculable, so strategy-minded players resort to spreadsheets and calculators; the suspense design frustrates optimizers.
- Gambling imagery led PEGI to briefly rate it 18+ and delist it in some regions before it was reclassified 12+.
- Late-game and higher Stakes lean heavily on finding specific xMult Jokers; runs can feel decided by shop luck.
- Endless mode eventually overflows into NaN scores, showing that the economy of numbers has no long-term ceiling.

**교훈**
- Borrow a ruleset players already know as onboarding and spend novelty on what you layer on top of it.
- Multiplicative stacking (x on top of +) creates memorable spikes; additive bonuses alone rarely do.
- Sequence the payoff visibly, one contributor at a time, with rising audio; let players watch their machine work.
- Hiding exact outcomes buys suspense but costs optimizers; decide consciously who you design for.
- A tiny team can win with deep systems and minimal art if feedback is crisp and readable.

<sub>근거 4건 확인됨 · status: draft</sub>

---

## ball-x-pit
**Ball x Pit (볼 x 핏)** · 2025 · Kenny Sun · roguelite, brick-breaker, bullet-heaven, base-building
**고유 훅:** Breakout-style ricochet physics as the attack verb, with ball fusion (combine two balls into a new one) during runs and a base-building layer whose buildings automate play, so 'the more you play, the less you play'.
A brick-breaker meets survivors-like where you fire ricocheting balls at descending enemy hordes, fuse balls into new types mid-run, and between runs rebuild a city whose buildings gradually automate the game into an idle loop.

**첫 5~10분:** You aim and fire a ball upward into a pit where enemies march down like bricks; it ricochets between walls and foes, hitting many times per throw. Level-ups add new ball types (fire, poison, bleed) and you soon see two maxed balls fuse into something new. After a run you return to New Ballbylon and place buildings, harvesting resources by bouncing balls around the base. The two layers (action and city) are both shown within the first session.

**코어 루프:** Aim and fire balls into the pit; they ricochet off walls and enemies while you move to dodge → Collect XP and level up; pick new balls or passives from random offers → Fuse or evolve balls into new types for stronger effects → Defeat the region boss or die; return to New Ballbylon → Harvest resources by bouncing balls across the base and construct buildings (70+) that grant bonuses, characters and automation → Unlock new characters with unique firing rules and new regions; repeat

**재미 요소**
- **[감각] Each ball bounces off walls and enemies many times per throw, so one shot produces a cascade of hits; area-of-effect ball types (burn, poison, explosion) chain across the horde.**  
  Physics-driven chains create a 'one input, many hits' cascade with satisfying, unpredictable rhythm, a fresh feel for the auto-attack genre.  
  패턴: [적은 조작, 큰 결과](../patterns/submission.md#low-input-high-output), [손맛 나는 핵심 동작과 피드백](../patterns/sensation.md#juicy-core-verb)
- **[발견] 60+ randomized balls can be equipped and combined via Ball Fusion into hundreds of outcomes.**  
  Fusion is a recipe hunt like Vampire Survivors evolutions; uncovering a new combination is a curiosity reward and drives experimentation.  
  패턴: [숨은 조합 발견](../patterns/discovery.md#hidden-combo-discovery), [3지선다 선택](../patterns/expression.md#pick-one-of-few)
- **[몰입·휴식] Base-building layer with 70+ buildings that grant bonuses and can automate resource gathering; some characters even pick upgrades for you (the Cogitator). Designer intent is to start as one game and slowly become an idle game.**  
  Stat growth and automation give a constant sense of progress even when skill plateaus; the designer frames it as pretending you get better by getting better stats, which appeals to incremental-game satisfaction.  
  패턴: [손으로 하다 자동화로](../patterns/submission.md#earned-automation), [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks)
- **[표현] Recruitable characters each change the firing rule (e.g. the Flagellant's balls must bounce off his body before re-firing; the Cogitator auto-picks upgrades); later updates add more.**  
  Rule-changing characters make the same pool of balls feel new and give players a playstyle identity.  
  패턴: [캐릭터마다 다른 규칙](../patterns/expression.md#character-as-ruleset)
- **[도전] Positioning and aim still matter (angle shots, dodge attacks), but the skill curve plateaus early by design; progress is driven by unlocks and stats across regions with unique hazards and bosses.**  
  Low skill ceiling keeps it relaxing and accessible while meta-progress maintains a clear sense of advancing.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [한 판 더 (게임 오버 훅)](../patterns/submission.md#one-more-run)

**수익 모델:** Premium (~$15) published by Devolver Digital, with free content updates planned.

**따라 하면 안 되는 점**
- Some critics feel wins are mostly predetermined by an invisible stat progression curve, leaving them feeling manipulated.
- Skill ceiling is low; outcomes depend more on unlocks than on play.
- The idle/automation drift can make the action feel optional.

**교훈**
- A familiar physics toy (Breakout ricochet) can freshen a crowded genre's attack verb.
- Fusion recipes give an auto-combat game a discovery layer at low content cost.
- Be deliberate about how much progress comes from stats versus skill; players notice when it is all stats.
- A meta-layer that gradually automates play can reward long-term players, but may hollow out the core.

<sub>근거 6건 확인됨 · status: draft</sub>

---

## brotato
**Brotato (브로테이토)** · 2022 · Blobfish · roguelite, arena-shooter, bullet-heaven, auto-shooter
**고유 훅:** Survivors-like action fused with an auto-battler shop. Each wave (20-90 s) ends in a shop with rerolls and locks, and materials double as XP and money, so build-crafting happens in calm, deliberate pauses rather than mid-action.
A $5 survivors-like that chops the run into 20 short arena waves with an auto-chess style shop between each, so a potato wielding up to six auto-firing weapons becomes a stat-stacking build puzzle in under 30 minutes.

**첫 5~10분:** Pick a potato character (each with a twist like 'Lucky' or 'One Armed'), and wave 1 lasts only 20 seconds. Weapons fire automatically while you move. Green materials drop from aliens; the wave ends and a shop with four items appears, plus a level-up choosing 1 of 4 stat upgrades. By wave 5 you are reading numbers like '+3 Speed, -2 Armor' and planning a build. Short waves make the first 10 minutes dense with decisions.

**코어 루프:** Move to kite enemies while up to six weapons auto-attack in a single arena wave of 20-90 seconds → Collect materials (money + XP) from enemies and trees; leftover materials go to the bag for next wave → Level up and pick 1 of 4 stat upgrades → Shop between waves; buy weapons and items, combine duplicate weapons into higher tiers, reroll (rising cost), lock items → Survive 20 waves and the final boss; climb Danger levels 0-5 per character → Unlock new characters, weapons and items via character-specific challenges

**재미 요소**
- **[표현] Between every wave, a shop of four random weapons/items (tiered by rarity) with locking and increasingly expensive rerolls; weapons of the same type combine into higher tiers; items trade stats (e.g. +damage, -speed).**  
  The shop gives an auto-chess style planning rhythm: calm pauses to think after intense waves. Players feel clever composing a build, and the lock/reroll controls give agency over luck.  
  패턴: [3지선다 선택](../patterns/expression.md#pick-one-of-few), [웨이브 사이 상점](../patterns/expression.md#shop-between-waves), [중복 합쳐 등급 올리기](../patterns/challenge.md#duplicate-merge-ladder)
- **[도전] Waves start at 20 seconds and grow to 60-90 s; a boss at wave 20; if you are overpowered the wave ends soon, if underpowered you die quickly and restart.**  
  Short bursts keep the player in flow; the difficulty self-corrects through brevity, and deaths cost little time, feeding one more run.  
  패턴: [한 판 더 (게임 오버 훅)](../patterns/submission.md#one-more-run), [웨이브 사이 상점](../patterns/expression.md#shop-between-waves)
- **[표현] 40+ characters (later 50+) each with hard rules (e.g. one with 12 weapon slots but weaker per-weapon damage, engineering-focused turret builds, melee-only) that redefine which shop items are good.**  
  Constraints act as pre-baked strategies, giving each run a fresh puzzle and a reason to try every character on every Danger level.  
  패턴: [캐릭터마다 다른 규칙](../patterns/expression.md#character-as-ruleset)
- **[몰입·휴식] Weapons aim and fire automatically by default (manual aim optional); visible stats are simple numbers; only movement is required in the arena.**  
  Low input load and easy-to-hold-in-head choices create a compulsive, absorbing flow state; the shallowness is a feature for quick sessions.  
  패턴: [적은 조작, 큰 결과](../patterns/submission.md#low-input-high-output)
- **[판타지] Stacking the right items 'breaks' the simulation: a build can melt the wave-20 boss almost instantly with dozens of projectiles or turrets.**  
  Breaking the game feels like an earned discovery, and the escalation from fragile potato to screen-clearer is the payoff.  
  패턴: [파워 판타지 상승 곡선](../patterns/fantasy.md#power-fantasy-escalation), [숨은 조합 발견](../patterns/discovery.md#hidden-combo-discovery)

**수익 모델:** Very low-priced premium game ($5) with paid DLC expansions (Abyssal Terrors, Primal Dread); mobile versions also exist.

**따라 하면 안 되는 점**
- Single arena and limited enemy variety make runs look alike.
- Late waves can hinge on shop luck; heavy rerolling can still miss key items.
- Shallow by design; no story or deep meta-progression.
- Compulsive enough that some players feel uneasy about the time it consumes.

**교훈**
- Separate building from action; deliberate shop pauses deepen strategy without adding control complexity.
- Very short waves self-correct difficulty and keep players in flow.
- Use characters as rule constraints to multiply replay value from the same item pool.
- A single-developer game can win with a tight loop and a demo during Steam festivals.

<sub>근거 8건 확인됨 · status: draft</sub>

---

## dead-cells
**Dead Cells (데드 셀)** · 2017 · Motion Twin · roguelite, metroidvania, action-platformer
**고유 훅:** Metroidvania progression inside a roguelite—permanent movement runes (vine, teleport, ground smash) unlock new branching paths through randomly assembled biomes, so each run gets longer and wider instead of just stronger.
A 'roguevania' that fuses permadeath runs with Metroidvania ability gates and tight, forgiving 2D combat, where cells banked between biomes buy permanent unlocks and runes permanently open new routes.

**첫 5~10분:** A blob of cells slithers into a corpse and you are fighting in the Prisoners' Quarters within seconds. Movement feels instantly good (forgiving ledge grabs, roll through enemies, fast attacks), weapon drops appear in the first rooms, and enemies have readable wind-ups. The first death sends you back to the start, but the cells you banked at the Collector already unlock a health flask upgrade or new weapon blueprints, so the restart feels like progress.

**코어 루프:** Fight and platform through a hand-built-chunk, procedurally stitched biome with two weapons and two skills → Collect gold, scrolls of power (scaling Brutality, Tactics or Survival), new gear and blueprints → Survive to the biome exit to bank cells and blueprints with the Collector; die before and they are lost → Pick the next biome from branching exits, some requiring runes or Boss Cells → Defeat bosses; on death, spend banked cells on permanent unlocks and restart → Gain runes that open new routes and raise Boss Cell difficulty for new content

**재미 요소**
- **[감각] Forgiving controls by design. Jumps and landings near ledges tolerate pixel-level misses, attacks allow free direction change and auto-aim, and rolling passes through enemies. The team locked control feel before designing enemies.**  
  Deaths come from enemies and level design, never from fighting the controls, so failure reads as fair and the moment-to-moment flow feels fluid and powerful.  
  패턴: [너그러운 입력 판정](../patterns/challenge.md#forgiving-input)
- **[도전] Cells dropped by enemies can only be banked at the end of a biome; dying first loses them. Blueprints must also be carried out of the level.**  
  Carrying unbanked rewards creates loss aversion and rising tension in each biome, then a release at the exit door; every stretch of level has stakes.  
  패턴: [들고 돌아와야 내 것](../patterns/challenge.md#extract-or-lose-it)
- **[발견] Runes, each requiring the previous one, grant new traversal (vine, teleport, ram, spider) and open alternate biome branches; progression stays mostly one-directional with branching routes.**  
  Permanent ability unlocks give the Metroidvania 'now I can go there' payoff across runs, so knowledge plus abilities expand the world rather than only adding stats.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [경로 선택 지도](../patterns/challenge.md#route-choice-map)
- **[표현] About 50+ weapons with distinct animations; scrolls raise one of three color-coded stats (Brutality red, Tactics purple, Survival green) and gear scales with its colors, pushing each run toward a build identity.**  
  Fewer but more impactful items make each run feel different while three colors keep decisions readable mid-action.  
  패턴: [3지선다 선택](../patterns/expression.md#pick-one-of-few), [테마가 있는 힘의 출처](../patterns/expression.md#themed-power-sources)
- **[도전] Level generation is about 50/50 random and hand-curated, stitching hand-designed room chunks; enemy placement was reworked to avoid unwinnable combinations. Boss Cells (0-5) add stacking difficulty and new content.**  
  Variety without unfairness keeps runs fresh while preserving trust; Boss Cells provide a long, clear mastery ladder.  
  패턴: [단계형 난이도 사다리](../patterns/challenge.md#incremental-difficulty-ladder), [손으로 만든 조각 무작위 조립](../patterns/discovery.md#random-section-assembly)
- **[교류] Early access from May 2017 launched with polished core combat and about half the content; the designer estimated 40-50% of final features came from community feedback; 35 free updates followed launch.**  
  Players watched their requests appear, building loyalty and repeated return spikes with each update.

**수익 모델:** Premium one-time purchase with free updates and paid DLC biomes; mobile is premium.

**따라 하면 안 되는 점**
- Early biomes become repetitive after dozens of runs before new runes unlock.
- Boss Cell difficulty spikes are steep and some unlocks require long grinds of cells.
- Some players find random weapon drops can leave a run without a viable build.

**교훈**
- Polish the parts that are not the challenge; forgiving inputs make hard games feel fair.
- Make rewards bankable only at checkpoints to create tension within a level.
- Let meta-progression unlock new routes and abilities, not just numbers.
- Combine hand-made chunks with random stitching for variety without unfair layouts.

<sub>근거 7건 확인됨 · status: draft</sub>

---

## hades
**Hades (하데스)** · 2018 · Supergiant Games · roguelite, action, hack-and-slash, narrative
**고유 훅:** Death is the story's delivery mechanism. Thousands of reactive, voiced lines are served by context (who killed you, what you carried, how far you got), so dying is something players look forward to instead of dread.
A narrative roguelite where every death sends Zagreus home to a hub full of voiced characters who react to that exact run, so failure advances the story while god-themed Boons make each escape attempt a new build.

**첫 5~10분:** The opening run drops you straight into fast, readable combat with a sword; within a few rooms a god appears in a flash of colour and voice, offering a choice of 3 Boons that visibly change your attacks. You will probably die in Tartarus, and instead of a game-over screen you walk back into the House of Hades where your father mocks you, Hypnos comments on how you died, and new NPCs offer conversations and upgrades. The first death already feels like a reward.

**코어 루프:** Fight through a room of enemies with attack, special, cast and dash → Pick the next door by the reward symbol shown on it (Boon, Darkness, gems, coin, Daedalus Hammer, Centaur Heart) → Choose 1 of 3 Boons from an Olympian, combining with earlier picks (and Duo Boons from two gods) → Beat the biome boss and push deeper through Tartarus, Asphodel, Elysium and the Temple of Styx → Die (or escape) and return to the House of Hades; talk, give Nectar, advance subplots → Spend Darkness, Keys, Gems and Nectar on the Mirror of Night, weapons, keepsakes and house renovations → After first escape, raise Heat via the Pact of Punishment for harder runs and bounty rewards

**재미 요소**
- **[서사] On every death the player returns to the hub, where characters deliver new lines selected by priority and conditions (cause of death, boss reached, weapon used, story flags). About ten hours of voiced dialogue across many event chains; Nectar and Ambrosia gifts unlock relationship scenes.**  
  It reframes loss: the player's time is never wasted because each failure pays out story. Feeling 'seen' by the game (specific, reactive lines) creates attachment and curiosity about the next conversation, a narrative variable reward.  
  패턴: [호감도 이벤트](../patterns/narrative.md#relationship-meter-events), [한 판 더 (게임 오버 훅)](../patterns/submission.md#one-more-run), [죽음이 이야기를 진행시킨다](../patterns/narrative.md#death-advances-story), [상황에 반응하는 대사와 표정](../patterns/narrative.md#reactive-dialogue-priority-queue)
- **[표현] Each Olympian god has a themed Boon set (Zeus chain lightning, Poseidon knockback, Aphrodite Weak) that slots into attack, special, cast, dash or call; Duo Boons require prerequisites from two gods; the door shows which god is next so builds can be steered.**  
  Gods are characters, so a build is also a cast of personalities; prerequisite Duo Boons create goals mid-run ('I need one more Ares pick'), and visible door rewards give agency over randomness.  
  패턴: [3지선다 선택](../patterns/expression.md#pick-one-of-few), [숨은 조합 발견](../patterns/discovery.md#hidden-combo-discovery), [경로 선택 지도](../patterns/challenge.md#route-choice-map), [테마가 있는 힘의 출처](../patterns/expression.md#themed-power-sources)
- **[감각] Fast isometric combat with an always-available dash, short hit-stop, bold telegraphs, a cast that lodges in enemies and must be picked back up, and six Infernal Arms each with four Aspects.**  
  Responsive, readable action makes the moment-to-moment loop satisfying on its own; dying feels like your fault, not the camera's. Weapon aspects give mastery depth without new content.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/sensation.md#juicy-core-verb)
- **[도전] Accessibility and expert tracks run in parallel. God Mode gives stacking damage resistance on each death (starting around 20%, rising toward a cap); the Pact of Punishment lets players add Heat modifiers one by one for weapon-specific bounties.**  
  Story-curious players can always reach the ending, so the narrative hook is never gated by skill, while experts self-select their difficulty à la carte, which keeps the same content fresh for hundreds of hours.  
  패턴: [단계형 난이도 사다리](../patterns/challenge.md#incremental-difficulty-ladder), [눈치 주지 않는 도움 옵션](../patterns/expression.md#visible-assist-options)
- **[발견] Persistent progression with several currencies: Darkness for Mirror of Night talents (each swappable with an alternate), Chthonic Keys for weapons, Gems for house renovations, Nectar for keepsakes that also guarantee a god's Boon.**  
  Every run yields something to spend, so losing still moves several meters; keepsakes double as build tools and as tokens of relationships.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [호감도 이벤트](../patterns/narrative.md#relationship-meter-events)
- **[판타지] You play the son of Hades trying to escape home, with Olympian relatives cheering you on; myth retold as a warm family drama with lavish portraits and full voice acting.**  
  The escape fantasy justifies repetition in-fiction (you are literally trying again), and a likeable, flawed family turns persistence into an emotional goal.  
  패턴: [죽음이 이야기를 진행시킨다](../patterns/narrative.md#death-advances-story)

**수익 모델:** Premium one-time purchase (~$25); no post-launch content or microtransactions, and Supergiant deliberately avoided daily-login style engagement systems.

**따라 하면 안 되는 점**
- Once the main story beats are exhausted, late-game runs at high Heat can feel like grinding the same four biomes.
- The hub economy has many currencies whose purposes are hard to track for new players.
- Bosses repeat with only light variation (Extreme Measures), so the fixed biome order becomes predictable.

**교훈**
- Make failure pay out something the player values (story, relationships), not only stats.
- React specifically to what just happened; context-aware lines make players feel seen and want to see more.
- Pair an accessibility track with an opt-in expert track so one content set serves both.
- Tie power sources to characters so build choices also carry emotional meaning.
- Use fiction to justify repetition rather than hiding it.

<sub>근거 6건 확인됨 · status: draft</sub>

---

## hades-ii
**Hades II (하데스 2)** · 2024 · Supergiant Games · roguelite, action, hack-and-slash, narrative
**고유 훅:** Two fully separate run routes from the same hub (down to Tartarus or up to Olympus), each with its own bosses and resources, plus a hub where gathered materials unlock new systems through cauldron Incantations.
Supergiant's sequel keeps the death-advances-story loop but swaps in a witch, Melinoë, with Magick-fuelled Omega moves, a crowd-control cast, two separate routes (Underworld and Surface) and a gathering-and-crafting hub that turns between-run time into play.

**첫 5~10분:** You start in Erebus with Melinoë's staff and immediately feel the differences from Zagreus: an infinite sprint, a single dash, and a cast that roots enemies in a circle. Holding attack spends Magick on a slower, bigger Omega move. A god appears with 3 Boons within the first rooms, and on the first death you wake at the Crossroads where Hecate, Odysseus and others comment on the run. The hub already offers a cauldron to stir with the plants you picked up, signalling that gathering matters.

**코어 루프:** Fight rooms with attack, special, cast, sprint/dash and Magick-powered Omega moves → Choose doors by reward and pick 1 of 3 Olympian Boons; gather plants, ore, fish and seeds with tools mid-run → Choose the Underworld route (Erebus to Tartarus) or the Surface route (Ephyra to Olympus) for each night's run → Die or defeat the final boss; return to the Crossroads to talk, gift and advance plots → Spend reagents on cauldron Incantations that unlock new systems; equip Arcana cards within your Grasp limit → Raise difficulty through the Oath of the Unseen (Fear) vows after clearing a route

**재미 요소**
- **[도전] Melinoë has a single dash plus infinite sprint, a cast that binds enemies in an area, and a Magick bar; holding attack, special or cast spends Magick on charged Omega versions, which have their own Boon set. Hexes from Selene act as charged ultimate summons.**  
  A resource-gated power layer adds a second rhythm (spend now vs. bank Magick) and shifts emphasis from dashing through danger to positioning and controlling space, so veterans relearn mastery rather than replaying muscle memory.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/sensation.md#juicy-core-verb), [두 방향으로 당기는 자원](../patterns/challenge.md#offense-funds-healing)
- **[표현] Arcana cards on the Altar of Ashes are passive effects (restore Magick, start with gold, bonuses for unused cards) and each costs Grasp; Melinoë starts with 10 Grasp, so players compose a loadout under a budget before every run.**  
  A point-budget loadout replaces the first game's linear Mirror talents with a puzzle; players tailor the meta layer to a build, which makes pre-run preparation feel like expression rather than chores.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [슬롯 예산 로드아웃](../patterns/expression.md#slot-budget-loadout)
- **[발견] Two routes branch from the hub, each with four regions and their own bosses and resources; some regions break the two-door formula (Ephyra lets you pick several of ten reward rooms in an open city layout).**  
  Doubling the macro-route gives a fresh horizon when the first path gets familiar and lets players choose the night's flavour; layout variety breaks the corridor rhythm of the first game.  
  패턴: [경로 선택 지도](../patterns/challenge.md#route-choice-map)
- **[몰입·휴식] Mid-run gathering (shovel, pickaxe, fishing rod, spirit-gathering) feeds a Crossroads hub with a cauldron, garden, fishing pier, baths and decorating; Incantations cast at the cauldron unlock systems, quality-of-life features and story beats.**  
  Gives a low-stress activity layer between intense fights and makes downtime cozy; Incantations act as a visible, player-paced unlock tree, so even a failed run delivers 'I can finally craft X'.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks)
- **[서사] As in Hades, every return to the Crossroads triggers reactive voiced dialogue keyed to the last run; relationships with Hecate, Odysseus, gods and enemies progress through gifts and conversations.**  
  Retains the proven 'death pays story' reward, now framed by Kasavin as 'not finishing the run does not mean you failed'.  
  패턴: [호감도 이벤트](../patterns/narrative.md#relationship-meter-events), [한 판 더 (게임 오버 훅)](../patterns/submission.md#one-more-run), [죽음이 이야기를 진행시킨다](../patterns/narrative.md#death-advances-story)
- **[교류] Built in public early access from May 2024 to September 2025 with major updates; the team used a spreadsheet of community issues, opt-in gameplay data and observation of new players, and revised the ending after 1.0 feedback.**  
  Players feel ownership as their feedback visibly lands in patches; regular major updates gave streamers and lapsed players reasons to return.

**수익 모델:** Premium one-time purchase (~$30) sold during early access; no microtransactions.

**따라 하면 안 되는 점**
- The true ending felt rushed to many players and was patched with extra scenes a month after 1.0.
- Mid-game requires noticeable grinding of reagents for Incantations; some regions (Fields of Mourning) feel repetitive.
- Losing the double dash makes Melinoë feel less mobile to Hades veterans.
- Some players felt returning characters (Zagreus) took focus from Melinoë's story.

**교훈**
- In a sequel, change the verbs (resource-gated charged moves) so veterans relearn mastery instead of replaying muscle memory.
- Budgeted loadouts make meta-progression a puzzle rather than a linear checklist.
- A cozy activity layer between runs softens the intensity curve and gives failed runs a tangible payout.
- Offer two macro-routes from one hub to refresh the horizon without new systems.

<sub>근거 8건 확인됨 · status: draft</sub>

---

## megabonk
**Megabonk (메가봉크)** · 2025 · vedinad (Dani) · roguelite, bullet-heaven, auto-shooter, 3d
**고유 훅:** Moves the Vampire Survivors loop into 3D third-person maps with verticality and exploration—chests, shrines, shops and secrets scattered across the map—under a hard timer to locate and spawn the boss before ghosts arrive.
A solo-made 3D survivors-like with lo-fi meme visuals where you auto-attack hordes on procedurally generated maps, hunt chests and shrines, and race a ten-minute timer to find and summon the boss.

**첫 5~10분:** You pick a silly character, drop into a low-poly 3D map, and weapons fire automatically at the swarm. XP gems pull you around, the first level-up offers random weapons and tomes, and chests and glowing shrines on hills invite you to explore. A ten-minute timer makes it clear you also need to find the boss portal. Hundreds of enemies render smoothly thanks to the lo-fi art, so the power ramp is visible within minutes.

**코어 루프:** Move through a 3D procedurally generated map while weapons auto-attack swarms → Collect XP and gold; level up and pick random weapon or tome upgrades → Explore for chests, shrines (buffs for standing still), shops, optional bosses and secrets → Find and spawn the stage boss before the ten-minute timer brings ghosts → Complete in-game quests (240 total) to unlock characters, weapons and items

**재미 요소**
- **[발견] 3D procedurally generated maps scattered with chests, totems, shrines, shopkeepers, optional bosses and secrets; the player must also locate the boss within ten minutes.**  
  Exploration adds a second goal beyond surviving, so movement decisions are about routing and greed (detour for a chest or head for the boss), which keeps a familiar loop fresh.  
  패턴: [욕심과 안전 사이](../patterns/challenge.md#greed-vs-tempo)
- **[판타지] Stacking random weapon and tome upgrades and items (70+) escalates toward near-invincible runs with screen-filling attacks against hundreds of enemies.**  
  The classic bullet-heaven power fantasy, now seen in 3D at your own feet, makes 'broken' builds feel spectacular and accomplished.  
  패턴: [파워 판타지 상승 곡선](../patterns/fantasy.md#power-fantasy-escalation), [3지선다 선택](../patterns/expression.md#pick-one-of-few)
- **[발견] 240 quests unlock 20 characters and new items over time, giving every run checklist goals.**  
  Concrete quest prompts direct experimentation and ensure even failed runs tick boxes, which sustains the 'one more run' loop.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [수집 체크리스트](../patterns/discovery.md#collection-checklist), [한 판 더 (게임 오버 훅)](../patterns/submission.md#one-more-run)
- **[감각] Deliberately crude low-poly, pixel-textured art and meme humour (bananas as weapons, absurd characters) that keeps hundreds of enemies on screen without slowdown.**  
  Performance preserves the juice of mass destruction; the silly tone makes it clip-friendly and lowers expectations so the polish of the loop surprises.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/sensation.md#juicy-core-verb), [허우적대는 몸 개그](../patterns/sensation.md#clumsy-body-comedy)
- **[교류] Built in public through anonymous YouTube Shorts devlogs (turning viewer requests like banana weapons into features) and a Steam Next Fest demo (about 60,000 downloads) under the alias 'vedinad'.**  
  Viewers saw their suggestions become content, creating ownership and early word of mouth independent of the creator's large channel.

**수익 모델:** Low-priced premium game (about $10) with a soundtrack DLC; no microtransactions.

**따라 하면 안 되는 점**
- Few maps at launch; reviewers wanted more levels to explore.
- Some players find it 'a mile wide and an inch deep' after the novelty fades.
- Limited variety in run modifiers/challenges and music that wears thin.
- 3D adds camera and readability problems that 2D survivors-likes avoid.

**교훈**
- Add a spatial goal (find the exit/boss under a timer) to an auto-combat loop to create routing decisions.
- Lo-fi visuals can be a performance strategy that protects the core spectacle.
- Turning community requests into visible features during development builds an audience before launch.
- A demo at a Steam festival is still the cheapest proof of fun.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## risk-of-rain-2
**Risk of Rain 2 (리스크 오브 레인 2)** · 2019 · Hopoo Games · roguelite, third-person-shooter, co-op
**고유 훅:** Time itself is the difficulty curve—an on-screen timer drives enemy scaling—so the core decision is always 'loot more or move on', and unlimited item stacking lets a winning bet snowball into absurd power.
A 3D co-op roguelite shooter where difficulty rises with the clock, so every minute spent looting chests for infinitely stacking items is a bet against an ever-harder world.

**첫 5~10분:** You land on an alien planet as the Commando and the difficulty bar in the corner starts ticking from 'Easy'. Chests cost gold that enemies drop, and the first item (e.g. a Soldier's Syringe) visibly sticks onto your character and speeds up your shots. You find the teleporter, hold out while it charges against a boss, and realise the bar has moved to 'Medium' while you were exploring—the core tension clicks within one stage.

**코어 루프:** Shoot enemies to earn gold while the difficulty timer climbs → Spend gold on chests, shrines and printers for random items that stack without limit → Find and activate the teleporter, survive the boss and charge-up event → Decide whether to keep looting or advance to the next stage before difficulty climbs further → Loop the stages for higher scaling, or head to the final boss → Unlock survivors, skills and items through achievements; earn Lunar Coins for risky Lunar items

**재미 요소**
- **[도전] Enemy level and spawn intensity scale with elapsed time (plus stages completed, player count and chosen difficulty), shown by a difficulty bar that moves from Easy to 'HAHAHAHA'. Natural regeneration rewards retreating but costs time.**  
  Constant time pressure means the player never feels safe; every chest is a greed-vs-safety gamble, and moving fast is rewarded with easier enemies.  
  패턴: [욕심과 안전 사이](../patterns/challenge.md#greed-vs-tempo)
- **[판타지] Items stack without limit (linear, hyperbolic or exponential scaling depending on item), so late loops produce dozens of procs per shot and screen-wide chain reactions.**  
  An escalating power fantasy where your build can outrace the clock; the runaway snowball is the payoff for every risky detour.  
  패턴: [파워 판타지 상승 곡선](../patterns/fantasy.md#power-fantasy-escalation)
- **[감각] Every collected item is rendered on the character model; this visibility was a major reason the sequel moved to 3D.**  
  Build progress becomes visible at a glance, to yourself and to co-op partners, which makes accumulation tangible and spectacular.  
  패턴: [파워 판타지 상승 곡선](../patterns/fantasy.md#power-fantasy-escalation)
- **[교류] Online co-op for up to 4 players; difficulty scales with player count; items are shared from the same chests, and dead players revive at the next stage.**  
  Shared escalation and chaos produce stories; the loot division and speed decisions are group negotiations.
- **[표현] Items designed to give choices, not raw stats (e.g. Monster Tooth orbs collected when you choose); Lunar items offer big power with harsh drawbacks; printers let you convert unwanted items into a chosen one.**  
  Gives players agency to steer random loot into a build and to take memorable risks.  
  패턴: [숨은 조합 발견](../patterns/discovery.md#hidden-combo-discovery), [대가가 붙은 강력한 보상](../patterns/challenge.md#power-with-a-drawback)
- **[발견] Survivors, alternate skills and items unlock via achievements (e.g. reach a hidden area, beat a stage without taking damage); environment logs and secret stages.**  
  Achievement-based unlocks double as challenge prompts and teach players to explore systems they might ignore.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [도전 과제로 해금](../patterns/challenge.md#achievement-gated-unlocks)

**수익 모델:** Premium one-time purchase with paid expansions (Survivors of the Void, Seekers of the Storm, later ones).

**따라 하면 안 되는 점**
- Late loops become unreadable visual noise; deaths can be sudden and unclear.
- Item randomness can leave weak runs with no counterplay; printers only partly mitigate.
- Gearbox's 2024 Seekers of the Storm expansion shipped with game-breaking bugs that affected the base game, drawing heavy negative reviews.

**교훈**
- Making time the difficulty driver turns every reward pickup into a meaningful gamble.
- Show accumulated power on the avatar; visible progress is shareable progress.
- Let stacking go unbounded in single-player/co-op PvE; runaway builds are the memory players keep.
- Protect the base game when shipping paid content; regressions erode trust fast.

<sub>근거 6건 확인됨 · status: draft</sub>

---

## slay-the-spire
**Slay the Spire (슬레이 더 스파이어)** · 2017 · Mega Crit · roguelite, deckbuilder, turn-based
**고유 훅:** Enemy intent icons show the exact next action and damage number, turning a random card game into a solvable turn-by-turn puzzle where every loss feels like your own misplay.
Fused roguelike runs with deckbuilding and made every fight a fully-informed puzzle by showing what each enemy will do next, while relics and synergies let each run's deck become a personal combo machine.

**첫 5~10분:** Neow offers a starting blessing, the act map appears with every node type visible, and the first fight shows a Jaw Worm with a sword icon and '11' above its head. You immediately understand the puzzle: block 11 or kill it first. After the win, three new cards are offered and you can skip. Within ten minutes you have chosen a path, gained a relic that changes a rule, and lost or won a fight because of your own plan, which makes the game feel fair from the start.

**코어 루프:** Choose a path on a branching act map (monster, elite, event '?', shop, rest site, treasure) → Play turn-based card combat with 3 energy per turn against enemies whose intent is shown → After a win, pick 1 of 3 card rewards or skip; collect gold and potions → Gain relics (from elites, chests, shops, bosses) that bend the rules of your deck → At rest sites heal or upgrade a card; in shops buy or remove cards → Beat the act boss and choose 1 of 3 boss relics with strong upsides and downsides; three acts per run → Win or die, then fill the unlock bar for new cards/relics and climb Ascension levels

**재미 요소**
- **[도전] Intent icons above each enemy show its next action (attack with damage value and hit count, block, buff, debuff, unknown). Players plan block and damage against exact numbers each turn.**  
  Information converts luck into planning: the player can calculate the right answer, so a loss is traced to a decision, which drives retries instead of rage-quits. Each turn becomes a satisfying small optimization puzzle.  
  패턴: [적 의도 공개](../patterns/challenge.md#telegraphed-intent)
- **[표현] Card rewards are pick-1-of-3 with an explicit Skip; shops sell card removal; 75+ cards per character with archetypes (strength, exhaust, poison, shivs, orbs, stances).**  
  Saying no is a real decision, so deck building is about restraint and focus; the developers design for combos and treat a strong deck as a Rube Goldberg machine, which rewards mastery with explosive turns.  
  패턴: [3지선다 선택](../patterns/expression.md#pick-one-of-few), [숨은 조합 발견](../patterns/discovery.md#hidden-combo-discovery)
- **[도전] Each act shows a full branching map up front with node types (elites marked, rest sites, shops, unknown events); path inspired by FTL.**  
  Routing is risk/reward planning (fight elites for relics while HP allows, or path to rest sites), giving the run a strategic arc and a sense of authorship over the difficulty.  
  패턴: [경로 선택 지도](../patterns/challenge.md#route-choice-map)
- **[발견] Relics (around 180) are passive rule-changers; boss relics offer big power with drawbacks (e.g. extra energy but cannot see intents or cannot rest).**  
  Relics make each run's ruleset slightly different, creating 'this run is special' moments; boss relic trade-offs are memorable high-stakes decisions.  
  패턴: [숨은 조합 발견](../patterns/discovery.md#hidden-combo-discovery), [대가가 붙은 강력한 보상](../patterns/challenge.md#power-with-a-drawback)
- **[도전] Ascension: 20 cumulative difficulty levels unlocked one at a time after a win, each adding one modifier (more elites, less healing, harder bosses).**  
  A granular ladder gives experts long-term goals without new content and lets each step feel achievable.  
  패턴: [단계형 난이도 사다리](../patterns/challenge.md#incremental-difficulty-ladder)
- **[도전] Balance tuned with telemetry from every run: pick rate when offered, what was skipped for it, presence in winning decks, damage taken per enemy. Weekly Early Access patches (e.g. Dual Wield nerfed after enabling infinites; Awakened One retuned).**  
  Players experience a pool where almost every card is a live option and enemies test different strategies, so many archetypes feel viable and runs stay varied.
- **[발견] Unlock bar after each run fills toward new cards, relics and characters; a fourth character and a hidden Act 4 require keys.**  
  Losing runs still pay out progress and a secret act rewards curious players, keeping 'one more run' alive.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [한 판 더 (게임 오버 훅)](../patterns/submission.md#one-more-run)

**수익 모델:** Premium one-time purchase (~$25); free content updates (Watcher character), no microtransactions.

**따라 하면 안 되는 점**
- Simple, static art and animation were criticized early on as looking unpolished.
- Some character archetypes and Ascension 20 Heart runs can feel dependent on offered cards.
- Long runs (an hour or more) make losses in Act 3 painful.

**교훈**
- Showing the enemy's next move removes randomness frustration while keeping difficulty — information is a design tool.
- Make skipping a reward a valid choice; restraint creates identity.
- Show the whole route up front so players plan risk instead of reacting to it.
- Collect per-decision telemetry (offered vs. picked vs. won) from day one and balance from it.

<sub>근거 3건 확인됨 · status: draft</sub>

---

## slay-the-spire-2
**Slay the Spire 2 (슬레이 더 스파이어 2)** · 2026 · Mega Crit · roguelite, deckbuilder, turn-based, co-op
**고유 훅:** Co-op deckbuilding for up to four players where each player runs their own deck in a shared fight, with multiplayer-only cards built around team synergies; plus Ancients who replace boss relics with non-skippable, trade-off-heavy act-start boons.
The sequel keeps the intent-driven deckbuilding core and adds Ancients who offer act-opening boons, card Enchantments, two new characters, alternate acts and up-to-4-player co-op with team-synergy cards.

**첫 5~10분:** It deliberately feels like coming home: Neow greets you, the familiar map and intent icons appear and an Ironclad starter deck plays the same way. Novelty is seeded quickly—a new character like the Necrobinder fights alongside a summoned hand, Osty, and Doom marks enemies for execution—and the first act may be one of two alternate zones. Veterans are hooked by recognition; newcomers get the proven onboarding of the first game.

**코어 루프:** Meet an Ancient at the start of an act; choose one of its offered boons (heals you toward full) → Route through a branching act map of fights, elites, events, shops and rest sites → Play intent-telegraphed card combat (solo, or alongside up to three friends' decks in co-op) → Pick 1 of 3 card rewards, gain relics, and apply Enchantments that modify individual cards → Defeat the act boss; continue through three acts with alternate act variants → End the run and progress the Timeline, unlocking characters and content

**재미 요소**
- **[도전] The original's intent icons, 3-energy turns and pick-1-of-3 rewards carry over almost unchanged; one critic beat the game with a deck strategy from the first game.**  
  The fully-informed combat puzzle remains the central pleasure; the familiarity gave players instant competence and trust, which the developer likened to comforting chicken noodle soup.  
  패턴: [적 의도 공개](../patterns/challenge.md#telegraphed-intent), [3지선다 선택](../patterns/expression.md#pick-one-of-few)
- **[표현] Ancients appear at each act's entrance (Neow in Act 1; pools of three for Acts 2 and 3, plus a rare wanderer) and offer boons that replace boss relics. The choice cannot be skipped, and many boons carry costs, e.g. Tezcatara can collapse the next act's map to a single path, grant four Wax Relics that melt after three combats each, or make Strikes cheaper but unremovable.**  
  A forced, characterful trade-off at the start of each act creates a run-defining decision and a fresh mini-identity every act, while the act-pool randomness keeps the set of temptations varied.  
  패턴: [3지선다 선택](../patterns/expression.md#pick-one-of-few), [대가가 붙은 강력한 보상](../patterns/challenge.md#power-with-a-drawback)
- **[표현] Enchantments are modifiers attached to individual cards (e.g. more damage at a cost of max HP), mainly granted by Ancients and rare events, layering a second axis of customization onto upgrades.**  
  Personalizing specific cards makes the deck feel uniquely yours and multiplies combinatorics without adding new cards to learn.  
  패턴: [대가가 붙은 강력한 보상](../patterns/challenge.md#power-with-a-drawback)
- **[교류] Online co-op for up to 4 players via Steam friend invites; each player has their own deck, co-op-only cards create team synergies, and a fallen player returns at 1 HP after the fight if a teammate survives.**  
  Turns a solitary puzzle into a shared one: players discuss turns, sacrifice for each other and celebrate combos together, and the revive rule keeps everyone in the session.  
  패턴: [구조가 곧 메커니즘](../patterns/fellowship.md#rescue-is-a-mechanic)
- **[발견] Two new characters with new resources: the Necrobinder fights alongside Osty, a reanimated hand, and uses Doom to execute enemies once Doom equals their HP; the Regent banks Stars across turns and forges the Sovereign Blade. Alternate acts and Timeline unlocks pace content.**  
  New resource economies change what a 'good turn' is, so veterans get a fresh puzzle inside a familiar frame.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [캐릭터마다 다른 규칙](../patterns/expression.md#character-as-ruleset)

**수익 모델:** Premium early access purchase ($24.99) with a planned price increase at 1.0; no microtransactions.

**따라 하면 안 되는 점**
- Core gameplay is close to the first game; some critics call it more a remake than a sequel.
- Co-op is seen as needing more co-op-specific cards and relics, and has no public matchmaking.
- Early access balance swings and an unfinished true ending.

**교훈**
- In a sequel to a beloved system, keep the core verbs identical and innovate at the edges (characters, act-start choices, co-op).
- Make big boons cost something and refuse the skip button; forced trade-offs create stories.
- Co-op can work for turn-based puzzles if each player keeps ownership of their own build.
- Early access with telemetry and an in-game feedback tool can work even at blockbuster scale.

<sub>근거 7건 확인됨 · status: draft</sub>

---

## the-binding-of-isaac
**The Binding of Isaac: Rebirth (아이작의 번제 리버스)** · 2014 · Nicalis / Edmund McMillen · roguelite, twin-stick-shooter, dungeon-crawler
**고유 훅:** Over 700 items whose effects stack and interact (often undocumented) and visibly change your character's sprite and projectiles, creating absurd emergent combinations, wrapped in a layered unlock tree of secret characters, floors and endings.
A Zelda-style dungeon crawler turned roguelike where hundreds of stacking passive items visibly mutate Isaac and his tears, and a deep web of secrets, characters and endings keeps unlocking for hundreds of hours.

**첫 5~10분:** You start in a basement room with tears as a twin-stick shot and Zelda-like rooms and doors. Within the first floor you find a treasure room item that changes your look and your tears (e.g. bigger, homing, or splitting), and a boss room. The first unlock pops up quickly after a death or a boss, signalling that the game will keep giving you new things. Runs of 20-40 minutes keep restarts cheap.

**코어 루프:** Clear rooms of enemies with tears while managing hearts, keys, bombs and coins → Find the treasure room, shop, secret rooms and boss on each procedurally generated floor → Pick up items (usually without description) and discover what they do and how they stack with others → Gamble via devil and angel deals, arcades, curse rooms and sacrifice rooms → Beat the floor boss and descend through chapters toward different endings → Die or win, unlock items, characters, challenges and new floors; repeat

**재미 요소**
- **[발견] Items stack without restriction and interact (e.g. tear modifiers combining homing, piercing, lasers and size), each visibly altering Isaac's sprite and projectiles. Original item text was deliberately vague to force experimentation.**  
  Every pickup is a surprise with an immediately visible result, a variable reward; emergent combos create stories players retell and share, recreating the original Zelda feeling of figuring things out with friends.  
  패턴: [숨은 조합 발견](../patterns/discovery.md#hidden-combo-discovery), [파워 판타지 상승 곡선](../patterns/fantasy.md#power-fantasy-escalation)
- **[발견] A layered unlock tree. Beating Mom reveals a new chapter; beating chapters with each character unlocks items, characters, challenges and endings; Rebirth and its expansions push the total past 700 items and dozens of endings.**  
  Each victory reveals that the game is bigger than you thought, a repeated curiosity gap that sustains hundreds of hours.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [수집 체크리스트](../patterns/discovery.md#collection-checklist), [한 판 더 (게임 오버 훅)](../patterns/submission.md#one-more-run), [엔딩 뒤에도 커지는 게임](../patterns/discovery.md#the-game-keeps-getting-bigger)
- **[도전] Devil deals trade max heart containers for powerful items; angel rooms appear if you avoid devil deals; sacrifice rooms, curse rooms and arcades let you spend health or coins on gambles.**  
  Push-your-luck choices with your own life as currency create memorable high-stakes moments and moral-flavoured temptation.  
  패턴: [대가가 붙은 강력한 보상](../patterns/challenge.md#power-with-a-drawback)
- **[도전] Zelda dungeon skeleton (rooms, doors, keys, bombs, coins, hearts) gives instantly readable structure; the original used adaptive difficulty instead of settings; twin-stick tears with tight room-clearing combat.**  
  Familiar structure lowers cognitive load so the randomness reads as variety, not chaos; resource management (bomb a secret wall or save it) adds constant small decisions.  
  패턴: [이미 아는 규칙 빌려 오기](../patterns/challenge.md#familiar-ruleset-as-onboarding)
- **[서사] Dark satirical fairy-tale of a child fleeing his religious mother, told in cutscenes and endings unlocked over many runs, with grotesque humour in every item.**  
  A distinctive tone makes the game memorable and shareable; piecing together the story across endings is a long-term mystery.  
  패턴: [엔딩 뒤에도 커지는 게임](../patterns/discovery.md#the-game-keeps-getting-bigger)
- **[교류] Shareable seeds, Afterbirth+ mod support, a fan expansion (Antibirth) absorbed into the official Repentance, and Repentance+ online co-op.**  
  Community creation extends content and keeps the player base invested; seeds let friends compare runs on identical layouts.  
  패턴: [공유할 수 있는 창작물](../patterns/expression.md#shareable-creations)

**수익 모델:** Low-priced premium base game with several paid expansions that each add large amounts of content.

**따라 하면 안 되는 점**
- Undocumented items push most players to external wikis, which McMillen himself disliked.
- Expansions raised difficulty and complexity sharply; some unlocks are grindy or obscure.
- Grotesque and religious imagery limits audience and caused rating issues.
- Some runs are decided by item luck (no good treasure room items).

**교훈**
- Make every item visibly change the player's character or attacks so new power is felt instantly.
- Let effects stack freely; emergent absurd combos are content the designer didn't have to author.
- Reveal that the game is bigger than it looks after the first 'ending'.
- Borrow a familiar structure (Zelda rooms) to make random generation readable.

<sub>근거 8건 확인됨 · status: draft</sub>

---

## vampire-survivors
**Vampire Survivors (뱀파이어 서바이버즈)** · 2021 · poncle · roguelite, auto-shooter, bullet-heaven
**고유 훅:** The player only steers; everything else (aiming, firing) is automatic, and the depth lives in rapid pick-1-of-3/4 level-up choices and hidden weapon evolutions, which founded the 'bullet heaven' genre.
Move-only controls turned into a 30-minute power fantasy where every level-up choice snowballs into screen-filling chaos, wrapped in slot-machine chest reveals and a giant checklist of secrets.

**첫 5~10분:** You walk; whips fire automatically. Within 30 seconds the first XP gems level you up and you pick a new weapon from a short list. Enemies thicken, and around minute five a boss drops a treasure chest whose opening plays a slot-machine style animation with music and coins raining. By minute ten you are a small storm; you will likely die before 30 minutes, but gold earned buys permanent upgrades and a new character unlock pops, so the restart is instant.

**코어 루프:** Move to dodge; weapons fire automatically → Collect XP gems dropped by enemies, pulled in by magnet range → Level up and pick 1 of 3-4 offered weapons/passives (with reroll, skip and banish once unlocked) → Max a weapon, own its paired passive and open a boss chest after minute 10 to evolve it → Survive until the 30-minute mark when the Reaper appears → Spend gold on permanent PowerUps; unlock characters, stages, Arcanas and secrets from the collection grid

**재미 요소**
- **[판타지] Enemy waves and your firepower both escalate over a 30-minute run until you are a walking screen-clearing storm; the run alternates easy dominance with spikes of dense swarms.**  
  The early run feels fragile, so the late-run power spike is felt as a personal earned transformation; alternating easy and hard phases maintains flow.  
  패턴: [파워 판타지 상승 곡선](../patterns/fantasy.md#power-fantasy-escalation)
- **[표현] Each level-up offers 3-4 random weapons/passives from a limit of six weapon slots and six passive slots; reroll, skip and banish tools are unlocked later.**  
  Dozens of tiny, quick decisions per run let players shape a build without stopping the action; slot limits make each pick a commitment.  
  패턴: [3지선다 선택](../patterns/expression.md#pick-one-of-few)
- **[발견] Hidden weapon evolutions (max-level weapon + specific passive + chest after minute 10), secret characters, stages and relics; a collection grid shows blanks to fill.**  
  Recipes are not explained at first, so finding one feels personal and fuels community sharing; the grid of blanks is a constant curiosity gap.  
  패턴: [숨은 조합 발견](../patterns/discovery.md#hidden-combo-discovery), [수집 체크리스트](../patterns/discovery.md#collection-checklist)
- **[감각] Treasure chests open with a long, flashy slot-machine style animation, coin shower and jingle that reveals 1, 3 or 5 items; gems, coins and damage numbers pour across the screen.**  
  Variable-size reveals with anticipation-building animation make reward moments feel like jackpots. Galante, who previously built mobile slot games, says this background shaped the chest openings specifically.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/sensation.md#juicy-core-verb), [의식처럼 여는 보상](../patterns/sensation.md#ritualized-reveal)
- **[도전] Runs that end before 30 minutes still earn gold for permanent PowerUps and progress toward unlock achievements.**  
  Near-miss and multilayered rewards: every failed run feels close to the next chest, level or unlock, and no run feels wasted.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [한 판 더 (게임 오버 훅)](../patterns/submission.md#one-more-run)
- **[몰입·휴식] Only movement is controlled; aiming and firing are automatic.**  
  Extremely low input load makes it relaxing and playable while tired, while positioning still leaves room for skill.  
  패턴: [적은 조작, 큰 결과](../patterns/submission.md#low-input-high-output)

**수익 모델:** Very low-priced premium game on PC/console (priced 'fairly' for its asset-store origins), cheap DLCs; mobile is free-to-play with optional ads for rewards.

**따라 하면 안 되는 점**
- Late runs become visually unreadable chaos; the player is often just watching.
- Meta-progression and evolution recipes push many players to wikis.
- Simple asset-store art and presentation drew early criticism.
- Gambling-like reward presentation is debated by some critics.

**교훈**
- Cut controls to the minimum and move all depth into choices between moments of action.
- Let power escalation outpace enemy escalation in the last third of a session — the payoff is the memory players share.
- Leave combos undocumented at first; discovery is content you don't have to build.
- Present rewards with anticipation (variable-size reveals) to amplify their value.
- A low price plus very short sessions lowers the barrier enough for viral streaming spread.

<sub>근거 4건 확인됨 · status: draft</sub>
