# 방치·증분·데스크톱 플레이북 (Idle, incremental and desktop)

## 플레이어가 이 장르에 오는 이유
Players come to watch something they set in motion grow far beyond what their effort should produce, and to feel clever about how they made it grow. The pleasure is a steady stream of small, always-affordable decisions (Cookie Clicker's next 1.15x building, The Tower's next workshop stat) that compound into absurd scale, a world that kept working while they were away (Egg Inc's silo-capped offline cash, Melvor's offline skilling), and the curiosity of 'what appears next' as new panels, tiers and jokes unfold (Universal Paperclips going from one button to consuming the universe). The newer desktop wave (Rusty's Retirement, Bongo Cat) adds a second promise: company in the corner of the screen that turns hours of work into progress without asking for attention. Failure is almost never punished; the only cost is time, and the player should always feel they are getting faster.

## 코어 루프 원형
### Compounding number engine with prestige
Default for browser/mobile idlers meant to live for months; needs a strong comedic or thematic tier ladder because the math alone gets stale after the second prestige.

30 s: tap/hold the core verb (big cookie, chicken button, monster) and buy the cheapest producer or upgrade whose payback is visible → Session: chase copy milestones (10/25/50 owned) and multiplier upgrades, catch random golden windows, unlock the next building tier with its escalating name and flavour text → Long-term: hit a wall, reset for a sublinear permanent currency (heavenly chips, soul eggs, hero souls), replay the early game at 10x speed, then add slower real-time layers (sugar lumps, epic research, Transcension)  
예: Cookie Clicker (쿠키 클리커), Egg, Inc. (에그 주식회사), Clicker Heroes (클리커 히어로즈)

### Active run as faucet, upgrade tree as reward screen
When you want an idle economy with a skill or strategy veneer and natural session breaks; pairs well with roguelite players. Keep three currencies on three time scales (seconds, run, days).

30 s: a short auto-battling or cursor-driven run (tower survives waves, reticle shreds nodes) spends in-run cash on temporary stats → Session: run ends at death or timer; currency goes into a permanent tree or workshop, and the next run visibly goes further → Long-term: boss gates and tiers raise enemy scaling, real-time labs tick for hours or days, loadouts (cards, modules, perks) define builds, tournaments or a finite ending give a destination  
예: The Tower - Idle Tower Defense (더 타워 - 방치형 타워 디펜스), Nodebuster, Clicker Heroes (클리커 히어로즈)

### Finite reveal arc
Small teams, impulse-price premium or free web releases, and any idea with a theme strong enough to carry an ending. Sold by completion and word of mouth, not retention.

30 s: one button plus one lever (price slider, damage node); every few clicks a cost becomes affordable → Session: a new panel, resource or system appears every few minutes and reframes what the number means (business, then computation, then world, then space) → Long-term: there is no long term; a scripted finale in 3-10 hours ends the economy before it becomes self-sustaining, optionally with a new-universe bonus restart  
예: Universal Paperclips (유니버설 페이퍼클립), Nodebuster

### Peripheral companion and production web
When the game should coexist with work, school or another game, or when you can idle-ify the grind of a beloved genre (farming sim, MMO skilling, factory builder) and keep its long-term goals.

30 s: glance at the strip or second monitor, make one choice (which crop, which skill action, which shape line) or simply keep typing → Session: visible workers or chains run the chores; outputs of one system feed another (crops to biofuel to parts, logs to firemaking, shapes to hub quotas) → Long-term: expand the land, skill web or factory into new biomes, tiers and completion logs; drops, pets or blueprints give collect-and-share goals  
예: Rusty's Retirement (러스티의 은퇴 생활), Bongo Cat (Steam) (봉고 캣), Melvor Idle (멜버 아이들), shapez 2 (셰이프즈 2)

## 필수 패턴 (기본기)
- [기하급수 가격 곡선](../patterns/geometric-cost-curve.md)
- [적은 조작, 큰 결과](../patterns/low-input-high-output.md)
- [손으로 하다 자동화로](../patterns/earned-automation.md)
- [화면이 곧 해금](../patterns/interface-as-progression.md)
- [자리 비운 사이 쌓이는 선물](../patterns/offline-progress-return-gift.md)
- [손맛 나는 핵심 동작과 피드백](../patterns/juicy-core-verb.md)
- [쉬운 겉, 깊은 최적화](../patterns/easy-surface-deep-optimisation.md)

## 시그니처 패턴 (차별화 후보)
- [선물 같은 환생 리셋](../patterns/prestige-reset.md)
- [랜덤 황금 찬스](../patterns/random-golden-window.md)
- [점점 황당해지는 규모](../patterns/escalating-scale-reveal.md)
- [끝이 있는 방치형](../patterns/finite-idle-with-ending.md)
- [규칙으로 감정 전하기](../patterns/mechanics-as-metaphor.md)
- [바탕화면 띠 게임](../patterns/desktop-strip-ui.md)
- [고정된 단 하나의 방어탑](../patterns/single-fixed-defender.md)
- [장난감 같은 경제 시뮬](../patterns/toy-economics.md)
- [목표물 분해해서 납품](../patterns/deliver-the-target.md)
- [함께 채우는 공동 목표](../patterns/pooled-co-op-goal.md)
- [단계형 난이도 사다리](../patterns/incremental-difficulty-ladder.md)
- [넓어지는 땅으로 보는 성장](../patterns/visible-land-expansion.md)

## 잘 맞는 조합
- [기하급수 가격 곡선](../patterns/geometric-cost-curve.md) + [선물 같은 환생 리셋](../patterns/prestige-reset.md) + [점점 황당해지는 규모](../patterns/escalating-scale-reveal.md): The cost curve guarantees a wall, the reset turns the wall into a choice, and a new funny tier name or egg type per layer makes each restart feel like a new chapter rather than a rerun (Cookie Clicker heavenly chips, Egg Inc egg ladder).
- [화면이 곧 해금](../patterns/interface-as-progression.md) + [끝이 있는 방치형](../patterns/finite-idle-with-ending.md) + [규칙으로 감정 전하기](../patterns/mechanics-as-metaphor.md): Each new panel reframes the loop, the theme says something about the compulsion to optimise, and a scripted ending turns 'what appears next' into a story people finish and recommend (Universal Paperclips: 450,000 players in 11 days, most to completion).
- [고정된 단 하나의 방어탑](../patterns/single-fixed-defender.md) + [런 사이 영구 해금](../patterns/meta-unlocks.md) + [슬롯 예산 로드아웃](../patterns/slot-budget-loadout.md) + [깨야 할 숫자 하나](../patterns/single-number-to-beat.md): Removing placement moves all strategy into the economy; every death pays out, loadout slots create builds, and the wave count is one number to beat in tournaments (The Tower, about $65M with a 4-person core team).
- [랜덤 황금 찬스](../patterns/random-golden-window.md) + [곱셈 점수 엔진](../patterns/multiplicative-scoring-engine.md) + [적은 조작, 큰 결과](../patterns/low-input-high-output.md): Stackable buffs on a deterministic engine (Frenzy x7 times Click Frenzy x777) create rare jackpot combos that reward attention without punishing absence, giving experts a skill layer inside an idle game.
- [바탕화면 띠 게임](../patterns/desktop-strip-ui.md) + [손으로 하다 자동화로](../patterns/earned-automation.md) + [이미 아는 규칙 빌려 오기](../patterns/familiar-ruleset-as-onboarding.md): A known aesthetic or meme needs no tutorial, each bot or paw-slap is a visible worker in peripheral vision, and the game earns hours of screen time without ever demanding focus (Rusty's Retirement about 550,000 copies, Bongo Cat 210k concurrent peak).
- [목표물 분해해서 납품](../patterns/deliver-the-target.md) + [스스로 드러나는 병목](../patterns/self-revealing-bottlenecks.md) + [부담 없는 고치기](../patterns/free-revision.md): Concrete targets teach each tool, backed-up belts show the next problem, and free rebuilding removes fear, so automation becomes a calm puzzle readable by non-Factorio players (shapez 2, 150,000 copies launch weekend).

## 첫 10분 설계
- Second 0-10: one obvious verb on an almost empty screen (big cookie, Make Paperclip, hold-to-hatch, a cat that slaps when you type). No text tutorial; the verb must make something visibly move or pop.
- By 30 s: the first purchase is affordable (Cookie Clicker Cursor). Within 60 s reveal the second panel or resource so the player stops judging the game as shallow.
- Minute 1-3: the first automation lands after the player has done the manual action a few dozen times; output now rises without input, and the rate visibly doubles when the next tier is bought (Grandma at about 2 min, Cid plus a second hero in Clicker Heroes).
- Minute 2-5: introduce the first real decision with visible payback (cheap producer vs. saving for the next tier, price vs. demand in Paperclips, which crop in Rusty).
- Minute 3-5 in run-based designs: let the first run end and show the meta loop immediately; The Tower's tower dies, coins buy a workshop stat, and run two goes further.
- Minute 5-10: plant one hint of the bigger world (an odd news-ticker line, a silhouette of the next tier, a locked panel, a boss with a countdown every fifth zone) so curiosity, not just numbers, pulls forward.
- Minute 5-15: the first random bonus window (golden cookie, cash drone) appears and teaches that attention pays; keep misses free.
- Minute 10: the player should have seen at least 3 new nouns (buildings, resources, panels) and one automation; the first prestige should be visible on the horizon and land at 20-40 minutes, not hours.

## 세션·리텐션
- Run three clocks at once: seconds (next purchase), a session (next tier, milestone or run), and real days (labs, sugar lumps, epic research, contracts) so there is always a near and far goal.
- Cap offline gains openly (Egg Inc silos state the cap) at roughly 8-12 hours so a daily return is optimal; never punish absence and never sell cap extensions as a leash.
- Make the return moment juicy: a lump-sum popup with the amount earned, then an immediately affordable purchase so the first 10 seconds back are a payoff.
- Make each prestige land faster than the last for the first few layers and show the projected bonus before confirming; the first minutes of run two must prove the player is stronger.
- Add a new system or mechanic per layer (minigames, garden, stock market, Transcension, space platforms), not just a new currency; late reveals must reframe the game.
- Feed collection into power (achievements to milk to kitten multipliers) so completionists and optimisers chase the same goal.
- Give a calendar: limited-time contracts, tournaments, seasonal events or collabs (Egg Inc contracts themed on real events, The Tower brackets, Bongo Cat seasonal hats).
- For finite designs, retention is the wrong metric; plan for completion rate and reviews, and offer optional hard modes or a new-universe bonus instead of padding.
- Offer optional difficulty modes (Melvor Hardcore, Ancient Relics) for players who hate mandatory resets.

## 수익화
- Premium at an impulse price works and is the safest model for small teams: Nodebuster ($2-3, about 338K estimated copies), Rusty's Retirement (single digits), Cookie Clicker (about $5 on Steam), Melvor (about $10 plus paid expansions).
- Free web build plus paid Steam/console version: Cookie Clicker and Paperclips kept the browser free and still sold premium elsewhere.
- Goodwill F2P: Egg Inc's rewarded ads for double earnings, a Piggy Bank that fills through play, and a one-time Pro Permit; nothing required, failure impossible, only slower.
- Cosmetics only, never power: Bongo Cat hats and seasonal pass; visible to friends and streams.
- What backfired: Clicker Heroes' uncapped rubies let some players spend thousands, which the developer regretted; its premium sequel then underperformed, so the lesson is cap high-spend paths rather than abandon F2P blindly.
- What backfired: The Tower's gem-accelerated labs and spender-advantaged tournament brackets drew 'pay-to-progress' criticism; separate free brackets or cap paid acceleration.
- What backfired: Bongo Cat's tradable drops on a slot-style rarity table attracted bot farms (developer estimated about half of concurrents were bots) and gambling-adjacent concerns; design anti-bot limits and publish odds before launch.
- A tiny free toy can be a marketing funnel instead of a revenue source: Bongo Cat earned about $3,000/month but drove 50,000+ wishlists for the studio's next game via wishlist rewards.

## 입소문·바이럴
- The absurd-escalation screenshot: a number with a ridiculous name (septendecillion), a grandma turned eldritch, an antimatter egg. Write tier names and ticker lines to be quoted.
- Endings get discussed: Paperclips spread through tech, AI and design communities because the ending says something; finite games earn 'you have to play this tonight' recommendations.
- Desktop companions are streamer-friendly by default: Bongo Cat and Rusty sit on stream overlays all day; add Twitch chat commands (Rusty) or multiplayer cats on one screen (Bongo).
- Theorycraft communities (The Tower's 64k subreddit, Egg Inc co-ops, Cookie Clicker wiki) are the long-tail marketing; expose enough math to argue about.
- Store page: show the before/after in one GIF (empty screen to screen full of producers), state the session promise ('runs in the corner while you work', 'about 4 hours, real ending') and the price in the first line.
- Developer-face ad creatives and an active Discord replaced paid UA for The Tower.
- Ride Steam idle moments: the 2024-25 desktop renaissance produced an idle-themed Next Fest; short-incremental lists on YouTube sold Nodebuster.

## 흔한 실패
- Illusion of progress: late game becomes pure waiting and spreadsheet min-maxing (Destructoid on Cookie Clicker, Clicker Heroes, Melvor late tiers).
- Dead zones from cost ratios that are too steep or price jumps between neighbouring tiers (Egg Inc's late hen-house cliff); players quit during the gap, not at the wall.
- Slow, plain opening before the hooks land (Gamezebo on Egg Inc); the first reveal must come within a minute.
- Optimal play hidden in external wikis and calculators; casual players feel dumb. Show cost, rate and payback in the UI.
- Nothing left to decide once everything is automated (Rusty's Retirement shallow endgame); automation must free attention for a new problem.
- New layers that only add a currency, so prestige two feels like prestige one: Clicker Heroes' later game was criticised as waiting plus guide maths, while Cookie Clicker kept reframing itself with a garden, stock market and pantheon that each add a new verb.
- Minimal feedback and no guidance during mid-phase waits (Paperclips' ops/creativity stalls).
- Pay-to-progress acceleration and spender brackets (The Tower), uncapped premium currency (Clicker Heroes).
- Tradable rewards without anti-bot and anti-gambling design (Bongo Cat bot farms suppressing prices, restrictions then hurting real players).
- Barely a game: no decisions at all; if the remaining input carries no choice, players and critics call it a spectator app.
- Peripheral games that are too animated distract workers or do not fit laptops; offer focus mode, vertical layout and zoom.
- Coordination-heavy social layers (Egg Inc co-op meta) that casual players cannot join.

## 아직 덜 파인 차별화 아이디어
- Stealable desktop farm: combine desktop-strip-ui with stealable-income-engine and visible-status-in-shared-spaces, so friends' strips sit next to yours (Bongo Cat's shared screen) and can borrow or raid one earner, capped and with a lock timer, turning a solitary idler into a light social rhythm.
- Idle Balatro: graft multiplicative-scoring-engine and watch-the-machine-run onto a prestige-reset economy, so each reset is a 'hand' where producers resolve one by one with rising pitch, and the reset screen is the jackpot moment instead of a menu.
- Finite idle with a genre twist: finite-idle-with-ending plus genre-shift-reveal and fourth-wall-break, a cosy cookie-style shop that slowly reveals it is something else and comments on your resets, in the Paperclips tradition but character-driven.
- Growth that bites back: growth-generates-threat plus single-fixed-defender, where your idle factory's output draws waves to it, so economy and defence are one upgrade decision (The Tower meets Factorio pollution).
- Shared daily idle seed: shared-daily-seed plus finite-idle-with-ending, a 20-minute incremental puzzle with one fixed economy per day and a single-number-to-beat leaderboard, giving idle games a Wordle-style daily share.
- Workforce of collectibles: collectibles-as-workforce plus earned-automation plus variant-and-mutation-collection, where automation units are collected creatures that occasionally mutate into rare, visibly different workers with multiplied output (Rusty's bots meets Grow a Garden mutations), without paid pulls.
- Savings as strategy: interest-on-savings plus geometric-cost-curve, paying capped interest on unspent currency so the eternal 'buy now vs. save' question gets an explicit tempo lever and a visible projected-interest number.
- Typing as tower defence: desktop-strip-ui counting keystrokes plus single-fixed-defender, so your work literally fuels a tiny tower holding back waves in the taskbar, with runs resolving while you write.

## 디렉터 체크리스트
- [ ] Can a new player make the first purchase within 30 seconds and see a second panel or resource within 60 seconds?
- [ ] Does every producer show its cost, rate and payback time so the next decision is legible without a wiki?
- [ ] Is the cost growth ratio between about 1.07 and 1.20 per copy, with multiplier spikes at copy milestones, and have you simulated the gaps between affordable upgrades for dead zones?
- [ ] Does the first automation land within about 2 minutes, after a few dozen manual clicks, and visibly double the rate (Cookie Clicker's Grandma, Clicker Heroes' second hero)?
- [ ] Is there always a goal at three time scales (seconds, session, real days)?
- [ ] Does the first prestige (or first run end) land within 20-40 minutes, show its projected bonus first, and make run two visibly faster?
- [ ] Is offline progress capped and stated openly, with a juicy return moment and nothing punished for absence?
- [ ] Does each new layer add a mechanic or reframe the theme, not only a new currency?
- [ ] Is there at least one source of surprise on top of the deterministic economy (random golden window, escalating tier names, ticker lines, hidden achievements)?
- [ ] Is there still a real decision left after full automation, or a planned ending before the economy becomes self-sustaining?
- [ ] Is every paid item cosmetic, capped, or a one-time permit, with odds published and anti-bot limits on anything tradable?
- [ ] Can the game sit in peripheral vision (focus mode, low-motion option, small window) if your audience plays at work or on stream?

## 참고 게임
- [Cookie Clicker (쿠키 클리커)](../games/cookie-clicker.md) — The absurd premise is played straight and escalated into cosmic horror (grandmas turning into an eldritch hive mind) purely through flavour text, building art and a news ticker, so the number going up doubles as a narrative.
- [Universal Paperclips (유니버설 페이퍼클립)](../games/universal-paperclips.md) — The player is the misaligned AI from Bostrom's thought experiment, so the genre's own compulsion (optimize an arbitrary number) becomes the theme; the game has three distinct phases and a definitive, philosophical ending instead of an infinite prestige loop.
- [The Tower - Idle Tower Defense (더 타워 - 방치형 타워 디펜스)](../games/the-tower.md) — Strips tower defense down to a single immovable tower so all strategy moves into the upgrade economy (in-run cash vs. permanent coins vs. hours-long labs), turning TD into a pure build-optimization incremental with competitive brackets.
- [Egg, Inc. (에그 주식회사)](../games/egg-inc.md) — A physical, tactile tap-and-hold spawning button (chickens visibly run across the yard) paired with a ladder of absurd egg types - from edible to antimatter to "universe" eggs - that each restart the farm at a higher value.
- [Rusty's Retirement (러스티의 은퇴 생활)](../games/rustys-retirement.md) — A whole farming sim lives in a narrow always-on-top bar (or a vertical side strip) over your real desktop, so the game is designed to be seen in peripheral vision for hours rather than played in focus.
- [shapez 2 (셰이프즈 2)](../games/shapez-2.md) — Removes every survival and scarcity element from the factory genre - buildings are free, resources infinite, no enemies - so automation becomes a pure, abstract spatial puzzle readable by anyone.
- [Melvor Idle (멜버 아이들)](../games/melvor-idle.md) — Takes the most grind-heavy parts of an MMO (20+ skills, item crafting chains, monster drops) and makes them idle and offline, preserving the MMO's long-term goals and interlocking economy without the clicking.
- [Nodebuster](../games/nodebuster.md) — Distils the incremental genre into a finite, no-padding arc (about 3-5 hours) with an active cursor run as the money faucet, part of the "short incremental" wave that sells completion rather than endless play.
- [Clicker Heroes (클리커 히어로즈)](../games/clicker-heroes.md) — Wrapped the idle formula in a fantasy RPG frame with zone-by-zone monster fights and timed boss walls, and let the prestige upgrades (Ancients) split players into deliberate idle vs. active-clicking builds.
- [Bongo Cat (Steam) (봉고 캣)](../games/bongo-cat.md) — Your real computer use is the input. Typing an email or playing another game feeds the meter, so the game generates progress without ever asking for attention, while a visible, reactive mascot keeps it emotionally present.
