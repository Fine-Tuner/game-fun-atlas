# 모바일 RPG·방치형·수집형 플레이북 (Mobile RPG, idle and collector)

## 플레이어가 이 장르에 오는 이유
Players come to feel that something of theirs keeps getting stronger, prettier or more complete every time they open the phone, without demanding their reflexes or their evening. The felt experience is a steady drip of visible gains (a gear pop with a green arrow in Legend of Mushroom, a hero who is battle-ready the moment they are pulled in AFK Journey, the binder slot that fills in Pokemon TCG Pocket), punctuated by a few spectacular moments they watch rather than execute (a rainbow pull, a Winning Live concert, an ultimate cut-in). Underneath sits attachment: to characters with phone chats and bond stories (Blue Archive, Star Rail), to a remembered world (MapleStory Idle), or to a build that is theirs this run (Archero, Survivor.io, Umamusume). The game respects their absence and pays them for coming back, and the money they spend buys more of the exact thing they already enjoy for free.

## 코어 루프 원형
### Roll-to-grow idle slot machine
The audience enjoys loot rolls and number growth more than tactics, sessions are check-ins between work, and you can ship many parallel growth tracks cheaply. Best with an IP or a strong tone that gives the slot machine a face.

30 s: tap a lamp or summon, watch the rarity reveal, equip if the arrow is green, sell the rest for EXP → Session (3-10 min): spend the day's keys and lamps, push the stage boss, raise the cheapest stalled growth track, collect offline loot → Long term: lamp or summon level raises odds, a new power track unlocks every few days, guild and leaderboard seasons set status goals  
예: Legend of Mushroom (버섯커 키우기), MapleStory: Idle RPG (메이플 키우기)

### Collector team-builder with auto-resolved fights
You can afford a strong cast with art and writing for each member, and the fantasy is a group of people the player cares about. Combat depth can be light if setup decisions (formation, elements, affinities) carry the strategy.

30 s: place or swap a team, hit start, watch the auto-battle and fire one manual skill (EX card, ultimate) at the right moment → Session (10-20 min): spend energy on material stages, level the roster, read a story chapter, visit the cafe or reply to chats → Long term: pull new characters on rotating banners, bond scenes unlock, ranked raids and seasonal resets keep the roster purposeful  
예: AFK Journey (AFK: 새로운 여정), Blue Archive (블루 아카이브), Honkai: Star Rail (붕괴: 스타레일), Genshin Impact (원신)

### Roguelite run on top of a gear meta
You want skill expression and short replayable sessions for a mass hybrid-casual audience; the run itself must be fun with zero meta, and the meta must add legible power without erasing dodging.

30 s: move with one thumb while weapons auto-fire, collect EXP, pick 1 of 3 skills on level-up → Session (5-15 min): one chapter run with boss arenas, an evolution or devil deal mid-run, a revive offer at death → Long term: run rewards upgrade 6 gear slots and talents, chapters unlock, energy and daily chests pull the player back  
예: Archero (궁수의 전설), Survivor!.io (탕탕특공대)

### Collection as build for a long career run
The gacha collection should feel like a toolbox rather than a lineup of fighters, and you can dramatise the verdict (race, match) so long build-ups pay off on screen.

30 s: choose a training or a pack, read the failure percentage or the rarity glow, commit → Session (20-40 min): one career of about 72 turns or a pack-and-battle check-in, ending in a watched race or match verdict → Long term: support cards and pulled cards become the deck for future runs, finished runs pass sparks to the next, monthly sets reset the chase  
예: Umamusume: Pretty Derby (우마무스메 프리티 더비), Pokémon TCG Pocket (포켓몬 카드 게임 Pocket)

## 필수 패턴 (기본기)
- [자리 비운 사이 쌓이는 선물](../patterns/offline-progress-return-gift.md)
- [꽝도 뭔가 준다](../patterns/every-roll-pays-something.md)
- [하루 단위 진행](../patterns/daily-cycle-pacing.md)
- [의식처럼 여는 보상](../patterns/ritualized-reveal.md)
- [적은 조작, 큰 결과](../patterns/low-input-high-output.md)
- [기하급수 가격 곡선](../patterns/geometric-cost-curve.md)
- [확률 공개와 행운 자랑](../patterns/show-the-odds.md)
- [수집 체크리스트](../patterns/collection-checklist.md)

## 시그니처 패턴 (차별화 후보)
- [호감도 이벤트](../patterns/relationship-meter-events.md)
- [돌봄이 애착을 만든다](../patterns/care-builds-attachment.md)
- [이미 아는 규칙 빌려 오기](../patterns/familiar-ruleset-as-onboarding.md)
- [화면이 곧 해금](../patterns/interface-as-progression.md)
- [실패 확률을 건 훈련](../patterns/push-your-luck-training.md)
- [상대 턴에도 쓰는 필살기](../patterns/out-of-turn-ultimate.md)
- [움직이면 회피, 멈추면 공격](../patterns/move-or-shoot-tension.md)
- [갇혀 싸우는 보스 구간](../patterns/arena-lock-boss-beat.md)
- [서버 공용 상점](../patterns/shared-restock-shop.md)
- [콤보가 한 단계씩 터지는 연출](../patterns/watch-the-machine-run.md)
- [숨은 조합 발견](../patterns/hidden-combo-discovery.md)
- [모으고 정드는 캐릭터](../patterns/owned-cast-attachment.md)
- [운을 키우는 강화](../patterns/upgrade-the-odds.md)

## 잘 맞는 조합
- [의식처럼 여는 보상](../patterns/ritualized-reveal.md) + [꽝도 뭔가 준다](../patterns/every-roll-pays-something.md) + [손맛 나는 핵심 동작과 피드백](../patterns/juicy-core-verb.md): The reveal makes each roll exciting and the consolation EXP or dust makes a bad roll still feel like progress, so the core tap never stings. Legend of Mushroom turned this into its whole game; the guard rail is to keep conversion rates generous (Pokemon TCG Pocket's roughly 300 packs for one immersive card read as insulting).
- [화면이 곧 해금](../patterns/interface-as-progression.md) + [기하급수 가격 곡선](../patterns/geometric-cost-curve.md) + [엔딩 뒤에도 커지는 게임](../patterns/the-game-keeps-getting-bigger.md): A new power track opens just as the previous one flattens, restarting the steep cheap-upgrade phase; Legend of Mushroom staged 11 verticals over 14 days. Pair with a spec-up hint (MapleStory Idle) that names the cheapest upgrade past the current wall.
- [호감도 이벤트](../patterns/relationship-meter-events.md) + [돌봄이 애착을 만든다](../patterns/care-builds-attachment.md) + [하루 단위 진행](../patterns/daily-cycle-pacing.md): A daily cafe visit or chat reply is both resource collection and a small scene with a character, so the daily chore reads as visiting friends and bond thresholds unlock stories that make the next banner personal (Blue Archive MomoTalk and cafe).
- [3지선다 선택](../patterns/pick-one-of-few.md) + [갇혀 싸우는 보스 구간](../patterns/arena-lock-boss-beat.md) + [대가가 붙은 강력한 보상](../patterns/power-with-a-drawback.md): Short runs get build identity from 1-of-3 drafts, act structure from a locked boss every few minutes, and memorable gambles from a devil deal unlocked by a no-hit boss (Archero, Survivor.io).
- [실패 확률을 건 훈련](../patterns/push-your-luck-training.md) + [모은 캐릭터가 일꾼](../patterns/collectibles-as-workforce.md) + [지난 판이 다음 판에 남기는 유산](../patterns/legacy-from-past-runs.md): The collection becomes the deck that shapes a run's odds, every turn is a visible risk call, and a finished run becomes a parent for the next, so even a ruined career pays forward (Umamusume).
- [모두가 보는 공간의 지위 표시](../patterns/visible-status-in-shared-spaces.md) + [함께 채우는 공동 목표](../patterns/pooled-co-op-goal.md) + [깨야 할 숫자 하나](../patterns/single-number-to-beat.md): Idle numbers gain an audience: towns and inspect panels show your gear, guild raids pool everyone's damage, and a seasonal rank gives one target (MapleStory Idle, AFK Journey). Needs catch-up or fresh servers or late joiners churn.

## 첫 10분 설계
- Minute 0-1: the core verb happens before any menu. Archero has you drag and auto-shoot in room 1; Legend of Mushroom puts a glowing lamp under an already fighting hero; TCG Pocket hands you free packs immediately.
- Minute 1-2: the first reveal is a ceremony and is good. Guarantee a strong unit or item from the first pull or pack (Star Rail gives two 5-star characters in the first fights) so the player meets the fantasy, not the grind.
- Minute 2-4: one meaningful choice with obvious feedback, such as the first 1-of-3 skill card in Archero or Survivor.io inside 30 seconds, or a training with a visible failure percentage in Umamusume.
- Minute 3-5: power visibly jumps at least three times (bigger damage numbers, arrows splitting, faster kills). MapleStory Idle stacks level-ups, gear pops and familiar town names every few seconds.
- Minute 4-6: introduce one character or place the player will care about with a joke or a memory, not lore exposition; Blue Archive opens with comedic story scenes before you meet the MomoTalk cast.
- Minute 5-7: first climax that is watched, not executed: a boss behind a warning and a closing cage (Survivor.io at minute 5), a commentated race with a concert (Umamusume), or an ultimate cut-in fired mid-enemy turn (Star Rail).
- Minute 6-8: show the idle promise explicitly, the campaign running in a background pop-up (AFK Journey) or a pile of rewards waiting on the lobby, and tell the player what will be ready when they return.
- Minute 8-10: hold back complexity. Star Rail defers relics until level 14; Legend of Mushroom delays auto-open to level 16 and new tracks to later days. Each later unlock should land as a gift, not a tutorial wall.
- Throughout: the first paid offer, if any, is cheap, optional and clearly priced; do not stack pop-ups over the first boss HP bar (a Legend of Mushroom criticism).

## 세션·리텐션
- Design three session sizes on purpose: a 30-second check-in (claim offline rewards, open the free pack), a 5-15 minute play session (one run, the day's keys), and an optional long session (story volume, career run, raid).
- Give every session a clean end: keys and lamps run out, a resin or energy pool empties, a pack timer starts. A guilt-free stop point is retention, not friction (Legend of Mushroom, TCG Pocket); but avoid gating the activity you most want players to do, as Genshin's Resin ended exploration sessions.
- Make the return a character moment, not only a number: a student waiting in Blue Archive's cafe, AFK Journey's campaign loot pile, TCG Pocket's refilled pack timer. A returning office worker should see someone they like before they see a shop.
- Stagger new systems over the first two weeks so the steep early curve resets several times, then switch to version content on a fixed cadence (Genshin about 6 weeks).
- Plan content runway before launch: Blue Archive's director said 1-3 months was not enough and 6+ months were needed; idle content is consumed in weeks (MapleStory Idle).
- Use seasonal soft resets to fight power creep and create return moments: AFK Journey's 4-month seasons gave lapsed players a clean entry and D60 around 7% against a 4% market.
- When a stage wall appears, point at the one cheapest upgrade that clears it (MapleStory Idle's spec-up guide) so walls feel like small puzzles instead of a demand to pay.
- Give failed runs a lobby full of small rewards (chapter chests, mail, daily chests) so a death still feels productive (Survivor.io).

## 수익화
- Sell more of the fun, not access to it: extra lamp taps, a second pack timer, more pulls for characters people already love. Genshin and Blue Archive keep story and most content free and sell the characters.
- Published odds must be exactly the odds. MapleStory Idle's ability system did not produce advertised max values for weeks; Nexon apologised and refunded all payments made up to 29 Jan 2026. Show rates on every pull screen and audit them.
- Always pair gacha with a deterministic path: hard pity (Genshin 90 pulls), a 200-pull spark exchange (Blue Archive), or a currency that buys a chosen card. Without it collector goodwill erodes, as TCG Pocket's slow pack points and late, restricted trading showed.
- A cheap first purchase that produces a huge, visible power jump converts best (MapleStory Idle hot deals at 1,500-3,000 KRW, Survivor.io early packs). Keep it a fair bargain, not a bait for a sequence of escalating offers.
- Monthly card plus a battle pass is the healthy backbone; a pass on every system (Legend of Mushroom) inflates revenue but reads as a whale design and clutters the UI.
- Ranked rewards with no catch-up lock in early spenders and give a sharkfin revenue curve (Legend of Mushroom); separate brackets, fresh servers or seasonal resets keep late joiners in.
- Revives at the moment a strong build is about to vanish convert well (Archero) but feel predatory if the run was tuned to spike right before; offer an ad revive alongside.
- Cosmetics shown in shared towns and guild halls give status without power (MapleStory Idle); price-concentrated packs over US$100 make competitive ranks pay-heavy and drew criticism.
- Treat regions equally: Umamusume Korea's late Champions Meeting notice versus Japan turned into truck protests and refund lawsuit talk.

## 입소문·바이럴
- Pull and pack reveals are the category's clip: rainbow glows, immersive card animations, a 5-star cut-in. Make them recordable and readable in under 5 seconds (instantly-readable-clip).
- Streamers drive banner hype: 66% of Star Rail streamers had streamed Genshin. Give each new character a showcase moment (an ultimate cut-in, a unique reaction) creators can react to.
- Wonder Pick in TCG Pocket turned other players' luck into your chance and a reason to open the app; let friends see and benefit from each other's pulls.
- Nostalgia sells the store page: MapleStory Idle's original map route and BGM and TCG Pocket's 1998-era art were the screenshots that converted lapsed fans in their 30s.
- Memorable ad faces work in Korea: Legend of Mushroom ran comedian ads across TikTok and YouTube, then rode organic search traffic.
- Story arcs create word of mouth spikes: Blue Archive's Eden Treaty update restored metrics after a content gap; Umamusume's real-horse rewrites (Haru Urara) spawn fan culture.
- Leaderboards and inspect panels make players post their gear and ranks (peacocking); a weekly ranked boss (AFK Journey Dream Realm) gives a shared topic.

## 흔한 실패
- Meta bolted on late: Archero's random flat talent increments felt unrewarding and its revenue was front-loaded (about 30% of lifetime in 10 months). Design the long-term goals as carefully as the core.
- Invisible upgrades: when enemies scale with you, max HP and damage gains feel like nothing (Archero, Survivor.io later spending). Every purchase must visibly change kill speed, projectiles or the screen.
- An idle game you cannot leave idle: Legend of Mushroom needed manual lamp taps, and MapleStory Idle heated phones because it wants to stay open.
- Odds that do not match the published rates, or a silent fix, can cost all revenue and trust (MapleStory Idle refunds).
- Content runway too short for idle consumption speed; launching with 1-3 months of content (Blue Archive) or a finite exploration layer that runs out before the next season (AFK Journey).
- Thin end-game on weekly resets: Star Rail's iOS US D30 around 4%; Genshin relies on Spiral Abyss and RNG artifact farming.
- Fusion rules that make most drops worthless (Archero needed identical type and rarity), or consolation currencies set so low they feel like a cover for bad odds.
- UI clutter: event pop-ups covering the boss HP bar and a pass on every system bury the core verb.
- Per-character content cost explodes with roster size; Blue Archive's director called daily interaction content the most expensive resource.
- Trust failures in operations: payment errors and unclear operator identity (Legend of Mushroom in Korea), unequal regional treatment (Umamusume Korea).
- Late-run RNG that can wreck a 30-60 minute career (Umamusume) without a rescue or inheritance feels unfair.

## 아직 덜 파인 차별화 아이디어
- Finite idle collector with a real ending: graft finite-idle-with-ending and story-as-currency-sink onto a character collector, so lamp or summon taps spend toward the next story scene and the game finishes in about two weeks, sold premium or with one unlock. No live-ops treadmill, and a clear review hook.
- Desktop-strip idle RPG: put the auto-battling party in a desktop-strip-ui bar with offline-progress-return-gift and relationship-meter-events, so characters comment on your work hours and bond grows while you work. Fits the office-worker audience that made MapleStory Idle a hit.
- Wonder Pick for builds: combine async-ghost-pvp with shared-restock-shop so players fight recorded teams of others at the same stage and can borrow one unit from a defeated opponent for a day, turning other players' luck into your tactical toolbox.
- Prestige on the gacha itself: pair prestige-reset with ritualized-reveal and every-roll-pays-something, where resetting a season raises lamp or summon level permanently and mutates the pool with variant-and-mutation-collection effects (glowing, giant), so the reset is a reason to roll again instead of a loss.
- Daily shared seed career: run Umamusume-style push-your-luck-training on a shared-daily-seed, so every player gets the same events and failure rolls today and compares verdicts on one leaderboard; the watched race becomes a post-clear-highlight-replay worth sharing.
- Merge-ladder gear instead of rarity gacha: replace random fusion with duplicate-merge-ladder and earned-automation so every duplicate climbs a visible tier and the hero eventually auto-merges, fixing Archero's worthless-drop problem while keeping the roll.
- Nostalgia route for a non-IP: use familiar-ruleset-as-onboarding with a real-world route (a subway line, a hiking trail, school years) as the idle campaign, so progress reads as a journey players already know, the way MapleStory Idle uses Henesys to Perion.
- Known-odds lamp: apply known-odds-hidden-order to the daily roll, revealing the exact contents of today's lamp pool but not their order, with a few items that peek ahead, so the slot machine becomes a light planning puzzle and odds are honest by construction.

## 디렉터 체크리스트
- [ ] Is the first pull or pack guaranteed good and staged as a ceremony (Star Rail's early 5-star characters, TCG Pocket's free opening packs) before any grind or offer appears?
- [ ] Does every random draw pay a visible secondary reward, and can that currency eventually buy a chosen target?
- [ ] Are pull odds shown on every pull screen and verified by an automated test against the live tables?
- [ ] Can a returning player spend the offline gift on a visible upgrade within 10 seconds (gear pop, a pull, a refilled pack), guided by a spec-up hint like MapleStory Idle's?
- [ ] Does each session have a clean, guilt-free end point that is not the activity you most want them to repeat?
- [ ] Does every upgrade visibly change the screen (projectiles, kill speed, outfit), not just a number the enemy also scales past?
- [ ] Can a newly pulled character or item be used immediately without days of levelling (shared level, free revision)?
- [ ] Is there at least one moment per session that the player watches rather than reads (reveal, race, cut-in, boss arena)?
- [ ] Do new systems arrive staggered over the first two weeks, each restarting a cheap-upgrade phase, instead of all on day one?
- [ ] Is there a free deterministic path to the top characters (pity, spark, exchange) and a catch-up for late joiners?
- [ ] Is there content runway of at least six months planned before launch?
- [ ] Does the first paid offer buy more of what the player already enjoyed, at a clearly stated price, with no near-miss spike before it?

## 참고 게임
- [Genshin Impact (원신)](../games/genshin-impact.md) — Free-form elemental reactions across a swappable four-character party (e.g., Hydro then Pyro for Vaporize, Cryo on wet enemies for Freeze) that also work on the world, so team building is chemistry and every new character changes how you play.
- [AFK Journey (AFK: 새로운 여정)](../games/afk-journey.md) — The Resonating Hall shared level — your five strongest heroes set one level for the whole roster, so a newly pulled hero is battle-ready at once and swapping teams to experiment costs nothing.
- [Legend of Mushroom (버섯커 키우기)](../games/legend-of-mushroom.md) — Monster kills give no EXP. Character level only comes from opening lamps and selling the gear you don't keep, so the core verb is a gacha tap, not combat.
- [MapleStory: Idle RPG (메이플 키우기)](../games/maplestory-idle.md) — The idle loop is dressed as a faithful MMORPG replay (Maple Island → Henesys → Ellinia → Perion → Kerning, Mushmom and Balrog), plus guilds, party quests, town visits and live chat, so an idle game feels like a social MMO you used to play.
- [Archero (궁수의 전설)](../games/archero.md) — Move-or-shoot as the entire control scheme. Lifting your thumb is the attack button, so every second is a choice between safety and damage.
- [Survivor!.io (탕탕특공대)](../games/survivor-io.md) — Locked boss arenas that interrupt the open horde — a ring closes around you, the screen clears, and you must kill a telegraphed boss to continue, turning a timer-survival genre into a run with chapters and climaxes.
- [Umamusume: Pretty Derby (우마무스메 프리티 더비)](../games/umamusume-pretty-derby.md) — Support cards are not fighters but characters that appear in your training and multiply gains when bonded (friendship "rainbow" training), and two parent runs pass inherited "sparks" into the next run — gacha collection is the roguelite build.
- [Blue Archive (블루 아카이브)](../games/blue-archive.md) — Daily intimacy systems (MomoTalk messenger chats and a café where students visit and you pat or gift them) that unlock personal bond story episodes, paired with a main story that swings from slapstick to serious arcs like Eden Treaty.
- [Honkai: Star Rail (붕괴: 스타레일)](../games/honkai-star-rail.md) — Ultimates can be triggered at any moment without using a turn, so you interrupt the enemy timeline like a fighting-game super while still planning a turn-based fight.
- [Pokémon TCG Pocket (포켓몬 카드 게임 Pocket)](../games/pokemon-tcg-pocket.md) — Wonder Pick — you see the exact five cards someone else just pulled, they get shuffled face-down, and you pick one, turning other people's luck into your chance and social FOMO.
