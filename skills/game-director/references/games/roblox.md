# 로블록스 게임 분석 (18개)

## plus-1-speed-keyboard-escape
**+1 Speed Keyboard Escape** · 2026 · SecretVerse Studio · obby, simulator, incremental
**고유 훅:** Movement itself is the currency - each step permanently raises your run speed, so progress is felt in your thumbs, not just seen in a number.
A 2026 breakout that fuses an obby with a number-go-up simulator - every step on a giant keyboard key adds +1 speed, so you literally get faster as you play, then rebirth for multipliers; it hit a 7M+ concurrent peak.

**첫 5~10분:** You spawn on a world of candy-coloured keyboard keys; each step ticks your speed up and you visibly accelerate. Within a minute you reach a jump you cannot clear yet, learn to stand on a treadmill or grab a wins pad, and within ten minutes you rebirth for a multiplier and run past what stopped you.

**코어 루프:** Run across keyboard-key stages; each key stepped on gives +1 speed → Use the higher speed to clear longer gaps and reach new stages → Grab wins pads on stages you can clear; idle on treadmills for passive speed → Spend wins on trails and auras that multiply gains → Rebirth to reset speed for a permanent multiplier and push further

**재미 요소**
- **[감각] +1 speed per key step, so the avatar visibly and permanently accelerates.**  
  Embodied progress - the reward changes how the game feels, not just a stat; accelerating is inherently thrilling and absurd (great for clips).  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/sensation.md#juicy-core-verb), [움직임이 곧 보상](../patterns/sensation.md#movement-as-currency)
- **[도전] Gaps and stages gated by current speed; falling returns you to the start of the stretch.**  
  Simulator numbers have a concrete obby purpose - you can see the wall your speed will soon break, a near-term goal every minute.  
  패턴: [움직임이 곧 보상](../patterns/sensation.md#movement-as-currency)
- **[몰입·휴식] Treadmills give passive multipliers while idle (Free 1x up to Admin 100x); trails and auras stack multiplicatively; rebirths reset for permanent multipliers.**  
  Idle-friendly for short attention; stacking multipliers produce the number-go-up dopamine of incrementals.  
  패턴: [적은 조작, 큰 결과](../patterns/submission.md#low-input-high-output), [선물 같은 환생 리셋](../patterns/discovery.md#prestige-reset)
- **[교류] Personalized social codes generated in the official Discord (expire after 15 minutes) instead of public codes.**  
  Funnels players into the community and makes codes feel personal and urgent.

**수익 모델:** Free-to-play. Paid treadmill tiers and multiplier boosts (top treadmill tiers appear to be Robux-gated), trails/auras and speed packs. Paying multiplies the idle rate, which is the classic simulator model.

**따라 하면 안 되는 점**
- Shallow, trend-chasing design; easily cloned.
- Paid multipliers dominate progression.
- Likely short lifespan compared with depth-driven hits.

**교훈**
- Make the reward change the feel of play (speed, size, reach) rather than only a counter.
- Give simulator stats a visible physical gate so numbers have purpose.
- Trend-fusion (obby + simulator) can explode on Roblox but needs depth to last.

<sub>근거 4건 확인됨 · status: draft</sub>

---

## 99-nights-in-the-forest
**99 Nights in the Forest (숲속의 99일 밤)** · 2025 · Grandma's Favourite Games · survival, horror, co-op, crafting
**고유 훅:** A campfire that is both your light radius and your progress bar - feeding it pushes the scary forest back, and the 99-night counter turns one cosy-horror camping trip into a run that the whole friend group plans around.
A four-player co-op survival-craft game that turns a "survive N days" Roblox meme into a cosy-scary campfire loop, with a kid-safe monster deer, rescue goals and weekly updates that drove it to a 14M concurrent peak.

**첫 5~10분:** You spawn at a campfire with friends, are told to keep it lit and survive; within a minute you are chopping trees with an axe, and the first night brings the Deer - a two-legged creature that stalks you if you leave the light. You learn the core rule (stay lit, keep the fire fed) by fear, not text, and the night counter ticks to 2 within a few minutes.

**코어 루프:** Gather logs, scrap and food in the forest during the day → Feed the campfire to grow its safe light radius and upgrade the crafting bench → Survive the night - hide in the light, avoid or flash the Deer, fight wolves and cultists → Explore farther each day to find chests, the four lost children and new biomes → Rescue children and reach higher night counts for diamonds and badges → Spend diamonds on classes and talents, then start a new run with a different role

**재미 요소**
- **[감각] The campfire is a visible safe circle; night darkens the map and the Deer only threatens players outside the light. Feeding logs and scrap expands the radius in clear steps.**  
  Turns abstract progress into a physical bubble of safety that you can see shrinking and growing; the edge of the light is a constant tension line that makes every supply trip feel brave.  
  패턴: [안전한 집과 위험한 바깥](../patterns/fantasy.md#tension-calm-alternation)
- **[판타지] The Deer mascot is a creature standing on two legs with an unnerving open mouth, designed to scare without gore so younger players stay.**  
  A single iconic, meme-able antagonist gives kids a safe "brave" story to tell; scary-but-not-traumatic keeps parents and under-13s in, and the creature becomes the thumbnail for every video.  
  패턴: [괴물마다 규칙 하나](../patterns/challenge.md#one-rule-per-monster)
- **[교류] Squads of up to four split roles naturally - one keeps the fire, others scout, chop or fight; friends join via Roblox's friend-join and private servers.**  
  Shared fragile resource (the fire) creates interdependence and blame/praise moments; Roblox's friend graph means the whole group arrives together, so retention is social not individual.  
  패턴: [함께 지키는 연약한 기지](../patterns/fellowship.md#shared-fragile-base), [친구끼리 나누는 역할](../patterns/fellowship.md#friend-squad-roles)
- **[발견] Four missing children are hidden in far corners of the map, guarded by enemies; rescuing them and reaching new biomes (caves, cultist stronghold) is the run's long goal.**  
  Gives exploration a concrete reason and a checklist of four; the curiosity gap ("where is the last kid?") pushes players past the safety circle.  
  패턴: [수집 체크리스트](../patterns/discovery.md#collection-checklist)
- **[표현] Diamonds (earned from chests, badges, the repeatable Cultist Stronghold, or bought) unlock classes with distinct perks and talents; a rotating "stock" decides which classes are buyable.**  
  Classes give a reason to replay the same map with a new role and give friend groups complementary builds; scarcity of stock adds urgency.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [서버 공용 상점](../patterns/fellowship.md#shared-restock-shop)
- **[감각] Client-side instant hit feedback with server verification and rollback; low part/vertex counts so a big forest runs on phones.**  
  Combat feels snappy on low-end mobile, which is most of the Roblox audience; the team accepted small visual glitches for responsiveness.  
  패턴: [너그러운 입력 판정](../patterns/challenge.md#forgiving-input)

**수익 모델:** Free-to-play. Diamonds sold as developer products (roughly 99 Robux for a small pack up to 2,500 Robux for 700) buy classes and talents; class rerolls on the rotating stock cost Robux after one free reroll; limited-time event items. Spending accelerates role variety rather than run success directly, but the stock reroll was seen as a paywall.

**따라 하면 안 되는 점**
- The July 2025 class "stock" system with Robux rerolls drew a player petition calling it a paywall on classes.
- Expensive top classes take very long to earn free, pushing kids toward Robux.
- Late-run nights become repetitive once the fire is maxed; long runs suit friend groups more than solo players.

**교훈**
- Ride a proven platform trend (survive N days) but wrap it in a fresher mood (cosy-horror) - familiar enough to click, new enough to share.
- One iconic, non-gory monster is a marketing asset; design it for thumbnails and fan art.
- Make the base a fragile shared resource so co-op roles emerge on their own.
- Ship small and fast (jam to launch in 3 months), then hold a weekly cadence with live dev-player events before each update.
- Rotating paid shops boost revenue but can read as gating; keep the core role variety reachable through play.

<sub>근거 6건 확인됨 · status: draft</sub>

---

## adopt-me
**Adopt Me! (입양하세요!)** · 2017 · Uplift Games (formerly DreamCraft) · pet-sim, collecting, trading, role-play, social-sim
**고유 훅:** A player-run trading economy built on permanent scarcity; eggs and event pets are retired forever, so the pets you raised in 2019 gain value every year and the real endgame is negotiating trades, not beating content.
A pet-raising and family role-play hangout where you hatch pets, care for their needs to age them up, fuse four of a kind into Neon and Mega-Neon forms, and trade with other players in an economy where retired event pets become blue-chip status symbols.

**첫 5~10분:** You choose to be a parent or a baby, get a free starter egg and a house, and within a minute hatch a dog or cat that follows you. Its need bubbles (hungry, thirsty, sleepy) appear and each one you fulfil pays Bucks and fills an age bar. You walk into town and immediately see other players riding flying dragons and unicorns, which sets the long-term want.

**코어 루프:** Care for your pet's needs (feed, bathe, sleep, play, go to locations) to earn Bucks → Each completed need ages the pet from Newborn up to Full Grown → Spend Bucks or Robux on eggs; hatch to get pets of five rarities → Combine four Full Grown copies into a Neon, and four Neons into a Mega-Neon → Apply Fly and Ride potions to raise a pet's utility and trade value → Trade with other players, chasing retired legendaries and better value → Decorate your house, role-play families, return for seasonal events with limited pets

**재미 요소**
- **[판타지] Pets follow you, can be held, ridden and flown (with potions), and show needs as bubbles; meeting needs earns Bucks and ages the pet through stages Newborn to Full Grown.**  
  Tamagotchi-style nurture turns a collectible into a dependent you care for. Every chore has a visible payoff (age bar, Bucks), and riding or flying a pet you raised delivers a simple, strong fantasy for children.  
  패턴: [돌봄이 애착을 만든다](../patterns/narrative.md#care-builds-attachment)
- **[도전] Four identical Full Grown pets fuse into a glowing Neon; four Full Grown Neons fuse into a Mega-Neon with rainbow effects.**  
  A 4x then 16x copy requirement turns duplicates into progress and gives a clear, visible prestige ladder. Fusion is also the reason to trade, because you need exact copies other players have.  
  패턴: [중복 합쳐 등급 올리기](../patterns/challenge.md#duplicate-merge-ladder)
- **[교류] Two-player trade window with item slots; trade licences required for rare pets, slots expanded from 4 to 9 to 18 after 2020; pets from retired eggs and past events never return.**  
  Permanent scarcity makes the economy, not the content, the long-term game. Negotiation, value lists and 'blue-chip' legacy pets give players a social, status-driven reason to log in years later. Uplift describes it as a full trading economy.  
  패턴: [수집 체크리스트](../patterns/discovery.md#collection-checklist), [플레이어 간 거래 경제](../patterns/fellowship.md#player-trading-economy)
- **[발견] Seasonal and themed eggs and events (e.g. Halloween, Christmas) introduce limited pets for a few weeks, then retire them; hatch results are random within rarity tiers.**  
  Variable reward from hatching combined with a deadline creates urgency, and the guaranteed future scarcity makes every event pet a possible future treasure, so even common hatches feel speculative.  
  패턴: [플레이어 간 거래 경제](../patterns/fellowship.md#player-trading-economy)
- **[표현] Players own and decorate houses and role-play as parents or babies; family role-play was the original core before pets were added in summer 2019.**  
  A home and family roles give a reason to hang out with friends without goals. Pets added a collectible layer on top of an existing social space, which is why the 2019 pet update rapidly grew the game.  
  패턴: [먼저 어울리는 공간](../patterns/fellowship.md#activity-as-social-excuse)

**수익 모델:** Free to play. Robux buys eggs, premium pets, potions (Fly, Ride, age-up), house and furniture packs, vehicles and limited event items; game passes for perks. Paid eggs feed the same scarcity economy that free players trade in, so every purchase adds tradeable value. A real-money grey market for rare pets (up to around US$300) exists off-platform against Roblox rules.

**따라 하면 안 되는 점**
- Scams are endemic; 'trust trades' target young players who lose prized pets, and rare pets sell for real money off-platform.
- Legendary hatch odds are low and Bucks grinding is slow, which frustrates the youngest players.
- Children running up large bills (a reported A$8,000 case) drew parental backlash.
- Without trading or events, the moment-to-moment care loop is thin and repetitive.

**교훈**
- Retiring items permanently turns a collection into an appreciating asset and gives veterans a reason to stay for years.
- A 4-to-1 fusion ladder converts duplicates into progress and gives players a reason to trade.
- Build a social space people already enjoy, then add the collectible layer on top.
- If you add trading, budget for safety systems (licences, confirmations, slot limits) from day one, especially for kids.

<sub>근거 6건 확인됨 · status: draft</sub>

---

## blox-fruits
**Blox Fruits (블록스 피스 / 블록스 프루츠)** · 2019 · Gamer Robot Inc. · action-rpg, anime, grind, pvp
**고유 훅:** Your power set is a random, tradeable, losable fruit you find under a tree or buy from a rotating dealer - character identity is an item with a market price, so luck, trading and grinding all feed one fantasy.
A One Piece-inspired open-sea action RPG where players grind levels across three seas and chase rare devil-fruit powers; random fruit spawns, trading and huge reworks made it Roblox's longest-running mega-hit and set a 2.77M concurrent record in 2024.

**첫 5~10분:** Pick Pirate or Marine, spawn on a starter island, take a bandit quest from an NPC and level up in minutes with big number popups. Within the first ten minutes you see a glowing fruit or players using flashy powers, buy or find your first fruit, and the fantasy of "becoming a fruit user" is set.

**코어 루프:** Take kill quests from island NPCs and grind mobs for EXP and money → Allocate stat points (melee, defense, sword, gun, fruit) and master moves by using them → Hunt spawned fruits, buy from the rotating dealer, or trade for better ones → Fight bosses and raids for awakenings, swords and materials → Sail to new islands and seas as level gates open (First, Second, Third Sea) → Chase endgame - race awakenings, PvP bounty, mythical fruits - then return for each big update

**재미 요소**
- **[판타지] Devil-fruit-style powers (Dragon, Kitsune, Dough, etc.) with flashy, screen-filling moves; mythical fruits as the visible status tier.**  
  Directly sells a popular anime power fantasy to kids who cannot play the licensed games; seeing a high-level player cast a giant dragon is aspirational advertising inside every server.  
  패턴: [파워 판타지 상승 곡선](../patterns/fantasy.md#power-fantasy-escalation), [모두가 보는 공간의 지위 표시](../patterns/fellowship.md#visible-status-in-shared-spaces)
- **[발견] Fruits spawn randomly in the world on a timer and despawn; the fruit dealer's stock rotates on a schedule; a gamepass notifier announces spawns.**  
  Variable-ratio reward embedded in the world - any tree might hold a jackpot - keeps players roaming and checking stock times; scarcity powers the trading economy.  
  패턴: [서버 전체 이벤트](../patterns/discovery.md#world-jackpot-event), [서버 공용 상점](../patterns/fellowship.md#shared-restock-shop)
- **[도전] A level ladder over 2,600 with island level gates, three Seas, raids and boss drops; each big update raises the cap.**  
  Clear long-term goal with frequent level-up feedback; raised caps re-open the ladder so veterans return on update day.  
  패턴: [단계형 난이도 사다리](../patterns/challenge.md#incremental-difficulty-ladder), [규칙은 그대로, 내용은 순환](../patterns/discovery.md#rotating-setting-same-rules)
- **[교류] Player-to-player trading (added Update 15, 2022) creates a fruit market; crews, PvP bounties and raids are group activities.**  
  Trading turns luck into social negotiation and gives every item a known value; community value lists and trading videos extend the game outside itself.  
  패턴: [플레이어 간 거래 경제](../patterns/fellowship.md#player-trading-economy)
- **[발견] Massive, dated "update events" (Kitsune Sep 2024, Dragon Rework Dec 2024, Control Dec 2025) with countdowns, leaks and new fruits; private-server lockouts and hype before launch.**  
  Turns updates into appointments - the countdown creates a collective event, millions log in at once, and charts/front page reinforce it.  
  패턴: [서버 전체 이벤트](../patterns/discovery.md#world-jackpot-event)

**수익 모델:** Free-to-play. Permanent fruits sold for Robux (the reworked Dragon was priced at 5,000 Robux), physical fruits purchasable, and game passes such as 2x Mastery, 2x Money, fruit notifier, extra fruit storage and fast boats. Passes accelerate the grind and luck loop rather than unlocking new content; trading lets paid fruits flow into the economy.

**따라 하면 안 되는 점**
- Fruit reworks converted owned fruits (e.g. Dragon into tokens), making buyers and traders feel cheated.
- Very grindy; scripting/auto-farm exploits and trade scams are endemic.
- Close imitation of One Piece raises copyright concerns.
- Teasers without firm dates fuel speculation and frustration.

**교훈**
- Make the core power an item - findable, tradeable, displayable - so luck, economy and fantasy reinforce each other.
- Treat big updates as scheduled events with countdowns; cap raises bring veterans back.
- Let high-tier players be visible in shared servers; they are ads for the long-term goal.
- Never silently devalue items players paid or traded for; preserve old versions when reworking.

<sub>근거 4건 확인됨 · status: draft</sub>

---

## brookhaven-rp
**Brookhaven RP (브룩헤이븐 RP)** · 2020 · Wolfpaq (creator); Voldex since February 2025 · role-play, life-sim, social-sandbox
**고유 훅:** No progression, no currency grind, no tutorial; every house, car and job is free from second one, so the game is purely a stage and props for player-made drama.
A goal-free small-town life sandbox where you instantly pick a free house, car, job and outfit and improvise stories with strangers or friends; Roblox's default social hangout and its most-visited experience.

**첫 5~10분:** You land in a sunny town with a menu of houses and cars, all free. Within seconds you claim a house, spawn a car and drive past dozens of players doing family, school, police or crime role-play. There is nothing to learn, so the first five minutes are about choosing who to be and who to join.

**코어 루프:** Pick an avatar look and a role (parent, teen, cop, criminal, shop owner) → Claim a house and spawn vehicles and props from free menus → Join or start an improvised story with strangers or friends (family drama, school, heist) → Use locations and interactable props (bank, school, hospital, hidden secrets) as scene sets → Optionally host friends on a private server for a planned role-play or video → Return for weekly update props, houses and seasonal or brand events

**재미 요소**
- **[표현] All roleplay tools (24+ vehicles, 8+ house types, every job and location) are free and spawn instantly from menus; avatar outfits and names can be changed any time.**  
  Zero barrier and zero obligation means the only goal is the story you make. Agency is total, which suits children's pretend play, and nothing ever gates you from joining a friend's scene.  
  패턴: [먼저 어울리는 공간](../patterns/fellowship.md#activity-as-social-excuse)
- **[교류] Servers are always full of people already role-playing; players can join friends directly or host private servers for planned scenes.**  
  Network effects. A populated stage is the product, so the biggest RP game stays the biggest; new players always find people to play with, and the 'default social space' status is hard for clones to copy.  
  패턴: [먼저 어울리는 공간](../patterns/fellowship.md#activity-as-social-excuse)
- **[서사] Emergent stories built from realistic everyday settings (homes, school, hospital, bank, police station) plus hidden secrets and lore spots around the map.**  
  Familiar real-life settings give children a shared script they already know, so improvisation is easy. The stories (family drama, heists) are also perfect short-video material for TikTok and YouTube role-play channels, which recruit new players.  
  패턴: [먼저 어울리는 공간](../patterns/fellowship.md#activity-as-social-excuse)
- **[표현] Paid Premium (around 275 Robux) and VIP passes unlock star-marked mansions, helicopters, jets, special chat tags and no house-switch cooldown; paid cars differ by look, not speed.**  
  Status without power. Paid items read as prestige in a child's social space, so spending is about how you appear in other people's stories rather than winning, which keeps free players welcome.  
  패턴: [모두가 보는 공간의 지위 표시](../patterns/fellowship.md#visible-status-in-shared-spaces)
- **[몰입·휴식] Retro, simple visuals run on low-end phones; no fail states, timers or objectives.**  
  A pastime you return to rather than 'beat'. The game is a comfortable place, not a challenge, and its accessibility on cheap devices widens the audience.

**수익 모델:** Free to play with everything needed to role-play included. Game passes (Premium, VIP, Vehicle Pack, Estates, Music, etc.; about 5,700 Robux for all) sell prestige houses, vehicles, chat tags and host conveniences, not power. Brand collaborations (e.g. Wicked For Good) and private servers add revenue. Huge volume at low revenue per user; estimated US$6-12m per month by third parties.

**따라 하면 안 되는 점**
- Safety and moderation concerns, including inappropriate behaviour and grooming reports in private lobbies.
- Growth is now event-driven; spikes return to the same baseline.
- Fear of monetisation pressure after VC-backed acquisition.
- Little to do for players who do not enjoy improvising; can feel aimless.

**교훈**
- A stage with free props can beat a game with goals when the audience wants to pretend together.
- Network effects are the moat in social games; never gate the first minute or a friend joining you.
- Sell status and convenience, not power, when the social space is the product.
- Familiar real-world settings make improvisation and video content easy.

<sub>근거 4건 확인됨 · status: draft</sub>

---

## dead-rails
**Dead Rails (데드 레일즈)** · 2025 · RCM Games · survival, co-op, horror, western
**고유 훅:** The base is a train you must keep fuelled and moving - every stop to loot is a choice between greed and time, and the journey itself is the progress bar.
A co-op Wild West zombie run where your base is a moving steam train - scavenge fuel, loot towns and hold off the undead at night on an 80 km ride; a familiar moving-base formula in a fresh skin that Roblox's own socials pushed into a 2025 breakout.

**첫 5~10분:** You and up to five friends board a train in the desert, pick a starting class, shovel coal into the furnace and start rolling. Soon the first town appears - you hop off to grab guns, bandages and valuables while zombies stumble in - then night falls and you are shooting from the train roof. The distance counter makes the goal obvious.

**코어 루프:** Fuel the train with coal and anything burnable to keep moving → Stop at towns, forts and landmarks to loot weapons, ammo, healing and sellable valuables → Defend the train at night from zombie hordes, wolves and outlaws → Sell loot for bonds and upgrade the train or kit → Reach the end of the line (or die), earn bonds, unlock classes for the next run

**재미 요소**
- **[도전] Train fuel burns constantly; leaving the train to loot risks it running dry or zombies boarding while you are away.**  
  A constant push-your-luck dial - greed versus safety - that every friend in the squad argues about; tension without complex rules.  
  패턴: [함께 지키는 연약한 기지](../patterns/fellowship.md#shared-fragile-base), [욕심과 안전 사이](../patterns/challenge.md#greed-vs-tempo)
- **[판타지] 1899 Wild West setting with revolvers, shotguns, vampires and undead; train-mounted turrets.**  
  A rare setting on Roblox wrapped around a familiar loop - "most advanced yet acceptable" - so it looks new in a thumbnail but plays instantly.  
  패턴: [이미 아는 규칙 빌려 오기](../patterns/challenge.md#familiar-ruleset-as-onboarding)
- **[교류] Squads split jobs - driver/stoker, looters, defenders on the roof.**  
  Natural role division without a class system; one shared vehicle keeps the group physically together and talking.  
  패턴: [함께 지키는 연약한 기지](../patterns/fellowship.md#shared-fragile-base), [친구끼리 나누는 역할](../patterns/fellowship.md#friend-squad-roles)
- **[발견] Procedural landmarks along the line (towns, forts, a castle, a lab) with unique loot and bosses.**  
  The "what is at the next stop?" curiosity pulls the run forward; rare landmarks become rumours and video topics.  
  패턴: [함께 지키는 연약한 기지](../patterns/fellowship.md#shared-fragile-base)
- **[표현] Bonds earned per run unlock classes with different starting kits and perks.**  
  Meta-progression gives losing runs a payout and gives friend groups complementary roles.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks)

**수익 모델:** Free-to-play. Robux buys classes, bonds and convenience items; GameAnalytics reports revenue in the millions of dollars per month at its peak but gives no breakdown. Paid classes speed up runs rather than changing the train loop.

**따라 하면 안 되는 점**
- Content runs out quickly once the route is known; player counts fell sharply after the peak.
- Alpha-quality bugs and balance at launch.
- Success leaned heavily on Roblox's own promotion and creators, not long-term depth.

**교훈**
- A moving base creates push-your-luck decisions for free.
- Pair a proven loop with an under-used setting for "new but familiar".
- Distribution (platform features, creators) can matter more than polish - prepare a clip-friendly hook before launch.
- Plan post-breakout content early; Roblox hits decay fast without it.

<sub>근거 2건 확인됨 · status: draft</sub>

---

## doors
**DOORS (도어즈)** · 2022 · LSPLASH · horror, roguelite, co-op, puzzle
**고유 훅:** A roster of entities, each with a single telegraphed counter-rule (lights flicker = hide in a closet; do not look at Eyes; stay silent near Figure) - horror as a rule-learning game where knowledge is the progression.
A co-op horror run through 100 procedurally assembled hotel rooms where each monster has one readable rule (hide, look away, crouch, run), turning jumpscares into learnable puzzles that groups of friends scream through together.

**첫 5~10분:** You queue in an elevator with up to three friends, drop into a dim hotel and start opening numbered doors. Within a few rooms the lights flicker and a roaring entity (Rush) sweeps through - first-timers die, learn "hide in closets", and immediately want another run. Death screens give a short hint about what killed you.

**코어 루프:** Queue in the elevator lobby with friends and buy pre-run items with knobs → Open numbered doors, search drawers for gold, keys and tools → Read entity cues (flicker, sound, eyes) and apply the counter → Survive scripted set pieces - the Library puzzle with Figure at door 50, Seek chases, the Electrical Room at door 100 → Die or finish the floor, earn knobs and achievements, unlock the next floor or modifiers

**재미 요소**
- **[도전] Each entity has one audio/visual telegraph and one counter (e.g. flickering lights warn of Rush - hide in a closet; Screech - look at it; Eyes - look away; Figure is blind - move quietly).**  
  Makes horror fair and learnable; the first death is a scare, the second is a lesson, the third is mastery. Players become experts and teach friends, which is social currency.  
  패턴: [적 의도 공개](../patterns/challenge.md#telegraphed-intent), [괴물마다 규칙 하나](../patterns/challenge.md#one-rule-per-monster)
- **[감각] Scripted chase set pieces (Seek runs through hallways with obstacles; Figure in the Library and Electrical Room) between procedural rooms.**  
  Alternates slow searching tension with bursts of adrenaline; set pieces give memorable peaks that are the clips players share.  
  패턴: [손으로 만든 조각 무작위 조립](../patterns/discovery.md#random-section-assembly)
- **[교류] Up to four players run together; dead players spectate; shared screams and "who opened that door" moments.**  
  Horror is better with friends - fear becomes laughter. Spectating keeps dead friends engaged and invested in the survivor.  
  패턴: [한눈에 읽히는 장면](../patterns/fellowship.md#instantly-readable-clip)
- **[발견] Hidden subfloors (The Rooms, The Backdoor via lobby, Outdoors), secret achievements, and a second floor (The Mines, Aug 2024) with new entities.**  
  Secrets fuel theorycraft, wiki-reading and YouTube "secret" videos; new floors reset expert knowledge so veterans become learners again.  
  패턴: [엔딩 뒤에도 커지는 게임](../patterns/discovery.md#the-game-keeps-getting-bigger)
- **[도전] Modifiers (added Aug 2023) let players change run parameters after a clear, adjusting knob rewards up or down.**  
  Experts self-select difficulty for higher payout; a granular ladder extends life without new rooms.  
  패턴: [단계형 난이도 사다리](../patterns/challenge.md#incremental-difficulty-ladder)

**수익 모델:** Free-to-play. Knobs (earned each run or bought in packs, e.g. 6,000 for 999 Robux) buy pre-run items and item skins; Robux revives let a player continue a run after death; codes and group joins give free revives. Revives monetize the moment of loss without changing the rules of the scare.

**따라 하면 안 되는 점**
- Long gaps between major floors; players burned through content and waited about two years for Floor 2.
- Paid revives can feel like buying past the challenge in a game about learning.
- Some jumpscares are too intense for the younger end of the audience.

**교훈**
- Give every threat one clear tell and one counter; fairness turns scares into replayable mastery.
- Put hand-made set pieces at fixed beats inside procedural content to create shareable peaks.
- Let dead players spectate so co-op sessions stay together.
- Hide secrets; they produce community content for free.
- Monetize recovery from failure (revives) sparingly so skill still matters.

<sub>근거 4건 확인됨 · status: draft</sub>

---

## dress-to-impress
**Dress to Impress (드레스 투 임프레스)** · 2023 · Gigi / Dress To Impress Group · fashion, party-game, social-competition, dress-up
**고유 훅:** Your peers are the judges; a timed dress-up round ends in a live catwalk where the whole server votes, so self-expression becomes a public performance with an instant social verdict.
A round-based fashion contest where everyone gets a theme and a short timer to build an outfit from a dressing room, then walks a runway and is star-rated by the other players; a quick, funny, judge-each-other party game.

**첫 5~10분:** You spawn in a lobby, a theme is announced (for example 'Y2K' or 'Villain') and a timer starts. You run into a dressing room with racks of clothes, hair, makeup and nails, assemble a look in a few minutes, then everyone lines up and walks the runway one by one while stars are cast. Within ten minutes you have competed, laughed at others' interpretations and seen a podium.

**코어 루프:** Receive a random theme at round start → Dress your avatar in about 6 minutes using clothes, hair, makeup, skin tone and nails (item limit per outfit) → Walk the runway with a pose while the server rates each look 1-5 stars → See the top three on a podium; earn currency and rank progress → Unlock new items with currency, Robux or limited codes; follow quests and story events → Return for seasonal events and brand collaborations with new themes and items

**재미 요소**
- **[표현] Deep dressing room (layered clothing, hair, makeup, skin tone, nail colour) used under a 360-second timer with a limit of 18 items per outfit, against a random theme.**  
  Constraints (theme, time, item cap) turn open-ended dress-up into a creative puzzle. The timer keeps rounds snappy and forgives imperfection, and interpreting a vague theme lets players show wit as well as taste.  
  패턴: [제한 시간 창작과 투표](../patterns/expression.md#creation-round-and-vote)
- **[교류] Every player walks the runway in turn and the others rate each look 1-5 stars; the top three appear on a podium.**  
  Peer judging gives instant social feedback and spectacle. Watching others' interpretations is entertaining in itself, and being on the podium is public recognition that a solo dress-up game cannot give.  
  패턴: [제한 시간 창작과 투표](../patterns/expression.md#creation-round-and-vote)
- **[감각] Roblox's 'signature jank' (clipping clothes, odd poses such as the viral 'Pose 28') is left in; outfits are often absurd or comedic.**  
  Low fidelity lowers the stakes and makes failures funny; jank produces shareable moments and memes on TikTok, which recruited a wider, older audience than typical Roblox games.  
  패턴: [허우적대는 몸 개그](../patterns/sensation.md#clumsy-body-comedy)
- **[발견] Personal ranks unlock items; limited-time story quests (starting Halloween 2024, centred on the nail technician Lana) and codes add exclusive items; brand events with Charli XCX, Lady Gaga and Wicked For Good.**  
  Collection depth gives a reason to keep playing between rounds, and narrative events and celebrity collaborations turn a party game into a live service with news hooks.  
  패턴: [수집 체크리스트](../patterns/discovery.md#collection-checklist)
- **[판타지] Borrowed structure from mobile fashion games (Covet Fashion, Love Nikki) but played live with a room of real people on a catwalk.**  
  Being a model and stylist is a strong aspirational fantasy, and Roblox avatars make it about 'you' rather than a doll.  
  패턴: [이미 아는 규칙 빌려 오기](../patterns/challenge.md#familiar-ruleset-as-onboarding)

**수익 모델:** Free to play. Items can be bought with in-game currency or Robux, plus a VIP pass and premium outfit packs, limited-time codes and event items. Spending buys more ways to express yourself in the vote, never a direct score boost, so it fits the fun; brand collaborations add sponsorship revenue.

**따라 하면 안 되는 점**
- Spite and tactical voting (giving one star regardless) undermines the fairness of the runway.
- Creator controversy in 2024 split the community.
- A limited code crashed the Winter 2024 update; event launches can overload servers.
- The audience fit of fashion and body themes for very young players has been questioned.

**교훈**
- Constraints (theme, timer, item cap) turn a sandbox into a game.
- Make peers the judges to get instant social stakes and spectacle, but design against spite voting.
- Low fidelity and comedy make failure shareable and lower the barrier for non-gamers.
- Remix a proven mobile genre into a live, shared room.

<sub>근거 6건 확인됨 · status: draft</sub>

---

## fisch
**Fisch (피쉬)** · 2024 · WoozyNate (ownership passed to DoBig Studios Nov 2024, returned to the creator Aug 2025) · fishing, collecting, exploration, simulator
**고유 훅:** A real skill minigame (timed cast and a reel bar you must keep over a darting fish) inside a Roblox collecting sim, so every rare catch feels earned, not just rolled.
An open-world fishing game with a skill-based cast and reel minigame, an ever-growing bestiary across islands, and fish with hundreds of thousands of mutation and size variations; positioned as a less grindy alternative to Roblox simulators.

**첫 5~10분:** You start at a harbour town with a basic rod. Hold to charge a cast, wait for a bite, then a reel bar appears and you keep a slider on a moving fish icon. Your first catch shows size, weight and maybe a mutation, then you sell it, buy a better rod and see a boat and other islands calling on the horizon.

**코어 루프:** Charge and time a cast; wait for a bite → Play the reel minigame (keep the catch bar over the moving fish) to land it → Log the fish in the bestiary with size, weight, mutation and rarity → Sell or appraise catches for money; buy rods, bait and boats → Travel to new islands and biomes with new fish, puzzles and lore → Enchant rods and chase event bosses and limited fish in weekly updates

**재미 요소**
- **[도전] Cast power bar plus a reel minigame where a player-controlled bar must stay over a fish icon that darts faster for rarer fish; rods change bar size and control.**  
  Skill makes rarity feel earned and gives a mastery curve; upgrading rods visibly makes the minigame easier, so gear feels meaningful. It was the explicit middle ground between grindy fishing sims and pure skill.  
  패턴: [반복 속 작은 실력 테스트](../patterns/challenge.md#micro-skill-inside-routine)
- **[발견] An ever-expanding bestiary; some fish have over 400,000 possible variations from size, weight and mutation.**  
  A checklist plus near-infinite variation means every catch might be unique; completionists and luck-chasers both have goals, and rare variants are screenshot material.  
  패턴: [수집 체크리스트](../patterns/discovery.md#collection-checklist), [변종·돌연변이 수집](../patterns/discovery.md#variant-and-mutation-collection)
- **[발견] Open world of islands and biomes reached by boat, with hidden areas, puzzles and lore; update names (e.g. Mariana, Astral, Skycrest) add new regions.**  
  Exploration gives a reason to travel beyond the best grinding spot and gives updates a place to live, creating 'new map' excitement every few weeks.  
  패턴: [규칙은 그대로, 내용은 순환](../patterns/discovery.md#rotating-setting-same-rules)
- **[교류] Shared servers where players fish side by side and limited event bosses or rare spawns appear for everyone.**  
  Fishing is a low-attention activity, so players chat while they play; shared rare spawns create crowd moments.  
  패턴: [서버 전체 이벤트](../patterns/discovery.md#world-jackpot-event)

**수익 모델:** Free to play with game passes, Robux rods and cosmetics, and limited-stock paid items. The DoBig period showed the danger; a limited item whose stock was raised after selling out angered players and helped push some to the simpler competitor Fish It!. After the creator returned, intrusive monetization was reduced.

**따라 하면 안 되는 점**
- Monetization changes under the acquiring studio (limited stock raised after selling out) broke trust.
- Some players found the reel minigame tedious when grinding large numbers of fish.
- A simpler, luck-based clone (Fish It!) overtook it with younger players, showing a skill barrier can cap reach.

**교훈**
- A light skill check inside a collection game makes rare rewards feel earned.
- Combinatorial variants (size, weight, mutation) let a modest species list feel endless.
- Fake scarcity (raising limited stock) destroys trust faster than any content can rebuild it.
- If your core needs skill, expect a low-skill competitor to take the youngest audience; consider an auto mode.

<sub>근거 4건 확인됨 · status: draft</sub>

---

## fish-it
**Fish It! (피쉬 잇!)** · 2024 · Fish Atelier · fishing, collecting, idle, simulator
**고유 훅:** Auto-fish turns the game into an idle collection machine that runs while you are away, and Roblox's engagement-weighted discovery rewarded those long sessions.
A stripped-down, luck-based fishing sim (cast, click to reel, sell, upgrade) with an unlockable auto-fish mode, over a million fish variants shown with '1 in X' odds, and battle-pass events; the surprise sim hit of late 2025 and 2026.

**첫 5~10분:** You cast with a click, reel with a few taps and a fish pops out with a rarity label and '1 in X' odds. You sell, buy a better rod, and see a much rarer fish someone else just caught announced or displayed. Soon you unlock auto-fishing and can leave the game running.

**코어 루프:** Cast and click to reel (luck decides the catch) → See rarity and '1 in X' odds; log the fish → Sell for coins, upgrade rods (six tiers, Common to Mythic) and enchant them → Unlock new islands (eight, from Fisherman Island to Esoteric Depths) and dive for secrets → Turn on auto-fish and let catches accumulate → Join event passes and expansions (e.g. Lava Basin with charm crafting)

**재미 요소**
- **[발견] Over one million fish variations from species, mutations and rarity modifiers, each shown with '1 in X' odds.**  
  Showing odds turns every rare catch into a bragging number and lets players feel the size of a jackpot; variable reward on every cast.  
  패턴: [수집 체크리스트](../patterns/discovery.md#collection-checklist), [확률 공개와 행운 자랑](../patterns/discovery.md#show-the-odds), [변종·돌연변이 수집](../patterns/discovery.md#variant-and-mutation-collection)
- **[몰입·휴식] Unlockable auto-fish casts and reels automatically; average session about 77 minutes.**  
  AFK progress lets players collect while doing other things, and long sessions feed Roblox's recommendation algorithm, creating a discovery feedback loop.  
  패턴: [적은 조작, 큰 결과](../patterns/submission.md#low-input-high-output), [손으로 하다 자동화로](../patterns/submission.md#earned-automation)
- **[도전] Rod tiers, enchanting for stat buffs, charm crafting and island unlocks.**  
  A simple upgrade ladder gives clear next goals with almost no skill requirement, widening the audience compared with Fisch's skill minigame.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [움직임이 곧 보상](../patterns/sensation.md#movement-as-currency)
- **[교류] Players fish side by side on shared islands and chat while auto-fishing.**  
  Low-attention play leaves room to socialise, which suits Roblox's hangout culture.  
  패턴: [먼저 어울리는 공간](../patterns/fellowship.md#activity-as-social-excuse)

**수익 모델:** Free to play. Game passes such as Advanced Luck (545 Robux for permanent +150% luck), VIP, Diving Kit, boats and double XP; Robux mystery crates for rod skins; a Classic Event Pass with a free tier and a paid skip. Selling luck fits the odds-driven fun but edges toward pay-to-win.

**따라 하면 안 되는 점**
- Called a copycat of Fisch from launch.
- Flat CCU curves led a creator to question bot or AFK inflation.
- Luck passes and paid crates push odds-for-money.
- CCU has fallen substantially since the spring 2026 peak.

**교훈**
- Lowering skill and adding auto modes can widen reach beyond a more skilful original.
- Show odds; a '1 in 50,000' label turns luck into status.
- When a competitor angers players with monetization, a fair, simpler alternative can capture them quickly.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## forsaken
**Forsaken (포세이큰)** · 2024 · Forsaken Dev Team · asymmetric-horror, pvp, multiplayer
**고유 훅:** A playable cast built entirely from Roblox's internal folklore - kids get to be or be hunted by the creepypasta figures they grew up hearing about.
An 8-versus-1 asymmetric horror game in the Dead by Daylight mould whose survivors and killers are Roblox's own myths and legends (Guest 666, John Doe, 1x1x1x1, Shedletsky), turning platform nostalgia into a character roster.

**첫 5~10분:** You join a lobby cabin, pick a default survivor and wait for the round. Eight survivors drop into a map while one player is chosen as a killer drawn from Roblox legend; generators must be repaired as a chase music sting tells you the killer is near. Each character's ability is a single key, so the first round teaches itself.

**코어 루프:** Queue in the lobby; one player is chosen as Killer, eight as Survivors → Survivors repair generators using abilities and stamina while hiding and stunning the Killer → Killer hunts with a unique kit and tries to eliminate everyone before time runs out → Earn points and XP based on performance → Spend points on new survivors, killers and skins; prestige and repeat

**재미 요소**
- **[판타지] Roster of Roblox legends - John Doe, Jane Doe, Guest 666, 1x1x1x1 as killers or survivors, Builderman and Shedletsky - with maps recreating classic Roblox places.**  
  Nostalgia and in-group identity; the characters already have fan lore, so every new character announcement is a community event.  
  패턴: [이미 아는 규칙 빌려 오기](../patterns/challenge.md#familiar-ruleset-as-onboarding)
- **[도전] 8v1 asymmetric rounds with generators, stamina and per-character abilities; each character has built-in strengths and drawbacks (e.g. Jane Doe discourages duplicates in a lobby).**  
  Asymmetry gives two games in one; character kits create a learnable matchup meta that keeps experts theorycrafting.  
  패턴: [1대 다수 비대칭](../patterns/challenge.md#asymmetric-1-vs-many)
- **[교류] Being the killer is a rare, high-agency turn; survivors coordinate rescues and stuns.**  
  The most dangerous thing on the map is another human, so stories are emergent and social; the rare killer turn is a lottery reward.  
  패턴: [짧은 숨은 역할 라운드](../patterns/fellowship.md#tiny-hidden-role-round)
- **[발견] Secret quest chains (Jane Doe unlocked through a four-part quest in the hidden Basement under the lobby) and limited-time events.**  
  Hidden unlocks create rumours, guides and lobby exploration; a free unlock via secret earns goodwill.  
  패턴: [엔딩 뒤에도 커지는 게임](../patterns/discovery.md#the-game-keeps-getting-bigger)
- **[표현] Characters bought with earned points; prestige skins and event skins.**  
  A visible roster collection; prestige skins signal veteran status.  
  패턴: [수집 체크리스트](../patterns/discovery.md#collection-checklist)

**수익 모델:** Free-to-play. Characters mainly unlocked with earned points; Robux sells skins, some characters, and point boosts. Cosmetics and roster access are the spend; the 8v1 balance is kept mostly separate from payment.

**따라 하면 안 되는 점**
- A May 2025 ownership dispute among developers shook community trust.
- Balance swings between killers and survivors after patches.
- Long queues to get the killer role in a 9-player lobby.

**교훈**
- Borrow a proven genre (asymmetric horror) and localize it to the platform's own culture.
- Characters with existing fan lore make every roster drop a community event.
- Hide at least one free unlock behind a secret to drive exploration and goodwill.
- Decide ownership and revenue split inside a volunteer team before the game blows up.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## grow-a-garden
**Grow a Garden (그로우 어 가든)** · 2025 · BMWLux / Splitting Point Studios (Jandel), with DoBig Studios as minority owner · farming-sim, idle, collecting, social-sim
**고유 훅:** A global, timed seed shop plus server-wide weather mutations make an idle farm a shared, live event; everyone in the server watches the same restock and the same rare weather, so a solo chore becomes a group moment.
A no-combat Roblox farming idle game where crops keep growing while you are offline, a shared seed shop restocks every five minutes, and rare weather mutations turn a quiet plot into a jackpot you show off to the whole server.

**첫 5~10분:** You spawn on an empty plot in a row of other players' gardens with a few Sheckles and a carrot seed. Planting takes one tap, a sprout appears at once, and within a minute you harvest, walk to the sell stand and see coins jump. The seed shop timer is already ticking toward the next restock, and you can see a neighbour's giant glowing fruit next door, so you learn both the loop and the aspiration in under five minutes.

**코어 루프:** Plant seeds on your plot (one tap per seed, multi-harvest plants keep fruiting) → Wait or go offline while crops grow; return to a fuller garden → Harvest and sell at the stand for Sheckles → Check the shared seed and gear shop every 5-minute restock for rare seeds before they sell out → Buy better seeds, sprinklers and pets from eggs that boost growth or mutations → Hope for weather (rain, thunderstorms, admin events) that mutates fruit into far more valuable variants → Show off, trade or gift rare fruit and pets; chase new weekly update plants and limited events

**재미 요소**
- **[몰입·휴식] Crops grow in real time even while the player is logged out; returning shows bigger plants and new fruit waiting to be harvested. There is no combat, no fail state and no time pressure to play.**  
  Offline growth turns absence into progress, so the game rewards coming back rather than punishing leaving. The developer called offline growth novel for Roblox, and the calm, fail-free tone lets young players hang out without stress.  
  패턴: [적은 조작, 큰 결과](../patterns/submission.md#low-input-high-output), [자리 비운 사이 쌓이는 선물](../patterns/submission.md#offline-progress-return-gift)
- **[교류] One seed shop and gear shop shared by the whole server restocks every 5 minutes with a random stock; rare seeds appear briefly and the restock countdown is always visible.**  
  A visible shared timer creates appointment play in five-minute slices and a variable reward each time. Because everyone sees the same shop, players call out rare stock, rush together and talk about it, which YouTuber Leah Ashe credited with keeping players engaged.  
  패턴: [서버 공용 상점](../patterns/fellowship.md#shared-restock-shop)
- **[발견] Weather events (rain, frost, thunderstorms and developer-triggered "admin abuse" events) apply random mutations to growing fruit that multiply its sell value; mutated fruit is visibly different (glowing, frozen, shocked).**  
  A slot-machine layer sits on top of a predictable farm. The player cannot control weather, so every storm is a lottery the whole server shares, and a lucky mutation creates a story and a screenshot. The predictable base keeps the gamble feeling like a bonus, not a loss.  
  패턴: [서버 전체 이벤트](../patterns/discovery.md#world-jackpot-event), [변종·돌연변이 수집](../patterns/discovery.md#variant-and-mutation-collection)
- **[표현] Gardens sit side by side on one server map; anyone can walk into a neighbour's plot and see what they have grown, including oversized and mutated fruit.**  
  Making progress physically visible turns a private farm into a social flex. Naavik notes Roblox hits must make menu-based mobile systems walkable, visible and shareable, and neighbouring farms do exactly that for FarmVille-style progress.  
  패턴: [모두가 보는 공간의 지위 표시](../patterns/fellowship.md#visible-status-in-shared-spaces)
- **[교류] Live "admin abuse" events where the developer joins servers and triggers rare weather or giveaways, including the staged "admin war" with Steal a Brainrot on 23 August 2025.**  
  Players log in at a fixed time because something rare and unrepeatable will happen to everyone at once. The scarcity and spectacle produce FOMO and creator content, and the rivalry framing turned two games' events into a platform-wide moment.  
  패턴: [서버 전체 이벤트](../patterns/discovery.md#world-jackpot-event)
- **[도전] Pets hatched from eggs give passive boosts (growth speed, mutation chance), and players optimise plant mix, sprinklers and pet loadouts to maximise income per hour.**  
  Zero-skill entry hides a long optimisation tail. Casual players never need it, while engaged players get a numbers game that justifies months of play and gives them knowledge to share.  
  패턴: [수집 체크리스트](../patterns/discovery.md#collection-checklist), [쉬운 겉, 깊은 최적화](../patterns/expression.md#easy-surface-deep-optimisation)

**수익 모델:** Free to play. Robux developer products skip growth timers, buy restock-shop items and rare seeds instantly, buy eggs and gear, and (per Naavik and Wikipedia) steal crops from neighbours; limited-time event shops and weekly update items create urgency. Paid shortcuts sit on top of a loop that is fully playable for free, so spending feels like speeding up rather than unlocking, though co-owner DoBig drew criticism for excessive monetization.

**따라 하면 안 되는 점**
- Critics called it shallow, a standard AFK game that looks like a prototype; the depth is in luck and numbers, not play.
- Monetization pushed harder after DoBig's involvement, and paid stealing and shop skips feel unfair to young players.
- The trading economy was fragile; RoWatcher reports a duplication exploit and a roughly 99.8% CCU collapse from the peak, showing the risk of an economy that is the main reason to play.
- Analysts briefly alleged bot inflation of CCU (later retracted), a reminder that viral numbers attract scrutiny.

**교훈**
- Make absence productive (offline growth) so returning always feels like opening a present.
- A visible shared countdown (5-minute restock) gives a calm game a heartbeat and a reason to talk to strangers.
- Put a luck layer (mutations) on top of a predictable base loop so jackpots feel like a bonus, not a gamble you can lose.
- Turn menu progress into something other players can walk up to and see.
- Treat a live economy as critical infrastructure; one exploit can erase a hit faster than any competitor.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## murder-mystery-2
**Murder Mystery 2 (머더 미스터리 2)** · 2014 · Nikilis · social-deduction, party, pvp
**고유 훅:** A tiny, readable hidden-role round where the weapon you flaunt is a collectible with community market value - round play and trading reinforce each other.
A quick-round social deduction game - one secret Murderer, one Sheriff, everyone else Innocent - whose knife and gun skins became one of Roblox's biggest trading economies, keeping a decade-old game in the top 10.

**첫 5~10분:** You load into a lobby, get teleported to a map and see your role card - most likely Innocent. You collect coins scattered on the map, hear a scream, and see someone with a knife; within three minutes you have died or watched the Sheriff take a shot. The next round you might be the Murderer, which is the hook.

**코어 루프:** Get a random role - Murderer, Sheriff or Innocent - on a rotating map → Innocents collect coins and survive; Sheriff deduces and shoots; Murderer hunts unseen → If the Sheriff dies, their gun drops and any Innocent can become the hero → Round ends in a few minutes; earn coins and XP → Spend coins/Robux on boxes for knife and gun skins, then trade and show them off

**재미 요소**
- **[교류] Hidden roles with asymmetric goals; the Murderer must hide in a crowd; the Sheriff gets one gun and a miss can kill an Innocent.**  
  Simple bluff and deduction that kids grasp instantly; suspicion and betrayal create stories and banter among friends.  
  패턴: [짧은 숨은 역할 라운드](../patterns/fellowship.md#tiny-hidden-role-round)
- **[판타지] Being picked as the Murderer (random, with a visible chance boost via perks) gives a short power-trip round.**  
  Rare high-power role is a variable reward - every round is a lottery for the fun role, which drives "one more round".  
  패턴: [한 판 더 (게임 오버 훅)](../patterns/submission.md#one-more-run), [짧은 숨은 역할 라운드](../patterns/fellowship.md#tiny-hidden-role-round)
- **[감각] Dropped gun when the Sheriff dies lets any Innocent grab it and become the hero.**  
  Comeback mechanic that keeps everyone alive invested until the end; produces clutch moments for clips.  
  패턴: [구조가 곧 메커니즘](../patterns/fellowship.md#rescue-is-a-mechanic)
- **[표현] Knife and gun skins in tiers (Godly, Chroma, Ancient, Unique) from boxes and seasonal events; event items start abundant and appreciate as supply shrinks.**  
  Your weapon is visible only when you use it, so pulling a rare knife as Murderer is a status reveal; scarcity and seasonality create collector psychology.  
  패턴: [수집 체크리스트](../patterns/discovery.md#collection-checklist), [플레이어 간 거래 경제](../patterns/fellowship.md#player-trading-economy), [모두가 보는 공간의 지위 표시](../patterns/fellowship.md#visible-status-in-shared-spaces)
- **[교류] Player trading with community-made value lists (no official list from the developer), trading Discords and value YouTube videos.**  
  A meta-game outside rounds; trading builds social status and lets players who lose rounds still "win" economically.  
  패턴: [플레이어 간 거래 경제](../patterns/fellowship.md#player-trading-economy)

**수익 모델:** Free-to-play. Weapon boxes and Godly bundles for Robux, seasonal event passes and event currencies, radio/elite game passes. All purchases are cosmetic; trading gives paid items a resale value, which increases willingness to pay.

**따라 하면 안 되는 점**
- Trading scams (fake middlemen, item switching) and a 2017 duplication glitch that forced trading to be paused.
- Gameplay has changed little in a decade; rounds can feel samey.
- Teamers and murderer camping can spoil public rounds.

**교훈**
- A 3-minute hidden-role round is enough of a core if roles rotate and stakes flip.
- Cosmetics shown at the moment of power (the kill) are worth more than cosmetics always on screen.
- Seasonal limited items that appreciate over time sustain a trading meta for years.
- Give everyone left a way to be the hero (dropped weapon) so the round stays tense.

<sub>근거 2건 확인됨 · status: draft</sub>

---

## pet-simulator-99
**Pet Simulator 99 (펫 시뮬레이터 99)** · 2023 · BIG Games · simulator, collecting, incremental, trading
**고유 훅:** Rarity tiers so extreme (Huge, Titanic, Gargantuan) that a single hatch triggers a server-wide announcement or cutscene, turning a solo egg-opening into a public celebrity moment and a tradeable fortune.
A clicker-incremental collecting sim where you hatch pets from eggs, send them to break coins and chests, unlock new zones with ever-bigger numbers, and chase server-announced Huge, Titanic and Gargantuan pets that anchor a huge trading economy.

**첫 5~10분:** You click on coins, your starter pets swarm and break them, coins burst out, and within a minute you can afford your first egg. Hatching plays a short animation and reveals a pet that immediately helps you farm faster. The next zone's gate and price are visible, and you may see an announcement that someone in the server hatched a Huge.

**코어 루프:** Send pets to break coins, chests and breakables in the current zone → Spend currency on eggs; hatch pets with escalating rarity (Normal, Golden, Rainbow, Huge, Titanic, Gargantuan) → Equip the best pets, fuse or upgrade to Golden and Rainbow variants → Unlock the next zone (numbers scale into quintillions) and stronger eggs → Trade in the Trading Plaza or Auction Board to complete collections and build value → Join weekly Saturday updates and biweekly events with limited pets before they vanish

**재미 요소**
- **[발견] Egg hatching with long-odds tiers; Huge, Titanic and Gargantuan pets are announced to the server and a Gargantuan hatch plays a server-wide cutscene.**  
  Variable ratio rewards with social amplification. The jackpot is not only valuable but public, so luck becomes status, and spectators feel the near-miss excitement too.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/sensation.md#juicy-core-verb), [확률 공개와 행운 자랑](../patterns/discovery.md#show-the-odds)
- **[감각] Pets swarm breakables and shower coins; numbers scale to quintillions; every zone unlock opens a new biome.**  
  Constant visible growth (more pets, bigger numbers, new zones) feeds the incremental feeling of always progressing, with minimal input.  
  패턴: [적은 조작, 큰 결과](../patterns/submission.md#low-input-high-output), [파워 판타지 상승 곡선](../patterns/fantasy.md#power-fantasy-escalation)
- **[교류] Trading Plaza and a 60-second Auction Board; community value lists price pets in diamonds (e.g. a Huge Classic Dragon around 119 million diamonds).**  
  A market gives purpose to duplicates and long-term status to rare pets; negotiating and flipping is its own game for older players.  
  패턴: [플레이어 간 거래 경제](../patterns/fellowship.md#player-trading-economy)
- **[도전] Weekly updates every Saturday at 5pm GMT and roughly biweekly events with exclusive pets that become permanently unobtainable.**  
  Reliable cadence builds a weekly ritual, while time-limited exclusives create FOMO and keep the economy moving.  
  패턴: [수집 체크리스트](../patterns/discovery.md#collection-checklist), [서버 전체 이벤트](../patterns/discovery.md#world-jackpot-event), [플레이어 간 거래 경제](../patterns/fellowship.md#player-trading-economy)
- **[표현] Pet variants (Golden, Rainbow, Shiny) and equipped loadouts are visible following the player around the world.**  
  Your collection is your outfit; rare pets trailing behind you are a walking trophy cabinet that other players notice.  
  패턴: [모두가 보는 공간의 지위 표시](../patterns/fellowship.md#visible-status-in-shared-spaces)

**수익 모델:** Aggressive. Game passes (about 8,000 Robux total) sell better odds on the core random outcome (Lucky, Ultra Lucky, Magic Eggs, Huge Hunter), extra hatches (Triple, Octuple Eggs), plus 400-Robux exclusive eggs, a Forever Pack whose price rises with progress, limited event pets and toy codes. Monetization is fused with the gacha fun, which works commercially but draws loot-box and pay-to-win criticism.

**따라 하면 안 되는 점**
- Selling better odds on the core random outcome is loot-box-like and targeted at minors; petitions and watchdog concerns.
- Power creep crashes values of older pets (some lost 40% after one update), creating a spending treadmill.
- NFT pets (2021) and alleged flooding of the Titanic economy damaged trust.
- DMCA takedowns against similar games drew a boycott trend.

**교훈**
- Make rare luck public; a jackpot others see is worth more than one they do not.
- Fixed weekly update times build habit more reliably than irregular big drops.
- Escalating numbers and new zones keep incremental loops feeling fresh, but each new tier devalues the old; plan for it.
- Do not sell odds on the core outcome to children; it wins short-term and erodes trust.

<sub>근거 4건 확인됨 · status: draft</sub>

---

## rivals
**RIVALS (라이벌즈)** · 2024 · Nosniy Games · fps, competitive, arena-shooter
**고유 훅:** Short best-of-9 duels with a pick-your-loadout rule that lets a child on a phone experience a fair, readable esports-style shooter inside Roblox, with skins as the only purchasable edge in style.
A round-based duel shooter (1v1 to 5v5, first to 5 rounds) that brought skill-first, cosmetic-only competitive FPS to Roblox - with input-based matchmaking, ranked tiers and Counter-Strike-style skin cases that made it the top-earning game on PC in early 2026.

**첫 5~10분:** You land in a lobby with duel pads; step on one and you are instantly in a 1v1 with a starter loadout. Rounds last seconds, first to five wins, and a key or skin drop afterwards shows the cosmetic loop. Within ten minutes you have played several duels and unlocked a new weapon.

**코어 루프:** Step on a duel pad (1v1 to 5v5) or queue ranked → Pick a loadout (primary, secondary, melee, utility) and fight short rounds to five → Earn keys and XP, unlock new weapons → Open cases, equip wraps, charms and finishing emotes → Climb ranked from Bronze to Archnemesis each season

**재미 요소**
- **[도전] First-to-5 rounds, slower-than-usual Roblox shooter pacing that emphasizes aim, positioning and movement; ranked tiers Bronze to Archnemesis gated at level 50 with verification; two loadout swaps per duel.**  
  Short rounds give rapid feedback and quick revenge; ranked tiers give a visible mastery ladder that kids can show off.  
  패턴: [단계형 난이도 사다리](../patterns/challenge.md#incremental-difficulty-ladder), [2~3분 압축 매치](../patterns/challenge.md#compressed-match-arc)
- **[교류] Physical duel pads in the lobby let you challenge a friend or stranger instantly; input-based matchmaking keeps mobile players apart from mouse-and-keyboard.**  
  Lobby pads make challenges visible and social (others watch and queue next); input fairness removes the main excuse for losing.  
  패턴: [2~3분 압축 매치](../patterns/challenge.md#compressed-match-arc)
- **[표현] Skin cases (249 Robux), wraps, charms, finishing emotes and a Season Pass with skin tickets; nothing affects gameplay, and keys can be earned free.**  
  Mirrors CS/CoD skin culture kids see on YouTube; cosmetic-only keeps competition fair and so spending feels guilt-free.  
  패턴: [모두가 보는 공간의 지위 표시](../patterns/fellowship.md#visible-status-in-shared-spaces)
- **[발견] 52 weapons and 21 modes added over about one major update every five weeks, including experimental maps.**  
  Regular new toys reshape the meta and give returning players something to try; experimental maps test content cheaply.  
  패턴: [규칙은 그대로, 내용은 순환](../patterns/discovery.md#rotating-setting-same-rules)

**수익 모델:** Free-to-play, cosmetic only. Skin cases (249 Robux), bundles, and a Season Pass that returns skin tickets and keys; codes give free skins. The fairness of cosmetic-only spend is part of the competitive appeal.

**따라 하면 안 되는 점**
- Cheaters and exploiters remain a constant fight despite bans.
- Case-opening is loot-box gambling aimed at a young audience.
- Skill gap is steep for new players; ranked can feel sweaty.

**교훈**
- Competitive games on a casual platform still need fairness tools - input-based matchmaking, verification for ranked.
- Short rounds with instant rematch give the fastest feedback loop of any competitive format.
- Physical lobby challenge pads make competition visible and social.
- Cosmetic-only monetization can top revenue charts when the cosmetics mirror a culture players already admire.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## steal-a-brainrot
**Steal a Brainrot (스틸 어 브레인롯)** · 2025 · SpyderSammy / DoBig Studios (Spyder Games) · tycoon, collecting, pvp-light, social-sim
**고유 훅:** Your income engine is also the loot everyone else is trying to carry away; every rare Brainrot you own is visible, stealable and defendable, so a passive tycoon becomes a live heist game.
An idle tycoon where you buy meme characters off a shared conveyor belt to earn cash in your base, then sneak into other players' bases to steal theirs while they race to lock doors; capture-the-flag tension on top of a collect-and-earn loop.

**첫 5~10분:** You spawn in a numbered base with a little cash beside a conveyor where cartoon meme characters slide past with prices and income-per-second labels. You buy one, walk it home and watch cash tick up. Within a minute you see someone else carrying a glowing character out of a base while its owner chases them, and you realise you can do that too; the next few minutes alternate between buying, stealing and running back to lock your door.

**코어 루프:** Watch the shared conveyor for Brainrots and buy ones you can afford before others do → Place them in your base where each earns cash per second → Sneak into other bases, grab a Brainrot and run it home before the owner stops you → Defend your base with a timed lock button, traps and items → Collect income and upgrade to rarer, higher-earning Brainrots → Rebirth to reset for permanent multipliers and new tiers → Log in for admin events and weekly updates with exclusive Brainrots

**재미 요소**
- **[도전] Any player can enter another's base, pick up a Brainrot and carry it back to their own; the owner can chase, hit and recover it, and each base has a button that raises a temporary shield.**  
  Loss aversion and revenge drive everything. Owning something stealable makes players check their base constantly, and a successful theft is a burst of triumph. It is capture the flag in which the flag is your own income, so every round has personal stakes.  
  패턴: [훔쳐 갈 수 있는 수입원](../patterns/challenge.md#stealable-income-engine)
- **[판타지] Collectibles are voxel versions of viral "Italian brainrot" AI meme characters (e.g. Tung Tung Tung Sahur), already famous on TikTok before players open the game.**  
  Borrowed familiarity means kids already love the characters and their names are jokes they share at school. The game rides an existing meme wave instead of building IP, and every new character drop maps onto TikTok trends.  
  패턴: [이미 아는 규칙 빌려 오기](../patterns/challenge.md#familiar-ruleset-as-onboarding)
- **[발견] A single conveyor shared by the server sends random Brainrots of different rarities past every base; rare ones show up briefly and anyone with cash can grab them first.**  
  A shared variable-reward stream creates races and shouting moments. Players watch the belt like a slot reel, and a rare drop instantly becomes a server-wide target, which feeds the stealing loop.  
  패턴: [서버 공용 상점](../patterns/fellowship.md#shared-restock-shop)
- **[교류] Scheduled admin-abuse events (e.g. the 23 August 2025 mock "admin war" with Grow a Garden's developer, the 13 September 2025 Extinct Event, a January 2026 Bruno Mars concert) spawn exclusive Brainrots and spectacle.**  
  Appointment events concentrate the whole audience into one hour, guaranteeing full servers, clips and FOMO. The cross-game rivalry framing let two audiences cheer for "their" developer.  
  패턴: [서버 전체 이벤트](../patterns/discovery.md#world-jackpot-event)
- **[도전] Rebirth resets your base for permanent stat and income multipliers and access to higher tiers.**  
  Classic incremental prestige; it restarts the satisfying early climb with more power and gives long-term goals beyond the current server.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [선물 같은 환생 리셋](../patterns/discovery.md#prestige-reset)

**수익 모델:** Free to play. Robux buys traps, defensive items, lucky boosts and rare Brainrots, and Polygon reported the strongest items are cash-only and server-admin powers can be bought. Monetisation is tied directly to the stealing tension (pay to defend what you love or to steal faster), plus limited-time event Brainrots and private servers. Effective but widely criticised as pay-to-win for a child audience.

**따라 하면 안 되는 점**
- Pay-to-win, since the best traps and items are Robux-only, which makes stealing and defending feel unfair (Polygon).
- Rampant cheating with automation scripts for cash collection and theft (GameRant).
- Reliance on third-party meme IP created licensing disputes; a headline character was pulled for two months.
- Theft can make younger players cry or quit; constant loss threat suits some players and repels others.

**교훈**
- Make the thing a player cares about most vulnerable to other players, and give them a simple, timed way to protect it.
- Riding a living meme can give instant familiarity, but secure rights early or the wave can crash on you.
- A shared random stream (conveyor) gives everyone the same reason to race and talk.
- Live, scheduled spectacle events can multiply concurrency several times over the baseline; plan the economy for the flood.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## steal-an-egg
**Steal An Egg (스틸 언 에그)** · 2026 · Collect Rare Pets (Roblox group) · tycoon, collecting, pet-sim, chase
**고유 훅:** A one-line premise in the title (steal an egg) fused with a chase; speed is both the upgrade and the key to richer biomes, so every purchase makes the next heist bigger and riskier.
The 2026 breakout of the "steal" wave; run into monster-guarded biomes to grab eggs, escape back to your pen, hatch pets that earn cash per second, and spend on speed to reach richer biomes, with night-time growth boosts and periodic rare egg spawns.

**첫 5~10분:** You stand by your empty pen next to a forest biome full of eggs. You run in, grab one, and a monster chases you back; if it catches you, you lose the egg. Once home, the egg grows and hatches into a pet that starts earning cash per second, which you spend on speed so the next run is easier. The whole loop is clear in under three minutes, and the name told you most of it.

**코어 루프:** Run into a biome and grab an egg while its monster chases you → Escape back to your pen; place the egg to grow (faster at night) → Hatch it into a pet that earns cash every second → Buy speed upgrades that unlock richer biomes (from Forest up to Cosmic) → Watch for timed egg resets and rare or limited eggs; fuse eggs for better odds → Return for weekly updates (new biomes, mounts, limited eggs)

**재미 요소**
- **[도전] Each steal is a short chase; the biome monster pursues you and sends you back with nothing if it catches you; speed gates which biomes you can enter (Forest needs none, Cosmic needs 700 million).**  
  Tension and release in seconds. Speed is both the reward and the tool, so upgrades are felt immediately in the next run, and the gate thresholds give clear goals.  
  패턴: [들고 돌아와야 내 것](../patterns/challenge.md#extract-or-lose-it), [움직임이 곧 보상](../patterns/sensation.md#movement-as-currency)
- **[발견] Eggs grow on a timer in your pen and hatch into pets of random rarity; egg size affects pet weight; incubator mutations (e.g. 2.5% Spirit); eggs grow 30x faster at night; collected eggs vanish from the shared spawn across servers.**  
  Layered randomness (egg type, size, mutation) gives a jackpot chance on every steal, and night boosts create appointment windows.  
  패턴: [수집 체크리스트](../patterns/discovery.md#collection-checklist), [랜덤 황금 찬스](../patterns/sensation.md#random-golden-window), [변종·돌연변이 수집](../patterns/discovery.md#variant-and-mutation-collection)
- **[교류] Stealing and theft between players; a theft can thrill one player and frustrate another, and short sessions around 15 minutes.**  
  Social conflict gives stories and rivalry; the title is the pitch, which is perfect for word of mouth on a playground or TikTok.  
  패턴: [세 단어로 말하는 규칙](../patterns/challenge.md#three-word-rules), [훔쳐 갈 수 있는 수입원](../patterns/challenge.md#stealable-income-engine)
- **[몰입·휴식] Pets in your pen generate a fixed amount of cash per second, so income accumulates between runs.**  
  Idle income backs up the active chase, so even failed runs do not feel wasted and every return shows growth.  
  패턴: [적은 조작, 큰 결과](../patterns/submission.md#low-input-high-output)

**수익 모델:** Free to play with Robux speed and luck boosts, limited eggs (some items such as the Bee Gun tied to limited eggs) and in-game offers; free speed bonuses for liking the game and joining the group exploit Roblox's discovery signals. Details beyond guides are unverified.

**따라 하면 안 되는 점**
- A derivative of Steal a Brainrot and Grow a Garden; its staying power is unproven and CCU fell sharply after the peak.
- Theft frustrates younger players.
- Information on the developer and monetization is thin; most coverage is from guide sites.

**교훈**
- A title that explains the whole game is a marketing asset on a discovery-driven platform.
- Make the upgrade you buy the key to the next challenge so progress is felt immediately.
- Pair a short active risk loop with idle income so failed runs still pay.
- Trend-chasing remixes can peak fast; plan retention before the wave arrives.

<sub>근거 3건 확인됨 · status: draft</sub>

---

## tower-of-hell
**Tower of Hell (타워 오브 헬)** · 2018 · YXCeptional Studios · obby, platformer, competitive
**고유 훅:** No checkpoints plus a shared ticking clock that speeds up when someone finishes - a single-player platformer turned into a live, server-wide race with brutal loss.
A round-based obby where everyone races up a tower of 8 random sections with no checkpoints before an 8-minute timer ends; one slip sends you to the bottom, which makes every climb tense, every win public, and every round different.

**첫 5~10분:** You spawn at the base of a neon tower with a server of strangers and an 8-minute clock already running. The first section is easy; the second has a moving or killing part, you fall, and you are back at the bottom watching others climb. When someone reaches the top, the clock speeds up and a gap opens between you and them.

**코어 루프:** Spawn with the whole server at the tower base as the round timer starts → Climb 8 randomly chosen sections with no checkpoints → Fall and restart from the bottom, or reach the top door to win → Earn coins for wins and spend them on gear, mutators and cosmetics → New tower generates next round; repeat for streaks and badges

**재미 요소**
- **[도전] No checkpoints; a fall anywhere returns you to the start of the tower.**  
  High stakes make every jump matter; loss aversion turns progress high up the tower into intense focus, and the eventual win releases all that tension at once.  
  패턴: [잃을 수 있는 위치 진행](../patterns/challenge.md#losable-physical-progress)
- **[발견] Each round assembles 8 sections at random from a pool of about 330 active (474 ever made, many by community builders).**  
  Freshness without new levels; players learn sections as vocabulary and recognize hard ones with dread or relief. Community-built sections scale content cheaply.  
  패턴: [손으로 만든 조각 무작위 조립](../patterns/discovery.md#random-section-assembly)
- **[교류] All players share one tower and one 8-minute timer; when someone wins, the timer multiplier doubles for everyone still climbing.**  
  Turns a solo platformer into a race with live social proof; seeing others above you creates rivalry, and the speed-up adds a late-round panic spike.  
  패턴: [1등이 시간을 빠르게](../patterns/fellowship.md#shared-clock-race)
- **[몰입·휴식] Rounds are short (at most 8 minutes) and restart automatically; no setup, no lobby.**  
  Instant drop-in play suits mobile and short attention spans; "one more round" is effortless.  
  패턴: [한 판 더 (게임 오버 훅)](../patterns/submission.md#one-more-run)
- **[감각] Bright neon parts on a dark sky, kill bricks, conveyors and spinners; falling from near the top is a visible, long drop.**  
  The physical fall makes failure spectacular and funny to watch, which suits streams and clips.  
  패턴: [한눈에 읽히는 장면](../patterns/fellowship.md#instantly-readable-clip)

**수익 모델:** Free-to-play. Game passes such as Double Coins (195 Robux) and gear bundles (e.g. coils that let you jump higher), plus coin purchases. Paid gear can trivialize sections, so it is limited; cosmetics and coin boosts carry most of it.

**따라 하면 안 되는 점**
- Brutal difficulty and no checkpoints frustrate casual players; approval rating is lower (about 74%) than most top games.
- Paid gear can feel like buying past the challenge.
- A June 2026 change of avatar rig type upset long-time players who said it altered movement feel.

**교훈**
- Shared timers turn solo challenges into social races.
- Random assembly of hand-made chunks gives replayability without procedural generation tech.
- Let the community build content blocks and credit them.
- Never change the movement feel of a precision game without testing with veterans.

<sub>근거 3건 확인됨 · status: draft</sub>
