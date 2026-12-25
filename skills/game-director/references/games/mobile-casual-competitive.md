# 모바일 캐주얼·경쟁 게임 분석 (10개)

## block-blast
**Block Blast! (블록 블라스트)** · 2022 · Hungry Studio · puzzle, block-puzzle, casual
**고유 훅:** Pure placement puzzle with zero time pressure and an adaptive piece generator, monetized almost entirely by ads. Its simplicity is so extreme that it became the most downloaded game of 2025.
Tetris-style line clearing with no gravity and no timer. Place three given shapes on an 8x8 grid, clear full rows and columns, chain combos, and lose only when the next shape cannot fit.

**첫 5~10분:** There is no tutorial text to read. The shapes and grid are instantly recognisable from Tetris, the first placements clear lines with satisfying bursts and praise words, and within a minute the player understands the only rule that matters, keeping space for the awkward pieces.

**코어 루프:** Receive three shapes; drag each onto the 8x8 grid in any order (no rotation) → Complete full rows or columns to clear them with a burst effect → Clear several lines at once or on consecutive turns to build combo and streak multipliers → Get a new set of three when all are placed; the run ends when no remaining shape fits → See score versus best, optionally watch an ad to continue, and restart instantly → Alternate with goal-based adventure levels for variety

**재미 요소**
- **[도전] Three shapes per turn, placed in any order, with no rotation and no timer; failure happens only when none of the remaining shapes fits.**  
  Removing the falling clock turns Tetris anxiety into calm look-ahead planning; order of placement becomes the skill. Losses are self-inflicted and readable, so the player blames their layout and wants another try.  
  패턴: [한 판 더 (게임 오버 훅)](../patterns/submission.md#one-more-run), [시간 제한 없는 배치 퍼즐](../patterns/challenge.md#no-timer-placement-puzzle)
- **[감각] Multi-line clears trigger escalating bursts, rainbow clear effects and praise words, with combo counters that grow across consecutive clearing turns.**  
  Planning a double or triple clear and then seeing it explode is a tension-release spike; combos reward patience and make a big setup feel like a jackpot the player engineered.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/sensation.md#juicy-core-verb)
- **[도전] The piece generator is governed by rules that adjust pacing and difficulty according to recent actions and board state, tested with an in-house AI player and thousands of A/B experiments.**  
  Players experience a run that tightens and loosens in waves, giving near-death rescues ("that one piece fit!") that feel like luck plus skill. Hidden rubber-banding keeps runs from ending too early or dragging.  
  패턴: [톱니형 난이도와 행운 배치](../patterns/challenge.md#sawtooth-difficulty-pacing)
- **[몰입·휴식] Sessions of a few minutes, instant restart, a single best-score number, and familiar Tetris-like shapes.**  
  Zero learning cost and no commitment make it a default "fidget" game; the best-score target gives just enough purpose without stress.  
  패턴: [한 판 더 (게임 오버 훅)](../patterns/submission.md#one-more-run), [이미 아는 규칙 빌려 오기](../patterns/challenge.md#familiar-ruleset-as-onboarding), [깨야 할 숫자 하나](../patterns/challenge.md#single-number-to-beat)
- **[도전] On a loss the game shows how close the player was to their best and offers a rewarded-video continue (extra piece set or clear).**  
  Near-miss framing triggers "so close" replay; the ad continue is offered at peak tension, when the perceived value of continuing is highest.  
  패턴: [한 판 더 (게임 오버 훅)](../patterns/submission.md#one-more-run)

**수익 모델:** Almost purely ad-funded (interstitials between runs and rewarded continues); third-party estimates put IAP revenue as negligible. Ad cadence is heavily A/B tested; the game must stay frictionless enough to keep massive DAU because the ad model needs volume.

**따라 하면 안 되는 점**
- Frequent ads interrupt the calm loop; many players complain about ad volume.
- Piece generation feels rigged to some players (sudden runs of unplaceable shapes), undermining fairness.
- Shallow long-term goals; little to do beyond chasing a number.

**교훈**
- Take a universally known core and remove its single biggest stressor (here the timer) to reach a far broader audience.
- Give a small lookahead (three pieces) so planning replaces reflexes.
- Use hidden difficulty adaptation for pacing, but keep it subtle enough not to feel rigged.
- Resist feature creep; test relentlessly around the one loop that works.

<sub>근거 6건 확인됨 · status: draft</sub>

---

## brawl-stars
**Brawl Stars (브롤스타즈)** · 2018 · Supercell · pvp, shooter, moba-lite, party
**고유 훅:** Instant-action team shooter with no buying or farming phase. Fights start in about five seconds, while a dual-stick control with a tap-to-auto-aim fallback lets beginners and experts share the same match.
Two-to-three-minute top-down team brawls on rotating modes (Gem Grab, Showdown, Brawl Ball and more) with a big roster of characters, twin-stick controls with auto-aim, and no in-match farming.

**첫 5~10분:** A short tutorial with Shelly teaches move, aim and super. The player is then in a Gem Grab match with real or bot teammates within a minute, wins a few trophies, and quickly unlocks new modes and a first random Starr Drop reward.

**코어 루프:** Pick a brawler and queue for the currently rotating mode/map → In a ~2-minute match, move with the left stick, aim/shoot with the right (or tap to auto-aim), charge and fire a Super → Win to gain trophies for that brawler and Starr Drops (random rewards) → Upgrade brawlers with coins and power points; unlock gadgets, star powers, gears and hypercharges → Unlock new brawlers via Starr Road and credits → Play with friends and club-mates; climb ranked; complete the Brawl Pass season

**재미 요소**
- **[도전] Non-targeted skill shots with a simple layout (attack plus two ultimates/gadgets); a tap auto-aims, but long-range hits need manual leading of moving targets.**  
  A low skill floor and high skill ceiling coexist in one control scheme; new players feel competent quickly while experts gain a visible edge from aiming, dodging and bush play.  
  패턴: [적은 조작, 큰 결과](../patterns/submission.md#low-input-high-output), [쉬운 겉, 깊은 최적화](../patterns/expression.md#easy-surface-deep-optimisation)
- **[감각] Combat begins within about five seconds of spawn with no shop, farming or laning phase; average match length about two minutes.**  
  Removes MOBA dead time so every second is action; short matches keep losses cheap and "one more match" easy.  
  패턴: [한 판 더 (게임 오버 훅)](../patterns/submission.md#one-more-run), [2~3분 압축 매치](../patterns/challenge.md#compressed-match-arc)
- **[발견] Rotating game modes and maps (Gem Grab, 10-player Showdown battle royale, Heist, Bounty, Brawl Ball, Knockout, plus limited modes) on a timed schedule.**  
  The same roster feels fresh as different modes reward different roles (tank, sniper, healer); rotation creates mild urgency and constant variety.  
  패턴: [규칙은 그대로, 내용은 순환](../patterns/discovery.md#rotating-setting-same-rules)
- **[발견] Starr Drops, random reward drops of varying rarity earned through wins (initially three per eight wins), reintroduced in June 2023 after loot boxes were removed.**  
  Supercell found that removing randomness made rewards predictable but less exciting; reintroducing a variable reward on wins restored anticipation and D30 retention began to recover.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/sensation.md#juicy-core-verb), [의식처럼 여는 보상](../patterns/sensation.md#ritualized-reveal)
- **[표현] A large roster of distinct characters with personality skins, each with gadgets, star powers, gears and hypercharges (unlocked at power 11).**  
  Characters act as collectible toys and identity markers; per-character trophies make mastering a "main" a personal project.  
  패턴: [캐릭터마다 다른 규칙](../patterns/expression.md#character-as-ruleset)
- **[교류] 3v3 and duo modes with friends, club events (Mega Pig with low entry and accumulated rewards), and peer word of mouth among school-age players.**  
  Short team matches are easy to play together at school or home; a shared hobby among peers becomes social currency.  
  패턴: [함께 채우는 공동 목표](../patterns/fellowship.md#pooled-co-op-goal)

**수익 모델:** Free-to-play with gems for brawlers, skins and a paid Brawl Pass; random Starr Drops on wins; offers borrowed from social casino and puzzle games during the comeback. Power levels affect stats, but matchmaking and skill keep free players competitive.

**따라 하면 안 되는 점**
- Long periods of slow brawler unlocks (about 10 months for a Legendary from boxes before the rework).
- Repeated progression overhauls confused players; the team admitted working in an echo chamber.
- Overpowered new brawlers at launch (e.g. a temporary collaboration brawler in late 2024) erode fairness.
- Monetization intensity increased during the comeback.

**교훈**
- Put a fallback input (auto-aim) under a skill input so beginners and experts can share one match.
- Cut every second of dead time before the first fight.
- Random rewards on success can be more motivating than predictable ones; test before removing randomness.
- Rotate modes over a single roster to multiply content cheaply.

<sub>근거 6건 확인됨 · status: draft</sub>

---

## candy-crush-saga
**Candy Crush Saga (캔디 크러쉬 사가)** · 2012 · King · puzzle, match-3, casual
**고유 훅:** A content machine at unmatched scale. More than 20,000 hand-designed levels, each tuned by bots and live data, with the least fun levels continuously found and rewritten.
The match-3 that defined the "saga map" — thousands of hand-made, data-pruned levels on a linear path, with a complexity staircase of blockers, a lives timer and friend-visible progress.

**첫 5~10분:** The map path is visible from level 1 with friends' avatars further along. Early levels teach one special candy each (striped, wrapped, color bomb) with almost guaranteed success and big audio-visual praise ("Sweet!", "Delicious!"), so the player experiences cascades before any challenge.

**코어 루프:** Swap candies to meet a level objective (score, jelly, ingredients, orders) within limited moves → Create special candies and combine them (e.g. striped + wrapped) for large clears → Win to advance one step on the saga map, or lose a life → Learn a new blocker as it appears on the complexity staircase → When lives run out, wait, ask friends, or buy; return later → Chase friends on the map and in event leaderboards over months and years

**재미 요소**
- **[도전] A "complexity staircase" introduces blockers in order of difficulty; new levels mix one recent blocker with long-established ones, and a hard level is usually followed by an easier one.**  
  Each new mechanic feels like discovery rather than overload, and the rhythm of hard/easy levels creates tension and release across a session, so players get relief right after a struggle.  
  패턴: [단계형 난이도 사다리](../patterns/challenge.md#incremental-difficulty-ladder), [톱니형 난이도와 행운 배치](../patterns/challenge.md#sawtooth-difficulty-pacing)
- **[도전] King measures fun separately from difficulty ("time to abandon", "time to pass", per-player skill profiles) and repeatedly finds and fixes the 100 least fun levels; harder levels are kept shorter.**  
  Players rarely hit a level that feels unfair or tedious, so frustration stays below the quit threshold. King found crazy-hard levels convert short-term but churn players; retention wins over time.
- **[감각] Exaggerated feedback on cascades, a deep male voice calling out "Sweet!", "Tasty!", "Divine!", and screen-filling special-candy combinations.**  
  Large chain reactions caused by gravity feel like luck the player earned; vocal praise gives an instant, almost tactile reward for each good move.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/sensation.md#juicy-core-verb)
- **[발견] A linear saga map with episodes and themed lands, showing the path ahead and friends' avatars at their current level.**  
  A visible journey turns abstract levels into territory; seeing friends ahead creates gentle social comparison and a concrete next goal.  
  패턴: [수집 체크리스트](../patterns/discovery.md#collection-checklist), [보이는 진행 사다리 지도](../patterns/challenge.md#visible-ladder-map), [깨야 할 숫자 하나](../patterns/challenge.md#single-number-to-beat)
- **[몰입·휴식] Five lives that regenerate on a timer (roughly 30 minutes each), refillable by friends' gifts or purchase.**  
  Lives create natural session ends and appointment returns, keeping the game a short break activity; scarcity also makes each attempt matter a little more.  
  패턴: [하루 단위 진행](../patterns/submission.md#daily-cycle-pacing)

**수익 모델:** Free-to-play with IAP (gold bars for extra moves, lives, boosters) plus ads. Like Royal Match, the purchase moment is the end of a close loss; King's data shows retention of non-payers matters more than squeezing conversions from hard levels.

**따라 하면 안 되는 점**
- Some levels historically felt designed to force purchases (level 65 is King's own example of a churn spike).
- Lives timer and friend-invite spam on Facebook were seen as intrusive.
- Luck from cascades and candy spawns can make outcomes feel out of player control.

**교훈**
- Introduce one new rule at a time and remix it with old ones; complexity should be a staircase, not a wall.
- Alternate hard and easy content so tension always has a release.
- Measure fun separately from difficulty and keep pruning the worst content; long-term retention beats short-term conversion.
- A visible map with friends on it turns a list of levels into a journey and a race.

<sub>근거 2건 확인됨 · status: draft</sub>

---

## clash-royale
**Clash Royale (클래시 로얄)** · 2016 · Supercell · pvp, real-time-strategy, card-battler, tower-defense
**고유 훅:** A full RTS/TCG duel in three minutes on a phone. A 4-card hand cycling from an 8-card deck plus a shared elixir clock make every placement a readable trade of cost and counter.
A three-minute 1v1 real-time duel that compresses RTS, MOBA lanes and collectible card games into an 8-card deck, a regenerating elixir bar and three towers on a two-lane arena.

**첫 5~10분:** A short scripted tutorial against a bot teaches dropping a unit, the river and towers. The first real match is against an equally new player within a minute, wins give a chest and trophies, and a new arena unlock appears after a few victories.

**코어 루프:** Build an 8-card deck from your collection → In a 3-minute match, spend elixir (roughly 1 point every 2-3 s, max 10; doubles in the last minute) to drop units and spells from a 4-card hand → Defend efficiently, then counterpush across one of two lanes to destroy towers (1 crown each; king tower = 3 crowns and instant win) → Win trophies to climb arenas; earn chests and cards → Upgrade cards with duplicates and gold; request and donate cards in your clan → Refine the deck against the shifting meta and seasonal balance changes

**재미 요소**
- **[도전] Elixir economy. Both players regenerate the same elixir; every card has a cost, so a cheap card that neutralises an expensive one creates an "elixir advantage" that can be converted into a winning push.**  
  Every placement is a visible trade with an immediately felt result, which produces rapid mastery feedback. Out-trading the opponent feels like outthinking them, and the shared clock keeps tension high with no downtime.  
  패턴: [같은 속도로 차는 자원](../patterns/challenge.md#shared-resource-clock)
- **[도전] Three-minute matches with a visible timer, double elixir in the final minute and sudden-death overtime; destroying the king tower ends the match instantly.**  
  A built-in dramatic arc (careful opening, escalating final minute, sudden death) fits a bus ride and guarantees a climax every match; comebacks remain possible until the last second.  
  패턴: [2~3분 압축 매치](../patterns/challenge.md#compressed-match-arc)
- **[표현] 8-card decks (versus 30-40 in typical card games) drawn from 100+ cards, with frequent balance changes; card Evolutions and Tower Troops added new twists to owned cards.**  
  A small deck makes each choice weighty and the player's style legible ("hog cycle", "golem beatdown"). Small size keeps theory-crafting accessible while the meta keeps shifting.  
  패턴: [슬롯 예산 로드아웃](../patterns/expression.md#slot-budget-loadout), [규칙은 그대로, 내용은 순환](../patterns/discovery.md#rotating-setting-same-rules)
- **[교류] Clans where members request cards on a timer and donate duplicates for gold and XP; friendly battles with no cost; spectating of top matches (TV Royale).**  
  Donations make generosity personally rewarding, creating daily reciprocal ties. Friendly battles and spectating turn the duel into a shared hobby and a way to learn.  
  패턴: [함께 채우는 공동 목표](../patterns/fellowship.md#pooled-co-op-goal), [2~3분 압축 매치](../patterns/challenge.md#compressed-match-arc)
- **[발견] Trophy road with arenas as league tiers, each unlocking new cards and better rewards; wins give chests rather than currency.**  
  Climbing gives visible status and steady novelty; giving chests (not cash) for wins removes the incentive to deliberately lose and keeps matches honest.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [보이는 진행 사다리 지도](../patterns/challenge.md#visible-ladder-map)
- **[도전] Hidden hand information. Players cannot see the opponent's next cards, so tracking the opponent's 8-card cycle becomes an expert skill.**  
  Partial information makes bluffing and baiting possible, keeping matches tense and watchable while rewarding memory and prediction.  
  패턴: [확률은 알고 순서는 모른다](../patterns/challenge.md#known-odds-hidden-order)

**수익 모델:** Free-to-play with gems, a battle pass (Pass Royale) and offers. Spending accelerates card levels, which affects PvP stats; originally chest timers and gem skips, later Magic Items to choose upgrades. Monetization rides on the desire to field your favourite deck at a competitive level.

**따라 하면 안 되는 점**
- Pay-to-win perception, because card levels raise stats in PvP.
- Random chests made progression feel slow and arbitrary for years (later partly fixed by Magic Items).
- Several updates (Goblin Queen's Journey, Season Shop removal) caused backlash and metric dips.
- Stagnant periods with little new content (only three novel releases in 2022).

**교훈**
- Compress a deep genre into a short, fixed-length match with an escalating final phase.
- A shared, visible resource clock makes every action a readable trade.
- Small decks or loadouts make choices weighty and player identity legible.
- Make generosity rewarding (donations) to build daily social bonds.

<sub>근거 7건 확인됨 · status: draft</sub>

---

## gossip-harbor
**Gossip Harbor: Merge & Story (가십 하버)** · 2022 · Microfun · puzzle, merge-2, casual, narrative
**고유 훅:** A drama-first merge game. The protagonist Quinn, a divorced single mother and amateur detective, rebuilds her burned restaurant while investigating a scandal, and the single-purpose coin economy makes merging the way you turn the page.
A merge-2 kitchen board wrapped in a soap-opera mystery. Every merged order earns coins whose only real use is to unlock the next story beat and restore the restaurant.

**첫 5~10분:** A melodramatic opening (fire, betrayal, gossip) is followed by a board where tapping generators produces ingredients that merge into dishes for waiting customers. Early levels are generous, and the player reaches player level 10 within about two sessions while the next highlighted story beat is always one coin purchase away.

**코어 루프:** Tap generators (costs energy) to spawn items onto the kitchen board → Merge two identical items into the next tier, managing limited board space → Fill customer orders shown at the top of the board for coins and event points → Spend coins to unlock the next story scene and pick one of three decor designs for the restaurant → Unlock new generators and item chains with player level → Advance several concurrent events (season pass, dice-board event, coin races) with the same orders

**재미 요소**
- **[서사] Coins have almost one purpose, advancing a linear drama (mystery, romance, family conflict) and restoring the restaurant; the next story beat is highlighted at the start of each session.**  
  The merge chore becomes a page-turner. A curiosity gap ("what happens next with the scandal?") gives every order a reason, and the lack of competing coin sinks removes decision fatigue so spending feels like progress, not choice.  
  패턴: [이야기가 화폐의 쓸모](../patterns/narrative.md#story-as-currency-sink)
- **[몰입·휴식] Merge-2 board where two identical items fuse into one higher-tier item; a free tree generator always produces something to merge without energy.**  
  Tidying a cluttered grid into fewer, better objects is calming and gives continuous micro-completion. A free generator means there is always a small satisfying action even when energy is out.  
  패턴: [중복 합쳐 등급 올리기](../patterns/challenge.md#duplicate-merge-ladder), [자리 비운 사이 쌓이는 선물](../patterns/submission.md#offline-progress-return-gift)
- **[도전] Limited board slots and energy force planning of what to keep, sell or merge; orders refresh on a cooldown so a session can end with hard orders and the next starts with easy ones.**  
  Light spatial planning gives an optimisation itch without failure states. Ending on unfinished hard orders creates a Zeigarnik-style pull to return, while opening with easy wins makes re-entry pleasant.  
  패턴: [중복 합쳐 등급 올리기](../patterns/challenge.md#duplicate-merge-ladder), [자리 비운 사이 쌓이는 선물](../patterns/submission.md#offline-progress-return-gift)
- **[표현] Each restaurant decoration offers three designs with free switching at any time.**  
  Low-stakes personal choice gives ownership of the space without punishing taste experiments, which suits an audience that enjoys home-makeover fantasy.  
  패턴: [3지선다 선택](../patterns/expression.md#pick-one-of-few), [부담 없는 고치기](../patterns/expression.md#free-revision)
- **[교류] About twice as many concurrent events as rival Travel Town, including a monthly season pass, Lucky Larks (a Monopoly GO-style dice board), and competitive coin races, all fed by ordinary order completion on the main board.**  
  Events add time pressure and light competition without pulling players away from the core verb, so every merge counts several times and there is always a reason to log in.  
  패턴: [규칙은 그대로, 내용은 순환](../patterns/discovery.md#rotating-setting-same-rules), [이미 아는 규칙 빌려 오기](../patterns/challenge.md#familiar-ruleset-as-onboarding)

**수익 모델:** Hybrid. IAP for energy, gems and themed bundles (energy refills escalate in price, offers drop in price after non-conversion), plus rewarded video for energy and timers estimated at 15-20% of revenue; the free ad energy chest disappears after a first purchase. Energy is the throttle on story progress, so curiosity about the plot drives spending.

**따라 하면 안 되는 점**
- Energy walls arrive quickly after the generous opening.
- Decoration order quests can take weeks (one estimate was 43 days) because of strict generator caps.
- Heavy dependence on paid user acquisition (over 78% of downloads) raises sustainability questions.
- Story ads promise more drama and choice than the linear story delivers.

**교훈**
- Give a soft currency one emotional purpose (the next scene) and players will grind for it without decision fatigue.
- Pair a relaxing tidy-up verb with a high-drama frame; the contrast makes both stronger.
- End sessions on unfinished goals and start them on easy wins.
- Build every event on the core action so live ops add pressure without adding chores.

<sub>근거 6건 확인됨 · status: draft</sub>

---

## monopoly-go
**MONOPOLY GO! (모노폴리 고)** · 2023 · Scopely · casual, board, social-casino-lite
**고유 훅:** A slot-machine-like dice economy dressed as a beloved board game, plus co-op partner events and a tradeable sticker album that turn friends into necessary teammates.
Roll dice on a Monopoly board to earn cash and build landmarks, raid friends' boards, and chase a dense stack of short events; dice multipliers let players bet bigger for bigger swings.

**첫 5~10분:** The board, tokens and Chance cards are instantly familiar. The first rolls are scripted to land on generous spaces, the player builds a first landmark within a couple of minutes, and an early raid on another player's city introduces playful aggression. Free dice are plentiful until the habit forms.

**코어 루프:** Tap to roll dice (one roll consumed), optionally with a multiplier (x2 up to x1000+ as net worth grows) → Land on spaces for cash, Chance cards, tax, railroads (raid/shutdown other players) or event tokens → Spend cash to build and upgrade landmarks; finishing a board moves you to the next themed city → Open sticker packs to fill a seasonal album; trade duplicates with friends → Progress overlapping 1-2 day events and tournaments that reward more dice → Run out of dice, wait for regeneration or buy more; return when dice refill or a new event starts

**재미 요소**
- **[감각] Dice multipliers. The player chooses how many rolls to stake per throw; landing on an event or reward space multiplies the payout by the same factor.**  
  Turns a passive tap into a bet. Players time high multipliers for when they are near a valuable space, creating anticipation and big swings that feel like their own clever risk-taking rather than pure luck.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/sensation.md#juicy-core-verb)
- **[교류] Partner events (e.g. Backing Partners) pair the player with up to four friends to complete shared builds; each partner contributes rolls on a wheel, and four completions unlock the grand prize.**  
  Cooperative obligation. Knowing a friend depends on your contribution creates responsibility and belonging, and the shared goal makes spending feel like helping a teammate.  
  패턴: [함께 채우는 공동 목표](../patterns/fellowship.md#pooled-co-op-goal)
- **[발견] Seasonal sticker albums with sets; packs drop from events, duplicates can be traded with friends (with special gold-sticker trade windows), and the album expires at a deadline.**  
  Completion drive meets scarcity. Visible empty slots create a curiosity and completion itch, trading makes duplicates valuable and friends necessary, and the deadline adds loss aversion.  
  패턴: [수집 체크리스트](../patterns/discovery.md#collection-checklist), [플레이어 간 거래 경제](../patterns/fellowship.md#player-trading-economy)
- **[교류] Railroad spaces send the player to friends' or strangers' cities to shut down landmarks or play a bank heist tile-reveal (match three of coins, bills or rings); a shield system blocks attacks.**  
  Light, consequence-limited aggression adds social spice and revenge motivation; the reveal mini-game is a quick variable-reward gamble with a visible tally that suggests strategy.  
  패턴: [비동기 대전과 습격](../patterns/fellowship.md#async-ghost-pvp)
- **[도전] Dense live ops. Many events last about two days (57% run 1-2 days), and rewards from one event feed the next in a "reward flow" so the player always has a near-complete milestone.**  
  Constant short deadlines create urgency without requiring skill; chaining rewards means stopping always leaves value on the table.  
  패턴: [규칙은 그대로, 내용은 순환](../patterns/discovery.md#rotating-setting-same-rules)
- **[판타지] Licensed Monopoly brand with themed city boards and classic tokens, buildings that persist and upgrade to hotels.**  
  Nostalgia and instant comprehension lower the barrier for non-gamers; building a skyline delivers a light tycoon fantasy.  
  패턴: [이미 아는 규칙 빌려 오기](../patterns/challenge.md#familiar-ruleset-as-onboarding)

**수익 모델:** IAP centred on dice rolls (the bottleneck resource), triggered offers when dice run out, event bundles and limited seasonal offers. Multipliers and events tie spend directly to excitement; partner events and album deadlines add social and time pressure to buy.

**따라 하면 안 되는 점**
- Widely described as slot-machine design; outcomes feel controlled by hidden tables rather than chance.
- Album deadlines and short gold-sticker trade windows create stress and FOMO; some players quit over them.
- Early sticker trading was rife with scams before safer exchange systems were added.
- Very little player agency outside choosing a multiplier.

**교훈**
- Letting the player choose their stake turns a passive random action into an engaging decision.
- Co-op goals with friends create strong obligation-based retention; make contributions visible.
- Tradeable duplicates turn a solo collection into a social network.
- Chain event rewards so finishing one event seeds the next, but watch ethical limits on gambling-like pressure.

<sub>근거 7건 확인됨 · status: draft</sub>

---

## pokemon-go
**Pokémon GO (포켓몬 GO)** · 2016 · Niantic (now Scopely) · location-based, ar, collection, casual
**고유 훅:** Physical movement through the real world is the core input, with points of interest crowdsourced from real landmarks, so exercise, local exploration and in-person social play are the game itself.
Your real neighbourhood becomes the game board. Walk to find and catch Pokémon, spin PokéStops at real landmarks, and meet strangers in person for raids and monthly Community Days.

**첫 5~10분:** Professor Willow appears, and the first three starters spawn around the player in camera view; walking a few metres in real life can reveal Pikachu as a secret starter. A flick-to-throw catch with a shrinking ring teaches timing, and the map immediately shows nearby real landmarks as PokéStops.

**코어 루프:** Walk in the real world; Pokémon spawn nearby on a map built from real geography → Flick Poké Balls to catch (timing the shrinking ring, curveballs, berries) → Spin PokéStops at real landmarks for items; hatch eggs by walking 2/5/10 km → Power up and evolve with candy and stardust; fill the Pokédex → Battle at gyms for your team and join group raids against boss Pokémon → Attend monthly Community Days and seasonal events; trade with friends in person

**재미 요소**
- **[발견] Spawns and PokéStops are tied to real locations (originally from Ingress' crowdsourced landmark database), with biome- and time-dependent spawns and eggs that hatch by distance walked.**  
  Ordinary walks become treasure hunts, and players discover murals, statues and parks in their own town. Distance-based eggs reward routine movement with a delayed surprise.
- **[판타지] Pokémon appear in the player's own surroundings (map and optional AR camera), and the player chooses one of three teams.**  
  Fulfils a childhood fantasy of being a trainer in the real world; team colours give instant belonging and friendly rivalry.  
  패턴: [함께 채우는 공동 목표](../patterns/fellowship.md#pooled-co-op-goal)
- **[발견] Pokédex collection with regional exclusives, shiny variants (rare colour odds), evolutions and costumed event Pokémon.**  
  A known, beloved checklist with rare variants gives both completionist goals and lottery-style excitement on every encounter.  
  패턴: [수집 체크리스트](../patterns/discovery.md#collection-checklist), [변종·돌연변이 수집](../patterns/discovery.md#variant-and-mutation-collection)
- **[교류] Raids at gyms where a group of up to 20 nearby players must cooperate to beat a boss within a time limit; launched in 2017.**  
  Raids made strangers need each other, creating spontaneous meetups and local communities. Niantic's CEO called gyms and raids the most important update because it added a second loop beyond collecting.
- **[교류] Community Day, a monthly few-hour window where one Pokémon spawns massively with boosted shiny odds and an exclusive move, encouraging players to gather in parks.**  
  A scheduled appointment with a clear reward makes it a social ritual; seeing crowds of fellow players provides social proof and a sense of belonging.  
  패턴: [서버 전체 이벤트](../patterns/discovery.md#world-jackpot-event)
- **[감각] Flick-to-throw catching with a shrinking target ring, "Nice/Great/Excellent" ratings and curveball bonuses.**  
  A tiny skill moment on each encounter gives tactile satisfaction and mastery without slowing the walking loop.  
  패턴: [반복 속 작은 실력 테스트](../patterns/challenge.md#micro-skill-inside-routine)

**수익 모델:** Free-to-play with PokéCoins for items, storage, raid passes (including remote raid passes), incubators and event tickets. Spending extends play (more raids, more hatching) rather than gating content; sponsored locations add revenue.

**따라 하면 안 되는 점**
- Safety and trespassing concerns, plus accessibility issues for rural and mobility-limited players.
- Launch was plagued by server failures and missing features (trading, tracking).
- Price rises and nerfs to remote raid passes angered players who relied on them.
- AR and GPS spoofing created fairness and cheating problems.

**교훈**
- Anchor play to the player's real routine and surroundings; the world itself can be content.
- Add a second, cooperative loop (raids) to a collection game to create community.
- Scheduled, short communal events become rituals that drive in-person social proof.
- Use a beloved, finite checklist plus rare variants to sustain years of collecting.

<sub>근거 1건 확인됨 · status: draft</sub>

---

## royal-match
**Royal Match (로얄 매치)** · 2021 · Dream Games · puzzle, match-3, casual
**고유 훅:** Obsessive removal of friction instead of adding meta. Players can keep matching while cascades resolve, power-ups are oversized, and levels are tuned so most losses are one or two moves short.
A classic match-3 polished for speed and generosity (big power-ups, retargeting propellers, no loading between retries), with near-miss level tuning and a paid move-continue that sells the last two moves.

**첫 5~10분:** No story screens and no loading. The first boards make power-ups almost every move, so the player sees rockets, bombs and light balls cascade within seconds. King Robert's face at the top reacts to the moves left, giving instant emotional stakes without text. The first castle-area task finishes within minutes and unlocks the next area.

**코어 루프:** Swap pieces to clear a level goal (e.g. collect boxes, free pieces) within a move limit → Chain 4- and 5-matches into rockets, bombs, propellers and light balls, then combine power-ups for screen-clearing turns → On a near-miss, decide whether to spend coins for +5 moves or lose a life and any event streak → Win stars that complete King Robert's castle-area tasks, unlocking the next area → Feed overlapping events (win streak, team chests, races, album) with the same level wins → Return when lives regenerate or a timed event refreshes

**재미 요소**
- **[감각] Very short power-up, obstacle and drop animations, zero loading between level retries, and concurrent matching so the player can swap again while a cascade is still falling.**  
  The hand never waits for the board. Constant responsiveness produces a flow-like rhythm and makes the game feel fast compared with rivals where the board must settle first; restarts cost no time, so failure stings less.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/sensation.md#juicy-core-verb), [즉시 재시작](../patterns/challenge.md#instant-restart), [너그러운 입력 판정](../patterns/challenge.md#forgiving-input)
- **[감각] Generous power-ups. Bombs have larger blast radii than genre norm, propellers retarget if their target is already cleared, power-ups combine, and when no moves remain the board shuffles rather than consuming a power-up.**  
  The player feels clever and powerful more often than the board strictly requires. Smart retargeting removes the "wasted booster" frustration, so big moments almost always pay off visibly.  
  패턴: [파워 판타지 상승 곡선](../patterns/fantasy.md#power-fantasy-escalation), [쉬운 겉, 깊은 최적화](../patterns/expression.md#easy-surface-deep-optimisation)
- **[도전] Near-miss level tuning. Most failed levels end needing one or two more moves; levels are labelled Hard and Super Hard so the player knows a spike is coming. An end-of-round offer sells +5 moves for coins (about $2 for the first continue, then sharply rising).**  
  A loss that is visibly almost a win triggers loss aversion and "I was so close" re-engagement. The Hard label reframes failure as expected, so losing on that level feels fair rather than random.  
  패턴: [한 판 더 (게임 오버 훅)](../patterns/submission.md#one-more-run), [톱니형 난이도와 행운 배치](../patterns/challenge.md#sawtooth-difficulty-pacing)
- **[도전] Streak-at-risk systems. Butler's Gift and Win Streak place up to three power-ups on the next board for consecutive wins; collection events show what you will lose when you quit after a loss.**  
  A streak converts each level from an isolated puzzle into a run with something to protect. Quitting is framed as giving up an asset, which raises tension on every attempt and makes the continue offer feel like insurance.  
  패턴: [잃을 수 있는 연승 보너스](../patterns/challenge.md#streak-at-risk)
- **[판타지] Non-verbal character framing. King Robert sits above the board and visibly panics or rejoices according to moves left; stars restore his castle room by room with fixed (non-customizable) decorations.**  
  A face gives the abstract puzzle emotional stakes and humor without reading. Fixed decor keeps the meta near-zero effort so players stay on the board, while still delivering a sense of progress.  
  패턴: [상황에 반응하는 대사와 표정](../patterns/narrative.md#reactive-dialogue-priority-queue)
- **[교류] Layered competitive events on top of the solo core, such as King's Cup leaderboard, Sky Race (top 3 by levels won), Team Treasure and a one-hour Lightning Rush, run in overlapping cadences so something is always active.**  
  The same level wins count toward several races at once, so a solo puzzle session feels social and time-bound. Overlap means there is always a near-complete goal to return for.  
  패턴: [규칙은 그대로, 내용은 순환](../patterns/discovery.md#rotating-setting-same-rules)

**수익 모델:** IAP only (marketed as ad free). Coins buy lives and +5 move continues at the moment of a near-miss; a monthly Royal Pass boosts lives; cheap prize-road offers. Monetization is fused with the core tension, because the product being sold is the end of a level you almost won.

**따라 하면 안 되는 점**
- Difficulty curve becomes steep after the early hundreds of levels, stalling progress and pushing continue purchases.
- Continue pricing escalates quickly and near-miss tuning can feel manipulative once players notice it.
- Level design starts to feel like remixing rather than discovery over thousands of levels.
- Social features are one-sided (mostly leaderboards), with little real interaction.

**교훈**
- Polish the core verb until input never waits; speed and zero-load retries are a feature players feel even if they cannot name it.
- Make assists smart (retargeting, auto-shuffle) so the player's big moments always land.
- Tune losses to be near-misses and label spikes in advance so failure feels fair and motivating.
- A thin, low-effort meta can beat a rich one if it keeps the player on the fun part.
- Run several events off the same core action so one session advances many goals.

<sub>근거 8건 확인됨 · status: draft</sub>

---

## subway-surfers
**Subway Surfers (서브웨이 서퍼)** · 2012 · SYBO (with Kiloo) · endless-runner, casual, arcade
**고유 훅:** A near-perfect swipe runner kept fresh for 14 years by a rotating "World Tour" setting, with around half of its ~4.9 billion downloads being reinstalls from people who return to it on every new phone.
A three-lane endless runner where a graffiti kid flees an inspector and his dog over trains, using swipes to jump, roll and change lanes, with hoverboards, power-ups and a city that changes every few weeks.

**첫 5~10분:** The chase starts instantly with a bright cartoon world and an inspector in pursuit. Swiping is intuitive (up to jump, down to roll, left/right to switch lanes), the first crash comes within a minute, the restart is instant, and coins and missions immediately show what to aim for next.

**코어 루프:** Swipe left/right/up/down to dodge trains, barriers and tunnels in three lanes as speed increases → Collect coins and power-ups (jetpack, super sneakers, coin magnet, 2x multiplier) → Use a hoverboard to absorb one crash; spend keys to revive → Complete mission sets to raise the permanent score multiplier → Spend coins on characters, boards and power-up durations → Return for daily challenges and each new World Tour city

**재미 요소**
- **[감각] Four-direction swipe controls mapped to three lanes, with steadily rising speed, smooth animations and a cartoon chase (inspector and dog).**  
  The input-to-action mapping is so direct that the game is learnable in seconds by any age; rising speed creates flow, and narrowly dodging a train delivers a constant stream of micro-thrills.  
  패턴: [동작 하나로 운영하는 경제](../patterns/discovery.md#one-verb-interface)
- **[도전] Instant restart after a crash, with a single-number high score and friend leaderboards.**  
  Failure costs only seconds, so the "one more go" urge almost never meets friction; beating a personal best is a simple, self-set goal.  
  패턴: [한 판 더 (게임 오버 훅)](../patterns/submission.md#one-more-run), [즉시 재시작](../patterns/challenge.md#instant-restart)
- **[도전] Mission sets of three tasks (e.g. collect coins, jump on trains) that raise a permanent score multiplier when completed.**  
  Missions give each run a mini-objective beyond survival and link short runs to long-term progress, so even bad runs can count.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [도전 과제로 해금](../patterns/challenge.md#achievement-gated-unlocks)
- **[발견] World Tour updates move the setting to a new real-world city every few weeks with new visuals, characters, boards and collectibles.**  
  Cheap environmental novelty refreshes a familiar loop without changing the rules, giving lapsed players a reason to return and keeping the game current.  
  패턴: [규칙은 그대로, 내용은 순환](../patterns/discovery.md#rotating-setting-same-rules)
- **[표현] Collectible characters, outfits and hoverboards with special abilities, bought with coins or event tokens.**  
  Lets players personalise an otherwise identical run and gives coins a desirable purpose; characters double as social and meme currency.  
  패턴: [캐릭터마다 다른 규칙](../patterns/expression.md#character-as-ruleset)

**수익 모델:** About 90% of revenue from ads (rewarded video for revives, keys and boosts) with light IAP for coins, keys and characters. The model depends on virality and huge engagement because the most engaged players spend little; downloads came almost entirely without paid UA.

**따라 하면 안 되는 점**
- Very shallow mechanically; long-term goals are mostly cosmetic.
- Ad frequency and reward-ad revives interrupt runs.
- The sequel attempt (Subway Surfers City) was too similar to the original and needed a pivot.

**교훈**
- Map each gesture to exactly one action so anyone can play in seconds.
- Keep retry instant and the goal a single number.
- Refresh the setting, not the rules, to keep a classic alive for years.
- Do not "fix" a classic core; build around it.

<sub>근거 2건 확인됨 · status: draft</sub>

---

## whiteout-survival
**Whiteout Survival (화이트아웃 서바이벌)** · 2023 · Century Games · strategy, 4x, survival, city-builder
**고유 훅:** Bait-and-switch onboarding. A casual survival city-builder (furnace, temperature, sick survivors) hooks players who would never start a 4X game, then gradually reveals the alliance-war metagame.
A 4X strategy game disguised as a cosy frozen-apocalypse survival builder. Players keep a furnace burning and survivors alive for the first ~90 minutes before alliances, heroes and map warfare unlock.

**첫 5~10분:** A character freezes to death within minutes, making the stakes vivid. The player builds dorms, a hunter's cabin and a sawmill around a central furnace, survivors react to cold, and a snowstorm warning creates urgency. The world map button is visible but locked, and team battles with heroes arrive around minute 20.

**코어 루프:** Assign survivors to gather wood, meat, coal and iron; keep the furnace hot through snowstorms → Upgrade buildings on timers, especially the furnace, which gates everything else → Recruit and level heroes for PvE exploration battles and the arena → Join an alliance; help speed members' timers, share tech and rally against beasts → Compete in alliance and state events and territory control on the world map → Chase stacked events, passes and VIP benefits over months

**재미 요소**
- **[판타지] Survival framing. A central furnace, temperature readouts, survivors who get sick at night if the furnace is off, and storm warnings.**  
  Gives the abstract city-builder an emotional purpose (keep people alive), and the cosy-in-the-cold contrast is inviting. Analysts note the threats are mostly cosmetic, so it feels tense without real punishment.  
  패턴: [함께 지키는 연약한 기지](../patterns/fellowship.md#shared-fragile-base)
- **[발견] Staged reveal. The first ~90 minutes have no map navigation; the World button is visible but locked, hero team battles arrive ~20 minutes in, and alliances and 4X systems unfold afterward.**  
  Players learn one system at a time and are invested before complexity appears; the locked button creates curiosity about what lies beyond the town.  
  패턴: [장르가 바뀌는 반전](../patterns/narrative.md#genre-shift-reveal), [화면이 곧 해금](../patterns/discovery.md#interface-as-progression)
- **[교류] Alliances with a Help button that shortens members' timers, shared tech bonuses, an alliance shop, shared loot from rallies, territory bonuses and peace treaties.**  
  Tiny reciprocal acts (one tap of help) build obligation and belonging; the group becomes the main reason to log in and the main source of status.  
  패턴: [호감도 이벤트](../patterns/narrative.md#relationship-meter-events), [함께 채우는 공동 목표](../patterns/fellowship.md#pooled-co-op-goal)
- **[몰입·휴식] Idle production and timer-based upgrades, with continuous small tasks (collect, upgrade, heal, train).**  
  Always something ready to collect; short check-ins deliver satisfying numbers going up with very little cognitive load.  
  패턴: [적은 조작, 큰 결과](../patterns/submission.md#low-input-high-output), [자리 비운 사이 쌓이는 선물](../patterns/submission.md#offline-progress-return-gift)
- **[도전] Constant event layer with mini-games (ice-fishing tournament inspired by Ridiculous Fishing, tile matching and tree decorating in seasonal events), PvP arena and state-wide competitions.**  
  Mini-games break up the timer grind with short skill or luck moments, and competitive rankings give spenders and alliance leaders a stage.  
  패턴: [규칙은 그대로, 내용은 순환](../patterns/discovery.md#rotating-setting-same-rules)

**수익 모델:** IAP-heavy and whale-centred. 12-level VIP with paid "VIP Time", many passes, layered sales and event bundles; no rewarded ads (to protect a high-value audience). Free players earn gems through exploration, but competitive standing scales with spend.

**따라 하면 안 되는 점**
- Ads show features (free-form base building, hypercasual mini-games) that are not really in the game.
- Pay-to-win in state-versus-state and PvP; heavy spenders dominate.
- Players organised boycotts over monetization updates, forcing the developer to revise some changes.
- Timers and event density become a chore for non-spenders.

**교훈**
- Wrap a complex genre in an accessible, emotionally clear opening and reveal depth only after investment.
- Show locked features early to create curiosity without overwhelming.
- One-tap reciprocal help is a cheap, powerful social glue.
- Do not let ads promise gameplay you do not deliver; it erodes trust.

<sub>근거 5건 확인됨 · status: draft</sub>
