# 코지·생활·직업 시뮬 플레이북 (Cozy, life and job sims)

## 플레이어가 이 장르에 오는 이유
Players come to a cozy sim to feel competent, cared for and in control of a small world that visibly gets better because of them, with no way to truly lose. The felt experience is a calm routine with a guaranteed small payoff (parsnips sprouted overnight, a wheel ticking to 100%, a sushi rush that sells out), a place that is unmistakably theirs (a decorated island, a boat full of spirit houses, a landscape to screenshot), and characters or friends who notice them. Underneath the calm, the hits hide a real planning puzzle (Stardew's energy and season budget, Dorfromantik's shrinking stack, Supermarket Simulator's prices) for players who want it, and they keep it strictly optional for players who only want to unwind with a podcast on. The promise breaks the moment the routine turns into a nagging chore list, the world punishes absence, or the player cannot see their effort change anything.

## 코어 루프 원형
### Day-cycle life sim (plan a day, sleep, wake to change)
Open-ended games meant for 50-500 hours where the daily stopping point must also be the reason to come back. Needs a large content budget of seasonal or time-gated items to justify the clock.

30 seconds: one tactile chore with instant feedback (water a crop, catch a fish, hit a rock, hug a spirit). → Session: spend a capped day of hours and energy across several activities, end on a summary screen (shipping tally, skill XP), sleep, see overnight growth and a teased tomorrow. → Long term: a visible checklist touching every system (Community Center bundles, museum, Critterpedia) restores the town, while relationships, seasons and home upgrades pace a multi-year arc.  
예: Stardew Valley (스타듀 밸리), Animal Crossing: New Horizons (모여봐요 동물의 숲), Spiritfarer (스피릿페어러)

### Gather by day, convert by night (two-phase hybrid)
When the team can build two decent loops but not one bottomless one, and wants the action audience as well as the cozy one. Keep the phases separate in time; Dave's prototype that ran both at once failed.

30 seconds: a risky or skillful gathering beat (harpoon a fish before oxygen runs out, clear a dungeon room). → Session: one gathering trip then one converting phase limited by what was gathered (tonight's sushi menu, feeding and housing new followers), each relieving the fatigue of the other. → Long term: requests (VIPs, bishops, story missions) send the player back for specific items and deliver new mechanics; upgrades from one half make the other half stronger.  
예: Dave the Diver (데이브 더 다이버), Cult of the Lamb (컬트 오브 더 램)

### Single-verb satisfaction job (do one mundane thing beautifully)
Small teams with a strong feel-programmer and sound designer; ideal for a sub-$20 premium game, licensed DLC packs, or a 3-6 hour authored experience. Most dependent on polishing one interaction above all else.

30 seconds: the one verb visibly transforms the world (a clean stripe through mud, an item clicks onto a shelf, a tile pops a forest into life). → Session: finish one bounded object (a van, a room, a run of tiles, a shop day) broken into named parts that each ping at completion. → Long term: better tools or automation, new objects or biomes, a light story through client texts or the items themselves.  
예: PowerWash Simulator (파워워시 시뮬레이터), Unpacking (언패킹), Dorfromantik (도르프로만틱), Supermarket Simulator (슈퍼마켓 시뮬레이터)

### Hangout with a low-attention activity (social third place)
Impulse-priced multiplayer games aimed at Discord friend groups and streamers. Expect a viral spike and steep decay unless the collection layer and moderation are planned before launch.

30 seconds: cast, wait, reel; a forgiving minigame that leaves attention free for chat. → Session: sit in a small shared map with friends or strangers, chat in bubbles, draw, play music, show a rare catch. → Long term: a journal of ~100 creatures, cosmetics and quests for solo motivation; community-made moments carry retention.  
예: Webfishing, Animal Crossing: New Horizons (모여봐요 동물의 숲), PowerWash Simulator (파워워시 시뮬레이터)

## 필수 패턴 (기본기)
- [손맛 나는 핵심 동작과 피드백](../patterns/juicy-core-verb.md)
- [바로 보이는 정리·변화의 쾌감](../patterns/satisfying-visible-cleanup.md)
- [수집 체크리스트](../patterns/collection-checklist.md)
- [하루 단위 진행](../patterns/daily-cycle-pacing.md)
- [선택형 고난도 층](../patterns/opt-in-challenge-layers.md)
- [안전한 집과 위험한 바깥](../patterns/tension-calm-alternation.md)
- [자리 비운 사이 쌓이는 선물](../patterns/offline-progress-return-gift.md)

## 시그니처 패턴 (차별화 후보)
- [돌봄이 애착을 만든다](../patterns/care-builds-attachment.md)
- [모으고 바꾸는 두 단계](../patterns/gather-then-convert.md)
- [손으로 하다 자동화로](../patterns/earned-automation.md)
- [먼저 어울리는 공간](../patterns/activity-as-social-excuse.md)
- [잘하면 늘어나는 시간](../patterns/timer-as-reward-currency.md)
- [규칙으로 감정 전하기](../patterns/mechanics-as-metaphor.md)
- [귀여움과 어둠의 대비](../patterns/soft-presentation-of-dark-themes.md)
- [반복 속 작은 실력 테스트](../patterns/micro-skill-inside-routine.md)
- [매 판 새 장난감](../patterns/new-toy-every-level.md)
- [호감도 이벤트](../patterns/relationship-meter-events.md)
- [사물과 장소에 담긴 이야기](../patterns/environmental-lore-fragments.md)
- [넓어지는 땅으로 보는 성장](../patterns/visible-land-expansion.md)

## 잘 맞는 조합
- [하루 단위 진행](../patterns/daily-cycle-pacing.md) + [자리 비운 사이 쌓이는 선물](../patterns/offline-progress-return-gift.md) + [수집 체크리스트](../patterns/collection-checklist.md): The day ends on a summary, the world changes overnight, and the checklist shows which blank can now be filled, so the stopping point and the reason to return are the same screen. This is the Stardew and Animal Crossing engine; time-gated species turn the checklist into a calendar.
- [손맛 나는 핵심 동작과 피드백](../patterns/juicy-core-verb.md) + [바로 보이는 정리·변화의 쾌감](../patterns/satisfying-visible-cleanup.md) + [수집 체크리스트](../patterns/collection-checklist.md): Every spray or placement leaves a visible mark, every named part pings when done, and the remaining blanks are highlighted, so a two-hour job becomes dozens of small closures. The highlight tool is mandatory or the 99% hunt turns into frustration (PowerWash).
- [모으고 바꾸는 두 단계](../patterns/gather-then-convert.md) + [안전한 집과 위험한 바깥](../patterns/tension-calm-alternation.md) + [매 판 새 장난감](../patterns/new-toy-every-level.md): A tense gathering trip feeds a calm conversion phase, and each request that bridges them unlocks a new mechanic, so neither half gets stale and the middle game keeps surprising (Dave the Diver, Cult of the Lamb).
- [돌봄이 애착을 만든다](../patterns/care-builds-attachment.md) + [호감도 이벤트](../patterns/relationship-meter-events.md) + [규칙으로 감정 전하기](../patterns/mechanics-as-metaphor.md): Routine care for a specific character reveals their story in thresholded scenes, and a mechanic (the forced goodbye, the diploma with nowhere to hang) makes the player physically perform the emotion. This is how a cozy loop produces tears and word of mouth (Spiritfarer, Unpacking).
- [손으로 하다 자동화로](../patterns/earned-automation.md) + [반복 속 작은 실력 테스트](../patterns/micro-skill-inside-routine.md) + [바로 보이는 정리·변화의 쾌감](../patterns/satisfying-visible-cleanup.md): The player hand-scans, counts change and shelves boxes until it is muscle memory, then hires a visible worker to do it; the delegation feels earned and frees attention for expansion (Supermarket Simulator).
- [먼저 어울리는 공간](../patterns/activity-as-social-excuse.md) + [수집 체크리스트](../patterns/collection-checklist.md) + [확률 공개와 행운 자랑](../patterns/show-the-odds.md): A low-attention shared activity keeps people talking, the journal gives solo purpose, and a visible rare catch in a crowded lobby turns a private drop into a social event (Webfishing).

## 첫 10분 설계
- Minute 0-1: the core verb before any menu. PowerWash cuts a clean stripe through mud in seconds; Unpacking's first item has a crisp foley click; Dorfromantik's first tile grows trees on drop. If the first input is a dialogue box, cut it.
- Minute 0-2: one line of framing that makes the cozy place a refuge from something (Stardew's Joja cubicle, Spiritfarer's handover from Charon, the deserted island tent). Contrast earns the calm.
- Minute 1-3: the first completion cue. A wheel hits 100%, a room snaps a polaroid, a quest flag pays out tiles. Micro-closure must arrive before minute three.
- Minute 2-5: show the long-term checklist with visible blanks (Critterpedia, Webfishing's journal of ~100, the parts list) so the player sees how much there is to do without being told to do it.
- Minute 3-6: introduce the one character or friend who will notice the player (Gwen's first request, Lewis's town tour, Bancho's cooking cutscene). Name and face before mechanics.
- Minute 5-8: demonstrate the full loop once at small scale. Dave the Diver dives and then serves sushi inside the first session; Supermarket Simulator orders, shelves, opens and makes a first sale.
- Minute 8-10: end on a summary and a tease. Stardew's first shipping screen and four-day parsnip wait, Animal Crossing's campfire night and next-morning Nook tasks. The player should leave with one concrete thing to come back for.
- Throughout: no fail state, no timer and no score pressure in the first ten minutes; optional challenge layers unlock later.

## 세션·리텐션
- Make the session a natural unit with a summary screen (in-game day, finished job, finished room). Stopping points increase total play because quitting feels safe.
- Make the overnight change something the player walks into rather than a popup: Stardew's crops still have to be harvested by hand, Animal Crossing's new shop stock and buried fossils wait outside the tent. Never greet a returning player with weeds, complaints or dead pets, and do not lock the best returns behind real days as Animal Crossing's slow first week did.
- Pair slow time-gated progress with instant self-directed tools (Animal Crossing's terraforming and crafting) so there is always something meaningful to do at 2 a.m.
- Give the open-ended game one visible checklist that routes the player through every system without forcing order (Stardew's 30 bundles, each completed room changing the world).
- Plan the mid-game slump: Spiritfarer, Dave the Diver and Supermarket Simulator are all criticised for a chore-list middle. Use requests that unlock new mechanics and automation unlocks to break it.
- Plan the post-optimisation late game: Stardew's keg wine makes gold meaningless and Supermarket Simulator runs out once maxed. Add new sinks (expansions, collections, cosmetics, relationships) before money stops mattering.
- Use seasons, monthly turnover and free updates as the long-term retention tool; Stardew's free updates over ten years and Animal Crossing's seasonal events kept both games growing.
- Support co-op that shares the clock and splits roles (Stardew's shared farm, PowerWash Free Play up to 6); couples and friends play for hundreds of hours.

## 수익화
- Default to premium one-time purchase at $5-$30; every top game in the category is premium, and Stardew's all-free-updates stance is a core part of its word of mouth.
- Paid content should sell more of the same loop on new objects: PowerWash's licensed level packs, Dorfromantik's biome DLC, Dave the Diver's In the Jungle and Animal Crossing's Happy Home Paradise.
- Impulse pricing ($4.99 for Webfishing, $12.99 for Supermarket Simulator) lowers the barrier for friend-group and streamer spread.
- Cosmetic packs are acceptable when the base is generous (Cult of the Lamb); keep cosmetics earnable in game for social games (Webfishing).
- Never sell energy refills or skips for the daily clock; the daily-cycle pattern explicitly warns that paid stamina turns a planning puzzle into pay-to-play pressure.
- Backfired: Animal Crossing's one-island-per-console limit, where only the first player gets full progression, was review-bombed. Do not monetise or restrict shared households.
- Backfired: ad-monetised mobile clones of job sims dilute the format and inherit none of the trust; the genre's goodwill comes from no microtransactions.
- Short authored games (Unpacking at 3-4 hours, $20) get 'thin for the price' complaints; price to length or add replay modes.

## 입소문·바이럴
- Before/after is the cozy clip: a PowerWash stripe through grime, a Dorfromantik board filling with forest, an Unpacking room going from boxes to home. Make the before state ugly or empty enough that the transformation carries the video without narration.
- Streamers: systemic characters that can be named after chat (Cult of the Lamb followers), funny customers and shoplifters (Supermarket Simulator) and over-the-top cooking cutscenes (Dave the Diver) give streamers bits to riff on.
- Friends: differences between players' worlds create reasons to visit and trade (Animal Crossing's per-island turnip prices, Dodo codes, island tours); open toys like chalk and guitar make the community produce its own screenshots (Webfishing).
- Shareable output: every session should leave a personal artifact to screenshot (a Dorfromantik landscape, a decorated island, a finished room polaroid).
- Emotional word of mouth: a performed goodbye (Spiritfarer) or a discovered realisation (Unpacking's diploma) makes players tell others they cried.
- Store page: lead with the before/after transformation and the contrast hook in the capsule art (cute lamb plus occult, sushi bar plus deep sea). List what the game does not have (Dorfromantik's 'no combat, no resources') to signal calm.
- Steam Next Fest demos work for the category; Cult of the Lamb ranked first in all three Next Fest categories, and Dorfromantik and Supermarket Simulator grew through Early Access iteration.

## 흔한 실패
- The daily clock feels like a leash: too-short days, early energy caps and real-day resets (Animal Crossing's slow first days, Stardew's early energy) read as stress, not coziness.
- Chore drift: maintenance tasks that punish neglect (Cult of the Lamb's poop, sickness and filth) become a list players want automated. Reward care instead of punishing absence.
- The middle 30-40 hours of fetch quests and resource grinding (Spiritfarer, Dave the Diver) dilute both the story and the loop.
- The 99% problem: the last invisible speck or misplaced item with an unclear rule (PowerWash, Unpacking's red check) turns closure into frustration.
- One weak half in a hybrid: shallow combat in Stardew's mines and Cult of the Lamb's crusades drags the strong half down.
- Money stops meaning anything once an artisan or automation loop explodes (Stardew kegs), and there is nothing left to buy.
- Thin long tail: once the store is maxed or the journal is full, there is no goal (Supermarket Simulator, Webfishing's 99% player drop).
- Clumsy fiddly input on the repeated action: one-at-a-time crafting menus (Animal Crossing before 3.0), customer pathing and queue AI (Supermarket Simulator), a fishing bar that frustrates new players (Stardew).
- Social launch without moderation or netcode: Webfishing had to shut its Discord and public lobbies turned spammy.
- Clone floods: Supermarket Simulator spawned many low-quality copies that dilute the format on store pages. The only defence is the tactile polish clones skip (scan beeps, change counting, shelf snapping), so ship that polish first and show it in the trailer.

## 아직 덜 파인 차별화 아이디어
- Desktop-strip cozy farm: a Stardew-style plot that lives in a thin always-on-top bar while the player works (desktop-strip-ui + offline-progress-return-gift + earned-automation), with the day summary arriving at the end of the real work day.
- Goodbye shop: a Supermarket Simulator-style job sim where regular customers age and eventually stop coming, and their last order is a scene (care-builds-attachment + micro-skill-inside-routine + relationship-meter-events). The routine is the attachment.
- Cleanup with a buried story: PowerWash-style restoration where cleaning reveals graffiti, scorch marks and notes that tell what happened to the building (satisfying-visible-cleanup + environmental-lore-fragments + mechanics-as-metaphor), in the way Unpacking tells a life through objects.
- Clockwork village: a small dense town whose villagers follow a fixed weekly timetable the player learns, so knowledge of who is where and when is the progression (clockwork-world-schedule + small-dense-world + knowledge-as-progression).
- Comfort as power: home decoration and good meals grant timed buffs for a gentle outside trip instead of needs that punish neglect (needs-as-buffs + tension-calm-alternation + gather-then-convert), avoiding Cult of the Lamb's chore criticism.
- Shared daily island seed: everyone gets the same daily shop stock and rare visitor, and players compare and trade around it (shared-daily-seed + shared-restock-shop + toy-economics), a lighter, async version of Animal Crossing's turnip market.
- Cozy that turns: a warm tidying or farming game whose rules slowly stop fitting (genre-shift-reveal + mechanics-as-metaphor + slow-burn-unease), aimed at streamers who love a reveal.
- Workforce of strays: rescued animals each have one job aptitude and visibly staff the cafe or farm, so collecting and automation are the same act (collectibles-as-workforce + earned-automation + care-builds-attachment).

## 디렉터 체크리스트
- [ ] Does the most repeated action leave a lasting visible mark and have its own sound (PowerWash's stripe, Unpacking's foley click), so it is still pleasant on the hundredth repetition?
- [ ] Does the player reach a completion cue in under three minutes and see the full loop once in the first session?
- [ ] Can the game be played with zero fail states, timers or scores, with all pressure moved to an optional mode?
- [ ] Does every session end on a natural summary and a concrete tease for the next one?
- [ ] Does the world change overnight in a way the player physically walks into (harvest, new stock, a visitor), with nothing decaying for missed days?
- [ ] Is there one visible checklist with blanks that routes the player through every system?
- [ ] Is there a planning puzzle underneath (time, energy, space or price budget) for players who want depth?
- [ ] Does every tedious manual task have an earned automation or a skip before it turns into a chore?
- [ ] Is there at least one named character or friend who reacts to the player's care, and does care reveal something?
- [ ] Does the game have money sinks and new goals planned for after the economy explodes?
- [ ] Does each session leave a personal artifact worth screenshotting or showing a friend?
- [ ] Is the last 1% findable (highlight, reveal tool, clear placement rule)?

## 참고 게임
- [Stardew Valley (스타듀 밸리)](../games/stardew-valley.md) — A compact "theme park" valley where every activity (crops, fish, ore, forage, gifts) feeds one visible checklist, the Community Center bundles, so a whole life-sim is quietly routed by a single shopping list.
- [Animal Crossing: New Horizons (모여봐요 동물의 숲)](../games/animal-crossing-new-horizons.md) — The game runs on the console's real clock and calendar, so the island is a place that keeps living when you are away; instant crafting and terraforming were added specifically so players have meaningful things to do at any hour.
- [PowerWash Simulator (파워워시 시뮬레이터)](../games/powerwash-simulator.md) — The entire game is a single verb (spraying water) whose result is instantly visible as a clean stripe; the level is a dirty object, and progress is literally seeing it become clean.
- [Dave the Diver (데이브 더 다이버)](../games/dave-the-diver.md) — Two tightly coupled loops, a roguelite-ish dive (gather) and a restaurant rush (convert), linked by the fish themselves. Then the game keeps layering surprise side-genres (farming, fish farm, boss fights, rhythm game, Pokemon-like card) on top.
- [Spiritfarer (스피릿페어러)](../games/spiritfarer.md) — The resource and crafting loop is the means of building attachment. Every building, meal and hug is done for a specific character you will eventually be required to let go, so a management sim becomes a structured grieving process.
- [Unpacking (언패킹)](../games/unpacking.md) — The whole narrative is inferred from about 1,000 household objects and where they will or will not fit, with no text or dialogue. The team calls this "empathy through detective work".
- [Dorfromantik (도르프로만틱)](../games/dorfromantik.md) — The tile stack is both the game timer and the reward. Good placement (completing quests) adds tiles to the stack, so playing well literally buys you more time in the peaceful activity.
- [Cult of the Lamb (컬트 오브 더 램)](../games/cult-of-the-lamb.md) — A colony sim where the followers you invest in are also your most valuable sacrifice. The game deliberately makes cruelty tempting and rewarded, wrapped in an adorable art style that keeps the dark content light.
- [Supermarket Simulator (슈퍼마켓 시뮬레이터)](../games/supermarket-simulator.md) — It makes the most mundane retail actions, such as scanning a barcode, typing a card amount or counting out cash change, into hands-on first-person minigames, then gives you a business to grow around them.
- [Webfishing](../games/webfishing.md) — A multiplayer chatroom wearing the clothes of a fishing game. Social toys (chalk, real guitar, punching, overhead chat bubbles) matter as much as the fishing, which gives idle hands something to do while people talk.
