# 로그라이트·런 기반 플레이북 (Roguelite / run-based)

## 플레이어가 이 장르에 오는 이유
Players come for the run that becomes theirs: starting fragile with a starter deck, a whip or a potato, they make a string of small, quick choices (pick 1 of 3, which door, buy or save) and, if those choices click, watch their build snowball into something that "breaks" the game, whether a Balatro score catching fire, a Risk of Rain 2 Commando firing dozens of procs per shot, or a Vampire Survivors screen-clearing storm. Losing is cheap and never wasted: the run was short, the death screen shows how close it got, and something carries over (an unlock, a story beat from Hades' hub, a new rune in Dead Cells), so the honest feeling is "I know what to do differently, one more". Underneath is a craving for authorship over randomness: the dice are shuffled every run, but readable information (intent icons, door symbols, visible stacking items) lets players feel the win or loss was their own decision, not luck.

## 코어 루프 원형
### Action run with draft boons
When the team can make combat feel great on its own (lock control feel before content, as Motion Twin did) and wants players to stay 100+ hours through mastery, story or secrets. Most expensive archetype: needs hand-made rooms, enemy telegraphs and boss work.

30 s: clear one room with tight, forgiving combat (attack, dash, special) against telegraphed enemies → 30 s: choose the next door by its visible reward symbol, then pick 1 of 3 boons/scrolls that change a verb → Session (20-45 min): push through 3-4 biomes with a boss gate each; bank currency at exits or lose it on death → Long-term: die to a hub, spend several currencies on permanent unlocks, advance story/relationships, then climb a heat/boss-cell ladder  
예: Hades (하데스), Hades II (하데스 2), Dead Cells (데드 셀), The Binding of Isaac: Rebirth (아이작의 번제 리버스)

### Turn-based deck/engine builder
When the team is small or art-light and strong in systems and balance. Pausable, untimed play ports well to mobile (about half of Balatro's 5M sales came after mobile). Requires per-decision telemetry (offered vs. picked vs. won) to keep many archetypes viable.

30 s: solve one turn against fully shown information (enemy intent, a score target) with limited energy/hands → Between fights: pick 1 of 3 cards or skip, buy/remove in a shop, gain a rule-bending relic/Joker → Session (30-90 min): route a branching act map (elites for relics vs. rest sites) through 3 acts or 8 antes with rule-twisting bosses → Long-term: unlock bar fills toward new cards and characters; climb 20 one-modifier ascension/stake levels  
예: Slay the Spire (슬레이 더 스파이어), Slay the Spire 2 (슬레이 더 스파이어 2), Balatro (발라트로)

### Auto-attack horde snowball (bullet heaven)
When the goal is the widest audience, the lowest price and the shortest session (streams, Steam Deck, mobile). Cheapest to produce, but the genre is crowded: you must change one axis (Brotato's shop pauses, Megabonk's 3D exploration under a timer, Ball x Pit's ricochet verb).

30 s: steer only; weapons fire automatically; vacuum XP gems and level up every few seconds early on → Every level-up: pick 1 of 3-4 weapons/passives into limited slots, aiming for a hidden evolution or fusion → Session (10-30 min): survive escalating density to a timer or boss, with a mid-run chest reveal and a power spike that outpaces enemies in the last third → Long-term: gold buys permanent stat upgrades; quests and a collection grid unlock characters, stages and secrets  
예: Vampire Survivors (뱀파이어 서바이버즈), Brotato (브로테이토), Megabonk (메가봉크), Ball x Pit (볼 x 핏)

### Clock-pressure loot shooter (co-op)
When the target is friend groups and the team can handle 3D and netcode. Time-as-difficulty makes every pickup a group negotiation; plan for late-loop readability early.

30 s: shoot to earn gold while a visible difficulty bar ticks up with elapsed time → Per stage: decide which chests, shrines and printers to buy before finding and charging the teleporter boss event → Session (30-90 min): loop stages; items stack without limit and render on the character model → Long-term: achievement-gated survivors, alt skills and items; risky lunar items for veterans  
예: Risk of Rain 2 (리스크 오브 레인 2)

## 필수 패턴 (기본기)
- [3지선다 선택](../patterns/pick-one-of-few.md)
- [런 사이 영구 해금](../patterns/meta-unlocks.md)
- [한 판 더 (게임 오버 훅)](../patterns/one-more-run.md)
- [파워 판타지 상승 곡선](../patterns/power-fantasy-escalation.md)
- [숨은 조합 발견](../patterns/hidden-combo-discovery.md)
- [단계형 난이도 사다리](../patterns/incremental-difficulty-ladder.md)
- [손맛 나는 핵심 동작과 피드백](../patterns/juicy-core-verb.md)
- [손으로 만든 조각 무작위 조립](../patterns/random-section-assembly.md)

## 시그니처 패턴 (차별화 후보)
- [죽음이 이야기를 진행시킨다](../patterns/death-advances-story.md)
- [곱셈 점수 엔진](../patterns/multiplicative-scoring-engine.md)
- [콤보가 한 단계씩 터지는 연출](../patterns/watch-the-machine-run.md)
- [적 의도 공개](../patterns/telegraphed-intent.md)
- [캐릭터마다 다른 규칙](../patterns/character-as-ruleset.md)
- [웨이브 사이 상점](../patterns/shop-between-waves.md)
- [들고 돌아와야 내 것](../patterns/extract-or-lose-it.md)
- [욕심과 안전 사이](../patterns/greed-vs-tempo.md)
- [대가가 붙은 강력한 보상](../patterns/power-with-a-drawback.md)
- [엔딩 뒤에도 커지는 게임](../patterns/the-game-keeps-getting-bigger.md)
- [이미 아는 규칙 빌려 오기](../patterns/familiar-ruleset-as-onboarding.md)
- [적은 조작, 큰 결과](../patterns/low-input-high-output.md)
- [언제든 멈출 수 있는 판](../patterns/pause-anywhere-sessions.md)
- [모아 쓰는 강화 게이지](../patterns/banked-power-meter.md)

## 잘 맞는 조합
- [곱셈 점수 엔진](../patterns/multiplicative-scoring-engine.md) + [콤보가 한 단계씩 터지는 연출](../patterns/watch-the-machine-run.md) + [손맛 나는 핵심 동작과 피드백](../patterns/juicy-core-verb.md): Balatro's core: chips x mult means one new Joker can double the output, and resolving the hand card by card with rising pitch and fire lets players watch their machine work instead of reading a number. The suspense comes from not previewing the score.
- [죽음이 이야기를 진행시킨다](../patterns/death-advances-story.md) + [상황에 반응하는 대사와 표정](../patterns/reactive-dialogue-priority-queue.md) + [호감도 이벤트](../patterns/relationship-meter-events.md): Hades turns every death into a hub visit where characters comment on the exact run (who killed you, what weapon), and gifts unlock scenes, so losing pays out something players value. This is what brought story fans who hate roguelikes into the genre.
- [욕심과 안전 사이](../patterns/greed-vs-tempo.md) + [파워 판타지 상승 곡선](../patterns/power-fantasy-escalation.md): Risk of Rain 2 and Megabonk put a visible clock on difficulty, so every chest is a bet; a winning bet snowballs into unbounded stacking that outruns the clock, which is the story players retell.
- [경로 선택 지도](../patterns/route-choice-map.md) + [적 의도 공개](../patterns/telegraphed-intent.md) + [대가가 붙은 강력한 보상](../patterns/power-with-a-drawback.md): Slay the Spire shows the whole act map and every enemy's next move, so risk is planned, not suffered; boss relics and StS2 Ancients then offer big power with an unskippable cost, so a run's identity comes from a deliberate gamble the player owns.
- [웨이브 사이 상점](../patterns/shop-between-waves.md) + [3지선다 선택](../patterns/pick-one-of-few.md) + [중복 합쳐 등급 올리기](../patterns/duplicate-merge-ladder.md): Brotato's 20-90 s waves end in a shop with reroll, lock and weapon merging, separating calm build-crafting from frantic action. Short waves also self-correct difficulty: overpowered runs end fast, weak ones die fast.
- [숨은 조합 발견](../patterns/hidden-combo-discovery.md) + [수집 체크리스트](../patterns/collection-checklist.md) + [엔딩 뒤에도 커지는 게임](../patterns/the-game-keeps-getting-bigger.md): Vampire Survivors evolutions, Ball x Pit fusions and Isaac's 700 stacking items leave recipes undocumented while a collection grid shows the blanks; each first clear reveals a new chapter or character, resetting the sense of how big the game is for hundreds of hours.

## 첫 10분 설계
- Second 0-30: the player is acting, not reading. Vampire Survivors moves in the first second, Dead Cells fights within seconds, Balatro deals 8 cards against a visible 300-chip target.
- Minute 0-1: the core verb already feels good with zero upgrades (Dead Cells' forgiving ledges and roll-through, Hades' dash and hit-stop). If the bare verb is dull, no build will save it.
- Minute 0-2: borrow a known frame so nothing needs teaching: poker hands (Balatro), Zelda rooms and keys (Isaac), Breakout ricochet (Ball x Pit). Spend novelty on one new layer.
- Minute 1-3: the first pick-1-of-3 arrives and visibly changes the character or attacks (Isaac's tears change shape, a Hades boon recolours your attack, a Brotato wave ends after 20 s in a shop).
- Minute 3-6: show the first synergy 'aha', two picks that multiply rather than add (first Joker's red +Mult clinks, Duo Boon prerequisites, an evolution hint).
- Minute 5-8: a ceremonial reward (Vampire Survivors' slot-machine chest around minute 5) or a rule-twisting boss (Balatro's first Boss Blind debuffs a suit) tells the player the run has shape and stakes.
- Minute 6-10: show the long horizon early: the full act map in Slay the Spire, a difficulty bar ticking from Easy in Risk of Rain 2, a 10-minute boss timer in Megabonk.
- First death (often before minute 10): make it a beginning. Hades walks you into a hub where people mock and console you; Dead Cells already lets banked cells buy a flask upgrade; show an unlock popping and a restart button that is back in play within seconds.

## 세션·리텐션
- Size the run to the platform: 10-30 min for bullet heavens (Vampire Survivors caps at the 30-minute Reaper; Brotato fits 20 waves in under 30), 30-60 min for deckbuilders and action runs. Long runs (StS Act 3 losses after an hour) make deaths sting.
- Every failed run must move at least two meters: currency for permanent upgrades, quest/achievement progress, an unlock bar, and ideally story (Hades) or a hub activity (Hades II gathering for Incantations).
- End each run on an honest progress line: how far you got, what just unlocked, what is one step away. The game-over screen is the retention hook.
- Long tail comes from a one-modifier-per-level ladder unlocked after the first win (StS Ascension 20, Balatro stakes, Dead Cells Boss Cells 0-5, Hades Heat a la carte with bounties).
- Make meta-progression unlock new routes and verbs, not only numbers (Dead Cells runes open new biomes; Hades II's two routes). Pure stat creep makes critics feel wins were predetermined (Ball x Pit).
- Reveal that the game is bigger after the apparent ending: Isaac's new chapters after Mom, StS's hidden Act 4 behind keys, Hades' true ending after ten escapes.
- Characters as rule sets multiply replay from the same pool; each new character is also a free-update and marketing beat (Brotato 40+ potatoes, StS2's Necrobinder and Regent).
- Early access with frequent visible updates built every hit's community (Dead Cells credits 40-50% of features to feedback; Hades II used a community issue spreadsheet). Ship a polished core with half the content.
- Do not use daily-login or streak-reset pressure in premium roguelites; Supergiant deliberately avoided it, and the run itself is the reason to return.

## 수익화
- Premium, priced low relative to hours: $5 Brotato, ~$10 Megabonk, ~$15 Balatro and Ball x Pit, $25-30 for the story-heavy Hades games. Low price plus short sessions is the streaming flywheel.
- Free content updates during and after launch (Vampire Survivors, Balatro, Dead Cells' 35 updates) drive repeated return spikes; paid expansions work once the base game is beloved (Isaac's decade of DLC, Brotato's Abyssal Terrors, Dead Cells biomes).
- Early access sales fund development and build community (Hades sold 700k in early access; StS2 sold 3M in its first week at $24.99 with a planned 1.0 price rise).
- Mobile can be premium (Balatro, Dead Cells) or free-to-play with optional reward ads (Vampire Survivors mobile). Never sell run power; it breaks the authorship that makes the win feel earned.
- Backfired: Risk of Rain 2's Seekers of the Storm expansion shipped bugs that broke the base game and drew heavy negative reviews. Protect the base game when shipping paid content.
- Backfired: Balatro's gambling imagery briefly got an 18+ PEGI rating and regional delisting. Slot-machine reveal presentation (Vampire Survivors chests) is fine for earned rewards but must never be attached to real-money purchases.

## 입소문·바이럴
- Design the broken-build moment as the clip: a score on fire (Balatro), a screen-filling storm (Vampire Survivors), a character covered in stacked items (Risk of Rain 2 renders every item on the model). Non-players must read 'this got absurd' in five seconds.
- Streamers love runs because every viewer sees different choices; pick-1-of-3 moments invite chat to vote. Short runs fit a stream segment, and Slay the Spire's turnaround came from a Chinese streamer (China became 30% of sales).
- Undocumented combos create community sharing: evolution recipes, Isaac item stacks and Joker engines spread through wikis, Reddit and video guides. Keep some recipes hidden at launch.
- Co-op multiplies reach: Risk of Rain 2's 4-player chaos and StS2's 4-player co-op turned solo players into recruiters; a fallen-teammate revive keeps friends in the session.
- Demo during Steam Next Fest is the cheapest proof of fun (Brotato's demo earned 40k wishlists; Megabonk's demo reached ~60k downloads). Store page: show a 10-second weak-to-broken escalation, not a menu.
- Build in public with short devlogs that turn viewer requests into features (Megabonk's banana weapons from YouTube Shorts comments) to create ownership before launch.
- A lo-fi or meme art style can be a strategy: it keeps hundreds of enemies on screen (Megabonk) and lowers expectations so the loop surprises.

## 흔한 실패
- Late-run visual noise: Risk of Rain 2 loops and Vampire Survivors endgame become unreadable, deaths feel sudden and the player is just watching. Budget readability (damage-number caps, enemy silhouette priority, proc throttling) from the start.
- Shop/draft luck decides the run: Balatro's high stakes need specific xMult Jokers, Brotato rerolls can miss, Dead Cells drops can leave no viable build. Give agency tools: reroll, lock, skip, banish, card removal, printers.
- Wins feel predetermined by invisible stat growth (critics on Ball x Pit), or automation drift makes the action optional. Keep skill and choices decisive in the final third.
- Undocumented items push everyone to wikis (Isaac, Vampire Survivors recipes; McMillen himself disliked it). Provide an in-game discovered-recipe log once a combo has been found.
- Too many hub currencies with unclear purposes (Hades criticism). Introduce one currency at a time, each tied to one visible station.
- Repetitive early biomes after dozens of runs (Dead Cells before runes, Hades' fixed biome order, Brotato's single arena). Add route variants or a second macro-route (Hades II) before players hit run 30.
- Steep grind or difficulty walls: Boss Cell spikes, Hades II reagent grinding for Incantations, Isaac expansions raising complexity sharply.
- A mile wide and an inch deep: many items with no synergies (Megabonk criticism). Fewer, more impactful items with clear archetypes beat a long flat list.
- Sequel that only adds content: StS2 was called 'more remake than sequel'. If you keep the verbs, innovate visibly at the edges (co-op, Ancients); Hades II changed the verbs so veterans relearned mastery.
- Optimizer frustration from hidden outcomes: Balatro's no-preview suspense drove some players to calculators. Decide consciously who you design for.

## 아직 덜 파인 차별화 아이디어
- Ghost-build bosses: when a run ends, save the build as an async opponent that other players meet as an act boss at the same depth (async-ghost-pvp + legacy-from-past-runs). Backpack Battles proved async snapshot PvP; no major roguelite uses it for boss content.
- Daily shared seed with one written rule: everyone plays the same map and offers today, plus a bulletin rule such as 'Hearts are debuffed' (shared-daily-seed + daily-rule-bulletin + single-number-to-beat). Gives streamers and friends a common run to compare without building a ranked mode.
- Spatial draft: picked items must be placed on a small grid where adjacency triggers synergies, so the pick-1-of-3 becomes a placement puzzle (spatial-inventory-as-build + pick-one-of-few + multiplicative-scoring-engine). Brings Backpack Battles' arrangement-as-build to a PvE run.
- Known-odds deck of rewards: show the full pool of rewards left in this act but not their order, and make the strongest relics ones that peek or reorder (known-odds-hidden-order + greed-vs-tempo). Converts shop-luck complaints into probability decisions.
- Roster run: instead of one hero, field an expendable roster whose members die permanently mid-run and pass one trait to replacements (expendable-roster + legacy-from-past-runs + character-as-ruleset). Darkest Dungeon's attachment in a 30-minute run format.
- Failure-as-content events: risky events show visible odds, and failing produces a written, funny alternate outcome with a smaller reward instead of a pure loss (failure-is-content + power-with-a-drawback + reactive-dialogue-priority-queue). Cheap writing that makes bad luck a story.
- Displacement horde: no damage stat on the player at all; you push, pull and swap enemies into hazards and each other while the horde escalates (displacement-over-damage + low-input-high-output + power-fantasy-escalation). A fresh verb for the crowded bullet-heaven space, like Ball x Pit's ricochet.
- Extraction hub between biomes: carry loot through a biome and choose at each exit whether to bank it or push for a multiplier, with banked loot spent on a cozy hub that changes how the next run starts (extract-or-lose-it + greed-vs-tempo + tension-calm-alternation).

## 디렉터 체크리스트
- [ ] Is the core verb satisfying for 60 seconds with zero upgrades?
- [ ] Does the first upgrade choice arrive within 3 minutes and visibly change the character or attacks?
- [ ] Can at least two picks multiply each other rather than just add, and can a player find one such combo in their first three runs?
- [ ] Before every risky choice (fight, door, deal), can the player see the information needed to own the outcome (intent, reward symbol, cost)?
- [ ] Does every pick offer include a way to steer luck (skip, reroll, lock, banish, removal)?
- [ ] Does a failed run always pay out at least two kinds of progress, shown on the game-over screen?
- [ ] Is the run 30 minutes or less for action/horde games, and does a restart return to play within 10 seconds?
- [ ] Does meta-progression unlock new routes, characters or verbs, not only flat stats?
- [ ] Is there a one-modifier-per-level difficulty ladder that unlocks after the first win?
- [ ] Does the broken build show on the character or screen (items rendered on the model as in Risk of Rain 2, a score on fire in Balatro) rather than only in a stats panel?
- [ ] Does the screen stay readable at the strongest build you have tested?
- [ ] Is there at least one greed-vs-safety decision per few minutes (detour, devil deal, skip a blind, loot vs. leave)?

## 참고 게임
- [Hades (하데스)](../games/hades.md) — Death is the story's delivery mechanism. Thousands of reactive, voiced lines are served by context (who killed you, what you carried, how far you got), so dying is something players look forward to instead of dread.
- [Slay the Spire (슬레이 더 스파이어)](../games/slay-the-spire.md) — Enemy intent icons show the exact next action and damage number, turning a random card game into a solvable turn-by-turn puzzle where every loss feels like your own misplay.
- [Vampire Survivors (뱀파이어 서바이버즈)](../games/vampire-survivors.md) — The player only steers; everything else (aiming, firing) is automatic, and the depth lives in rapid pick-1-of-3/4 level-up choices and hidden weapon evolutions, which founded the 'bullet heaven' genre.
- [Balatro (발라트로)](../games/balatro.md) — Uses poker hands everyone already knows as the input, then hands the player a multiplicative scoring formula (chips x mult) plus 150 rule-bending Jokers, so the real game is building a score machine that eventually breaks the numbers.
- [Dead Cells (데드 셀)](../games/dead-cells.md) — Metroidvania progression inside a roguelite—permanent movement runes (vine, teleport, ground smash) unlock new branching paths through randomly assembled biomes, so each run gets longer and wider instead of just stronger.
- [The Binding of Isaac: Rebirth (아이작의 번제 리버스)](../games/the-binding-of-isaac.md) — Over 700 items whose effects stack and interact (often undocumented) and visibly change your character's sprite and projectiles, creating absurd emergent combinations, wrapped in a layered unlock tree of secret characters, floors and endings.
- [Risk of Rain 2 (리스크 오브 레인 2)](../games/risk-of-rain-2.md) — Time itself is the difficulty curve—an on-screen timer drives enemy scaling—so the core decision is always 'loot more or move on', and unlimited item stacking lets a winning bet snowball into absurd power.
- [Brotato (브로테이토)](../games/brotato.md) — Survivors-like action fused with an auto-battler shop. Each wave (20-90 s) ends in a shop with rerolls and locks, and materials double as XP and money, so build-crafting happens in calm, deliberate pauses rather than mid-action.
- [Slay the Spire 2 (슬레이 더 스파이어 2)](../games/slay-the-spire-2.md) — Co-op deckbuilding for up to four players where each player runs their own deck in a shared fight, with multiplayer-only cards built around team synergies; plus Ancients who replace boss relics with non-skippable, trade-off-heavy act-start boons.
- [Hades II (하데스 2)](../games/hades-ii.md) — Two fully separate run routes from the same hub (down to Tartarus or up to Olympus), each with its own bosses and resources, plus a hub where gathered materials unlock new systems through cauldron Incantations.
- [Ball x Pit (볼 x 핏)](../games/ball-x-pit.md) — Breakout-style ricochet physics as the attack verb, with ball fusion (combine two balls into a new one) during runs and a base-building layer whose buildings automate play, so 'the more you play, the less you play'.
- [Megabonk (메가봉크)](../games/megabonk.md) — Moves the Vampire Survivors loop into 3D third-person maps with verticality and exploration—chests, shrines, shops and secrets scattered across the map—under a hard timer to locate and spawn the boss before ghosts arrive.
