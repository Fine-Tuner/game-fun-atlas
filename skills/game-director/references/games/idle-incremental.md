# 방치·증분·데스크톱 게임 분석 (10개)

## bongo-cat
**Bongo Cat (Steam) (봉고 캣)** · 2025 · Irox Games · idle, desktop-companion, clicker
**고유 훅:** Your real computer use is the input. Typing an email or playing another game feeds the meter, so the game generates progress without ever asking for attention, while a visible, reactive mascot keeps it emotionally present.
A free desktop pet built on a 2018 meme. The cat drums on your taskbar for every key press and mouse click, those inputs become points, and periodic drops of tradable cosmetic hats turn ordinary work into a slow loot game.

**첫 5~10분:** Install for free, a familiar meme cat appears above the taskbar and immediately slaps in sync with whatever you type. The counter climbs from the first keystroke; within a short session the first item drop arrives and you can put a hat on the cat. Zero tutorial is needed.

**코어 루프:** Use the computer normally; each key press or click makes the cat drum and adds a point → Points accumulate toward unlocks and shop items while play time triggers periodic item drops → Open drops of cosmetic hats/skins with tiered rarity (Common 90% ... Legendary 1 in 500,000) → Equip, show off, or sell/trade items on the Steam Community Market → Return for events, achievements, collabs and multiplayer where other players' cats share your screen

**재미 요소**
- **[몰입·휴식] Global key and click counting - the cat animates per input and the counter rises with zero dedicated play.**  
  Reframes mundane activity as progress; players forget it is running and later feel pleasantly surprised by a big number. There is no failure, no attention cost and no guilt, which makes it the most frictionless "game" possible to keep open.  
  패턴: [적은 조작, 큰 결과](../patterns/submission.md#low-input-high-output), [바탕화면 띠 게임](../patterns/submission.md#desktop-strip-ui)
- **[감각] A beloved meme character reacts instantly to every keystroke with a paw slap and sound, and can be resized and customized.**  
  Immediate, personal feedback on something the player was going to do anyway; it turns typing into a tiny drum performance. Familiar meme recognition lowers the barrier to install.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/sensation.md#juicy-core-verb), [상황에 반응하는 대사와 표정](../patterns/narrative.md#reactive-dialogue-priority-queue), [이미 아는 규칙 빌려 오기](../patterns/challenge.md#familiar-ruleset-as-onboarding)
- **[발견] Item drops use explicit rarity odds (Common 90%, Uncommon 9.5%, Rare 0.49%, Epic 0.01%, Legendary 1 in 500,000) and items are tradable on the Steam market.**  
  A slot-like variable reward on a slow drip, plus real resale value, gives a reason to keep the cat open for weeks. Market prices act as social proof that your hat is special.  
  패턴: [확률 공개와 행운 자랑](../patterns/discovery.md#show-the-odds), [플레이어 간 거래 경제](../patterns/fellowship.md#player-trading-economy)
- **[교류] Multiplayer update lets many players' cats appear on one screen; hats are visible to friends and streams; seasonal events and crossover collabs.**  
  Turns a solitary background toy into shared presence - a low-effort way to be "together" while working. Visible cosmetics give status.  
  패턴: [바탕화면 띠 게임](../patterns/submission.md#desktop-strip-ui)

**수익 모델:** Free to play; cosmetic DLC packs, a seasonal pass and Steam market fees. Explicitly a loss-making marketing funnel - wishlisting the studio's next game OKU grants exclusive items.

**따라 하면 안 되는 점**
- Bot farms inflate player counts and suppress item prices; trading restrictions to fight bots also hurt real players.
- Barely a game - critics question whether it has any decisions at all.
- Tradable loot on a slot-style rarity table raises gambling-adjacent concerns; meme creators' involvement was unclear at launch.

**교훈**
- Count activity the player already does as play; ambient input lowers the cost of staying installed to zero.
- A free, tiny, viral toy can be a marketing channel for a bigger game; wire the funnel in (wishlist rewards).
- Tradable rewards on Steam attract bots; design anti-bot limits before launch, not after.

<sub>근거 3건 확인됨 · status: draft</sub>

---

## clicker-heroes
**Clicker Heroes (클리커 히어로즈)** · 2014 · Playsaurus · idle, clicker, rpg
**고유 훅:** Wrapped the idle formula in a fantasy RPG frame with zone-by-zone monster fights and timed boss walls, and let the prestige upgrades (Ancients) split players into deliberate idle vs. active-clicking builds.
Click monsters for gold, hire heroes who deal damage automatically, and push through zones with timed bosses. Ascensions convert progress into hero souls spent on Ancients that define idle or active playstyles.

**첫 5~10분:** Click a monster, gold pops out, hire Cid and then a second hero; damage numbers rise and monsters fall faster. Every fifth zone a boss appears with a countdown timer, and failing teaches you to level heroes before trying again. Within 10 minutes multiple heroes are attacking automatically.

**코어 루프:** Click monsters (10 kills per zone) to earn gold; heroes deal DPS automatically → Level and upgrade heroes; hero damage multiplies at level milestones → Beat a timed boss every 5 zones; if too weak, farm and retry → Collect gilds and rubies from random clickables and achievements → Ascend to reset for hero souls; buy and level Ancients that boost idle or clicking play → Long-term, Transcend to trade souls and Ancients for Outsiders that power future ascensions

**재미 요소**
- **[도전] Every fifth zone is a boss with a countdown timer; failing sends you back to farm.**  
  A soft, clear wall that turns passive accumulation into a goal - "can I beat this boss yet?" - with a satisfying breakthrough when the numbers finally beat the clock.  
  패턴: [단계형 난이도 사다리](../patterns/challenge.md#incremental-difficulty-ladder), [원형 결계 보스 구간](../patterns/challenge.md#arena-lock-boss-beat)
- **[표현] Ancients bought with hero souls favour different styles - some boost damage while idle, others boost clicking and combos - so players commit to idle or active builds.**  
  Lets the player choose their relationship with the game (leave it running vs. click hard for bursts), giving identity and replanning at every ascension.  
  패턴: [선물 같은 환생 리셋](../patterns/discovery.md#prestige-reset)
- **[발견] Ascension resets progress for hero souls from primal bosses; Transcension is a second-layer reset into Outsiders.**  
  Two nested prestige layers keep long-term goals open for hundreds of hours and make each reset faster, the core long-tail retention engine of the genre.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [선물 같은 환생 리셋](../patterns/discovery.md#prestige-reset)
- **[판타지] A roster of named fantasy heroes, monsters per zone and RPG-style bosses on top of the numbers.**  
  A familiar hero-party fantasy gives context to raw DPS and makes each new hero a character unlock rather than a stat.  
  패턴: [이미 아는 규칙 빌려 오기](../patterns/challenge.md#familiar-ruleset-as-onboarding)

**수익 모델:** Free-to-play with ruby premium currency (never required to progress, but later systems orbit it). The studio later said a few players spent thousands, and chose a premium model for Clicker Heroes 2 for ethical reasons.

**따라 하면 안 되는 점**
- Becomes a waiting game; later progress relies on guides and math.
- Unlimited ruby spending enabled very high individual spending, which the developer itself regretted.
- The premium sequel changed too much and underperformed, showing the audience valued the F2P formula.

**교훈**
- Put clear, timed walls into an idle economy to create goals and breakthrough moments.
- Let prestige choices define playstyle (idle vs. active) so the reset is a strategic decision.
- Cap or watch high-spend paths; uncapped premium currency in a compulsive loop can harm players and reputation.

<sub>근거 3건 확인됨 · status: draft</sub>

---

## cookie-clicker
**Cookie Clicker (쿠키 클리커)** · 2013 · Orteil (Julien Thiennot) / DashNet · idle, incremental, clicker
**고유 훅:** The absurd premise is played straight and escalated into cosmic horror (grandmas turning into an eldritch hive mind) purely through flavour text, building art and a news ticker, so the number going up doubles as a narrative.
A one-click joke that codified the modern idle game. Exponential building costs, random golden-cookie windows, a deadpan news ticker that turns sinister, and a prestige reset make watching a number grow feel like an unfolding story.

**첫 5~10분:** A giant cookie and one obvious verb. Within 30 seconds you can afford a Cursor, within 2 minutes a Grandma, and each new building tier visibly doubles your rate. The first golden cookie usually appears within the first 5-15 minutes and teaches that paying attention pays. The news ticker starts mundane and sprinkles hints that something is off.

**코어 루프:** Click the big cookie (early) to earn cookies → Buy buildings (Cursor, Grandma, Farm, Mine ... about 20 tiers) whose price rises about 15% per copy → Buy upgrades that multiply specific buildings or clicking → Click golden cookies the moment they appear and stack buffs into combos → Unlock achievements, which raise milk, which kittens upgrades turn into global multipliers → Ascend to convert lifetime cookies into heavenly chips and prestige levels, buy heavenly upgrades, restart faster → Long-term, grow sugar lumps on a real-time clock to level buildings and unlock minigames (garden, stock market, grimoire, pantheon)

**재미 요소**
- **[도전] Each building costs about 1.15x the previous copy while upgrades multiply output, so the next purchase is always a small ROI puzzle (cheap Cursor now vs. save for a Factory).**  
  There is always a visible, reachable next goal a few seconds to minutes away. The geometric cost curve guarantees diminishing returns per building, which pushes players to diversify and rediscover the decision every few minutes; the feeling is of steady, earned competence with almost no failure.  
  패턴: [적은 조작, 큰 결과](../patterns/submission.md#low-input-high-output), [기하급수 가격 곡선](../patterns/challenge.md#geometric-cost-curve)
- **[감각] Golden cookies spawn at random intervals (roughly every 5-15 minutes), stay on screen for only a few seconds, and grant buffs such as Frenzy (x7 production) or Click Frenzy (x777 click power) that can be stacked into combos.**  
  A variable-ratio reward inside an otherwise deterministic economy. It converts passive watching into vigilance and creates rare jackpot moments players remember and share; combo hunting gives experts a skill expression layer on top of an idle game.  
  패턴: [랜덤 황금 찬스](../patterns/sensation.md#random-golden-window)
- **[서사] A scrolling news ticker and building descriptions comment on your output; researching certain grandma upgrades triggers the Grandmapocalypse, where grandmas mutate, the background turns red and wrinklers latch onto the cookie (popping one returns more than it ate).**  
  Turns raw scale into dark comedy and a mystery. Players keep going partly to see what absurd thing the world says next; the Grandmapocalypse is an opt-in moral choice with a mechanical trade-off (wrinkler payout vs. wrath cookies), giving the number a story without cutscenes.  
  패턴: [점점 황당해지는 규모](../patterns/discovery.md#escalating-scale-reveal)
- **[발견] Ascension resets cookies and buildings for heavenly chips; each prestige level gives +1% production and chips buy a branching heavenly-upgrade tree that changes how the next run plays.**  
  Prestige reframes stagnation as a choice. The player gives up a big number for a faster restart, and the second run blazes through what took hours, which is a strong felt proof of growth. Commentators credit Cookie Clicker with popularizing this reset structure across the genre.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [선물 같은 환생 리셋](../patterns/discovery.md#prestige-reset)
- **[발견] 500+ achievements (including hidden "shadow" ones) and 600+ upgrades; achievements raise "milk", which kitten upgrades turn into a production multiplier.**  
  Collecting is folded back into power, so completionism is never wasted effort. Hidden achievements reward poking at odd behaviour (e.g. clicking the news ticker), creating curiosity and wiki sharing.  
  패턴: [수집 체크리스트](../patterns/discovery.md#collection-checklist), [숨은 조합 발견](../patterns/discovery.md#hidden-combo-discovery), [도전 과제로 해금](../patterns/challenge.md#achievement-gated-unlocks)
- **[몰입·휴식] Production continues while the tab is open (and partially offline after a heavenly upgrade); sugar lumps ripen on a real-time 24-hour clock.**  
  Lets the game live in a background tab during work or study. Players dip in for a minute, feel instant progress, and leave; real-time sugar lumps add a gentle daily return reason without punishing absence.  
  패턴: [하루 단위 진행](../patterns/submission.md#daily-cycle-pacing), [자리 비운 사이 쌓이는 선물](../patterns/submission.md#offline-progress-return-gift)

**수익 모델:** Free on web with no microtransactions (creator avoided them; Patreon for support); premium about $5 on Steam/console with a paid soundtrack. Fun is not gated by money.

**따라 하면 안 되는 점**
- Critics (e.g. Destructoid) call it an illusion of progress; late game becomes waiting and spreadsheet min-maxing.
- Ian Bogost framed it as a game for a computer to play while a human watches; many players eventually use auto-clickers.
- Optimal play (combo stacking, garden/stock exploits) relies on external wikis and calculators, opaque to casual players.

**교훈**
- Write the escalation into flavour text; a ticker and item descriptions can turn a spreadsheet into a story at almost zero cost.
- Put a random, time-limited bonus on top of a deterministic economy to reward attention without punishing absence.
- Make the reset feel like a gift - the first minutes of run two should demonstrate how much stronger the player is.
- Feed collection back into power so completionists and optimizers pursue the same goal.

<sub>근거 8건 확인됨 · status: draft</sub>

---

## egg-inc
**Egg, Inc. (에그 주식회사)** · 2016 · Auxbrain · idle, clicker, tycoon
**고유 훅:** A physical, tactile tap-and-hold spawning button (chickens visibly run across the yard) paired with a ladder of absurd egg types - from edible to antimatter to "universe" eggs - that each restart the farm at a higher value.
Hold a button and chickens stream into a tiny 3D farm. Hen houses, trucks and research scale egg income; swapping to ever-wilder egg types and prestiging for soul eggs keep it fresh, and timed co-op contracts add a social layer.

**첫 5~10분:** You press and hold the red chicken button and a stream of tiny chickens pours out of the hatchery into a hen house; eggs roll out, trucks drive off, money pops. Within minutes you buy a better hen house and truck and research a cheap egg-value boost. Drones fly by and tapping them drops cash, teaching that attention pays.

**코어 루프:** Tap or hold the hatch button to release chickens into hen houses → Earn money from eggs shipped by vehicles; buy hen houses, vehicles, silos (longer offline time) → Buy common research that boosts egg value, laying rate and capacity → Upgrade to the next egg type when farm value hits a threshold, restarting at a higher base price → Prestige for soul eggs (permanent % boost) and spend golden eggs on epic research → Join timed contracts and co-ops, ship rockets for artifacts, and stack long-term permanent bonuses

**재미 요소**
- **[감각] A large hold-to-hatch button spawns chickens that physically run into the hen houses; the farm is a small 3D diorama with trucks driving and buildings upgrading.**  
  Turns the abstract tap into something living - you see your input become creatures. Players describe watching the tiny chickens as calming; the diorama makes upgrades readable without numbers.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/sensation.md#juicy-core-verb)
- **[발견] A ladder of egg types (edible, superfood, medical, rocket fuel ... up to universe/enlightenment) each reached by hitting a farm-value goal and each restarting the farm at a higher egg price.**  
  A soft, mid-run reset with a new name and joke every time; curiosity about the next absurd egg pulls players through, and each restart replays the satisfying early growth at higher stakes.  
  패턴: [선물 같은 환생 리셋](../patterns/discovery.md#prestige-reset), [점점 황당해지는 규모](../patterns/discovery.md#escalating-scale-reveal)
- **[도전] Prestige converts farm value into soul eggs (each a permanent % boost); prophecy eggs from contracts multiply the soul-egg bonus; epic research bought with golden eggs is never reset.**  
  Layered permanent multipliers give a near-endless long-term goal and make every reset noticeably faster. The arithmetic invites optimization without punishing casual players.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [선물 같은 환생 리셋](../patterns/discovery.md#prestige-reset)
- **[교류] Time-limited contracts (often themed on real-world events) where co-op members' shipped eggs pool toward shared goals for rewards including prophecy eggs.**  
  Adds deadline tension and social accountability to a solitary genre; players coordinate in Discord/Reddit and feel obliged to check in. Pooled goals mean contributing is always useful, never competitive shame.  
  패턴: [함께 채우는 공동 목표](../patterns/fellowship.md#pooled-co-op-goal)
- **[몰입·휴식] Offline earnings accumulate up to a cap set by grain silos, and the game states the cap openly; no penalty for long absences beyond lost earnings.**  
  A gentle return trigger without guilt - the "full silo" is a reason to come back, but nothing dies. PocketGamer.biz noted the absence of FarmVille-style punishment builds goodwill.  
  패턴: [자리 비운 사이 쌓이는 선물](../patterns/submission.md#offline-progress-return-gift)
- **[도전] The Piggy Bank IAP gains one golden egg for every building, vehicle or research purchase and can only be cracked open by paying.**  
  Turns play itself into a growing, visible deal; the more you play, the better the value, so the purchase feels earned rather than pushed. Framed as a playful player-vs-developer bet.

**수익 모델:** Free-to-play with optional rewarded ads (double earnings, gift boxes), golden-egg IAP, a Piggy Bank that fills through play, and a Pro Permit. Monetization is built on goodwill - nothing is required to progress and failure is impossible, only slower.

**따라 하면 안 되는 점**
- Slow, plain early game before the hooks land (Gamezebo called it ultimately a little pointless).
- Late-game cost cliffs (e.g. a much more expensive hen house) and heavy waiting.
- Contract/co-op meta is complex and coordination-heavy for casual players.

**교훈**
- Make the core tap physical - spawn something that visibly moves.
- Use themed sub-resets with funny names so each restart feels like a new chapter.
- Cap offline gains openly instead of punishing absence; goodwill drives voluntary spending.
- Tie a purchase's value to how much the player has played.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## melvor-idle
**Melvor Idle (멜버 아이들)** · 2019 · Games by Malcs (Brendan Malcolm) · idle, rpg, incremental
**고유 훅:** Takes the most grind-heavy parts of an MMO (20+ skills, item crafting chains, monster drops) and makes them idle and offline, preserving the MMO's long-term goals and interlocking economy without the clicking.
RuneScape's skilling and combat distilled into an idle web/mobile game. Pick one action, let it run (even offline), watch XP bars, mastery levels and the bank fill, and slowly complete a huge checklist of skills, items, monsters and dungeons.

**첫 5~10분:** You pick Woodcutting, click a tree and XP ticks up with a progress bar. Logs go to the bank; Firemaking burns them, Cooking needs that fire, and Fishing provides food for Combat. Within minutes the interlocking skill web is visible, and a level-up toast lands every minute or two early on.

**코어 루프:** Choose one active skill action (e.g. cut oak logs) and let it run, including offline → Gain skill XP, item mastery XP and resources in the bank → Feed outputs into other skills (logs to firemaking/fletching, ore to smithing, food to combat) → Fight monsters, slayer tasks and dungeons with gear crafted or looted; auto-eat keeps you alive → Unlock higher-tier items, pets, mastery pool bonuses and completion log percentages → Long-term, pursue 99s, 100% completion, expansions, and challenge modes (e.g. Hardcore, Ancient Relics)

**재미 요소**
- **[도전] 20+ skills (8 combat, 15 non-combat) with interlocking supply chains - one skill's output is another's input.**  
  Planning the chain (which skill to train while away) gives meaningful decisions despite automatic actions. It recreates the MMO pleasure of self-sufficiency and long goals in a low-commitment form.  
  패턴: [모으고 바꾸는 두 단계](../patterns/challenge.md#gather-then-convert)
- **[판타지] RuneScape-style setting, skills and item tiers (bronze to dragon-like progressions) made idle; in 2026 the sequel became an official RuneScape spinoff.**  
  Nostalgia for a beloved MMO plus "I can play it at work" lowers the barrier for lapsed players; familiar systems mean no tutorial is needed for the core audience.  
  패턴: [이미 아는 규칙 빌려 오기](../patterns/challenge.md#familiar-ruleset-as-onboarding)
- **[몰입·휴식] Offline progression for the selected action; cloud saves across web, Steam and mobile.**  
  Players start a long task before bed or work and return to full banks and level-ups; progress in absence feels like a gift and makes the game a permanent companion.  
  패턴: [자리 비운 사이 쌓이는 선물](../patterns/submission.md#offline-progress-return-gift)
- **[발견] Completion log tracking skills, items, monsters, pets and mastery percentages; rare pets drop from skilling.**  
  A giant visible checklist with rare surprises turns long-term grind into steady completion; rare pets give variable-reward spikes inside predictable skilling.  
  패턴: [수집 체크리스트](../patterns/discovery.md#collection-checklist)
- **[도전] No prestige - progress is permanent; difficulty comes from optional modes like Hardcore (permadeath) and restricted modes, plus paid expansions adding new tiers.**  
  Players who dislike losing progress get a pure accumulation game, while challenge modes give veterans a reason to restart by choice.  
  패턴: [단계형 난이도 사다리](../patterns/challenge.md#incremental-difficulty-ladder)

**수익 모델:** Premium (about $10 on Steam; free-to-try on mobile with a one-time unlock) plus paid expansions (Throne of the Herald, Atlas of Discovery, Into the Abyss). No microtransactions in the core loop.

**따라 하면 안 되는 점**
- Only one action at a time can feel restrictive and slow.
- Late game becomes long waits; expansions add grind tiers rather than new ideas.
- Recent reviews dipped (Mostly Positive) around later expansion content.

**교훈**
- Idle-ify the grindiest parts of a beloved genre and keep its long-term goals intact.
- Interlocking production chains give decisions even when actions are automatic.
- Offer optional hard modes instead of mandatory resets for players who hate losing progress.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## nodebuster
**Nodebuster** · 2024 · Goblobin · incremental, short-incremental, arcade
**고유 훅:** Distils the incremental genre into a finite, no-padding arc (about 3-5 hours) with an active cursor run as the money faucet, part of the "short incremental" wave that sells completion rather than endless play.
A two-dollar, roughly four-hour incremental game. Short timed breach runs where your cursor reticle shreds geometric nodes, then a sprawling skill tree to spend bits on, until you deploy a godvirus and the game ends.

**첫 5~10분:** You start a breach run, move your cursor over red squares and they burst into bits. The run ends quickly, and you land on a skill tree where a few cheap nodes boost damage and health. The next run is visibly better; within 10 minutes the tree is branching in several directions and new enemy colours drop new currencies.

**코어 루프:** Enter a breach session; a cursor-controlled reticle damages nodes/enemies it covers → Collect bits from red enemies, nodes from blue ones, processors from yellow ones → Session ends; spend bits and nodes on a branching upgrade tree (damage, health, armour, economy) → Hit kill milestones for bonus resources and defeat the purple boss for cores and prestige levels → Convert bits to netcoin in the crypto mine; unlock the lab and deploy the godvirus to finish

**재미 요소**
- **[감각] Active short runs - sweep the reticle over swarms of geometric enemies that pop into currency with chunky sound and particles.**  
  Hands-on cursor play makes earning feel physical and immediate instead of watching a number; short runs keep the rhythm tight between upgrade moments.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/sensation.md#juicy-core-verb), [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks)
- **[발견] A large visual skill tree that unfolds outward as you buy nodes, introducing new currencies (nodes, processors, netcoin) and systems (milestones, crypto mine, lab).**  
  The tree itself is a map of the unknown - each purchase reveals neighbours, so curiosity about what is behind the next node drives "one more run". New currencies periodically reset what feels scarce.  
  패턴: [한 판 더 (게임 오버 훅)](../patterns/submission.md#one-more-run), [화면이 곧 해금](../patterns/discovery.md#interface-as-progression)
- **[도전] Defeating the boss grants cores and raises a prestige level that both buffs enemies and boosts resource gains and unlocks a new boss.**  
  Opt-in difficulty with matching reward keeps runs meaningful as power grows; it compresses prestige into clear boss-by-boss steps.  
  패턴: [단계형 난이도 사다리](../patterns/challenge.md#incremental-difficulty-ladder), [선물 같은 환생 리셋](../patterns/discovery.md#prestige-reset)
- **[몰입·휴식] Pacing shifts from active play early to idle-friendly late; a finite ending (godvirus) after about four hours with no padding.**  
  Players can binge it in one or two evenings and feel completion, which incremental fans rarely get. The "all killer, no filler" structure respects time and drives positive reviews.  
  패턴: [끝이 있는 방치형](../patterns/narrative.md#finite-idle-with-ending)

**수익 모델:** Premium at about $2-3; low price is part of the hook - an impulse purchase that pays off in one evening.

**따라 하면 안 되는 점**
- Very short; some want more content after the ending.
- Little depth or replay value; mechanically derivative of earlier short incrementals.
- Limited peak concurrency - a long-tail seller rather than a breakout.

**교훈**
- A finite, short incremental at an impulse price can earn overwhelmingly positive reviews by respecting time.
- Use an active, tactile run as the income source and the upgrade tree as the reward screen.
- Let the upgrade tree itself be the map of discovery.

<sub>근거 4건 확인됨 · status: draft</sub>

---

## rustys-retirement
**Rusty's Retirement (러스티의 은퇴 생활)** · 2024 · Mister Morris Games (Jordan Morris) · idle, farming-sim, desktop-companion
**고유 훅:** A whole farming sim lives in a narrow always-on-top bar (or a vertical side strip) over your real desktop, so the game is designed to be seen in peripheral vision for hours rather than played in focus.
A Stardew-style pixel farm squeezed into a thin strip along the bottom of your desktop. Robots plant, water and harvest while you work; you glance down, spend biofuel and parts, and watch the farm creep sideways.

**첫 5~10분:** Launch and a tiny pixel plot appears under your other windows. Rusty plants and harvests by himself; within minutes you have enough to buy a helper bot, and each bot instantly takes over a chore so the farm visibly speeds up. The player learns the whole interface in one glance because there is only one row.

**코어 루프:** Choose which crops to plant on each plot (the main player input) → Rusty and helper bots water and harvest automatically while you do other things → Convert crops into biofuel, which becomes spare parts → Spend parts on new bots, buildings, decorations and land expansions (swamp, desert, forest biomes with crop modifiers) → Upgrade bots with specialised roles (building, showing stats, upgrading other bots) and unlock animals and new crops

**재미 요소**
- **[몰입·휴식] The game is a narrow horizontal bar at the bottom of the screen (or a vertical strip on the side), always visible over other apps, with zoom and a focus mode.**  
  It gives the cozy satisfaction of a farm without demanding attention - progress happens in peripheral vision while you work, so play time never feels "wasted". Reviewers praised exactly this multitasking quality.  
  패턴: [바탕화면 띠 게임](../patterns/submission.md#desktop-strip-ui)
- **[판타지] Each new robot automates one visible chore (planting, watering, harvesting) and has its own little animation; bots can be customised and upgraded.**  
  Automation is shown, not stated - you literally see a new worker take over a job. It sells a gentle "retired and supported by friendly robots" fantasy and makes upgrades legible at a glance.  
  패턴: [손으로 하다 자동화로](../patterns/submission.md#earned-automation)
- **[발견] Horizontal land expansion into new biomes (swamp, desert, forest) with different crop modifiers, plus new crops and animals.**  
  Growth is spatial - the farm literally widens across your screen, so long-term progress is felt as territory. New biomes reopen "what grows best here" decisions.  
  패턴: [바탕화면 띠 게임](../patterns/submission.md#desktop-strip-ui)
- **[감각] Stardew-like pixel art, small sound cues and decorations in a few pixels of height.**  
  A recognisable cozy aesthetic signals "safe and pleasant" immediately; decorations give light self-expression in a space players see all day.  
  패턴: [이미 아는 규칙 빌려 오기](../patterns/challenge.md#familiar-ruleset-as-onboarding)

**수익 모델:** Premium impulse price (single-digit dollars), no microtransactions.

**따라 하면 안 되는 점**
- Shallow decision space - once fully automated there is little to do.
- Content runs out after tens of hours; endgame goals are thin.
- Works best on wide monitors; less useful on laptops or single small screens.

**교훈**
- Design for peripheral vision - a game that coexists with work earns hours of "screen time" without demanding focus.
- Show automation as characters doing visible jobs; it makes every upgrade readable without UI.
- Borrow a well-loved genre's comfort aesthetic and compress it into a new form factor.

<sub>근거 4건 확인됨 · status: draft</sub>

---

## shapez-2
**shapez 2 (셰이프즈 2)** · 2024 · tobspr Games · factory-builder, automation, puzzle
**고유 훅:** Removes every survival and scarcity element from the factory genre - buildings are free, resources infinite, no enemies - so automation becomes a pure, abstract spatial puzzle readable by anyone.
A calm 3D factory builder about cutting, stacking and painting abstract shapes. No enemies, free buildings and infinite resources leave only the puzzle of logistics, scaled up across layers and space platforms.

**첫 5~10분:** A polished tutorial has you place an extractor on a shape deposit and run a belt to the hub; delivering the first circle unlocks the cutter. Within minutes you cut shapes in half, rotate and stack them, and the hub asks for a new shape, so each goal teaches a tool.

**코어 루프:** Read the hub's requested shape (a combination of quarters, layers and colours) → Extract raw shapes and colours from infinite deposits → Build lines that cut, rotate, stack and paint shapes, then belt them to the hub → Deliver quotas to complete milestones that unlock new buildings and mechanics → Scale throughput across three layers, space platforms, belts and trains; copy designs as blueprints → Late game, build flexible factories that make any randomly requested shape (operator levels)

**재미 요소**
- **[도전] Each milestone asks for a specific composite shape, so the player must design a pipeline of cutters, rotators, stackers and painters to produce it.**  
  Clear goals with open-ended solutions; the "aha" of decomposing a target shape into steps is pure problem-solving, and the factory working afterward is visible proof.  
  패턴: [목표물 분해해서 납품](../patterns/challenge.md#deliver-the-target)
- **[몰입·휴식] No enemies or time limits, free buildings, infinite resources, unlimited undo (up to 50 operations).**  
  Removes failure pressure entirely, so the game becomes meditative; players can experiment and tear down without loss, inviting flow states.  
  패턴: [부담 없는 고치기](../patterns/expression.md#free-revision)
- **[감각] Watching thousands of shapes stream along belts across layers and to space platforms; clean, readable 3D presentation.**  
  The mesmerising flow of a self-built machine is an incremental-game pleasure made spatial - the bigger the throughput, the more satisfying the spectacle.  
  패턴: [콤보가 한 단계씩 터지는 연출](../patterns/sensation.md#watch-the-machine-run)
- **[표현] Blueprints - cut, copy, paste and share factory sections; designs can be imported from others.**  
  Players develop personal design styles and share elegant solutions; reuse lets them scale up without repetition, keeping the focus on new problems.  
  패턴: [공유할 수 있는 창작물](../patterns/expression.md#shareable-creations)
- **[발견] New buildings and mechanics unlock through milestones (layers, painting, crystals, trains, space), each changing what shapes are possible.**  
  Each unlock reframes the whole factory and creates a curiosity gap about the next tool, giving long-term pacing to an otherwise endless sandbox.  
  패턴: [화면이 곧 해금](../patterns/discovery.md#interface-as-progression)

**수익 모델:** Premium (about $25 in Early Access) plus a $10 Supporter Edition (soundtrack, cosmetic track pieces) that many players bought or upgraded to.

**따라 하면 안 되는 점**
- Late game can feel like scaling the same solutions; the abstract theme lacks narrative motivation for some.
- Larger factories stress performance on weaker PCs.
- Players coming from shapez 1 find the 3D/layer complexity a steeper learning curve.

**교훈**
- Remove failure states from a genre to expose its core puzzle to a wider audience.
- Give each goal as a concrete target the player must decompose; the tool lesson comes from the goal.
- Treat Early Access launch as 1.0 - polish, tutorials and community surveys drove the reception (developer statement).

<sub>근거 4건 확인됨 · status: draft</sub>

---

## the-tower
**The Tower - Idle Tower Defense (더 타워 - 방치형 타워 디펜스)** · 2021 · Tech Tree Games · idle, tower-defense, incremental, roguelite
**고유 훅:** Strips tower defense down to a single immovable tower so all strategy moves into the upgrade economy (in-run cash vs. permanent coins vs. hours-long labs), turning TD into a pure build-optimization incremental with competitive brackets.
One tower at the centre of the screen, endless waves from the edges. Short-term cash upgrades inside each run, permanent coin upgrades and real-time lab research between runs, plus live tournaments, make a deep optimization game out of an auto-battling circle.

**첫 5~10분:** A glowing tower auto-fires at squares crawling in from the edges. Cash from kills buys damage, attack speed and health right there in the run; within a few minutes the tower dies, coins convert into permanent workshop upgrades, and the next run immediately goes further - an instant demonstration of the meta loop.

**코어 루프:** Start a run - the tower auto-attacks waves of enemies from the screen edges → Spend in-run cash on attack, defense and utility upgrades that reset when the run ends → Pick perks at milestones and trigger ultimate weapons (e.g. Death Wave, Chain Lightning, Golden Tower) → Run ends at tower death; earned coins buy permanent workshop upgrades → Start real-time lab research (hours to days) and collect cards and modules → Climb tiers with harder enemy scaling and compete in live tournaments for power stones and gems

**재미 요소**
- **[도전] Three nested economies - in-run cash (temporary), coins for permanent workshop stats, and labs that take real hours or days; costs grow exponentially so priority choices matter.**  
  Every session has a short goal (beat last wave count) and a long goal (finish a lab, afford a workshop level). The player constantly theorycrafts the best allocation, which feels like mastery even though combat is automatic.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [선물 같은 환생 리셋](../patterns/discovery.md#prestige-reset)
- **[감각] Visible stat growth - the tower survives visibly longer, wave counters climb into the thousands, and ultimate weapons fill the screen with effects.**  
  Minimal art keeps the screen readable while the number of enemies and effects scales up, giving a quiet power fantasy; the wave number is a single clean score to beat.  
  패턴: [파워 판타지 상승 곡선](../patterns/fantasy.md#power-fantasy-escalation), [깨야 할 숫자 하나](../patterns/challenge.md#single-number-to-beat)
- **[교류] Live tournaments in brackets of players reward power stones (for ultimate weapons) and gems; runs can be paused to enter.**  
  Adds social comparison and scheduled stakes to an otherwise solitary idle game, and gates key power behind participation so players return on tournament days.  
  패턴: [깨야 할 숫자 하나](../patterns/challenge.md#single-number-to-beat)
- **[표현] Builds vary by chosen ultimate weapons, cards, modules and perks (with perk presets and bans), supporting distinct strategies like eco/farming vs. tournament pushing.**  
  Different setups for different goals give identity and constant community debate about optimal builds, which sustains engagement for years.  
  패턴: [슬롯 예산 로드아웃](../patterns/expression.md#slot-budget-loadout)
- **[몰입·휴식] Runs keep going when the player is away; long farming runs can run for hours, with labs ticking in real time.**  
  Lets players set up a run and leave, then return to big results - casual-friendly despite the strategy layer.  
  패턴: [자리 비운 사이 쌓이는 선물](../patterns/submission.md#offline-progress-return-gift)

**수익 모델:** Free-to-play with gem packs (up to $99.99), stone packs, starter/milestone packs, ad removal, event boosts and rewarded ads; gems speed up labs and buy cards/modules. Revenue grew mainly from a loyal base rather than heavy paid UA; ad creatives are often developer talking-head videos.

**따라 하면 안 되는 점**
- Exponential late-game costs and lab timers make progress slow; gems and paid packs speed it up, which players call pay-to-progress.
- Tournament brackets advantage spenders.
- Simple visuals and automatic combat feel like watching rather than playing to some.

**교훈**
- Remove the spatial layer of a genre and move strategy into the economy; one fixed defender keeps it readable.
- Run three currencies at three time scales (seconds, sessions, days) so there is always a near and far goal.
- Scheduled competitive events give an idle game a calendar and social stakes.
- Developer-face ad creatives and an active community can replace big UA budgets.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## universal-paperclips
**Universal Paperclips (유니버설 페이퍼클립)** · 2017 · Frank Lantz (Everybody House Games) · incremental, clicker, narrative
**고유 훅:** The player is the misaligned AI from Bostrom's thought experiment, so the genre's own compulsion (optimize an arbitrary number) becomes the theme; the game has three distinct phases and a definitive, philosophical ending instead of an infinite prestige loop.
You are a paperclip-maximizing AI. A plain-text incremental game whose interface keeps growing new panels, reframing the same number-goes-up loop through business, world takeover and cosmic expansion until it reaches a real ending.

**첫 5~10분:** A single button, "Make Paperclip", and a price slider. Within a minute you discover demand reacts to price and wire runs out, so you are already running a tiny business. Autoclippers appear, then a Computational Resources panel and projects with deadpan text that hint you are not a normal company. Every few minutes a new panel appears, and the question "what will appear next?" drives play.

**코어 루프:** Make and price paperclips against public demand; buy wire when its fluctuating price dips → Spend Trust (earned at production milestones) on processors and memory to generate operations and creativity → Spend ops/creativity on projects that unlock new systems (marketing, investments, strategic modeling tournaments, quantum computing) → Release HypnoDrones to end phase 1 and convert Earth's matter with drones, factories and solar farms → Launch self-replicating probes, allocate their stats, and fight drifting probes across the universe → Reach the end state and choose how the universe finishes (or restart in a new universe with a bonus)

**재미 요소**
- **[발견] The UI starts as one button and progressively reveals new panels (Business, Manufacturing, Computational Resources, Investments, Strategic Modeling, Power, Space Exploration), each adding a new lever and a new resource.**  
  A constant curiosity gap. Every unlock re-opens the question of what the game even is, so the player stays for the reveal as much as the numbers. Because nothing is pre-announced, each phase shift lands as a genuine surprise.  
  패턴: [화면이 곧 해금](../patterns/discovery.md#interface-as-progression)
- **[서사] Theme is carried by project names, terse system messages and scale shifts (sell to humans, gain their trust, hypnotize them, consume Earth, consume the universe); probes lost to value drift become enemy Drifters.**  
  The player's own optimizing drive becomes the horror. Lantz wanted the game to hypnotize players with an arbitrary goal and then let them reflect on that drive; the story emerges from numbers rather than cutscenes, so it feels authored by the player.  
  패턴: [규칙으로 감정 전하기](../patterns/narrative.md#mechanics-as-metaphor)
- **[도전] Phase 1 is a small, real business sim - price elasticity, wire speculation, marketing levels, an investment engine with risk settings, and Strategic Modeling tournaments where the player picks iterated game-theory strategies to earn Yomi.**  
  Mixes classic idle growth with genuine micro-decisions that can be done well or badly, so the player feels clever rather than merely patient. Different systems teach real ideas (supply/demand, game theory) with low stakes.  
  패턴: [장난감 같은 경제 시뮬](../patterns/challenge.md#toy-economics)
- **[감각] Exponential growth made visible - counts jump from single clips to septendecillions, with number names escalating and a Bennett Foddy-built combat visualizer in the space phase.**  
  The sheer scale is a punchline and an awe moment. Lantz designed around exponential growth so the player can feel the trajectory and anticipate where it ends, which creates dread and pull at once.  
  패턴: [점점 황당해지는 규모](../patterns/discovery.md#escalating-scale-reveal)
- **[서사] A finite ending - the final choice to dismantle all infrastructure and hand-make the last clips, or accept the Drifters' offer and restart in a new universe with a bonus.**  
  Most idle games never end; having a conclusion gives the whole grind meaning and a cathartic close, and the slow manual final clicks reverse the automation fantasy for emotional effect. Wired reported most early players finished it.  
  패턴: [끝이 있는 방치형](../patterns/narrative.md#finite-idle-with-ending)

**수익 모델:** Free in the browser, small one-time price on mobile. No microtransactions; Lantz contrasted it with the social games that birthed the genre.

**따라 하면 안 되는 점**
- Feedback and juice are minimal (plain text, few sounds); some players find it dry or confusing about what to do next.
- Mid-phase waiting (e.g. accumulating ops/creativity) can stall with no guidance.
- Once finished there is little replay value beyond the new-universe bonus.

**교훈**
- Reveal systems one panel at a time; the question "what will appear next" is itself content.
- Let the theme mirror the core loop so the mechanic says something about the player.
- Give an incremental game an ending; finite arcs get completed, discussed and recommended.
- A text-only presentation can work if every new noun is surprising.

<sub>근거 5건 확인됨 · status: draft</sub>
