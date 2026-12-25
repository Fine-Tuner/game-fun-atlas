# 모바일 RPG·방치형·수집형 게임 분석 (10개)

## afk-journey
**AFK Journey (AFK: 새로운 여정)** · 2024 · Lilith Games (published by Farlight Games) · idle-rpg, hero-collector, auto-battler, gacha
**고유 훅:** The Resonating Hall shared level — your five strongest heroes set one level for the whole roster, so a newly pulled hero is battle-ready at once and swapping teams to experiment costs nothing.
Moved the AFK Arena idle hero-collector into a hand-painted explorable 3D world, with positional auto-battles, a shared team level that makes every new hero instantly usable, and 4-month seasons that reset progression.

**첫 5~10분:** You walk a fully narrated storybook world, solving small environmental puzzles and chests, then drop heroes onto a battlefield before auto-combat. Early rewards are generous, with several strong heroes and beginner bundles; the idle campaign runs in a pop-up in the background.

**코어 루프:** Explore the 3D map for chests, puzzles, story and encounters → Place five heroes on the battlefield (positioning, factions and classes) and watch the auto-battle → Collect idle rewards from the AFK stage while away → Level the shared team via the Resonating Hall; upgrade heroes with duplicates and archetype gear → Pull heroes on gacha banners; build teams for different obstacles → Daily ranked boss (Dream Realm), Arena, and guild content; rankings unlock end-game resources → Every four months a season resets progression to a baseline with new region, story and heroes

**재미 요소**
- **[발견] Main screen is an explorable world map with narrated story, secrets, puzzles, world bosses and tactical encounters; the idle campaign is moved into a background pop-up.**  
  Curiosity and place-making give the player something to do during sessions instead of tapping collect; a visual hook pulls in players who would never try a 2D idle RPG.
- **[표현] Resonating Hall — the lowest of your five chosen heroes sets a shared level for all; teams swap instantly; gear is per archetype (six-item set shared by class).**  
  Removes the sunk-cost fear of investing in the wrong hero. Players experiment with teams per obstacle, which turns a collection into a toolbox and makes every new pull feel immediately useful.  
  패턴: [꽝도 뭔가 준다](../patterns/submission.md#every-roll-pays-something)
- **[도전] Pre-battle placement on the field with faction and class synergies; auto-resolved combat (streamlined auto-chess).**  
  All decisions are front-loaded into a short puzzle; failure is answered with "try a different formation", keeping agency without demanding reflexes.  
  패턴: [콤보가 한 단계씩 터지는 연출](../patterns/sensation.md#watch-the-machine-run)
- **[교류] Fresh-server placement, daily ranked activities, ranker showcases and limited cosmetics, guild halls showing offline members.**  
  Local rivalries among players who started together make rank meaningful; status is visible.  
  패턴: [깨야 할 숫자 하나](../patterns/challenge.md#single-number-to-beat), [모두가 보는 공간의 지위 표시](../patterns/fellowship.md#visible-status-in-shared-spaces)
- **[도전] Seasons every four months reset progression to the end of the main campaign; spenders keep top heroes; new region and limited banners.**  
  A fresh start curbs power creep, gives lapsed players a clean return point and restores the steep early-growth feeling.  
  패턴: [규칙은 그대로, 내용은 순환](../patterns/discovery.md#rotating-setting-same-rules)

**수익 모델:** Hero gacha with limited-time season banners, generous early rewards, cheap beginner bundles, then pricier bundles and passes; end-game resources gated by rankings drive whale spending (maxing one hero reportedly over US$1,000).

**따라 하면 안 되는 점**
- Rewards slow sharply after the generous start and ranked resources favour spenders.
- High production quality makes content slower to ship than simpler live-ops-heavy rivals.
- Idle core still underneath; exploration is finite and runs out before the next season.

**교훈**
- Wrap a proven idle core in an explorable, story-rich shell to differentiate on quality.
- Remove the penalty for experimenting with new units; shared leveling makes every new item fun.
- Seasonal soft resets fight power creep and create return moments.
- Front-load decisions into setup when combat is automatic.

<sub>근거 6건 확인됨 · status: draft</sub>

---

## archero
**Archero (궁수의 전설)** · 2019 · Habby · roguelite, action, hybrid-casual
**고유 훅:** Move-or-shoot as the entire control scheme. Lifting your thumb is the attack button, so every second is a choice between safety and damage.
One-thumb roguelite where moving dodges and standing still auto-fires; each level-up offers 1 of 3 skills, so a five-minute room crawl becomes a build you are afraid to lose, wrapped in a gear-and-talent meta.

**첫 5~10분:** You drag to move a tiny archer through a single room; when you stop, he shoots the nearest enemy and big damage numbers fly. Clear the room, a door opens, and the first level-up shows three skill cards (Multishot, Ricochet, Front Arrow). By room 5 your arrows split and bounce, and you understand the whole game.

**코어 루프:** Drag to dodge; release to auto-shoot the nearest enemy → Clear a room, collect EXP and coins, step through the door → On level-up choose 1 of 3 random skills (pool of about 50); angels heal or give skills, a devil trades max HP for a strong skill after flawless boss rooms → Beat the chapter boss or die; one paid or ad revive per run → Spend coins and scrolls on 6 gear slots, merge three identical items into higher rarity, buy talents → Use energy to start the next chapter run

**재미 요소**
- **[도전] Two-state control — moving means dodging but not firing; standing still fires automatically at the nearest target.**  
  A single rule creates constant risk-reward tension with zero learning cost. Good play is visible (dodging bullets, then stopping in a safe gap), so players credit wins to their own skill.  
  패턴: [움직이면 회피, 멈추면 공격](../patterns/challenge.md#move-or-shoot-tension)
- **[표현] Pick 1 of 3 skills per level-up from about 50, with an 11-level cap per stage so you never see every skill in a run.**  
  Each run produces a different build (bouncing, piercing, elemental), and the cap forces trade-offs. DoF frames the luck-and-skill mix: a good roll feels lucky, a bad one lets you feel clever for surviving, or lets you blame the dice.  
  패턴: [3지선다 선택](../patterns/expression.md#pick-one-of-few)
- **[도전] Chapter structure of about 50 rooms with scripted luck moments — angel after normal rooms, healing chest before the boss, devil offer for taking no boss damage, a wheel if you were hit (about 5 skill moments and 4 luck moments per chapter).**  
  Rhythm of tension and relief inside a run; the devil rewards flawless play with power, so skill pays out in build strength, and the wheel softens failure.  
  패턴: [대가가 붙은 강력한 보상](../patterns/challenge.md#power-with-a-drawback), [톱니형 난이도와 행운 배치](../patterns/challenge.md#sawtooth-difficulty-pacing)
- **[감각] Large visible damage numbers, distinct enemy silhouettes, short rooms (a few seconds each).**  
  Immediate gratification and very short feedback loops borrowed from hyper-casual; you read what killed you instantly.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/sensation.md#juicy-core-verb)
- **[도전] Death mid-chapter offers a single revive (gems or ad) while you hold a strong build.**  
  Loss aversion — you see the build you assembled about to vanish, so the revive is the highest-conversion moment in the game.

**수익 모델:** F2P with energy per run, revive purchases, gear chests (Golden about US$1, Obsidian about US$3), gem packs, later battle passes and heroes; ads for revives and chests. Lifetime revenue per download about US$4 (DoF 2025).

**따라 하면 안 되는 점**
- Meta bolted on late in soft launch; flat talent increments chosen at random feel unrewarding.
- Item fusion needs identical type and rarity, so most new drops are worthless.
- Players report max HP and damage upgrades feel invisible because enemies scale with you.
- Revenue front-loaded (about 30% of lifetime revenue in first 10 months); weak long-term goals.

**교훈**
- One control rule that creates a constant trade-off can carry an entire game.
- Small random choices between rooms make short runs feel personal and replayable.
- Reward flawless play with build power, and cushion failure with consolation spins.
- Design the meta as carefully as the core; random, flat meta upgrades kill long-term motivation.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## blue-archive
**Blue Archive (블루 아카이브)** · 2021 · Nexon Games (MX Studio) · gacha, tactical-rpg, visual-novel
**고유 훅:** Daily intimacy systems (MomoTalk messenger chats and a café where students visit and you pat or gift them) that unlock personal bond story episodes, paired with a main story that swings from slapstick to serious arcs like Eden Treaty.
A Korean-made gacha RPG built for the Japanese otaku market — you are "Sensei" to armed schoolgirls in the city of Kivotos — where comedic, sometimes heavy story, MomoTalk chats, a café and bond stories make each student feel like a person, and combat is light squad tactics.

**첫 5~10분:** A dramatic opening, then you arrive as the teacher of a federal investigation club; chibi 3D students run through a city street firing guns while you trigger EX skills by dragging cards onto the field. Between fights, story scenes with Live2D-style portraits and jokes introduce a cast you will soon text on MomoTalk.

**코어 루프:** Auto-battle stages with a squad of chibi students; manually drop EX skills (cost bar) for key moments → Spend AP on stages for materials; level students, skills and gear → Visit the café daily to collect income and pat or gift students; reply to MomoTalk messages → Raise bond levels to unlock bond story episodes and stat bonuses → Read main story volumes and event stories → Compete in Total Assault (raid ranking) and tactical challenge arena → Recruit new students on banners; 200-pull spark exchange

**재미 요소**
- **[서사] MomoTalk — a fake messenger where students text you; choosing replies triggers short chats and unlocks bond story episodes as bond level rises.**  
  The phone-chat format makes characters feel present in your daily life; small, low-cost vignettes reveal personality between missions and convert liking a character into attachment.  
  패턴: [호감도 이벤트](../patterns/narrative.md#relationship-meter-events)
- **[몰입·휴식] Café — students wander a decorated room; you collect accumulated AP and credits, pat heads and give gifts for bond points; furniture raises comfort and income.**  
  A cozy daily check-in that doubles as resource collection, so the daily task feels like visiting friends rather than doing chores.  
  패턴: [하루 단위 진행](../patterns/submission.md#daily-cycle-pacing), [돌봄이 애착을 만든다](../patterns/narrative.md#care-builds-attachment)
- **[서사] Main story written for plot efficiency, conveying events through actions rather than exposition, and characters drive the plot; tone swings from comedy to serious arcs (Eden Treaty).**  
  Players get to care about the cast through comedy, then the serious arcs hit harder; developers say the Eden Treaty update restored metrics after a content gap.  
  패턴: [귀여움과 어둠의 대비](../patterns/fantasy.md#soft-presentation-of-dark-themes)
- **[도전] Attack and armor type affinities readable from character appearance and color; strategy maps that need multiple parties; Total Assault ranked raid as end-content.**  
  The design goal was "easy to learn, hard to master" — casuals read colors, competitive players optimise raid teams.  
  패턴: [특정 대응이 필요한 적 속성](../patterns/challenge.md#counter-property-enemies)
- **[판타지] Player is "Sensei", a faceless adult teacher trusted by everyone; students are written as distinct personalities with school factions.**  
  A protective, wholesome role lets players enjoy the cast safely (Inside Games' "safe moe" framing); the teacher role justifies every interaction.  
  패턴: [호감도 이벤트](../patterns/narrative.md#relationship-meter-events)

**수익 모델:** Student gacha (3% for 3-star) with a 200-pull spark exchange, monthly packs, AP refills, café furniture. Spending buys characters you are attached to through story and MomoTalk.

**따라 하면 안 되는 점**
- Early content gap after launch (only 1-3 months planned ahead); the director says 6+ months was needed.
- Daily interaction content must be made for every new character, which the director called the most expensive resource.
- Launch instability (server outage).
- Combat is shallow and largely auto; some doubted the auto-battle strategy.

**교훈**
- Small, daily intimacy systems (texts, hangout room) build attachment cheaply between big story drops.
- Readable affinities (by color or look) let casuals play right while experts optimise.
- Prepare at least six months of content before launching a live game.
- Every per-character system multiplies cost with roster size; budget for it.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## genshin-impact
**Genshin Impact (원신)** · 2020 · miHoYo (HoYoverse) · open-world, action-rpg, gacha
**고유 훅:** Free-form elemental reactions across a swappable four-character party (e.g., Hydro then Pyro for Vaporize, Cryo on wet enemies for Freeze) that also work on the world, so team building is chemistry and every new character changes how you play.
Console-quality anime open world on phones where climbing and gliding reveal chests, puzzles and oculi everywhere, and a four-character party swaps instantly to combine elements into reactions; characters are sold through gacha.

**첫 5~10분:** You wake on a beach with Paimon, climb a cliff and glide across a lake within minutes; a statue unlocks the map, a dragon fight sets the stakes, and soon you get Amber, Kaeya and Lisa, learning that Pyro on a grass field burns and Electro on water spreads. Exploration rewards are everywhere you look.

**코어 루프:** Explore by climbing, gliding and swimming; pick up chests, oculi, puzzles and resources → Fight with a four-character party, swapping to chain elemental skills and reactions → Spend Resin on domains, bosses and ley lines for upgrade materials → Level, ascend and talent-up characters, weapons and artifacts → Pull limited banners with primogems for new characters and weapons → Story arcs, events and new regions every version (about 6 weeks); Spiral Abyss end-game resets twice a month

**재미 요소**
- **[발견] Dense open world where anything you can see you can climb; chests, puzzles, seelies and oculi (which raise stamina) are scattered so a new point of interest is almost always in view; exploration also yields primogems.**  
  Curiosity gap at every horizon with rewards that feed the gacha; players get "sidetracked" constantly, which the GameRefinery deconstruction notes as the core pull.  
  패턴: [수집 체크리스트](../patterns/discovery.md#collection-checklist), [이상한 점이 호기심을 끈다](../patterns/discovery.md#anomaly-as-hook)
- **[표현] Elemental reactions between characters (Vaporize, Melt, Overloaded, Freeze, Superconduct, etc.) and instant party swapping; elements also interact with world objects (freezing water, burning grass).**  
  Team composition becomes a chemistry puzzle; combining two characters can outperform raw rarity, so collecting feels like gaining new combo options rather than just bigger numbers.  
  패턴: [숨은 조합 발견](../patterns/discovery.md#hidden-combo-discovery), [테마가 있는 힘의 출처](../patterns/expression.md#themed-power-sources)
- **[판타지] Anime art style with high-fidelity character design, voiced story quests per character, each character with distinctive mechanics; GDC 2021 talk described the anime-style pillars.**  
  Attachment to characters is the product; players pull for people they like, not just stats, and the art sells the fantasy of living in Teyvat.  
  패턴: [캐릭터마다 다른 규칙](../patterns/expression.md#character-as-ruleset)
- **[몰입·휴식] Resin energy (160 cap at launch, slow regen) gates domain and boss rewards; daily commissions give a short checklist.**  
  Creates a bounded daily ritual and stops burnout; but Naavik argues it also ends sessions and works against exploration.  
  패턴: [하루 단위 진행](../patterns/submission.md#daily-cycle-pacing)
- **[교류] Up to four-player co-op for domains, bosses and the world; huge creator and fan art ecosystem around banners and characters.**  
  Shared obsession over upcoming characters and banner leaks turns each version into a social event; co-op lets friends show off pulled characters.  
  패턴: [서버 전체 이벤트](../patterns/discovery.md#world-jackpot-event)

**수익 모델:** Character and weapon gacha with pity (hard pity at 90 pulls, 50/50 rate-up with guarantee on loss), monthly card, battle pass, Resin refills. Engagement first, monetization second: most content is free and the gacha sells characters people want, not access.

**따라 하면 안 되는 점**
- Thin end-game (Spiral Abyss as main repeatable content); repetitive Resin farming of artifacts with heavy RNG.
- Exploration gives few meaningful rewards to avoid devaluing gacha; Resin ends sessions.
- Gacha odds and 50/50 frequently criticized as gambling-like.
- Limited social features beyond co-op.

**교훈**
- Put a reward or point of interest in view at all times; curiosity drives movement.
- Make collectible units combine with each other, not just stack stats.
- Sell characters people love rather than access; free content builds goodwill.
- Energy gates protect the economy but shorten sessions; tie them to the activities you want players to do.

<sub>근거 4건 확인됨 · status: draft</sub>

---

## honkai-star-rail
**Honkai: Star Rail (붕괴: 스타레일)** · 2023 · miHoYo (HoYoverse) · turn-based-rpg, gacha, roguelite
**고유 훅:** Ultimates can be triggered at any moment without using a turn, so you interrupt the enemy timeline like a fighting-game super while still planning a turn-based fight.
A space-fantasy turn-based gacha RPG that moves at action-game speed — ultimates fire outside turn order, a shared skill-point pool forces trade-offs, and toughness bars reward hitting weaknesses — with auto/2x for farming.

**첫 5~10분:** A cinematic attack on a space station, then two 5-star characters in your first fights; you learn to break a toughness shield by hitting its element icon, and when the ultimate charges, the portrait glows and you tap it mid-enemy-turn for a flashy cut-in. Relics and complex systems are deferred until level 14.

**코어 루프:** Explore compact hand-crafted maps; open technique attacks on enemies to start fights with an advantage → Turn-based battles: basic attack (+1 skill point) or skill (-1 point), shared pool; ultimates when energy is full → Break toughness bars with weakness elements to delay and stun enemies → Spend Trailblaze Power on material calyxes, bosses and relic caverns → Level characters, traces (skill trees), light cones and relics → Pull limited banners; push Memory of Chaos, Pure Fiction and Simulated Universe end-game

**재미 요소**
- **[도전] Ultimates usable at any time outside the turn order (once energy is full), including during enemy turns.**  
  The developers say this lets players use it immediately or save it for the right moment; it adds a real-time decision layer and punchy timing to turn-based play, keeping combat fast.  
  패턴: [상대 턴에도 쓰는 필살기](../patterns/challenge.md#out-of-turn-ultimate)
- **[도전] Team-wide shared skill point pool (max 5) — basics generate points, skills spend them — and toughness bars with displayed weakness elements that, when broken, delay enemies and trigger break effects.**  
  Every turn becomes a small economy decision (who gets the skill), and visible weaknesses make the optimal target readable, so strategy is easy to see but hard to optimise.  
  패턴: [적 의도 공개](../patterns/challenge.md#telegraphed-intent)
- **[몰입·휴식] Auto-battle and 2x speed for farming, short battles; turn-based format chosen to be friendly to players with slow hands.**  
  Lets players switch from strategic engagement to relaxed farming; the developers say the format serves both slow-handed players and strategy fans.  
  패턴: [적은 조작, 큰 결과](../patterns/submission.md#low-input-high-output)
- **[표현] Simulated Universe — a roguelite mode where you pick blessings from Paths (pick 1 of 3) to build a run with your team.**  
  Gives the collection a replayable sandbox; random blessings create builds that standard content never allows.  
  패턴: [3지선다 선택](../patterns/expression.md#pick-one-of-few), [한 판 더 (게임 오버 훅)](../patterns/submission.md#one-more-run)
- **[서사] Character-driven story with humour, and an in-game phone messaging system where you text characters you own.**  
  Messaging creates intimacy between missions; because only owned characters can be messaged, attachment is tied to collection.  
  패턴: [호감도 이벤트](../patterns/narrative.md#relationship-meter-events)

**수익 모델:** Character and light-cone gacha with the same pricing and 90-pull pity as Genshin but more generous novice (5-star guaranteed at 50) and standard banners; monthly card, battle pass. Limited banners averaged about US$22M each on China iOS early on.

**따라 하면 안 되는 점**
- Low long-term retention (iOS US D30 about 4%) and thin endgame on weekly resets.
- Fewer gameplay events than Genshin, limiting use of new characters.
- Cannibalised Genshin's audience rather than adding much portfolio revenue.
- Some players found turn-based too slow; heavy power creep in later versions.

**교훈**
- Add one real-time decision (an interrupt) to a turn-based system to keep it lively.
- Shared resource pools across a team turn every turn into a meaningful trade-off.
- Offer auto and speed-up for repeated content so strategy is reserved for new challenges.
- Messaging with characters is a cheap way to deepen attachment between missions.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## legend-of-mushroom
**Legend of Mushroom (버섯커 키우기)** · 2023 · Joy Nice Games (4399) · idle-rpg, gacha
**고유 훅:** Monster kills give no EXP. Character level only comes from opening lamps and selling the gear you don't keep, so the core verb is a gacha tap, not combat.
An "RPG-themed slot machine" where boss kills drop magic lamps; every lamp tap rolls a random gear piece you equip or sell for EXP, stacked under 11 progression tracks that unlock over two weeks.

**첫 5~10분:** A cute mushroom hero auto-fights waves; a lamp button glows at the bottom. Each tap pops a gear item with a rarity color and a green or red arrow versus your current piece; you equip or sell, level up, and the next stage starts. Korean voice lines and a popular comedian from the ads set a jokey tone. Auto-open unlocks at level 16.

**코어 루프:** Hero auto-fights waves of minions and a stage boss; bosses and dungeons drop lamps → Tap a lamp to roll one random gear piece in one of 10 slots with random secondary stats → Equip if better (arrow comparison), otherwise sell for gold and EXP; EXP is the main way to level → Spend gold and time to raise lamp level, which raises odds of higher rarity → Spend daily keys on mini-dungeons (Lamp Thief, Chrono Tower, Molten Ruins, Prayer Garden) and guild boss → Unlock mounts, relics, skills, pals, souls and guild tech as new power tracks over the first 14 days → Climb event leaderboards and guild-vs-guild for exclusive items; lamps run out, return tomorrow

**재미 요소**
- **[감각] Each lamp tap is a micro-gacha roll with rarity color, stat arrows and an equip-or-sell decision; an auto-sell filter can open hundreds in a row while the phone charges.**  
  Variable reward on every tap with a trivial decision attached. The player feels in control (equip/sell) while experiencing a slot-machine cadence; even a bad roll pays EXP, so no tap feels wasted.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/sensation.md#juicy-core-verb), [의식처럼 여는 보상](../patterns/sensation.md#ritualized-reveal), [꽝도 뭔가 준다](../patterns/submission.md#every-roll-pays-something)
- **[발견] 11 power verticals (gear, mounts, artifacts, relics, skills/pals, hero level, lamp level, guild level, tech, prayer garden, souls) unlock one by one over the first 14 real days, each with its own launch event and pass.**  
  Just as one track starts to plateau, a new system opens with fresh cheap upgrades, so the steep early power curve is reset several times. It feels like the game keeps getting bigger.  
  패턴: [화면이 곧 해금](../patterns/discovery.md#interface-as-progression), [기하급수 가격 곡선](../patterns/challenge.md#geometric-cost-curve)
- **[도전] Lamp level as a meta-upgrade on the gacha itself (gold plus a timer to raise rarity odds), plus stage difficulty that rises faster than income.**  
  Upgrading the odds is a long-term goal that changes the quality of every future roll, which players experience as investing in luck. The rising wall then creates the pause in which payment or daily return feels needed.  
  패턴: [의식처럼 여는 보상](../patterns/sensation.md#ritualized-reveal)
- **[교류] Event leaderboards with exclusive mounts for top ranks, guild towns, inspect-and-compare panels, guild-vs-guild and a 3-player daily boss.**  
  Peacocking. Comparing gear in public turns a solo slot loop into a status race, and early leaderboard winners get power that later players cannot match, which drives early spending.  
  패턴: [모두가 보는 공간의 지위 표시](../patterns/fellowship.md#visible-status-in-shared-spaces), [깨야 할 숫자 하나](../patterns/challenge.md#single-number-to-beat)
- **[몰입·휴식] Daily key and lamp limits; when lamps run out the session ends and keys refresh after 24 hours.**  
  A clear stop point turns the game into a daily ritual and gives a guilt-free exit; the refresh is the reason to come back tomorrow.  
  패턴: [하루 단위 진행](../patterns/submission.md#daily-cycle-pacing)

**수익 모델:** Starter bundles from US$0.99 to 9.99, a battle pass on nearly every system (free / 4.99 / 9.99), key and lamp packs, shard gacha for skills and pals, remove-ads pack. Spending buys more taps of the core slot machine, so paying intensifies exactly the fun the game is about. Heavy launch UA (AdMob, Unity, TikTok, YouTube; comedian 나선욱 ads) then organic search traffic.

**따라 하면 안 되는 점**
- "An idle game you cannot leave idle": lamps must be tapped by hand to progress, which tires busy players.
- Cluttered UI with event pop-ups covering the boss HP bar.
- Leaderboard rewards with no catch-up create early-spender lock-in and a sharkfin revenue curve.
- Trust problems in Korea (payment errors, unclear operator identity, speculation about chart manipulation) and very thin art and gameplay.

**교훈**
- If your audience likes rolling for loot, make the roll the core verb and let every roll pay something.
- Stagger system unlocks across days so the power curve gets a fresh steep start just as the previous one flattens.
- A daily resource cap gives a clean exit and a reason to return.
- Public compare panels convert private numbers into social status; pair them with catch-up mechanics or late joiners churn.

<sub>근거 6건 확인됨 · status: draft</sub>

---

## maplestory-idle
**MapleStory: Idle RPG (메이플 키우기)** · 2025 · Able Games (published by Nexon) · idle-rpg, mmorpg-lite, gacha
**고유 훅:** The idle loop is dressed as a faithful MMORPG replay (Maple Island → Henesys → Ellinia → Perion → Kerning, Mushmom and Balrog), plus guilds, party quests, town visits and live chat, so an idle game feels like a social MMO you used to play.
Rebuilt 20-year-old MapleStory as an auto-hunting idle RPG that walks the original map route and bosses, so lapsed 30-something fans get the nostalgia of "playing Maple" while the phone grinds for them offline.

**첫 5~10분:** You start on Maple Island with the original pixel art and BGM, auto-hunt snails and mushrooms, and within minutes get summon tickets and cheap "hot deal" pop-ups (1,500-3,000 KRW) that hand you top-grade weapons. Level-ups, gear pops and the familiar town names arrive every few seconds, so the first session is a dense nostalgia montage with constant power gain.

**코어 루프:** Character auto-hunts the current field; kills give EXP and drops even while offline (energy-saving mode on device, AFK rewards off device) → Spend summon tickets and red diamonds on gear, weapon and companion gacha; equip better, dismantle the rest → Dismantle → summon level-up → better summon odds → stronger hunting (the "hunt, dismantle, summon level" cycle) → Push the stage/boss gate (Mushmom, Zakum-style bosses); when stuck, use the in-game spec-up guide to pick which of 6+ growth tracks to raise → Clear daily dungeons, world boss, arena and guild content on key/ticket limits → Join a guild for raids, guild wars and party quests; show off cosmetics in towns → Seasonal leaderboards and new events reset short-term goals

**재미 요소**
- **[판타지] The campaign follows the original MapleStory route and towns, reuses classic sprites, sounds and bosses (Mushmom, Balrog), and the avatar uses Maple-style hair and outfit customization visible in shared towns.**  
  Nostalgia does the onboarding. Players already know what each place and boss means, so progress reads as reliving a personal memory, not grinding an unknown number. Reviewers report that after an hour it feels like playing the original.  
  패턴: [이미 아는 규칙 빌려 오기](../patterns/challenge.md#familiar-ruleset-as-onboarding)
- **[몰입·휴식] Auto-combat plus offline growth plus a semi-auto mode (manual skills, jump button) for those who want to touch it; sessions are claim-and-upgrade check-ins rather than play sessions.**  
  Removes the time cost that made lapsed fans quit the MMO while keeping the identity of their character. The guilt-free "it grows while I work" loop suits office workers' snack-time play and lowers payment stress compared to the original.  
  패턴: [적은 조작, 큰 결과](../patterns/submission.md#low-input-high-output), [자리 비운 사이 쌓이는 선물](../patterns/submission.md#offline-progress-return-gift)
- **[도전] Many parallel growth tracks (level, gear, weapon, companions, "hero power", enhancement, ability rerolls) with a built-in spec-up guide that tells you which one to raise when a stage wall appears.**  
  A stage wall turns into a small optimisation puzzle with an obvious next step; there is always one cheap upgrade that pushes the number past the wall, giving a steady drip of "solved it" moments without real difficulty.  
  패턴: [기하급수 가격 곡선](../patterns/challenge.md#geometric-cost-curve)
- **[교류] Guilds unlock extra progression, raids and boss fights; seasonal leaderboards inside and between guilds; party stages, town visits and real-time chat; premium cosmetics are visible to everyone in shared spaces.**  
  An idle game normally has no audience. Here other players see your outfit and your guild rank, so power and style become status, and guild obligations add a light social reason to log in daily.  
  패턴: [함께 채우는 공동 목표](../patterns/fellowship.md#pooled-co-op-goal), [모두가 보는 공간의 지위 표시](../patterns/fellowship.md#visible-status-in-shared-spaces)
- **[감각] Early "hot deal" packs at 1,500-3,000 KRW that drop top-grade weapons and armor, plus progress-triggered limited offers at level milestones.**  
  A tiny first purchase produces a huge, immediately visible jump in kill speed. The offer is framed as a reward for progress, so the first payment feels like a smart bargain rather than a cost, which converts players early.

**수익 모델:** F2P idle gacha. Cheap early hot deals hook first payment; summon tickets, monthly membership (~US$8.69) and passes for retention; cosmetics sold for status; offers above US$99 make up roughly 40% of revenue (AppMagic). The power you buy is shown off in guild and town spaces, which is what gives it value.

**따라 하면 안 되는 점**
- Ability system probability failure: max option values did not appear as advertised from 6 Nov to 2 Dec 2025 and were silently patched; Nexon's CEOs apologised and refunded all payments made up to 29 Jan 2026 (accounts of refunded players restricted). Lesson: displayed odds must be exactly the odds.
- Content is consumed very fast, as in most idle games, so players demanded new content within weeks.
- Heavy device heat during long sessions; the game wants to stay open, which fights the idle promise.
- Revenue concentrated in very high-priced packs (US$100-220), making competitive ranks pay-heavy.

**교훈**
- A beloved IP can be converted into an idle game by keeping its route, sounds and bosses intact; nostalgia replaces tutorial text.
- Give idle players an audience (towns, guild ranks, visible cosmetics) so progress has social meaning.
- When a stage wall appears, point to the one cheapest upgrade that clears it; walls should feel like small puzzles, not dead ends.
- Any reroll or gacha system must match its published odds exactly; a single silent fix can cost all revenue.

<sub>근거 7건 확인됨 · status: draft</sub>

---

## pokemon-tcg-pocket
**Pokémon TCG Pocket (포켓몬 카드 게임 Pocket)** · 2024 · DeNA / Creatures (The Pokémon Company) · collectible-card-game, gacha, collection
**고유 훅:** Wonder Pick — you see the exact five cards someone else just pulled, they get shuffled face-down, and you pick one, turning other people's luck into your chance and social FOMO.
Turned the ritual of opening Pokémon booster packs into a free daily habit — two timed packs a day, a tactile swipe-to-open reveal, and Wonder Pick for grabbing a card from strangers' packs — with a simplified 20-card battle game on the side.

**첫 5~10분:** You open free packs immediately; you slice the pack with a swipe, cards fan out one by one, rare ones glow, and full-art or immersive cards play an animation that lets you dive into the illustration. Your binder fills with slots showing what is missing. Then a quick battle with 20-card decks and auto-generated energy.

**코어 루프:** Open a free pack every 12 hours (two pack timers with premium); hourglasses shave the wait → Swipe-open and reveal cards one by one; rare cards glow → Add to binder; see completion and set missions → Spend Wonder Stamina on Wonder Picks from friends' and random players' packs → Build 20-card decks and battle AI events or players (3 points to win) → Return when timers refill; new monthly sets reset the chase

**재미 요소**
- **[감각] Pack-opening ritual — choose among several packs, swipe to slice the foil, cards revealed one at a time, rarity shown with glow; immersive cards play a 3D animation of the illustration.**  
  Anticipation is stretched into a ceremony; the tactile swipe and slow reveal make each rare feel like a physical pull. Choosing which pack to open creates an illusion of control.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/sensation.md#juicy-core-verb), [의식처럼 여는 보상](../patterns/sensation.md#ritualized-reveal)
- **[교류] Wonder Pick — browse packs friends and random players opened, spend stamina to pick one random card from their five; opener gets a thanks reward.**  
  Other players' luck becomes your chance; seeing someone's rare pull triggers FOMO and a reason to check in often. Analysts call it the game's biggest innovation.  
  패턴: [서버 공용 상점](../patterns/fellowship.md#shared-restock-shop)
- **[몰입·휴식] Free packs via a 12-hour timer rather than earned through play; daily missions.**  
  A 30-second daily ritual; the reward does not require skill, so it works as a habit for non-gamers.  
  패턴: [하루 단위 진행](../patterns/submission.md#daily-cycle-pacing), [자리 비운 사이 쌓이는 선물](../patterns/submission.md#offline-progress-return-gift)
- **[발견] Binder with visible empty slots, rarity tiers, themed subsets and set completion rewards; original 1998-era art and new illustrations.**  
  Visible blanks create a completion urge; nostalgia art hits collectors in their 30s.  
  패턴: [수집 체크리스트](../patterns/discovery.md#collection-checklist)
- **[도전] Simplified rules — 20-card decks (vs 60), energy auto-generated each turn instead of energy cards, win by 3 points instead of 6 prizes.**  
  Matches fit a few minutes on mobile and remove the main source of bad-luck losses (energy draws), at the cost of strategic depth.  
  패턴: [이미 아는 규칙 빌려 오기](../patterns/challenge.md#familiar-ruleset-as-onboarding)

**수익 모델:** Poké Gold for pack timer reduction and Wonder Stamina, Premium Pass for a second pack timer, cosmetics. A booster costs about US$1.20 in Gold. Spending buys more pulls of the chase that the free ritual makes desirable.

**따라 하면 안 되는 점**
- Trading launched late with heavy limits and costs; players still cannot trade wanted cards (Kotaku).
- Pull rates for top rarities perceived as poor and worsening; set-specific pack points too slow (an immersive card about 300 packs).
- Shallow battle game; collecting dominates; no in-match communication.
- Player numbers down about 41% year-over-year by 2026 (Kotaku).

**교훈**
- Stretch a reward reveal into a tactile ceremony; the reveal is the product.
- Let players benefit from others' luck to add social pull to solo gacha.
- Shrink a complex rule set aggressively for mobile sessions.
- Pity and trade systems must let collectors eventually get what they want or goodwill erodes.

<sub>근거 6건 확인됨 · status: draft</sub>

---

## survivor-io
**Survivor!.io (탕탕특공대)** · 2022 · Habby · roguelite, bullet-heaven, hybrid-casual
**고유 훅:** Locked boss arenas that interrupt the open horde — a ring closes around you, the screen clears, and you must kill a telegraphed boss to continue, turning a timer-survival genre into a run with chapters and climaxes.
Habby's mobile take on Vampire Survivors — 15-minute zombie runs with auto-firing weapons, boss arenas every few minutes and weapon evolutions, sitting on top of Archero's chapter, gear and energy meta.

**첫 5~10분:** A cartoon soldier in a city of zombies in business suits; you only move, and a kunai fires by itself. Within 30 seconds you level up and pick from 3 skills (drones, brick, soccer ball, force field). By minute 5 a warning appears, a cage closes and a boss arrives. Crates drop meat, a magnet or a screen-clearing bomb.

**코어 루프:** Move with one thumb; weapons fire automatically → Collect EXP gems, level up, pick 1 of 3 active or passive skills (6 active and 6 passive slots) → Smash crates for healing, magnet or bomb; open boss chests for multi-upgrades → Pair a maxed weapon with its matching passive to evolve it → Survive waves and boss arenas until the 15-minute timer or die → Spend gold and designs on gear and talents; claim chapter chests, daily quests, passive income; use energy for the next run

**재미 요소**
- **[판타지] Power rises every level until the screen fills with damage numbers and the kill counter spins; playful weapons (bricks, soccer balls) keep tone light.**  
  The fragile start makes the late-run storm feel earned; it is a 15-minute power fantasy on a phone.  
  패턴: [파워 판타지 상승 곡선](../patterns/fantasy.md#power-fantasy-escalation)
- **[도전] Bosses spawn in confined arenas you cannot leave, after the screen is cleared, with warnings beforehand; a boss every 5 minutes in a 15-minute run.**  
  Breaks the run into readable acts with peaks, so players stop watching the timer and anticipate the next climax; a clear test checks whether the build works.  
  패턴: [적 의도 공개](../patterns/challenge.md#telegraphed-intent), [원형 결계 보스 구간](../patterns/challenge.md#arena-lock-boss-beat)
- **[발견] Weapon evolutions from maxed weapon plus a specific passive, opened from a boss chest.**  
  Recipes create a mid-run goal and the moment of evolution is a big visual payoff; finding a combo feels like discovery.  
  패턴: [숨은 조합 발견](../patterns/discovery.md#hidden-combo-discovery), [3지선다 선택](../patterns/expression.md#pick-one-of-few)
- **[몰입·휴식] Move-only control with auto-aim; run fits a short break.**  
  Very low input load makes it relaxing while still allowing positional skill.  
  패턴: [적은 조작, 큰 결과](../patterns/submission.md#low-input-high-output)
- **[도전] Retention scaffolding around the run — stage-completion chests, weekday-specific dailies, passive income, mail gifts, ad-watched daily chests.**  
  Habby's stated bet is that habit leads to first purchase; something always waits in the lobby, so even a failed run pays out.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [하루 단위 진행](../patterns/submission.md#daily-cycle-pacing)

**수익 모델:** Habby recipe — energy per run, gear with rarities upgraded by designs, chests, hard-currency revives, paid level passes and chapter-completion offers. Early packs give a fast power spike, which is where most conversion happens.

**따라 하면 안 되는 점**
- Progress measured by survival time is less legible than Archero's room count.
- Trials mode gives max power early, leaving little room for later growth (Naavik).
- Later spending gives little visible gain; one hero and one gear set is enough; grows into a heavy IAP ARPG.
- Core loop closely copied from Vampire Survivors.

**교훈**
- Break an open-ended survival timer into acts with locked boss arenas to create peaks.
- Port a proven PC loop to mobile by removing controls, not adding them.
- Fill the lobby with small rewards so a failed run still feels productive.
- Make power progress legible (rooms, chapters) rather than only time survived.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## umamusume-pretty-derby
**Umamusume: Pretty Derby (우마무스메 프리티 더비)** · 2021 · Cygames · training-sim, gacha, roguelite, sports
**고유 훅:** Support cards are not fighters but characters that appear in your training and multiply gains when bonded (friendship "rainbow" training), and two parent runs pass inherited "sparks" into the next run — gacha collection is the roguelite build.
A three-year career-training run (about 72 turns) where you raise a horse-girl based on a real racehorse, juggling energy, mood and injury risk across five stats, then watch simulated races with commentary — a stat roguelite with idol concert payoffs.

**첫 5~10분:** A cinematic race intro, then you pick a trainee and start the career; each turn you choose Speed, Stamina, Power, Guts or Wit training, see the % failure rate, and story events pop up with choices. Your first objective race comes quickly; you watch her run with live commentary, and if she wins she performs a concert.

**코어 루프:** Each turn choose: train one of five stats, rest, go out (mood), or race → Watch energy, mood and failure rate; random events give stats, skills or status changes → Hit scenario objective races or the career ends; spend skill points on skills → Bond with support-card characters; at high bond, their training becomes friendship training with big gains → Career ends with URA Finals and a rank; the finished horse becomes a parent with sparks for future runs → Pull support cards and trainees; build decks of 6 supports (1 borrowed from a friend) → Use best horses in PvP (Team Trials, Champions Meeting)

**재미 요소**
- **[도전] Turn-limited training with energy, mood and failure-rate risk (failure starts climbing below 50% energy; guides suggest resting around 15-25% failure); objective races that end the career if failed.**  
  Classic push-your-luck — do you risk a 20% failure for a big Speed gain? Scarce turns make each decision weighty and the final race a verdict on all of them. Reviewers say few mobile games make victory feel this earned.  
  패턴: [확률을 건 훈련 턴](../patterns/challenge.md#push-your-luck-training)
- **[표현] Support deck of 6 cards whose characters appear on training tiles; bonded supports give friendship training; the inheritance system pulls blue, pink and green sparks from two parent horses.**  
  The collection is the build — deck choice changes every run's possibilities. Korean critics single out the relationship web between supports as what maximises the fun of training.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [수집한 것이 일꾼](../patterns/fantasy.md#collectibles-as-workforce), [지난 판이 다음 판에 남기는 유산](../patterns/expression.md#legacy-from-past-runs)
- **[감각] Races fully simulated in 3D with live commentary; winners perform a "Winning Live" concert, replayable in the Live Theater.**  
  The race is a release after a long build-up of tension; the concert as a victory lap rewards the emotional investment.  
  패턴: [콤보가 한 단계씩 터지는 연출](../patterns/sensation.md#watch-the-machine-run)
- **[서사] Each trainee is based on a real racehorse; her personality, rivalries and scenario goals echo the real horse's career, including injuries and comebacks.**  
  Real history adds stakes and in-jokes; players can rewrite famous defeats, which creates strong emotional investment and fan culture (e.g., Haru Urara).  
  패턴: [이미 아는 규칙 빌려 오기](../patterns/challenge.md#familiar-ruleset-as-onboarding)
- **[발견] Random events and hidden conditions per trainee, with hundreds of skills and event branches.**  
  Each run surfaces new scenes and choices; variety keeps the roguelite fresh until repetition sets in.  
  패턴: [숨은 조합 발견](../patterns/discovery.md#hidden-combo-discovery)

**수익 모델:** Gacha for trainees and support cards with a spark/pity exchange; Korean critics estimated about 600,000 KRW to reliably get a specific support card. Spending accelerates training quality; PvP is pay-heavy while story and PvE are playable free.

**따라 하면 안 되는 점**
- Heavy RNG can wreck a 30-60 minute run late; frustrating for some.
- Repetitive events and slow pacing after many runs.
- Expensive support-card gacha; PvP pay-to-win.
- Korea 2022: operations discrimination vs the Japanese server (late Champions Meeting notice) led to carriage and truck protests and refund lawsuit talk against Kakao Games.

**교훈**
- Push-your-luck choices with visible risk percentages make every turn meaningful.
- Let the collection act as a build deck for a roguelite run rather than as fighters.
- Pass something from each finished run into the next (inheritance) so even bad runs help.
- End long build-up with a watched verdict and a celebratory payoff.
- Treat regional players equally; perceived unfair operations become public protests.

<sub>근거 2건 확인됨 · status: draft</sub>
