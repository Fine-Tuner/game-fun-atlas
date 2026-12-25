# 도전 (Challenge) 패턴

Game as obstacle course — mastery, optimization, overcoming difficulty.

## achievement-gated-unlocks
**Achievement-gated unlocks** · 도전 과제로 해금 — 기본기 · 재미: challenge, discovery, submission · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 3 · 시장 4 (5점 만점)
New characters, loadouts or items unlock by completing stated challenges, achievements can feed a permanent multiplier, and hidden achievements reward silly or mundane curiosity.

**왜 다른 게임에도 통하나:** Challenge-based unlocks turn a content list into a goal list and work in any game with a roster or item pool.

**적용법**
- List locked items with their unlock condition visible.
- Write conditions that push players into new behaviours or hidden places.
- Make the unlocked item relate to the challenge that earned it.
- Offer sets of 3 small tasks that rotate.
- List mundane interactions players are likely to try.
- Write each condition to teach a playstyle the player hasn't tried.

**함정**
- Grindy conditions (kill 10.
- 000) feel like chores.
- Unlocking power behind skill walls can lock weaker players out of variety.

**잘 맞는 카테고리:** 로그라이트·런 기반, 전략·전술·디펜스, 코지·생활·직업 시뮬, 모바일 캐주얼·경쟁, 방치·증분·데스크톱

**실제 게임 사례**
- **Animal Crossing: New Horizons (모여봐요 동물의 숲)**: Nook Miles works like a visible achievement and daily-task system (Nook Miles+ gives rotating small tasks), paying a second currency for tickets, recipes and home upgrades.
- **Cookie Clicker (쿠키 클리커)**: 500+ achievements (including hidden "shadow" ones) and 600+ upgrades; achievements raise "milk", which kitten upgrades turn into a production multiplier.
- **Into the Breach (인투 더 브리치)**: 8+ mech squads (more in Advanced Edition) with very different toolkits, unlocked by achievement coins; pilots have unique passive abilities.
- **Risk of Rain 2 (리스크 오브 레인 2)**: Survivors, alternate skills and items unlock via achievements (e.g. reach a hidden area, beat a stage without taking damage); environment logs and secret stages.
- **Subway Surfers (서브웨이 서퍼)**: Mission sets of three tasks (e.g. collect coins, jump on trains) that raise a permanent score multiplier when completed.
- **Unpacking (언패킹)**: Hidden achievements for small actions (for example flushing toilets) and items that rhyme across levels.

**같이 쓰면 좋은 패턴:** [single-undo-per-encounter](challenge.md#single-undo-per-encounter), [protect-the-bystanders](challenge.md#protect-the-bystanders), [one-verb-interface](discovery.md#one-verb-interface), [multiplicative-scoring-engine](expression.md#multiplicative-scoring-engine)

> 패널 토론: Merged achievements and missions feed power, hidden achievements for curiosity here because they deliver the same mechanic and feeling.

---

## advancing-doom-front
**Advancing doom front** · 행동마다 다가오는 파멸 — 장르 특화 · 재미: challenge · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 4 · 이식 4 · 시장 3 (5점 만점)
A visible threat advances one step per player action, or a doom bar or overload timer fills alongside the goal bar, pricing every move without a hidden clock.

**왜 다른 게임에도 통하나:** Converts free exploration into risk/reward decisions in any map-based game.

**적용법**
- Show the front on the map and its advance per move.
- Put rewards off the main path so detours are tempting.
- Let some actions slow or push back the front at a cost.
- Put both bars side by side at the top of the screen.
- Show capacity and a radial timer on each node.

**함정**
- If too fast, players never explore; if too slow, it is ignored.
- Players may feel rushed and skip content.

**잘 맞는 카테고리:** 전략·전술·디펜스

**실제 게임 사례**
- **Against the Storm (어게인스트 더 스톰)**: Two competing bars - Reputation (win at full) and Queen's Impatience (lose at full); earning Reputation slows Impatience.
- **FTL: Faster Than Light (FTL)**: Rebel fleet advances one step per jump across a sector of about 20 beacons; fuel is consumed per jump.
- **Mini Metro (미니 메트로)**: Limited line, train and tunnel supply; stations hold about six passengers before an overcrowding timer starts; game over when the timer completes.

**같이 쓰면 좋은 패턴:** [scarce-connectors](challenge.md#scarce-connectors), [power-budget-allocation](challenge.md#power-budget-allocation), [build-gated-event-options](discovery.md#build-gated-event-options), [route-choice-map](challenge.md#route-choice-map)

> 패널 토론: Merged race two bars, visible overload timer here because they deliver the same mechanic and feeling.

---

## arena-lock-boss-beat
**Arena-lock boss beats** · 원형 결계 보스 구간 — 장르 특화 · 재미: challenge, sensation, discovery · 제작 비용: 낮음  
패널 점수: 제작 3 · 심리 3 · 이식 2 · 시장 3 (5점 만점)
In a long or open run, a warning appears, the arena closes or a timer starts, and a boss must be beaten to continue, giving the run act structure; each boss phase can reveal a new spectacle.

**왜 다른 게임에도 통하나:** Peaks and acts make any long timer-based session readable and anticipatory.

**적용법**
- Schedule bosses on a fixed cadence (e.g., every 5 minutes).
- Clear trash before the boss and telegraph its arrival.
- Give each boss a distinct pattern and reward.
- Give each phase a dramatic visual transformation.
- Place a boss every N stages with a clear timer.

**함정**
- Repetitive if every boss behaves the same.
- Locking players in can feel bad if they were unprepared.

**잘 맞는 카테고리:** 모바일 RPG·방치형·수집형, 액션·메트로배니아·플랫포머, 방치·증분·데스크톱

**실제 게임 사례**
- **Clicker Heroes (클리커 히어로즈)**: Every fifth zone is a boss with a countdown timer; failing sends you back to farm.
- **Cuphead (컵헤드)**: Fully hand-drawn 1930s rubber-hose animation for every boss and attack, watercolor backgrounds, film grain filter and a 51-track live big-band jazz score; bosses transform between phases into new animated characters.
- **Cuphead (컵헤드)**: Bosses use pattern pools with some randomness per phase, a small arena, 3 HP, and phases designed so the final phase is not the longest or hardest - difficulty rises by shrinking space rather than adding attacks.
- **Survivor!.io (탕탕특공대)**: Bosses spawn in confined arenas you cannot leave, after the screen is cleared, with warnings beforehand; a boss every 5 minutes in a 15-minute run.

**같이 쓰면 좋은 패턴:** [random-golden-window](sensation.md#random-golden-window), [distinctive-constrained-art-style](sensation.md#distinctive-constrained-art-style), [offense-funds-healing](challenge.md#offense-funds-healing), [diegetic-minimal-ui](sensation.md#diegetic-minimal-ui)

> 패널 토론: Transfer called timed boss walls an idle convention; merged here because both are boss checkpoints that give a flat run act structure.

---

## asymmetric-1-vs-many
**Asymmetric 1 vs many** · 1대 다수 비대칭 — 시그니처 훅 · 재미: challenge, fellowship · 제작 비용: 보통  
패널 점수: 제작 2 · 심리 4 · 이식 3 · 시장 5 (5점 만점)
One powerful player hunts a group of weaker ones with different goals, giving two games in one. For example, in Forsaken: 8v1 asymmetric rounds with generators, stamina and per-character abilities.

**왜 다른 게임에도 통하나:** Asymmetry creates varied experiences from one map and strong spectating appeal.

**적용법**
- Give the group an objective (generators) and the hunter a timer.
- Give each side distinct abilities.
- Rotate the hunter role.

**함정**
- Balance swings.
- Queue imbalance for the hunter role.

**잘 맞는 카테고리:** 로블록스

**실제 게임 사례**
- **Forsaken (포세이큰)**: 8v1 asymmetric rounds with generators, stamina and per-character abilities; each character has built-in strengths and drawbacks (e.g. Jane Doe discourages duplicates in a lobby).

**같이 쓰면 좋은 패턴:** [tiny-hidden-role-round](fellowship.md#tiny-hidden-role-round), [one-rule-per-monster](challenge.md#one-rule-per-monster), [rescue-is-a-mechanic](fellowship.md#rescue-is-a-mechanic), [collection-checklist](discovery.md#collection-checklist)

> 패널 토론: Producer scored it 2 against market's 5; kept as signature because it is a memorable hook a small team can build at small scale.

---

## attack-as-characterisation
**Attack patterns as characterisation** · 공격 패턴이 곧 성격 — 시그니처 훅 · 재미: challenge, narrative · 제작 비용: 보통  
패널 점수: 제작 3 · 심리 3 · 이식 5 · 시장 2 (5점 만점)
Each enemy's attack pattern visually expresses its personality, and patterns combine when enemies attack together. For example, in Undertale: short bullet-pattern attacks (inspired by Touhou and WarioWare) dodged inside a box.

**왜 다른 게임에도 통하나:** Every fight becomes storytelling; works in any action game with authored enemies.

**적용법**
- Build short (a few seconds) dodge patterns per enemy themed to its personality.
- Let multi-enemy encounters merge patterns.
- Rarely repeat encounters.
- Write each enemy's personality first, then derive its pattern.

**함정**
- Pattern authoring per enemy is costly.
- Combined patterns can become unreadable or unfair.

**잘 맞는 카테고리:** 서사·미스터리·퍼즐

**실제 게임 사례**
- **Undertale (언더테일)**: Short bullet-pattern attacks (inspired by Touhou and WarioWare) dodged inside a box; enemy patterns combine when several monsters attack together; encounters rarely repeat.

**같이 쓰면 좋은 패턴:** [non-violent-resolution](narrative.md#non-violent-resolution), [fourth-wall-break](discovery.md#fourth-wall-break), [genre-shift-reveal](narrative.md#genre-shift-reveal), [soft-presentation-of-dark-themes](fantasy.md#soft-presentation-of-dark-themes)

> 패널 토론: Market dropped it as craft detail; kept because enemy patterns that express personality work in any game with patterns.

---

## compressed-match-arc
**Compressed match arc** · 2~3분 압축 매치 — 장르 특화 · 재미: challenge, sensation, fellowship · 제작 비용: 낮음  
패널 점수: 제작 3 · 심리 4 · 이식 2 · 시장 5 (5점 만점)
Matches last 2-3 minutes (or first-to-N duels of seconds) with a fixed timer, an escalating final phase and an instant rematch.

**왜 다른 게임에도 통하나:** Fits mobile sessions and guarantees a climax in every match.

**적용법**
- Start action within seconds; remove setup phases.
- Show a timer and change rules in the last phase (double resource, shrinking zone).
- Provide a decisive instant-win condition.
- Build a pool of short round types with different skills.
- Rounds under 30 seconds.

**함정**
- Very short matches limit strategic depth if not paired with deck or loadout choices.
- Players who fall behind early may feel there is no time to recover.

**잘 맞는 카테고리:** 모바일 캐주얼·경쟁, 협동·파티·소셜, 로블록스

**실제 게임 사례**
- **Brawl Stars (브롤스타즈)**: Combat begins within about five seconds of spawn with no shop, farming or laning phase; average match length about two minutes.
- **Clash Royale (클래시 로얄)**: Three-minute matches with a visible timer, double elixir in the final minute and sudden-death overtime; destroying the king tower ends the match instantly.
- **Clash Royale (클래시 로얄)**: Clans where members request cards on a timer and donate duplicates for gold and XP; friendly battles with no cost; spectating of top matches (TV Royale).
- **Fall Guys (폴 가이즈)**: Each show draws rounds at random from several types (Course, Survival, Points, Team, Logic, Final), so no two shows are the same and rounds vary in skill demand.
- **Fall Guys (폴 가이즈)**: Mass elimination with a cut-off count per round and team rounds (e.g. Wall Guys, team games) that create brief cooperation among strangers.
- **RIVALS (라이벌즈)**: First-to-5 rounds, slower-than-usual Roblox shooter pacing that emphasizes aim, positioning and movement; ranked tiers Bronze to Archnemesis gated at level 50 with verification; two loadout swaps per duel.

**같이 쓰면 좋은 패턴:** [rotating-setting-same-rules](discovery.md#rotating-setting-same-rules), [shared-resource-clock](challenge.md#shared-resource-clock), [pooled-co-op-goal](fellowship.md#pooled-co-op-goal), [known-odds-hidden-order](challenge.md#known-odds-hidden-order)

> 패널 토론: Transfer scored it 2 against market's 5; kept as situational because it is strong in the genres it fits, even if narrow; merged random round elimination show, quick duels with instant rematch here because they deliver the same mechanic and feeling.

---

## counter-property-enemies
**Counter-property enemies** · 특정 대응이 필요한 적 속성 — 장르 특화 · 재미: challenge · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 2 · 시장 3 (5점 만점)
Enemies carry properties (camo, armour, immunity) that need specific counters, signalled by colour and silhouette so even casual players pick the right tool at a glance.

**왜 다른 게임에도 통하나:** Composition decisions are interesting in any squad/loadout game.

**적용법**
- Define 4-6 properties with clear visual tells.
- Introduce each gradually and preview them before waves.
- Give at least two counters per property so builds stay flexible.
- Use few types with strong color coding.

**함정**
- Hard counters can feel unfair without preview.
- Too many properties make compositions mandatory.

**잘 맞는 카테고리:** 전략·전술·디펜스, 모바일 RPG·방치형·수집형

**실제 게임 사례**
- **Bloons TD 6 (블룬스 TD 6)**: Balloon properties require specific counters - camo needs detection, lead needs explosive or sharp-enough damage, purple is immune to magic, MOAB-class blimps need heavy damage; boss Bloons appear every 20 rounds from round 40 in boss events.
- **Blue Archive (블루 아카이브)**: Attack and armor type affinities readable from character appearance and color; strategy maps that need multiple parties; Total Assault ranked raid as end-content.
- **Plants vs. Zombies (식물 대 좀비)**: Every plant and zombie visually explains its function (Peashooter's big mouth, Screen-Door Zombie's shield, Wall-nut's worried face); humour through Crazy Dave, zombie notes and a credits song.

**같이 쓰면 좋은 패턴:** [out-of-turn-ultimate](challenge.md#out-of-turn-ultimate), [telegraphed-intent](challenge.md#telegraphed-intent), [soft-presentation-of-dark-themes](fantasy.md#soft-presentation-of-dark-themes), [interface-as-progression](discovery.md#interface-as-progression)

> 패널 토론: Merged readable affinity colors here because they deliver the same mechanic and feeling.

---

## daily-rule-bulletin
**Daily rule bulletin** · 매일 하나씩 추가되는 규칙 — 시그니처 훅 · 재미: challenge · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 4 · 이식 5 · 시장 3 (5점 만점)
Each new day adds one rule or document type to a task the player has already automated. For example, in Papers, Please: new rules arrive through a daily bulletin (new documents, banned countries, required permits), scripted encounters mixed with random travelers.

**왜 다른 게임에도 통하나:** Keeps players at the edge of competence with minimal new content per day.

**적용법**
- Start with one trivial rule.
- Deliver new rules in a dedicated in-world document at day start.
- Never change rules on days with a major story interruption, so the bulletin is not ignored.
- Write the 10 rules first; each day's build is just one rule plus one document variant.

**함정**
- Late stacking becomes busywork; prune or automate old rules.
- Rules that feel arbitrary break immersion.

**잘 맞는 카테고리:** 서사·미스터리·퍼즐

**실제 게임 사례**
- **Papers, Please (페이퍼스, 플리즈)**: New rules arrive through a daily bulletin (new documents, banned countries, required permits), scripted encounters mixed with random travelers.

**같이 쓰면 좋은 패턴:** [tactile-desk-ui](sensation.md#tactile-desk-ui), [irreversible-moral-tradeoffs](narrative.md#irreversible-moral-tradeoffs), [three-word-rules](challenge.md#three-word-rules), [incremental-difficulty-ladder](challenge.md#incremental-difficulty-ladder)

---

## deliver-the-target
**Deliver the target goal** · 목표물 분해해서 납품 — 장르 특화 · 재미: challenge · 제작 비용: 보통  
패널 점수: 제작 3 · 심리 3 · 이식 4 · 시장 3 (5점 만점)
Each milestone requests a specific composite item the player must decompose into a production pipeline. For example, in shapez 2: each milestone asks for a specific composite shape, so the player must design a pipeline of cutters, rotators, stackers and painters to produce it.

**왜 다른 게임에도 통하나:** Clear target, open solution is a universal puzzle structure.

**적용법**
- Define items as compositions of simple operations.
- Each goal introduces or combines one new operation.
- Late-game, randomize targets to test flexible designs.

**함정**
- Opaque targets frustrate; show a clear preview.
- Late targets that need huge factories can stall casual players.

**잘 맞는 카테고리:** 방치·증분·데스크톱

**실제 게임 사례**
- **shapez 2 (셰이프즈 2)**: Each milestone asks for a specific composite shape, so the player must design a pipeline of cutters, rotators, stackers and painters to produce it.

**같이 쓰면 좋은 패턴:** [free-revision](expression.md#free-revision), [watch-the-machine-run](sensation.md#watch-the-machine-run), [interface-as-progression](discovery.md#interface-as-progression), [shareable-creations](expression.md#shareable-creations)

---

## displacement-over-damage
**Displacement over damage** · 피해보다 밀어내기 — 시그니처 훅 · 재미: challenge, discovery, expression · 제작 비용: 보통  
패널 점수: 제작 3 · 심리 4 · 이식 4 · 시장 2 (5점 만점)
Give players push, pull and swap tools that redirect enemies into each other or hazards; ranked positions where skills only work from certain spots make displacement matter more.

**왜 다른 게임에도 통하나:** Using the enemy's power against itself feels clever in any genre with positioning.

**적용법**
- Keep weapon damage low and enemy HP small so position matters more.
- Add hazards (water, chasms, fire) and friendly-fire for enemy attacks.
- Preview resulting positions and damage on hover.
- Use 4 positions per side.

**함정**
- Chain interactions become hard to read without previews.
- Players who expect damage-based combat may find it unintuitive.

**잘 맞는 카테고리:** 전략·전술·디펜스

**실제 게임 사례**
- **Darkest Dungeon (다키스트 던전)**: Rank system - four positions; each skill can only be used from certain ranks and hits certain enemy ranks; enemies can shuffle or kill to disrupt formation.
- **Into the Breach (인투 더 브리치)**: Weapons mostly push, pull, swap or block rather than just deal damage; terrain (water, chasms, mountains), fire, smoke and acid interact with displacement.

**같이 쓰면 좋은 패턴:** [expendable-roster](challenge.md#expendable-roster), [death-advances-story](narrative.md#death-advances-story), [single-undo-per-encounter](challenge.md#single-undo-per-encounter), [protect-the-bystanders](challenge.md#protect-the-bystanders)

> 패널 토론: Merged positional skill requirements here because they deliver the same mechanic and feeling.

---

## duplicate-merge-ladder
**Duplicate merge ladder** · 중복 합쳐 등급 올리기 — 장르 특화 · 재미: challenge, discovery · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 3 · 이식 3 · 시장 4 (5점 만점)
Combine several identical maxed items into one visibly upgraded version, and repeat at the next tier (Adopt Me 4 to Neon, 4 Neons to Mega-Neon). For example, in Adopt Me!: four identical Full Grown pets fuse into a glowing Neon.

**왜 다른 게임에도 통하나:** Turns the frustration of duplicates into a goal and creates natural trade demand.

**적용법**
- Require exact copies so duplicates become progress.
- Give each tier a strong visual change (glow, rainbow).
- Let players trade to find copies.

**함정**
- 16x requirements at tier two can feel impossible without trading or spending.
- Merging can delete items players cared about; confirm before destructive merges.
- Ethics: Watch minors and real-money trading; tie merges to play, not paid duplicates.
- Ethics: Keep tier-two reachable without trading so the goal does not become a monetisation lever.

**잘 맞는 카테고리:** 로그라이트·런 기반, 모바일 캐주얼·경쟁, 로블록스

**실제 게임 사례**
- **Adopt Me! (입양하세요!)**: Four identical Full Grown pets fuse into a glowing Neon; four Full Grown Neons fuse into a Mega-Neon with rainbow effects.
- **Brotato (브로테이토)**: Between every wave, a shop of four random weapons/items (tiered by rarity) with locking and increasingly expensive rerolls; weapons of the same type combine into higher tiers; items trade stats (e.g. +damage, -speed).
- **Gossip Harbor: Merge & Story (가십 하버)**: Merge-2 board where two identical items fuse into one higher-tier item; a free tree generator always produces something to merge without energy.
- **Gossip Harbor: Merge & Story (가십 하버)**: Limited board slots and energy force planning of what to keep, sell or merge; orders refresh on a cooldown so a session can end with hard orders and the next starts with easy ones.

**같이 쓰면 좋은 패턴:** [story-as-currency-sink](narrative.md#story-as-currency-sink), [player-trading-economy](fellowship.md#player-trading-economy), [shop-between-waves](expression.md#shop-between-waves), [care-builds-attachment](narrative.md#care-builds-attachment)

---

## escalating-consequence-roulette
**Escalating consequence roulette** · 점점 위험해지는 벌칙 룰렛 — 시그니처 훅 · 재미: challenge, sensation, fantasy · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 3 · 이식 4 · 시장 4 (5점 만점)
Losing a challenge triggers a chance-based elimination whose odds worsen each time, staged at a physical table with tactile props.

**왜 다른 게임에도 통하나:** Escalating stakes turn small repeated decisions into dramatic peaks; easy to bolt onto old rule sets.

**적용법**
- Attach a visible, ritual punishment to failure in a familiar social game.
- Increase its probability with each survival.
- Make the accuser also risk it when wrong.
- Replace menus with objects on a table that players pick up.

**함정**
- Elimination leaves players waiting; add spectator or second-chance activity.
- Pure luck eliminations can feel unfair to skilled players.
- Ethics: Gun/gambling iconography affects ratings and store visibility for younger audiences.

**잘 맞는 카테고리:** 협동·파티·소셜

**실제 게임 사례**
- **Buckshot Roulette (벅샷 룰렛)**: Grungy, low-poly nightclub backroom with industrial music, the Dealer's uncanny face, the defibrillator lives, and a physical shotgun pumping, sawing and firing.
- **Liar's Bar (라이어스 바)**: Losing a challenge means Russian roulette with a six-chamber revolver holding one bullet; survivors keep playing with worse odds next time.
- **Liar's Bar (라이어스 바)**: First-person seat at a grimy bar table, animal characters, the revolver raised to the head, a poison jar in Liar's Dice.

**같이 쓰면 좋은 패턴:** [licensed-betrayal](fellowship.md#licensed-betrayal), [known-odds-hidden-order](challenge.md#known-odds-hidden-order), [instantly-readable-clip](fellowship.md#instantly-readable-clip), [extract-or-lose-it](challenge.md#extract-or-lose-it)

> 패널 토론: Merged ritualized table presentation here as the reviewers suggested.

---

## evidence-elimination
**Evidence elimination matrix** · 증거로 후보 지우기 — 시그니처 훅 · 재미: challenge, discovery · 제작 비용: 보통  
패널 점수: 제작 4 · 심리 4 · 이식 4 · 시장 3 (5점 만점)
A journal lists possible culprits or answers; each piece of evidence crosses some off, and answers are confirmed only in batches so guessing does not work.

**왜 다른 게임에도 통하나:** A clean deduction grid gives exploration a purpose in any genre.

**적용법**
- Define N culprits each showing a fixed subset of K evidence types.
- Provide a UI that auto-filters candidates as evidence is ticked.
- On harder difficulties, reduce evidence count and add behavioural tells.
- Let players enter tentative answers freely.
- Use it for any identification task (suspects, ingredients, constellations).

**함정**
- Once memorised it becomes a checklist; add behavioural exceptions and forced evidence.
- Ambiguous evidence leads to guessing rather than deduction.

**잘 맞는 카테고리:** 협동·파티·소셜, 서사·미스터리·퍼즐

**실제 게임 사례**
- **Phasmophobia (파스모포비아)**: Each ghost type shows exactly three of seven evidence types, recorded in a journal that crosses off candidates; higher difficulties show two, one or zero evidence so players must read behaviour (speed, hunt thresholds).
- **Return of the Obra Dinn (오브라 딘 호의 귀환)**: Fates are checked only in batches of three correct answers (last six in pairs); no feedback for individual entries.
- **Return of the Obra Dinn (오브라 딘 호의 귀환)**: The central puzzle is identity, a Clue-like matrix of features versus names, rather than cause of death, which is usually visible.

**같이 쓰면 좋은 패턴:** [frozen-moment-investigation](discovery.md#frozen-moment-investigation), [sanity-as-resource](challenge.md#sanity-as-resource), [noise-attracts-threat](challenge.md#noise-attracts-threat), [mystery-consumable-gamble](discovery.md#mystery-consumable-gamble)

> 패널 토론: Merged batch verification of answers here because they deliver the same mechanic and feeling.

---

## expendable-roster
**Expendable roster with recovery costs** · 소모되는 용병 명단 — 장르 특화 · 재미: challenge, narrative · 제작 비용: 보통  
패널 점수: 제작 3 · 심리 4 · 이식 3 · 시장 3 (5점 만점)
Units die permanently and new recruits arrive regularly, while recovering wounded or stressed units costs time and money, so the roster is a resource to manage rather than a fixed party. Losing a veteran hurts but never ends the campaign.

**왜 다른 게임에도 통하나:** Expendable rosters create attachment and hard decisions in any squad game.

**적용법**
- Supply a steady stream of cheap recruits.
- Make recovery (healing.
- Stress relief) cost gold and sit units out.
- Give veterans clear value so losses sting.
- Name and characterise every unit.

**함정**
- If recruits are as good as veterans.
- Losses mean nothing.
- Recovery bookkeeping can become tedious.

**잘 맞는 카테고리:** 전략·전술·디펜스

**실제 게임 사례**
- **Darkest Dungeon (다키스트 던전)**: Permadeath with an expendable roster - new recruits arrive by stagecoach each week; destressing in the Hamlet costs gold and benches heroes for a week.

**같이 쓰면 좋은 패턴:** [displacement-over-damage](challenge.md#displacement-over-damage), [mood-ledger-thoughts](narrative.md#mood-ledger-thoughts), [reactive-dialogue-priority-queue](narrative.md#reactive-dialogue-priority-queue), [death-advances-story](narrative.md#death-advances-story)

---

## extract-or-lose-it
**Extract or lose it** · 들고 돌아와야 내 것 — 시그니처 훅 · 재미: challenge · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 5 · 이식 4 · 시장 4 (5점 만점)
Players must physically bring loot back to safety; staying longer earns more but risks losing it all. The single-player form drops your currency where you died and lets you reclaim it once if you get back without dying again.

**왜 다른 게임에도 통하나:** Push-your-luck with a physical cash-out works in any loot game and creates group debates.

**적용법**
- Make loot valuable only when extracted.
- Add a hard leave time (ship departs at midnight) and a group-wipe penalty.
- Make the trip back dangerous (heavy items, noise).
- Drop soft currency, never permanent progress.
- Make the bank-vs-continue choice happen at least twice per run.
- Make the trip home the scariest part (weight, noise) and keep losses partial for casual audiences.

**함정**
- Without real loss on failure, players never feel the tension.
- Too-large losses cause rage quits.

**잘 맞는 카테고리:** 로그라이트·런 기반, 협동·파티·소셜, 로블록스, 액션·메트로배니아·플랫포머

**실제 게임 사례**
- **Buckshot Roulette (벅샷 룰렛)**: Double or Nothing mode - after beating the Dealer you can keep playing to double winnings indefinitely, losing everything on death.
- **Dead Cells (데드 셀)**: Cells dropped by enemies can only be banked at the end of a biome; dying first loses them. Blueprints must also be carried out of the level.
- **Hollow Knight (할로우 나이트)**: On death you lose all Geo and a Shade of yourself appears where you died; beating it returns the Geo. Dying again before reclaiming it deletes that Geo forever.
- **Lethal Company (리썰 컴퍼니)**: Profit quota due every 3 days that rises each cycle; selling price and moon choice are the levers; failing means game over for the whole crew.
- **Lethal Company (리썰 컴퍼니)**: Ship autopilot leaves at midnight; heavy two-handed scrap blocks ladders and slows you; scrap is lost if the whole crew dies.
- **R.E.P.O. (레포)**: Extraction quotas per point; taking more valuables pays more but raises risk of losing them or meeting monsters.

**같이 쓰면 좋은 패턴:** [rising-quota-pressure](challenge.md#rising-quota-pressure), [proximity-voice-as-mechanic](fellowship.md#proximity-voice-as-mechanic), [clumsy-body-comedy](sensation.md#clumsy-body-comedy), [offense-funds-healing](challenge.md#offense-funds-healing)

> 패널 토론: Merged corpse-run recovery here because they deliver the same mechanic and feeling.

---

## familiar-ruleset-as-onboarding
**Borrow what players already know** · 이미 아는 규칙 빌려 오기 — 기본기 · 재미: challenge, fantasy, submission · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 3 · 이식 3 · 시장 4 (5점 만점)
Build on something the audience already understands (poker hands, Breakout, a beloved old game, a viral meme, real places) so the first minutes need no teaching and all novelty goes into one new layer. Shrinking an established ruleset to a few minutes, or putting a known loop in an unused setting, are variants.

**왜 다른 게임에도 통하나:** Removing the learning wall broadens the audience of any systemic game.

**적용법**
- Pick a widely known game or real-world system with clear vocabulary.
- Keep its surface terms even if rules diverge.
- Spend novelty on the layer you add on top.
- List the top loops on your platform.
- Keep the original map order, music and iconic bosses as progression milestones.
- Change the setting and one rule only; resist adding a second twist before the first is fun.

**함정**
- Purists notice where rules deviate.
- Theme may carry baggage (e.g. gambling ratings).
- Licensing cost; or copying too closely without adding value.

**잘 맞는 카테고리:** 로그라이트·런 기반, 모바일 캐주얼·경쟁, 방치·증분·데스크톱, 생존·샌드박스·자동화, 로블록스, 모바일 RPG·방치형·수집형, 전략·전술·디펜스

**실제 게임 사례**
- **Balatro (발라트로)**: Poker hand vocabulary (blinds, antes, chips, discards) is reused as onboarding, even though rules differ (based on the Asian game Big Two). A run is 8 antes of three blinds each, with targets that climb steeply and a Boss Blind that disables a strategy.
- **Block Blast! (블록 블라스트)**: Sessions of a few minutes, instant restart, a single best-score number, and familiar Tetris-like shapes.
- **Bongo Cat (Steam) (봉고 캣)**: A beloved meme character reacts instantly to every keystroke with a paw slap and sound, and can be resized and customized.
- **Clicker Heroes (클리커 히어로즈)**: A roster of named fantasy heroes, monsters per zone and RPG-style bosses on top of the numbers.
- **Dead Rails (데드 레일즈)**: 1899 Wild West setting with revolvers, shotguns, vampires and undead; train-mounted turrets.
- **Dress to Impress (드레스 투 임프레스)**: Borrowed structure from mobile fashion games (Covet Fashion, Love Nikki) but played live with a room of real people on a catwalk.

**같이 쓰면 좋은 패턴:** [collection-checklist](discovery.md#collection-checklist), [desktop-strip-ui](submission.md#desktop-strip-ui), [collectibles-as-workforce](fantasy.md#collectibles-as-workforce), [meta-unlocks](discovery.md#meta-unlocks)

> 패널 토론: Psychology and transfer saw fresh-setting and meme riding as marketing heuristics; merged because all share one mechanism, an audience that arrives already trained.

---

## forgiving-input
**Forgiving input** · 너그러운 입력 판정 — 기본기 · 재미: challenge, sensation · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 5 · 이식 3 · 시장 3 (5점 만점)
Silently widen timing and positioning windows (coyote time, jump buffering, corner correction, generous hitboxes) and accept inputs during animations, so the game does what the player meant and failure feels like their own fault rather than the controls'.

**왜 다른 게임에도 통하나:** Every real-time input game suffers from human timing variance; fudging in the player's favor raises perceived fairness at almost no content cost.

**적용법**
- Allow a jump for ~5-6 frames after leaving a ledge (coyote time).
- Buffer jump/attack presses made ~4-6 frames before they become legal and fire them on the first legal frame.
- Nudge the player around corners they clip by a few pixels on jumps and dashes.
- Allow new input during resolution of previous effects wherever rules permit.
- Make hazards readable and consistent; avoid hidden or random insta-kills.
- Add coyote time (~100 ms) and jump buffer (~100 ms) on day one, before tuning level difficulty.

**함정**
- Too much forgiveness makes movement feel floaty or unreadable to experts.
- Inconsistent windows across moves break muscle memory.
- Telling players about it removes the credit they give themselves; keep it invisible.

**잘 맞는 카테고리:** 로그라이트·런 기반, 액션·메트로배니아·플랫포머, 모바일 캐주얼·경쟁, 로블록스, 협동·파티·소셜

**실제 게임 사례**
- **99 Nights in the Forest (숲속의 99일 밤)**: Client-side instant hit feedback with server verification and rollback; low part/vertex counts so a big forest runs on phones.
- **Celeste (셀레스트)**: Hidden forgiveness systems: coyote time (jump still allowed briefly after leaving a ledge), jump buffering (a press shortly before landing triggers on the landing frame), halved gravity at the jump peak, jump and dash corner correction, a wall-jump window 2 pixels from the wall (about 5 for the super wall-jump), and stamina refunds.
- **Dead Cells (데드 셀)**: Forgiving controls by design. Jumps and landings near ledges tolerate pixel-level misses, attacks allow free direction change and auto-aim, and rolling passes through enemies. The team locked control feel before designing enemies.
- **Fall Guys (폴 가이즈)**: Rounds must be simple, replayable and capable of memorable one-in-a-million moments; each mode should be explainable in three words; the target difficulty is when players blame themselves for failing.
- **Royal Match (로얄 매치)**: Very short power-up, obstacle and drop animations, zero loading between level retries, and concurrent matching so the player can swap again while a cascade is still falling.

**같이 쓰면 좋은 패턴:** [streak-at-risk](challenge.md#streak-at-risk), [instant-restart](challenge.md#instant-restart), [greed-vs-tempo](challenge.md#greed-vs-tempo), [visible-assist-options](expression.md#visible-assist-options)

> 패널 토론: Merged input never waits, blame-yourself difficulty here as the reviewers suggested.

---

## gather-then-convert
**Gather then convert** · 모으고 바꾸는 두 단계 — 기본기 · 재미: challenge, fantasy · 제작 비용: 보통  
패널 점수: 제작 3 · 심리 4 · 이식 4 · 시장 4 (5점 만점)
Split play into a gathering phase and a converting phase linked by the same resource, with skills that feed each other so every catch matters later.

**왜 다른 게임에도 통하나:** Purpose-tagged gathering and alternating rhythm work in many genres, from shooters with base phases to farming games.

**적용법**
- Make phase A risky or exploratory (dive, dungeon) and phase B a service or crafting rush.
- Let phase B's options be limited by what phase A produced.
- Add requests (VIPs, orders) that send players back to A for specific items.
- Design 6+ skills with input/output chains.
- Make each phase's failure still produce something for the other, so neither feels like a tax.

**함정**
- If one phase is much weaker, players resent having to play it.
- Trying to run both phases at once loses focus (Dave the Diver's failed prototype).
- Hard to balance; the weaker loop becomes a chore.

**잘 맞는 카테고리:** 코지·생활·직업 시뮬, 방치·증분·데스크톱

**실제 게임 사례**
- **Cult of the Lamb (컬트 오브 더 램)**: Two halves fed by each other. Dungeons supply resources and followers, and the base supplies weapon and ability unlocks plus faith; base needs keep ticking on a day-night clock while you are away.
- **Dave the Diver (데이브 더 다이버)**: The dive and the restaurant are separate phases, but tonight's menu is limited by what you caught this morning; VIP and party requests ask for specific species under a time limit.
- **Melvor Idle (멜버 아이들)**: 20+ skills (8 combat, 15 non-combat) with interlocking supply chains - one skill's output is another's input.

**같이 쓰면 좋은 패턴:** [tension-calm-alternation](fantasy.md#tension-calm-alternation), [visible-ladder-map](challenge.md#visible-ladder-map), [new-toy-every-level](discovery.md#new-toy-every-level), [small-dense-world](discovery.md#small-dense-world)

> 패널 토론: Merged interlocking skill economy here because they deliver the same mechanic and feeling.

---

## geometric-cost-curve
**Geometric cost curve with multiplicative upgrades** · 기하급수 가격 곡선 — 장르 특화 · 재미: challenge · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 2 · 시장 3 (5점 만점)
Each copy of a producer costs a fixed ratio more while upgrades multiply output, and many small tracks point the player to the cheapest next step past a wall.

**왜 다른 게임에도 통하나:** Any game with an economy benefits from a purchase decision that is always open and always slightly different.

**적용법**
- Pick a cost growth ratio between 1.07 and 1.20 per copy.
- Add multiplicative upgrades at copy milestones (10, 25, 50, 100) to create ROI spikes.
- Show cost, rate and payback time so the decision is legible.
- Show power contribution per track.

**함정**
- Ratios too high create early dead zones; too low lets one producer dominate forever.
- Hiding payback math forces players to external calculators.
- Ethics: Many paid verticals is a whale-oriented design; keep a free path.

**잘 맞는 카테고리:** 생존·샌드박스·자동화, 방치·증분·데스크톱, 모바일 RPG·방치형·수집형

**실제 게임 사례**
- **Cookie Clicker (쿠키 클리커)**: Each building costs about 1.15x the previous copy while upgrades multiply output, so the next purchase is always a small ROI puzzle (cheap Cursor now vs. save for a Factory).
- **Factorio (팩토리오)**: Growth is exponential - better tech increases expansion speed, which increases growth rate - and the team optimises for "density of fun" (less searching, more designing) via quality-of-life tools like blueprints, copy-paste and robots.
- **Legend of Mushroom (버섯커 키우기)**: 11 power verticals (gear, mounts, artifacts, relics, skills/pals, hero level, lamp level, guild level, tech, prayer garden, souls) unlock one by one over the first 14 real days, each with its own launch event and pass.
- **MapleStory: Idle RPG (메이플 키우기)**: Many parallel growth tracks (level, gear, weapon, companions, "hero power", enhancement, ability rerolls) with a built-in spec-up guide that tells you which one to raise when a stage wall appears.

**같이 쓰면 좋은 패턴:** [random-golden-window](sensation.md#random-golden-window), [offline-progress-return-gift](submission.md#offline-progress-return-gift), [prestige-reset](discovery.md#prestige-reset), [escalating-scale-reveal](discovery.md#escalating-scale-reveal)

> 패널 토론: Transfer scored it 2 against producer's 5; kept as situational because it is strong in the genres it fits, even if narrow; merged parallel growth tracks with a guided fix here because they deliver the same mechanic and feeling.

---

## greed-vs-tempo
**Greed vs safety** · 욕심과 안전 사이 — 기본기 · 재미: challenge, discovery · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 4 · 시장 3 (5점 만점)
Repeatedly force a choice between collecting more optional reward and staying safe: move on before the threat grows, explore the labelled dangerous pocket, invest in economy instead of defence early, or lower your own safety dial (torchlight) for better loot.

**왜 다른 게임에도 통하나:** Push-your-luck decisions are universally engaging and cheap to create.

**적용법**
- Make optional loot visible but off the critical path.
- Attach a cost in time, health or risk to each detour.
- Let a successful greedy route snowball.
- Hide content in fogged pockets with a visible danger tier.
- Make one cheap unit whose only job is generating currency.
- Show the scaling clock visibly so detours feel like a deliberate bet.

**함정**
- If the dominant strategy is always 'loot everything', the tension disappears.
- Slow or careful players feel punished.
- Must keep reward value high enough to tempt detours.

**잘 맞는 카테고리:** 로그라이트·런 기반, 로블록스, 전략·전술·디펜스, 협동·파티·소셜

**실제 게임 사례**
- **Against the Storm (어게인스트 더 스톰)**: Glades in the forest hide resources, ruins and events; dangerous and forbidden glades give bigger rewards but raise Hostility and spawn threats.
- **Darkest Dungeon (다키스트 던전)**: Torch light meter (100 to 0) - lower light raises stress and enemy surprise but increases loot and crit; provisions bought before each expedition.
- **Dead Rails (데드 레일즈)**: Train fuel burns constantly; leaving the train to loot risks it running dry or zombies boarding while you are away.
- **Megabonk (메가봉크)**: 3D procedurally generated maps scattered with chests, totems, shrines, shopkeepers, optional bosses and secrets; the player must also locate the boss within ten minutes.
- **Phasmophobia (파스모포비아)**: Sanity starts at 100% and drains in darkness and during ghost events; low sanity enables hunts where doors lock, lights flicker and electronics fail.
- **Plants vs. Zombies (식물 대 좀비)**: Sun economy - sun falls from the sky (day) and is generated by Sunflowers; Sunflowers were made cheap (cost halved) so new players invest in economy first.

**같이 쓰면 좋은 패턴:** [meta-unlocks](discovery.md#meta-unlocks), [shared-fragile-base](fellowship.md#shared-fragile-base), [friend-squad-roles](fellowship.md#friend-squad-roles), [mood-ledger-thoughts](narrative.md#mood-ledger-thoughts)

> 패널 토론: Market merged risk tiers here; the torchlight risk dial and invest-vs-defend opening joined as the same greed-versus-safety trade.

---

## growth-generates-threat
**Growth generates threat** · 성장이 위협을 부른다 — 시그니처 훅 · 재미: challenge · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 5 · 시장 3 (5점 만점)
The player's expansion produces the pressure (pollution, wealth, noise) that attracts enemies, and those enemies target what the player built, so growth and defence are one decision.

**왜 다른 게임에도 통하나:** Self-scaling difficulty that the player controls feels fair in any growth game.

**적용법**
- Tie enemy spawn rates or event strength to a player growth metric.
- Offer mitigation (clean tech, defences) as research choices.
- Show the threat metric (pollution cloud.
- Give at least one enemy type that destroys player structures (e.g. an exploding creeper).
- Expose the coupling as a visible meter so players feel responsible for the next attack.
- Make the threat metric visible on the map so players connect cause and effect.

**함정**
- Players who only want to build may switch it off; provide peaceful mode.
- Runaway threat can punish experimentation with expansion.

**잘 맞는 카테고리:** 생존·샌드박스·자동화

**실제 게임 사례**
- **Factorio (팩토리오)**: Pollution spreads from the factory and triggers biter attacks; biters evolve over time and with pollution, forcing defences and pollution management.
- **Minecraft (마인크래프트)**: A visible 20-minute day/night cycle; hostile mobs spawn in darkness (light level based), so torches and walls directly control danger. Creepers silently approach and explode, destroying blocks.

**같이 쓰면 좋은 패턴:** [self-revealing-bottlenecks](challenge.md#self-revealing-bottlenecks), [depth-as-progression](sensation.md#depth-as-progression), [shareable-creations](expression.md#shareable-creations), [satisfying-visible-cleanup](sensation.md#satisfying-visible-cleanup)

> 패널 토론: Merged threat targets what you made here because they deliver the same mechanic and feeling.

---

## incremental-difficulty-ladder
**Incremental difficulty ladder** · 단계형 난이도 사다리 — 기본기 · 재미: challenge, discovery, expression · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 5 · 이식 3 · 시장 4 (5점 만점)
After a win, unlock the next difficulty level that adds exactly one modifier, or let experts pick individual modifiers a la carte with rewards per level.

**왜 다른 게임에도 통하나:** Introducing one new element at a time, then combining, is the most reliable way to teach depth in any genre.

**적용법**
- Add one rule change per step so players can feel and learn each one.
- Show the current ladder level as a badge of mastery.
- Order obstacles by cognitive load and introduce one per stretch of levels.
- Create 10-20 independent modifiers with point values.
- Write 10 modifiers that each stack on the previous; that is a full ascension system.
- Teach each new mechanic in a forgiving level before combining it.

**함정**
- Steps that only inflate numbers feel cheap.
- Adding mechanics on a schedule rather than by need creates bloat.

**잘 맞는 카테고리:** 로그라이트·런 기반, 생존·샌드박스·자동화, 액션·메트로배니아·플랫포머, 서사·미스터리·퍼즐, 전략·전술·디펜스, 모바일 캐주얼·경쟁, 방치·증분·데스크톱, 로블록스

**실제 게임 사례**
- **Against the Storm (어게인스트 더 스톰)**: Meta layer - a world map campaign (Blightstorm cycle) with biome modifiers, permanent upgrades bought between runs, and Prestige difficulty levels.
- **Bloons TD 6 (블룬스 TD 6)**: Dense mode ladder - Easy/Medium/Hard plus modes like Primary Only, Half Cash, Impoppable and CHIMPS (no continues, income, selling or powers); medals per map per mode.
- **Blox Fruits (블록스 피스 / 블록스 프루츠)**: A level ladder over 2,600 with island level gates, three Seas, raids and boss drops; each big update raises the cap.
- **Candy Crush Saga (캔디 크러쉬 사가)**: A "complexity staircase" introduces blockers in order of difficulty; new levels mix one recent blocker with long-established ones, and a hard level is usually followed by an easier one.
- **Celeste (셀레스트)**: Each chapter introduces one new environmental mechanic (moving blocks, wind, bubbles, feathers, core heat/cold) and develops it across its screens, escalating to a combined finale.
- **Clicker Heroes (클리커 히어로즈)**: Every fifth zone is a boss with a countdown timer; failing sends you back to farm.

**같이 쓰면 좋은 패턴:** [route-choice-map](challenge.md#route-choice-map), [visible-assist-options](expression.md#visible-assist-options), [the-game-keeps-getting-bigger](discovery.md#the-game-keeps-getting-bigger), [telegraphed-intent](challenge.md#telegraphed-intent)

> 패널 토론: Merged a-la-carte difficulty modifiers here because they deliver the same mechanic and feeling.

---

## instant-restart
**Instant restart** · 즉시 재시작 — 기본기 · 재미: challenge, submission · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 5 · 이식 3 · 시장 5 (5점 만점)
Death returns the player to the start of a short challenge in about a second with one button and no menus or lives. Failure leads back into play in one tap and under a few seconds, with no loading or menus in between.

**왜 다른 게임에도 통하나:** When failure costs a second, players experiment and enter flow; the same holds for puzzles, racing and even UI tutorials.

**적용법**
- Keep challenge units short (one screen, one room, a 20-60 second level).
- Bind restart to a single key and skip all death animations after a brief beat.
- Preserve the player's learned information (layout) but reset the state fully.

**함정**
- Long run-backs to restart points quietly destroy this benefit (a common Silksong complaint).
- Without short challenge units the restart just becomes a long repeat.
- Burying retry behind ads or upsells every time kills the loop.

**잘 맞는 카테고리:** 액션·메트로배니아·플랫포머, 모바일 캐주얼·경쟁

**실제 게임 사례**
- **Celeste (셀레스트)**: Death restarts only the current screen, respawning the player in about one second with no lives, no lost collectibles on screen restart, and a death counter that loading screens frame as something to be proud of.
- **Cuphead (컵헤드)**: Bosses use pattern pools with some randomness per phase, a small arena, 3 HP, and phases designed so the final phase is not the longest or hardest - difficulty rises by shrinking space rather than adding attacks.
- **Hotline Miami (핫라인 마이애미)**: Symmetric one-hit death - any bullet, stab or punch kills the player, and nearly every enemy dies in one hit too; restart is a single key press and loads in well under a second.
- **Neon White (네온 화이트)**: Very short levels (often under 30 seconds), instant restart, demons that pop with a satisfying burst, and an electronic soundtrack by Machine Girl.
- **Royal Match (로얄 매치)**: Very short power-up, obstacle and drop animations, zero loading between level retries, and concurrent matching so the player can swap again while a cascade is still falling.
- **Subway Surfers (서브웨이 서퍼)**: Instant restart after a crash, with a single-number high score and friend leaderboards.

**같이 쓰면 좋은 패턴:** [single-number-to-beat](challenge.md#single-number-to-beat), [one-hit-choreography](challenge.md#one-hit-choreography), [distinctive-constrained-art-style](sensation.md#distinctive-constrained-art-style), [streak-at-risk](challenge.md#streak-at-risk)

---

## interest-on-savings
**Interest on savings** · 저축 이자 — 시그니처 훅 · 재미: challenge, expression · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 4 · 시장 3 (5점 만점)
Unspent currency earns interest each round (for example +1 per 5 held, capped), so players choose between spending now and saving for a bigger economy later. It turns the shop into a tempo decision.

**왜 다른 게임에도 통하나:** Interest adds an economy layer to any round-based shop with one rule.

**적용법**
- Pay a small interest per fixed amount held at round end.
- Cap the interest so hoarding has a limit.
- Show the projected interest next to the wallet.
- Show projected interest at the moment of a tempting purchase.
- Add occasional items that reward or punish saving.

**함정**
- Uncapped interest makes saving dominant.
- Players new to the system may never notice it without a UI hint.

**잘 맞는 카테고리:** 로그라이트·런 기반

**실제 게임 사례**
- **Balatro (발라트로)**: Economy layer. Money earned per blind plus $1 interest per $5 held (capped), unused hands pay out, rerolls cost increasing money, and skipping a blind trades a fight's money for a Tag (free pack, double next Tag, etc.).

**같이 쓰면 좋은 패턴:** [multiplicative-scoring-engine](expression.md#multiplicative-scoring-engine), [shop-between-waves](expression.md#shop-between-waves), [watch-the-machine-run](sensation.md#watch-the-machine-run), [power-fantasy-escalation](fantasy.md#power-fantasy-escalation)

---

## interlocking-survival-meters
**Interlocking survival meters** · 서로 얽힌 생존 게이지 — 장르 특화 · 재미: challenge · 제작 비용: 낮음  
패널 점수: 제작 3 · 심리 4 · 이식 3 · 시장 3 (5점 만점)
Several needs drain at different rates and affect each other, and some afflictions shrink a bar's maximum until cured, so most actions are trade-offs and mistakes compound visibly.

**왜 다른 게임에도 통하나:** Interaction between resources multiplies decisions without adding systems.

**적용법**
- Use 3 meters max and keep them always visible.
- Give many items mixed effects (plus one meter, minus another).
- Provide a crafting route (cooking) that restores several at once as mastery reward.
- Show afflictions as coloured segments eating the bar.
- Start with two meters and one cross-effect; add the third only if decisions feel obvious.

**함정**
- Too many meters becomes busywork; keep drain slow enough for exploration.
- Interactions that are hidden make trade-offs feel arbitrary.

**잘 맞는 카테고리:** 생존·샌드박스·자동화, 협동·파티·소셜

**실제 게임 사례**
- **Don't Starve Together (돈 스타브 투게더)**: Three always-visible meters (health, hunger, sanity) that drain at different rates and interact - eating raw monster meat feeds you but hurts sanity; darkness damages instantly; cooking recipes in a Crock Pot restore multiple meters.
- **PEAK (피크)**: One stamina bar governs climbing and sprinting; afflictions (hunger, injury, weight, poison, cold/heat) eat into the bar's maximum and persist until cured with the right item; empty stamina makes you fall or pass out.

**같이 쓰면 좋은 패턴:** [shared-daily-seed](fellowship.md#shared-daily-seed), [rescue-is-a-mechanic](fellowship.md#rescue-is-a-mechanic), [sanity-as-resource](challenge.md#sanity-as-resource), [mystery-consumable-gamble](discovery.md#mystery-consumable-gamble)

> 패널 토론: Merged shrinking max resource here because they deliver the same mechanic and feeling.

---

## invisible-tutorial
**Invisible tutorial** · 보이지 않는 튜토리얼 — 기본기 · 재미: challenge · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 5 · 이식 2 · 시장 4 (5점 만점)
Teach by doing in a safe space, spread mechanics across many levels, keep text to about eight words and show tips only when a player errs. For example, in Plants vs. Zombies: hidden tutorial - the first level teaches plants shoot right and zombies walk left by doing.

**왜 다른 게임에도 통하나:** Onboarding quality decides mass-market reach in every genre.

**적용법**
- First level offers one action and one enemy.
- Introduce one mechanic per level.
- Use arrows and blinking cues; non-blocking messages.
- Trigger hints only on detected mistakes.

**함정**
- Too slow a drip bores experienced players.
- Some players need explicit text; offer an optional help screen.

**잘 맞는 카테고리:** 생존·샌드박스·자동화, 액션·메트로배니아·플랫포머, 전략·전술·디펜스

**실제 게임 사례**
- **Don't Starve Together (돈 스타브 투게더)**: No tutorial, no achievements, no hand-holding; the crafting menu shows recipes only when you have prototyped them at a science machine; creatures and items behave in unexplained ways.
- **Kingdom Two Crowns (킹덤 투 크라운)**: No text tutorial and almost no UI - only a coin pouch, glowing coin slots over interactable objects, and a ghost guide on the first island; what each building or shrine does is learned by paying and seeing.
- **Neon White (네온 화이트)**: Insight earned by improving times unlocks hint ghosts showing a shortcut; hidden gifts appear after first completion and require slowing down to explore the level.
- **Plants vs. Zombies (식물 대 좀비)**: Hidden tutorial - the first level teaches plants shoot right and zombies walk left by doing; mechanics are spread out (money appears only after 10 levels, Zen Garden near the end); tips appear only when a player makes a mistake; on-screen text kept to about eight words.

**같이 쓰면 좋은 패턴:** [tension-calm-alternation](fantasy.md#tension-calm-alternation), [soft-presentation-of-dark-themes](fantasy.md#soft-presentation-of-dark-themes), [knowledge-as-progression](discovery.md#knowledge-as-progression), [single-undo-per-encounter](challenge.md#single-undo-per-encounter)

> 패널 토론: Transfer scored it 2 against psychology's 5; kept as core because it is a broadly reusable foundation.

---

## known-odds-hidden-order
**Known odds, hidden order** · 확률은 알고 순서는 모른다 — 시그니처 훅 · 재미: challenge · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 4 · 이식 4 · 시장 3 (5점 만점)
Reveal the composition of a random pool but not the order, and make the strongest items ones that reveal hidden state, turning luck into probability decisions.

**왜 다른 게임에도 통하나:** Any random system becomes more strategic and less frustrating with partial information.

**적용법**
- Display the counts at the start of each cycle.
- Add items that peek, skip or flip the next element.
- Give a tempo bonus for risky self-targeted plays.
- Create items that peek at the next card/shell, reveal a role or show enemy intent.
- Use a fixed-size deck or cycle that repeats predictably.
- Pair with peek/skip items so the counting has tools.

**함정**
- With too few elements choices become obvious; with too many, counting is tedious.
- Players may feel cheated by streaks if they misunderstand probability.

**잘 맞는 카테고리:** 협동·파티·소셜, 모바일 캐주얼·경쟁

**실제 게임 사례**
- **Buckshot Roulette (벅샷 룰렛)**: The number of live and blank shells is revealed at load (order is hidden); shooting yourself with a blank grants another turn.
- **Buckshot Roulette (벅샷 룰렛)**: Random consumable items each reload (from round 2, capped at 8) - magnifying glass reveals the chambered shell, handcuffs skip the opponent's turn, hand saw doubles damage, beer ejects the current shell, cigarettes heal one charge; later items like an inverter or burner phone add more information tricks.
- **Clash Royale (클래시 로얄)**: Hidden hand information. Players cannot see the opponent's next cards, so tracking the opponent's 8-card cycle becomes an expert skill.

**같이 쓰면 좋은 패턴:** [shared-resource-clock](challenge.md#shared-resource-clock), [escalating-consequence-roulette](challenge.md#escalating-consequence-roulette), [visible-ladder-map](challenge.md#visible-ladder-map), [compressed-match-arc](challenge.md#compressed-match-arc)

> 패널 토론: Merged information as item, trackable hidden cycle here because they deliver the same mechanic and feeling.

---

## learn-the-baseline
**Learn the baseline, spot the anomaly** · 익숙한 공간에서 이상 찾기 — 시그니처 훅 · 재미: challenge, discovery · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 4 · 이식 5 · 시장 4 (5점 만점)
Repeat a single space until the player knows it intimately, then test them on whether anything has changed. For example, in The Exit 8: anomalies range from blatant (flooding, a smiling salaryman) to tiny (a poster detail, a door handle) in a hallway modelled on real Japanese passages with a wide-angle lens and camera shake.

**왜 다른 게임에도 통하나:** Cheap to build (one environment, many variants) and turns the player's memory into the main mechanic.

**적용법**
- Build one compact, detailed, realistic space with many small elements.
- Repeat it with variations ranging from blatant to subtle.
- Use a single binary judgement (changed or not) as input.
- Build the corridor once; each anomaly is a small prop or shader swap.

**함정**
- Ultra-subtle changes feel unfair when they reset progress.
- Content runs out fast; short game length.

**잘 맞는 카테고리:** 서사·미스터리·퍼즐

**실제 게임 사례**
- **The Exit 8 (8번 출구)**: Anomalies range from blatant (flooding, a smiling salaryman) to tiny (a poster detail, a door handle) in a hallway modelled on real Japanese passages with a wide-angle lens and camera shake.

**같이 쓰면 좋은 패턴:** [streak-reset-tension](challenge.md#streak-reset-tension), [slow-burn-unease](sensation.md#slow-burn-unease), [anomaly-as-hook](discovery.md#anomaly-as-hook), [knowledge-as-progression](discovery.md#knowledge-as-progression)

> 패널 토론: Market wanted to merge it into anomaly-as-hook; kept as signature because it is a memorable hook a small team can build at small scale.

---

## losable-physical-progress
**Losable physical progress** · 잃을 수 있는 위치 진행 — 시그니처 훅 · 재미: challenge, narrative, sensation · 제작 비용: 보통  
패널 점수: 제작 4 · 심리 3 · 이식 3 · 시장 4 (5점 만점)
Progress is position in a single continuous world with no checkpoints, controlled with an unusual but fully deterministic input, so a mistake can cost minutes but is always the player's own.

**왜 다른 게임에도 통하나:** Extreme stakes create unforgettable moments and spectator drama in any game that can afford a small audience.

**적용법**
- Build one continuous vertical or horizontal course.
- Use deterministic controls so all loss is attributable.
- Make falls spectacular and legible to viewers.
- Choose one physical control scheme with no randomness.

**함정**
- Without deterministic controls, it becomes rage bait and mass quitting.
- Narrow audience; best for short, premium or streaming-focused games.
- Frustration for casual players - keep a casual mode.

**잘 맞는 카테고리:** 액션·메트로배니아·플랫포머, 로블록스

**실제 게임 사례**
- **Getting Over It with Bennett Foddy (항아리 게임)**: No checkpoints in a single continuous mountain; falling sends you down whatever ground you have covered and you resume from where you land. Foddy says this is emotionally different from a restart.
- **Getting Over It with Bennett Foddy (항아리 게임)**: The only control is a hammer whose head follows the mouse cursor relative to the cauldron, with physics leverage; controllers are supported but harder.
- **Tower of Hell (타워 오브 헬)**: No checkpoints; a fall anywhere returns you to the start of the tower.

**같이 쓰면 좋은 패턴:** [shared-clock-race](fellowship.md#shared-clock-race), [instantly-readable-clip](fellowship.md#instantly-readable-clip), [random-section-assembly](discovery.md#random-section-assembly), [opt-in-challenge-layers](challenge.md#opt-in-challenge-layers)

> 패널 토론: Merged awkward but deterministic controls here because they deliver the same mechanic and feeling.

---

## material-tier-ladder
**Material tier ladder** · 재료 등급 사다리 — 장르 특화 · 재미: challenge, discovery · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 2 · 시장 4 (5점 만점)
Each material tier (wood, stone, iron, diamond) unlocks tools that reach the next tier, forming a clear, self-explaining progression spine. Bosses drop the key material or tool needed for the next zone, turning an open sandbox into a readable sequence of milestones.

**왜 다른 게임에도 통하나:** A gate-and-key ladder gives direction in open worlds without quests.

**적용법**
- Make each tier's tools required to gather the next tier's material.
- Place higher tiers in more dangerous or deeper locations.
- Give each upgrade an immediately felt benefit (speed, access).

**함정**
- Too many tiers become a grind; keep each step short early.
- Hard bosses can become walls that stall casual players.

**잘 맞는 카테고리:** 생존·샌드박스·자동화

**실제 게임 사례**
- **Minecraft (마인크래프트)**: Crafting recipes are spatial patterns on a 3x3 grid (a pickaxe looks like a pickaxe), originally undocumented in game; the material ladder wood -> stone -> iron -> diamond -> netherite gates where you can dig.
- **Satisfactory (새티스팩토리)**: Production chains with per-minute rates, overclocking with power shards, and fluids/power networks; milestones gate new machines.
- **Terraria (테라리아)**: A sequential boss ladder (Eye of Cthulhu, Eater of Worlds/Brain, Skeletron, Wall of Flesh, mechanical bosses, Plantera, Golem, Moon Lord) where each boss drops materials needed for the gear to beat the next; many bosses are summoned with crafted items, so the player chooses when to fight.
- **Valheim (발헤임)**: Procedurally generated seeds with biomes of clearly tiered danger; metal ores cannot pass through portals, forcing ore to be carried by boat or cart over land and sea.

**같이 쓰면 좋은 패턴:** [player-summoned-boss](challenge.md#player-summoned-boss), [needs-as-buffs](challenge.md#needs-as-buffs), [depth-as-progression](sensation.md#depth-as-progression), [logistics-restriction-creates-journeys](narrative.md#logistics-restriction-creates-journeys)

---

## micro-skill-inside-routine
**Micro-skill inside routine** · 반복 속 작은 실력 테스트 — 기본기 · 재미: challenge, sensation · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 3 · 시장 4 (5점 만점)
Hide a tiny skill test inside a repetitive task, or replace crafting menus with short physical actions (pour, snip, pack), to keep attention and make production feel hand-made.

**왜 다른 게임에도 통하나:** Keeps repetitive loops engaging in any genre.

**적용법**
- Find a moment in the routine that can carry a small accuracy or speed test.
- Make mistakes cost a little, never a lot.
- Keep it under 10 seconds.
- Give each production step a 2-5 second hands-on action.
- Scale difficulty with rarity.

**함정**
- If too hard (Stardew fishing), it becomes a frustration point.
- Repetitive at volume; offer an auto option for common catches.

**잘 맞는 카테고리:** 코지·생활·직업 시뮬, 모바일 캐주얼·경쟁, 로블록스, 생존·샌드박스·자동화

**실제 게임 사례**
- **Fisch (피쉬)**: Cast power bar plus a reel minigame where a player-controlled bar must stay over a fish icon that darts faster for rarer fish; rods change bar size and control.
- **Pokémon GO (포켓몬 GO)**: Flick-to-throw catching with a shrinking target ring, "Nice/Great/Excellent" ratings and curveball bonuses.
- **Schedule I (스케줄 1)**: Production steps are tactile first-person minigames - pouring soil, watering with a visible pour, snipping buds, dragging product into baggies or jars, adding ingredients at a mixing station.
- **Supermarket Simulator (슈퍼마켓 시뮬레이터)**: Cash payments require counting out exact change from bills and coins; card payments require typing the right amount; mistakes lose money.

**같이 쓰면 좋은 패턴:** [earned-automation](submission.md#earned-automation), [variant-and-mutation-collection](discovery.md#variant-and-mutation-collection), [world-jackpot-event](discovery.md#world-jackpot-event), [toy-economics](challenge.md#toy-economics)

> 패널 토론: Merged tactile crafting minigames here because they deliver the same mechanic and feeling.

---

## move-or-shoot-tension
**Move-or-shoot tension** · 움직이면 회피, 멈추면 공격 — 시그니처 훅 · 재미: challenge · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 3 · 이식 4 · 시장 3 (5점 만점)
Moving dodges but stops attacks; standing still auto-attacks. One input creates a constant risk-reward choice. For example, in Archero: two-state control — moving means dodging but not firing.

**왜 다른 게임에도 통하나:** A single binary control with built-in trade-off works for any one-thumb action game.

**적용법**
- Auto-target nearest enemy when idle.
- Design enemies with gaps where it is safe to stop.
- Scale the reward for standing still (damage.
- Crits) so stopping is a real risk-reward choice.

**함정**
- Stat-heavy meta can make dodging irrelevant.
- Without enemy variety the optimal stop-and-go rhythm becomes rote.

**잘 맞는 카테고리:** 모바일 RPG·방치형·수집형

**실제 게임 사례**
- **Archero (궁수의 전설)**: Two-state control — moving means dodging but not firing; standing still fires automatically at the nearest target.

**같이 쓰면 좋은 패턴:** [sawtooth-difficulty-pacing](challenge.md#sawtooth-difficulty-pacing), [power-with-a-drawback](challenge.md#power-with-a-drawback), [pick-one-of-few](expression.md#pick-one-of-few), [juicy-core-verb](sensation.md#juicy-core-verb)

---

## needs-as-buffs
**Needs as buffs, not debuffs** · 욕구는 벌이 아니라 버프 — 장르 특화 · 재미: challenge, submission, expression · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 4 · 시장 3 (5점 만점)
Survival needs and home comfort grant bonuses when satisfied instead of damaging the player when neglected, so care is rewarded rather than chores enforced.

**왜 다른 게임에도 통하나:** Positive reinforcement turns upkeep into preparation and lowers churn in any game with maintenance systems.

**적용법**
- Make eating raise max health/stamina for a timed duration rather than preventing starvation.
- Reward a comfortable home with a rest buff whose length scales with comfort.
- Keep punishments for genuine danger, not for forgetting chores.
- Assign comfort values to furniture categories (only the best of each counts).

**함정**
- Too generous and the systems become irrelevant; timers still need to matter for challenge.
- Buffs that are mandatory for combat turn back into hidden penalties.

**잘 맞는 카테고리:** 생존·샌드박스·자동화

**실제 게임 사례**
- **Terraria (테라리아)**: Four combat classes (melee, ranged, magic, summoner) defined purely by gear choices, plus free 2D building with walls, furniture, paint and housing rules for NPCs.
- **Valheim (발헤임)**: Food has no starvation penalty; each of three food slots adds max health/stamina for a timed duration that decays, and Comfort around beds/fires extends the Rested buff (faster stamina regen, skill gain) from roughly 8 minutes upward by comfort level.
- **Valheim (발헤임)**: Freeform structural building with structural integrity (colour-coded stability), roof requirements for fires, and comfort items that have mechanical value.

**같이 쓰면 좋은 패턴:** [player-summoned-boss](challenge.md#player-summoned-boss), [logistics-restriction-creates-journeys](narrative.md#logistics-restriction-creates-journeys), [material-tier-ladder](challenge.md#material-tier-ladder), [slot-budget-loadout](expression.md#slot-budget-loadout)

> 패널 토론: Merged functional decor and building rules here as the reviewers suggested.

---

## no-combat-keeps-fear
**No combat keeps fear alive** · 싸울 수 없어서 무섭다 — 시그니처 훅 · 재미: challenge, sensation · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 4 · 시장 3 (5점 만점)
Deny the player lethal weapons against major threats so fear and wonder never get neutralised by a power fantasy. For example, in Subnautica: no lethal weapons (only a knife, a stasis rifle and repulsion tools).

**왜 다른 게임에도 통하나:** Removing the obvious answer (kill it) forces creative problem-solving and preserves tension.

**적용법**
- Provide only avoidance tools (stasis, distraction, speed) against big creatures.
- Design routes and safe zones that make avoidance a skill.
- Signal threats with sound and silhouettes well before contact.

**함정**
- Some players feel helpless and quit; give enough escape tools.
- Without any way to fight back.
- Repeated chases can become tedious.

**잘 맞는 카테고리:** 생존·샌드박스·자동화, 액션·메트로배니아·플랫포머

**실제 게임 사례**
- **Animal Well (애니멀 웰)**: A custom C++ engine renders tiny pixel art with dynamic lighting, fluid simulation, reflections and particles; animals are expressive and often unsettling (a giant chasing dog, a ghost cat).
- **Subnautica (서브노티카)**: No lethal weapons (only a knife, a stasis rifle and repulsion tools); leviathans like the Reaper are unkillable in practice, so the player must avoid, flee or sneak.

**같이 쓰면 좋은 패턴:** [depth-as-progression](sensation.md#depth-as-progression), [small-dense-world](discovery.md#small-dense-world), [material-tier-ladder](challenge.md#material-tier-ladder), [anomaly-as-hook](discovery.md#anomaly-as-hook)

---

## no-timer-placement-puzzle
**No-timer placement puzzle** · 시간 제한 없는 배치 퍼즐 — 장르 특화 · 재미: challenge, submission · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 4 · 이식 3 · 시장 4 (5점 만점)
Take a known real-time puzzle and remove the clock so the only skill is spatial planning with a small lookahead. For example, in Block Blast!: three shapes per turn, placed in any order, with no rotation and no timer.

**왜 다른 게임에도 통하나:** Removing the main stressor of a familiar format opens it to a much broader audience.

**적용법**
- Give a small set of pieces (e.g. 3) to place in any order.
- End the run only when nothing fits.
- Keep the board small enough that every placement matters.

**함정**
- Without escalation, long runs can drag; use adaptive piece generation.
- Without a clock.
- Sessions can run long and lose tension.

**잘 맞는 카테고리:** 코지·생활·직업 시뮬, 모바일 캐주얼·경쟁

**실제 게임 사례**
- **Block Blast! (블록 블라스트)**: Three shapes per turn, placed in any order, with no rotation and no timer; failure happens only when none of the remaining shapes fits.
- **Dorfromantik (도르프로만틱)**: No combat, resources, trading or multiplayer; one decision at a time (where and how to rotate a tile), with a creative mode without limits.

**같이 쓰면 좋은 패턴:** [timer-as-reward-currency](challenge.md#timer-as-reward-currency), [sawtooth-difficulty-pacing](challenge.md#sawtooth-difficulty-pacing), [opt-in-challenge-layers](challenge.md#opt-in-challenge-layers), [juicy-core-verb](sensation.md#juicy-core-verb)

---

## noise-attracts-threat
**The game hears your voice** · 목소리를 듣는 게임 — 시그니처 훅 · 재미: challenge, sensation, fantasy · 제작 비용: 보통  
패널 점수: 제작 2 · 심리 4 · 이식 4 · 시장 4 (5점 만점)
Monsters react to the players' real voices: loudness draws them, and speech recognition lets spoken words (a ghost's name, a question) trigger responses, so panic and talking are part of play.

**왜 다른 게임에도 통하나:** Coupling real behaviour to game danger makes any horror or stealth game more embodied.

**적용법**
- Feed mic volume and in-game sounds (doors, drops) into enemy perception.
- Visualise loudness (mouth flapping, sound rings) so players learn the rule.
- Make the creature's reaction to sound immediate and visible.
- Support a small set of keywords and phrases with offline recognition.

**함정**
- Players with noisy environments get punished unfairly; offer push-to-talk or sensitivity settings.
- Silence-optimal play can kill the social chatter that makes the game fun.

**잘 맞는 카테고리:** 협동·파티·소셜

**실제 게임 사례**
- **Phasmophobia (파스모포비아)**: Speech recognition - certain equipment, cursed possessions and the ghost respond to spoken keywords and phrases (Spirit Box questions, saying the ghost's name), and talking near the ghost during a hunt can draw it to you.
- **R.E.P.O. (레포)**: Proximity voice chat where the robot's mouth/jaw opens with mic volume; monsters hunt by sound, so shouting, dropping items and opening doors lure them.

**같이 쓰면 좋은 패턴:** [proximity-voice-as-mechanic](fellowship.md#proximity-voice-as-mechanic), [sanity-as-resource](challenge.md#sanity-as-resource), [mystery-consumable-gamble](discovery.md#mystery-consumable-gamble), [evidence-elimination](challenge.md#evidence-elimination)

> 패널 토론: The rebuttal kept voice-as-input separate (meaning, not loudness) while market merged it and producer dropped it; merged because both use the microphone to make the player's real voice matter, with keyword recognition as a step.

---

## offense-funds-healing
**Resources that pull two ways** · 두 방향으로 당기는 자원 — 장르 특화 · 재미: challenge, sensation, expression · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 4 · 시장 3 (5점 만점)
The resource used to survive is earned by aggression or competes with another use (heal or cast, burn as a weapon or as movement fuel), so every spend is a decision and passivity is punished.

**왜 다른 게임에도 통하나:** Coupling defense to offense removes turtling and makes every encounter a rhythm of earning and cashing in.

**적용법**
- Fill a meter on successful hits.
- Spend the meter on a heal that takes time and leaves the player vulnerable.
- Optionally share the meter with offensive spells to create a spend dilemma.
- Require a full gauge, heal e.g. 3 HP at once.
- Pair each offensive item with a single-use mobility effect consumed on use.

**함정**
- If heals are too slow, cautious players are locked out; tune the channel time to boss gaps.
- Defensive players are punished even when cautious play is appropriate.

**잘 맞는 카테고리:** 로그라이트·런 기반, 액션·메트로배니아·플랫포머

**실제 게임 사례**
- **Cuphead (컵헤드)**: Pink objects (projectiles, enemies) can be parried by jumping and pressing jump again on them; each parry fills a super meter (5 cards), spent for EX shots or a full-meter Super Art.
- **Hades II (하데스 2)**: Melinoë has a single dash plus infinite sprint, a cast that binds enemies in an area, and a Magick bar; holding attack, special or cast spends Magick on charged Omega versions, which have their own Boon set. Hexes from Selene act as charged ultimate summons.
- **Hollow Knight: Silksong (할로우 나이트: 실크송)**: The Bind heal spends a full Silk spool to restore 3 masks in one burst, instead of Hollow Knight's one-mask-per-Focus.
- **Hollow Knight (할로우 나이트)**: Soul is earned only by landing nail hits and spent either to Focus-heal one mask (33 Soul, a stationary ~1 second channel) or to cast spells. Healing mid-fight must be squeezed into a boss's recovery window.
- **Neon White (네온 화이트)**: Soul Cards: each card is a gun (fire mode) and a one-shot movement ability (discard). E.g., the pistol card discards into a double jump; Purify has so much ammo that discarding it early is a real sacrifice. Only about seven simple discard abilities made the final cut.

**같이 쓰면 좋은 패턴:** [slot-budget-loadout](expression.md#slot-budget-loadout), [opt-in-challenge-layers](challenge.md#opt-in-challenge-layers), [extract-or-lose-it](challenge.md#extract-or-lose-it), [single-number-to-beat](challenge.md#single-number-to-beat)

> 패널 토론: Merged burst heal on full meter, dual-use resource (shoot or discard) here because they deliver the same mechanic and feeling.

---

## one-hit-choreography
**One-hit choreography** · 한 방에 죽는 안무 퍼즐 — 시그니처 훅 · 재미: challenge, sensation · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 3 · 시장 3 (5점 만점)
The player and almost every enemy die in one hit, turning encounters into split-second puzzles; deflects and a slow-motion meter give the player tools to stage them.

**왜 다른 게임에도 통하나:** Equal stakes create instant tension and legible fairness in any real-time combat game.

**적용법**
- Give enemies readable patrols or wind-ups so lethality stays fair.
- Pair with instant restart and small encounter units.
- Add a few tools (thrown objects, doors, reflected bullets) so there are many valid solutions.
- Give the main attack a deflect window that returns projectiles.

**함정**
- Off-screen or unreadable threats make it feel cheap.
- Bosses that break the rule can feel arbitrary (Hotline Miami critique).

**잘 맞는 카테고리:** 액션·메트로배니아·플랫포머

**실제 게임 사례**
- **Hotline Miami (핫라인 마이애미)**: Symmetric one-hit death - any bullet, stab or punch kills the player, and nearly every enemy dies in one hit too; restart is a single key press and loads in well under a second.
- **Hotline Miami (핫라인 마이애미)**: Floors are hand-placed enemy layouts with fixed patrols but semi-random weapon spawns and inconsistent AI reactions; success needs a choreographed plan that still adapts to surprises (a guard who turns early, a gun you didn't expect).
- **Katana Zero (카타나 제로)**: One-hit-kill rooms with a katana that deflects bullets back at shooters when timed; a slowly refilling slow-motion meter; small rooms with environmental kills (doors, thrown items, lasers).

**같이 쓰면 좋은 패턴:** [instant-restart](challenge.md#instant-restart), [post-clear-highlight-replay](fantasy.md#post-clear-highlight-replay), [distinctive-constrained-art-style](sensation.md#distinctive-constrained-art-style), [mechanics-as-metaphor](narrative.md#mechanics-as-metaphor)

> 패널 토론: Merged timed deflect and metered slow-mo here because they deliver the same mechanic and feeling.

---

## one-insight-per-puzzle
**One insight per puzzle** · 퍼즐 하나에 깨달음 하나 — 장르 특화 · 재미: challenge, discovery · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 3 · 시장 2 (5점 만점)
Each puzzle is built around exactly one surprising idea; when testers find an unintended shortcut, keep the level and add a sibling that blocks it.

**왜 다른 게임에도 통하나:** Crisp aha moments make players feel smart; applies to any challenge design, including boss mechanics.

**적용법**
- Write down the single insight before building a level.
- Strip everything that does not support or hide that insight.
- Cut levels whose intended solution cannot be enforced or needs much scaffolding.
- Log every unintended solution in playtests.

**함정**
- Without variety in insight types, puzzles feel samey.
- Players who miss the insight have no partial progress.

**잘 맞는 카테고리:** 서사·미스터리·퍼즐

**실제 게임 사례**
- **Baba Is You (바바 이즈 유)**: Levels are built backward from a surprising interaction between words, with the intended solution enforced; levels are cut if the trick cannot be enforced or needs too many supporting rules.
- **Baba Is You (바바 이즈 유)**: Tester-found unintended solutions became "variant" levels that disable the previous trick, often with almost identical layouts.

**같이 쓰면 좋은 패턴:** [one-verb-deep-system](discovery.md#one-verb-deep-system), [rules-as-objects](discovery.md#rules-as-objects), [parallel-puzzle-gating](challenge.md#parallel-puzzle-gating), [interlocking-abilities](fellowship.md#interlocking-abilities)

> 패널 토론: Merged exploit becomes variant level here as the reviewers suggested.

---

## one-rule-per-monster
**One rule per monster** · 괴물마다 규칙 하나 — 장르 특화 · 재미: challenge, discovery, fantasy · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 4 · 이식 4 · 시장 4 (5점 만점)
Every threat has one clear telegraph and one counter-action (hide, look away, stay still, run) and one memorable, kid-safe silhouette.

**왜 다른 게임에도 통하나:** Fair, learnable danger is the core of mastery in any action game; knowledge becomes progression.

**적용법**
- Give each enemy a unique audio or visual tell.
- Map each to exactly one counter.
- Kill the player on first encounter but show a hint on death.
- Pick one uncanny trait (stance.
- Mix rules late to test recall.

**함정**
- Tells too subtle on mobile audio.
- Too many rules at once.

**잘 맞는 카테고리:** 협동·파티·소셜, 로블록스

**실제 게임 사례**
- **99 Nights in the Forest (숲속의 99일 밤)**: The Deer mascot is a creature standing on two legs with an unnerving open mouth, designed to scare without gore so younger players stay.
- **DOORS (도어즈)**: Each entity has one audio/visual telegraph and one counter (e.g. flickering lights warn of Rush - hide in a closet; Screech - look at it; Eyes - look away; Figure is blind - move quietly).
- **Lethal Company (리썰 컴퍼니)**: Creatures with single readable rules - the Bracken flees when looked at, the Coil-head moves only when unobserved, the Thumper is fast but turns poorly, the Jester winds up then hunts everyone - learned by dying.

**같이 쓰면 좋은 패턴:** [friend-squad-roles](fellowship.md#friend-squad-roles), [tiny-hidden-role-round](fellowship.md#tiny-hidden-role-round), [asymmetric-1-vs-many](challenge.md#asymmetric-1-vs-many), [the-game-keeps-getting-bigger](discovery.md#the-game-keeps-getting-bigger)

> 패널 토론: Merged iconic kid-safe monster here because they deliver the same mechanic and feeling.

---

## opt-in-challenge-layers
**Opt-in challenge layers** · 선택형 고난도 층 — 기본기 · 재미: challenge, expression, submission · 제작 비용: 보통  
패널 점수: 제작 4 · 심리 4 · 이식 3 · 시장 4 (5점 만점)
Tune the main path for the median player and put harder content in optional collectibles, remixes, scores and bragging-only items, so relaxed players finish and experts find their own goals in the same ruleset.

**왜 다른 게임에도 통하나:** Lets one game serve casual and expert players without a global difficulty menu.

**적용법**
- Place optional collectibles behind harder detours.
- Unlock remixed hard versions of levels via hidden items.
- Add a no-death meta collectible for the top tier.
- Make the score visible but never punishing.
- Put it behind harder optional routes.
- Keep optional rewards non-power so experts feel pride and casuals do not feel excluded.

**함정**
- If optional rewards affect power, players feel forced to grind them.
- Hiding most content in optional layers means many players never see it.

**잘 맞는 카테고리:** 액션·메트로배니아·플랫포머, 코지·생활·직업 시뮬

**실제 게임 사례**
- **Celeste (셀레스트)**: Layered optional difficulty: strawberries hidden behind harder detours (worth nothing but bragging rights), cassette tapes unlocking B-sides, C-sides after all B-sides, golden strawberries for deathless chapters, and Assist Mode (game speed down to 50%, infinite stamina, infinite dashes, invincibility).
- **Dorfromantik (도르프로만틱)**: High score, rising difficulty, hard mode and leaderboards for strategic players, while none of these punish players who just want to build.
- **Getting Over It with Bennett Foddy (항아리 게임)**: Falls are spectacular and legible to viewers; the summit grants access to a chat room of other finishers (offered only if not recording).
- **Hollow Knight (할로우 나이트)**: Over 40 bosses with clear wind-up animations and fixed movesets, plus optional harder variants and boss-rush pantheons added in free DLC (Godmaster).
- **PowerWash Simulator (파워워시 시뮬레이터)**: No timer, no score, no fail in Career Mode; timed and water-limited runs exist only in an optional Challenge Mode.

**같이 쓰면 좋은 패턴:** [timer-as-reward-currency](challenge.md#timer-as-reward-currency), [offense-funds-healing](challenge.md#offense-funds-healing), [diegetic-minimal-ui](sensation.md#diegetic-minimal-ui), [slot-budget-loadout](expression.md#slot-budget-loadout)

> 패널 토론: Merged optional score and pressure layer, worthless bragging collectible here as the reviewers suggested.

---

## out-of-turn-ultimate
**Out-of-turn ultimate** · 상대 턴에도 쓰는 필살기 — 시그니처 훅 · 재미: challenge, sensation · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 3 · 이식 4 · 시장 1 (5점 만점)
A charged special can be triggered at any moment, even during enemy turns, adding real-time timing to turn-based combat. For example, in Honkai: Star Rail: ultimates usable at any time outside the turn order (once energy is full), including during enemy turns.

**왜 다른 게임에도 통하나:** Any turn-based system gains pace and agency with one interrupt.

**적용법**
- Charge via actions; show a glowing portrait when ready.
- Resolve immediately with a cut-in.
- Let timing the ultimate interrupt an enemy action for a bonus.

**함정**
- Can trivialise strategy if too strong.
- Real-time timing in turn-based play can stress some players.

**잘 맞는 카테고리:** 모바일 RPG·방치형·수집형

**실제 게임 사례**
- **Honkai: Star Rail (붕괴: 스타레일)**: Ultimates usable at any time outside the turn order (once energy is full), including during enemy turns.

**같이 쓰면 좋은 패턴:** [counter-property-enemies](challenge.md#counter-property-enemies), [interface-as-progression](discovery.md#interface-as-progression), [telegraphed-intent](challenge.md#telegraphed-intent), [relationship-meter-events](narrative.md#relationship-meter-events)

> 패널 토론: Market (1) called it a Star Rail detail; kept because one rule adds timing and a panic button to any turn-based combat.

---

## parallel-puzzle-gating
**Parallel puzzle gating with soft-gated extras** · 여러 퍼즐 동시 개방 — 장르 특화 · 재미: challenge · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 3 · 이식 2 · 시장 3 (5점 만점)
Offer several unsolved puzzles at once and mark the hardest as optional extras, so stuck players can switch problems. For example, in Baba Is You: world map organised by the word each area introduces.

**왜 다른 게임에도 통하나:** Being stuck is the main churn point in puzzle content; parallel options keep momentum.

**적용법**
- Open a hub of 5-10 puzzles where only a subset is needed to progress.
- Label the hardest as "Extra" and avoid numbering that implies linear order.
- Provide unlimited undo/restart.

**함정**
- Numbered levels imply an order and trap players on hard ones.
- Too many open puzzles can overwhelm and scatter focus.

**잘 맞는 카테고리:** 서사·미스터리·퍼즐

**실제 게임 사례**
- **Baba Is You (바바 이즈 유)**: World map organised by the word each area introduces; harder levels marked "Extra" so players can skip ahead and return later; unlimited undo.

**같이 쓰면 좋은 패턴:** [rules-as-objects](discovery.md#rules-as-objects), [one-verb-deep-system](discovery.md#one-verb-deep-system), [one-insight-per-puzzle](challenge.md#one-insight-per-puzzle), [free-revision](expression.md#free-revision)

---

## player-summoned-boss
**Player-summoned boss** · 플레이어가 부르는 보스 — 장르 특화 · 재미: challenge, fellowship · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 4 · 시장 3 (5점 만점)
Big fights start only when the player uses a crafted or found summon item at a place of their choosing, so preparation is part of the challenge. For example, in Terraria: a sequential boss ladder (Eye of Cthulhu, Eater of Worlds/Brain, Skeletron, Wall of Flesh, mechanical bosses, Plantera, Golem, Moon Lord) where each boss drops materials needed for the gear to beat the next.

**왜 다른 게임에도 통하나:** Control over when to commit lowers frustration and makes groups coordinate around an event.

**적용법**
- Require gathering an offering or crafting a summon item.
- Let players build arenas, buffs and traps before triggering.
- Mark victory with a trophy or world change.

**함정**
- Players may over-prepare and trivialise fights; scale challenge or limit cheese.
- Players may never summon the boss and stall progress; add soft nudges.

**잘 맞는 카테고리:** 생존·샌드박스·자동화

**실제 게임 사례**
- **Terraria (테라리아)**: A sequential boss ladder (Eye of Cthulhu, Eater of Worlds/Brain, Skeletron, Wall of Flesh, mechanical bosses, Plantera, Golem, Moon Lord) where each boss drops materials needed for the gear to beat the next; many bosses are summoned with crafted items, so the player chooses when to fight.
- **Valheim (발헤임)**: Stamina-based melee with parry, block and dodge; bosses are summoned at altars with offerings found in the world; boss trophies hung at the start altar grant a selectable power.

**같이 쓰면 좋은 패턴:** [needs-as-buffs](challenge.md#needs-as-buffs), [logistics-restriction-creates-journeys](narrative.md#logistics-restriction-creates-journeys), [material-tier-ladder](challenge.md#material-tier-ladder), [slot-budget-loadout](expression.md#slot-budget-loadout)

---

## power-budget-allocation
**Power budget allocation** · 동력 배분 — 시그니처 훅 · 재미: challenge · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 3 · 이식 4 · 시장 1 (5점 만점)
A fixed pool of energy bars dragged between systems (shields, weapons, engines) during play, making priorities a live decision. For example, in FTL: Faster Than Light: cutaway ship view with rooms (shields, engines, weapons, oxygen, medbay, piloting).

**왜 다른 게임에도 통하나:** A tactile, readable trade-off that works in any game with multiple abilities.

**적용법**
- Show a small integer pool (e.g. 8 bars) and per-system slots.
- Make enemy attacks disable systems so reallocation is needed mid-fight.
- Give each system a visible effect when powered up or down.

**함정**
- Too many systems turns it into busywork.
- Mid-fight reallocation can overwhelm new players.

**잘 맞는 카테고리:** 전략·전술·디펜스

**실제 게임 사례**
- **FTL: Faster Than Light (FTL)**: Cutaway ship view with rooms (shields, engines, weapons, oxygen, medbay, piloting); reactor power is a limited pool of bars dragged between systems; combat can be paused at any time to issue orders.

**같이 쓰면 좋은 패턴:** [build-gated-event-options](discovery.md#build-gated-event-options), [command-not-control](fantasy.md#command-not-control), [ai-storyteller-director](narrative.md#ai-storyteller-director), [advancing-doom-front](challenge.md#advancing-doom-front)

> 패널 토론: Market (1) called it narrow; kept because live priority routing between systems is tactile and covered nowhere else.

---

## power-with-a-drawback
**Power with a drawback** · 대가가 붙은 강력한 보상 — 기본기 · 재미: challenge, expression · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 4 · 이식 3 · 시장 4 (5점 만점)
Offer very strong rewards that carry a meaningful cost, so accepting is a memorable gamble. A sharp variant gates the offer on skill: a no-hit boss clear unlocks a devil deal, while getting hit gives a consolation spin instead (Archero).

**왜 다른 게임에도 통하나:** Trade-offs generate stories and identity in any build system.

**적용법**
- Pair a large upside with a downside that changes play (no healing, max HP loss, map collapse).
- Present these at high-stakes moments (boss reward, act start).
- Write the downside on the same card as the upside so the trade is read in one glance.
- Track no-damage clears per encounter.
- Make the downside alter a verb (no healing, faster enemies) rather than a stat; small teams can balance verbs faster than curves.
- Announce the condition on the boss intro card so it reads as a dare, not a hidden test.

**함정**
- If downsides are trivial, the choice is fake; if huge, nobody picks them.
- Hidden or delayed downsides feel like traps rather than gambles.
- Ethics: Make the drawback change behaviour the player can plan around; pure stat penalties read as tax, not gamble.

**잘 맞는 카테고리:** 로그라이트·런 기반, 모바일 RPG·방치형·수집형

**실제 게임 사례**
- **Archero (궁수의 전설)**: Chapter structure of about 50 rooms with scripted luck moments — angel after normal rooms, healing chest before the boss, devil offer for taking no boss damage, a wheel if you were hit (about 5 skill moments and 4 luck moments per chapter).
- **Risk of Rain 2 (리스크 오브 레인 2)**: Items designed to give choices, not raw stats (e.g. Monster Tooth orbs collected when you choose); Lunar items offer big power with harsh drawbacks; printers let you convert unwanted items into a chosen one.
- **Slay the Spire 2 (슬레이 더 스파이어 2)**: Ancients appear at each act's entrance (Neow in Act 1; pools of three for Acts 2 and 3, plus a rare wanderer) and offer boons that replace boss relics. The choice cannot be skipped, and many boons carry costs, e.g. Tezcatara can collapse the next act's map to a single path, grant four Wax Relics that melt after three combats each, or make Strikes cheaper but unremovable.
- **Slay the Spire 2 (슬레이 더 스파이어 2)**: Enchantments are modifiers attached to individual cards (e.g. more damage at a cost of max HP), mainly granted by Ancients and rare events, layering a second axis of customization onto upgrades.
- **Slay the Spire (슬레이 더 스파이어)**: Relics (around 180) are passive rule-changers; boss relics offer big power with drawbacks (e.g. extra energy but cannot see intents or cannot rest).
- **The Binding of Isaac: Rebirth (아이작의 번제 리버스)**: Devil deals trade max heart containers for powerful items; angel rooms appear if you avoid devil deals; sacrifice rooms, curse rooms and arcades let you spend health or coins on gambles.

**같이 쓰면 좋은 패턴:** [move-or-shoot-tension](challenge.md#move-or-shoot-tension), [multiplicative-scoring-engine](expression.md#multiplicative-scoring-engine), [meta-unlocks](discovery.md#meta-unlocks), [pick-one-of-few](expression.md#pick-one-of-few)

> 패널 토론: The rebuttal wanted flawless-bonus-offer kept for its skill gate; merged because the devil deal is a drawback offer, with the no-hit gate kept as a step.

---

## protect-the-bystanders
**Protect the bystanders as your health** · 내 유닛보다 지켜야 할 것 — 시그니처 훅 · 재미: challenge, fantasy · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 5 · 시장 3 (5점 만점)
Make the loss condition damage to third parties (cities, civilians, a cargo) rather than the player's units, so units become tools to sacrifice. For example, in Into the Breach: the run's health is a shared Power Grid (max 7 points) that drops when civilian buildings take damage.

**왜 다른 게임에도 통하나:** Shifting what is at stake changes risk behaviour and creates heroic body-block moments in any combat genre.

**적용법**
- Create a small shared health pool tied to objects on the map (e.g. 7 grid points).
- Fully heal player units between encounters.
- Have enemies target the protected objects, not only the player.

**함정**
- If units are too disposable, unit progression loses meaning.
- Escort-mission frustration if bystanders behave stupidly.

**잘 맞는 카테고리:** 전략·전술·디펜스

**실제 게임 사례**
- **Into the Breach (인투 더 브리치)**: The run's health is a shared Power Grid (max 7 points) that drops when civilian buildings take damage; mechs fully heal after every battle and a destroyed mech returns next battle with an AI pilot.

**같이 쓰면 좋은 패턴:** [single-undo-per-encounter](challenge.md#single-undo-per-encounter), [displacement-over-damage](challenge.md#displacement-over-damage), [telegraphed-intent](challenge.md#telegraphed-intent), [new-toy-every-level](discovery.md#new-toy-every-level)

---

## push-your-luck-training
**Push-your-luck training** · 확률을 건 훈련 턴 — 시그니처 훅 · 재미: challenge · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 3 · 이식 4 · 시장 3 (5점 만점)
Each turn choose a training with a visible failure percentage that rises as energy drops; rest costs a turn. For example, in Umamusume: Pretty Derby: turn-limited training with energy, mood and failure-rate risk (failure starts climbing below 50% energy.

**왜 다른 게임에도 통하나:** Transparent risk turns routine choices into tense decisions.

**적용법**
- Show exact failure % per action.
- Limit turns so rest has a real cost.
- Give a rest action that restores energy at the cost of a turn.

**함정**
- Heavy RNG late in a long run feels unfair.
- Low displayed odds that fail often feel rigged to players.

**잘 맞는 카테고리:** 모바일 RPG·방치형·수집형

**실제 게임 사례**
- **Umamusume: Pretty Derby (우마무스메 프리티 더비)**: Turn-limited training with energy, mood and failure-rate risk (failure starts climbing below 50% energy; guides suggest resting around 15-25% failure); objective races that end the career if failed.

**같이 쓰면 좋은 패턴:** [legacy-from-past-runs](expression.md#legacy-from-past-runs), [collectibles-as-workforce](fantasy.md#collectibles-as-workforce), [watch-the-machine-run](sensation.md#watch-the-machine-run), [hidden-combo-discovery](discovery.md#hidden-combo-discovery)

---

## rising-quota-pressure
**Rising quota with a short deadline** · 짧은 마감의 오르는 할당량 — 시그니처 훅 · 재미: challenge · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 4 · 이식 4 · 시장 5 (5점 만점)
A single shared number (profit or views) must be reached every few days; it rises each cycle and failure ends the run. For example, in Content Warning: three-day view quota, one dive per day, one upload per recording, oxygen timer underground.

**왜 다른 게임에도 통하나:** A clear shared target gives emergent chaos a spine and creates natural run arcs in any genre.

**적용법**
- Show the quota and days left permanently.
- Use 3-day cycles so each run has a beginning, a middle and a desperate last day.
- Let players choose riskier locations or behaviour to catch up.
- Display the quota and days left on every screen; raise it by a fixed percentage.

**함정**
- If the quota scales faster than player power, runs feel doomed; if slower, tension vanishes.
- Fixed run endings can feel abrupt to groups who want to keep playing.

**잘 맞는 카테고리:** 협동·파티·소셜

**실제 게임 사례**
- **Content Warning (콘텐츠 워닝)**: Three-day view quota, one dive per day, one upload per recording, oxygen timer underground; failing the quota wipes money and gear.
- **Lethal Company (리썰 컴퍼니)**: Profit quota due every 3 days that rises each cycle; selling price and moon choice are the levers; failing means game over for the whole crew.
- **R.E.P.O. (레포)**: Extraction quotas per point; taking more valuables pays more but raises risk of losing them or meeting monsters.

**같이 쓰면 좋은 패턴:** [proximity-voice-as-mechanic](fellowship.md#proximity-voice-as-mechanic), [footage-as-loot](expression.md#footage-as-loot), [clumsy-body-comedy](sensation.md#clumsy-body-comedy), [extract-or-lose-it](challenge.md#extract-or-lose-it)

---

## route-choice-map
**Route choice map** · 경로 선택 지도 — 기본기 · 재미: challenge, expression, discovery · 제작 비용: 보통  
패널 점수: 제작 4 · 심리 4 · 이식 3 · 시장 4 (5점 만점)
A branching map where node types are visible so players plan risk vs. reward routes; abilities earned across runs can open new branches.

**왜 다른 게임에도 통하나:** Visible branching routes add planning to any run-based or campaign structure.

**적용법**
- Show node types (fight, elite, shop, rest, event) ahead of time.
- Make high-risk nodes give unique rewards that change a run.
- Let players see several nodes ahead to plan.
- Design branch exits that visibly require an ability.
- Include safe and risky paths to the same destination.

**함정**
- If one route is always optimal, the map is a formality.
- Too many node types confuse new players.

**잘 맞는 카테고리:** 로그라이트·런 기반, 전략·전술·디펜스

**실제 게임 사례**
- **Against the Storm (어게인스트 더 스톰)**: Meta layer - a world map campaign (Blightstorm cycle) with biome modifiers, permanent upgrades bought between runs, and Prestige difficulty levels.
- **Dead Cells (데드 셀)**: Runes, each requiring the previous one, grant new traversal (vine, teleport, ram, spider) and open alternate biome branches; progression stays mostly one-directional with branching routes.
- **FTL: Faster Than Light (FTL)**: Rebel fleet advances one step per jump across a sector of about 20 beacons; fuel is consumed per jump.
- **Hades II (하데스 2)**: Two routes branch from the hub, each with four regions and their own bosses and resources; some regions break the two-door formula (Ephyra lets you pick several of ten reward rooms in an open city layout).
- **Hades (하데스)**: Each Olympian god has a themed Boon set (Zeus chain lightning, Poseidon knockback, Aphrodite Weak) that slots into attack, special, cast, dash or call; Duo Boons require prerequisites from two gods; the door shows which god is next so builds can be steered.
- **Slay the Spire (슬레이 더 스파이어)**: Each act shows a full branching map up front with node types (elites marked, rest sites, shops, unknown events); path inspired by FTL.

**같이 쓰면 좋은 패턴:** [death-advances-story](narrative.md#death-advances-story), [visible-assist-options](expression.md#visible-assist-options), [themed-power-sources](expression.md#themed-power-sources), [advancing-doom-front](challenge.md#advancing-doom-front)

> 패널 토론: Merged ability-gated run routes here because they deliver the same mechanic and feeling.

---

## sacrifice-economy
**Sacrifice economy** · 희생으로 내는 비용 — 시그니처 훅 · 재미: challenge, expression · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 3 · 이식 4 · 시장 2 (5점 만점)
Powerful cards or units are paid for by sacrificing your own creatures on the board, often cheap fodder. Every play destroys something to create something stronger.

**왜 다른 게임에도 통하나:** Sacrifice costs add a memorable resource twist to any card or summoning game.

**적용법**
- Make strong pieces cost sacrifices instead of mana.
- Provide cheap fodder units.
- Add effects that trigger on being sacrificed.
- Show sacrifice prompts tactilely.

**함정**
- Fodder supply balance is delicate.
- Can feel grim if theme does not fit.

**잘 맞는 카테고리:** 서사·미스터리·퍼즐

**실제 게임 사례**
- **Inscryption (인스크립션)**: Sacrifice economy; blood costs are paid by killing your own creatures on the board (squirrels as free fodder); combat is a tug-of-war scale where 5 net damage wins.

**같이 쓰면 좋은 패턴:** [tug-of-war-health](challenge.md#tug-of-war-health), [escape-room-meta-progression](discovery.md#escape-room-meta-progression), [legacy-from-past-runs](expression.md#legacy-from-past-runs), [skills-as-inner-voices](narrative.md#skills-as-inner-voices)

> 패널 토론: Market scored it 2 against producer's 4, market wanted to drop it; kept as signature because it is a memorable hook a small team can build at small scale.

---

## sanity-as-resource
**Sanity as a resource with its own monsters** · 정신력 자원 — 시그니처 훅 · 재미: challenge, sensation · 제작 비용: 보통  
패널 점수: 제작 3 · 심리 3 · 이식 4 · 시장 3 (5점 만점)
A mental-state meter that, when low, visibly distorts the world and spawns creatures that can hurt you. For example, in Don't Starve Together: three always-visible meters (health, hunger, sanity) that drain at different rates and interact - eating raw monster meat feeds you but hurts sanity.

**왜 다른 게임에도 통하나:** Turns an abstract stat into felt atmosphere and a new risk axis.

**적용법**
- Drain sanity via darkness, monsters, bad food; restore via rest, flowers, cooking.
- Escalate visual/audio distortion at thresholds before real danger appears.
- Make some rewards only reachable at low sanity for risk/reward.

**함정**
- Visual effects can annoy or cause discomfort; add accessibility options.
- Low-sanity mechanics that are too punishing make players avoid the content entirely.

**잘 맞는 카테고리:** 협동·파티·소셜, 생존·샌드박스·자동화

**실제 게임 사례**
- **Don't Starve Together (돈 스타브 투게더)**: Three always-visible meters (health, hunger, sanity) that drain at different rates and interact - eating raw monster meat feeds you but hurts sanity; darkness damages instantly; cooking recipes in a Crock Pot restore multiple meters.
- **Phasmophobia (파스모포비아)**: Sanity starts at 100% and drains in darkness and during ghost events; low sanity enables hunts where doors lock, lights flicker and electronics fail.

**같이 쓰면 좋은 패턴:** [friend-squad-roles](fellowship.md#friend-squad-roles), [noise-attracts-threat](challenge.md#noise-attracts-threat), [mystery-consumable-gamble](discovery.md#mystery-consumable-gamble), [interlocking-survival-meters](challenge.md#interlocking-survival-meters)

---

## sawtooth-difficulty-pacing
**Sawtooth difficulty and scheduled luck** · 톱니형 난이도와 행운 배치 — 기본기 · 재미: challenge, submission · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 2 · 시장 4 (5점 만점)
Difficulty rises in waves rather than a straight line: a hard level is usually followed by an easy one, hard levels are labelled in advance, and generators can read the player's recent play to create waves of tension and relief.

**왜 다른 게임에도 통하나:** Tension needs release; sawtooth pacing sustains long campaigns in any level-based game.

**적용법**
- Plan difficulty per level as a wave, not a line.
- Place bonus or relaxed levels after spikes (e.g. every ~10 levels).
- Use live data to keep the waves where intended.
- Define target pacing curves (tight, relief) and bias generation toward them.
- Mark spikes visually before the attempt.

**함정**
- Predictable patterns can be gamed (save boosters for known hard levels), which is mostly fine.
- Easy levels that are too easy feel like filler.
- Ethics: Avoid tuning hard spikes purely to sell boosters; that reads as predatory.
- Ethics: Never correlate rescue with spending; disclose if asked.
- Ethics: Bias toward help, never toward engineered loss, and never tie it to monetised moments.

**잘 맞는 카테고리:** 모바일 RPG·방치형·수집형, 모바일 캐주얼·경쟁, 코지·생활·직업 시뮬

**실제 게임 사례**
- **Archero (궁수의 전설)**: Chapter structure of about 50 rooms with scripted luck moments — angel after normal rooms, healing chest before the boss, devil offer for taking no boss damage, a wheel if you were hit (about 5 skill moments and 4 luck moments per chapter).
- **Block Blast! (블록 블라스트)**: The piece generator is governed by rules that adjust pacing and difficulty according to recent actions and board state, tested with an in-house AI player and thousands of A/B experiments.
- **Candy Crush Saga (캔디 크러쉬 사가)**: A "complexity staircase" introduces blockers in order of difficulty; new levels mix one recent blocker with long-established ones, and a hard level is usually followed by an easier one.
- **Cult of the Lamb (컬트 오브 더 램)**: Run randomness is intentionally not tightly balanced; hidden help gives struggling players more hearts at low health.
- **Royal Match (로얄 매치)**: Near-miss level tuning. Most failed levels end needing one or two more moves; levels are labelled Hard and Super Hard so the player knows a spike is coming. An end-of-round offer sells +5 moves for coins (about $2 for the first continue, then sharply rising).

**같이 쓰면 좋은 패턴:** [streak-at-risk](challenge.md#streak-at-risk), [move-or-shoot-tension](challenge.md#move-or-shoot-tension), [one-more-run](submission.md#one-more-run), [juicy-core-verb](sensation.md#juicy-core-verb)

> 패널 토론: All four reviewers merged labelled spikes here; invisible dynamic difficulty joined too, with the market warning about rescue tied to spending.

---

## scarce-connectors
**Scarce connectors** · 부족한 연결 수단 — 장르 특화 · 재미: challenge · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 3 · 시장 3 (5점 만점)
The player has only a few lines, trains or tunnels to connect a growing network, so where to spend each connector is the key decision. Scarcity forces redesign as demand grows.

**왜 다른 게임에도 통하나:** Scarce links create planning tension in any network or logistics game.

**적용법**
- Limit connector supply to a few units.
- Grow demand steadily.
- Add connectors occasionally as rewards.
- Let players freely re-place existing connectors.

**함정**
- Too scarce and failure feels inevitable.
- Too generous removes tension.

**잘 맞는 카테고리:** 전략·전술·디펜스

**실제 게임 사례**
- **Mini Metro (미니 메트로)**: Limited line, train and tunnel supply; stations hold about six passengers before an overcrowding timer starts; game over when the timer completes.

**같이 쓰면 좋은 패턴:** [advancing-doom-front](challenge.md#advancing-doom-front), [distinctive-constrained-art-style](sensation.md#distinctive-constrained-art-style), [free-revision](expression.md#free-revision), [pick-one-of-few](expression.md#pick-one-of-few)

---

## self-revealing-bottlenecks
**Self-revealing bottlenecks** · 스스로 드러나는 병목 — 장르 특화 · 재미: challenge · 제작 비용: 보통  
패널 점수: 제작 3 · 심리 5 · 이식 3 · 시장 3 (5점 만점)
Systems with hard throughput limits visibly back up, so fixing one bottleneck reveals the next and the player always knows the next problem. For example, in Factorio: every product requires a chain of intermediate products with fixed recipe ratios and crafting times.

**왜 다른 게임에도 통하나:** A perpetual and self-generating goal stream is valuable in any management game.

**적용법**
- Make flows visible (items on belts, queues, idle machines).
- Give hard caps per connection so scale forces redesign.
- Provide stats panels for diagnosis.

**함정**
- Opaque numbers turn puzzles into spreadsheet work.
- Endless bottleneck chasing can feel like work without milestones.

**잘 맞는 카테고리:** 생존·샌드박스·자동화

**실제 게임 사례**
- **Factorio (팩토리오)**: Every product requires a chain of intermediate products with fixed recipe ratios and crafting times; belts have hard throughput caps (15/30/45 items per second), so growth exposes bottlenecks that must be diagnosed and redesigned.
- **Satisfactory (새티스팩토리)**: Production chains with per-minute rates, overclocking with power shards, and fluids/power networks; milestones gate new machines.

**같이 쓰면 좋은 패턴:** [shareable-creations](expression.md#shareable-creations), [growth-generates-threat](challenge.md#growth-generates-threat), [escalating-scale-reveal](discovery.md#escalating-scale-reveal), [easy-surface-deep-optimisation](expression.md#easy-surface-deep-optimisation)

---

## shared-resource-clock
**Shared resource clock** · 같은 속도로 차는 자원 — 장르 특화 · 재미: challenge · 제작 비용: 보통  
패널 점수: 제작 4 · 심리 4 · 이식 3 · 시장 3 (5점 만점)
Both sides regenerate the same resource at the same rate, so advantage comes only from efficient trades. For example, in Clash Royale: elixir economy. Both players regenerate the same elixir.

**왜 다른 게임에도 통하나:** Makes skill legible and fair in any real-time competitive game.

**적용법**
- Use a single visible regenerating resource with a cap.
- Give every action a cost and clear counters.
- Accelerate regen in a final phase for a climax.

**함정**
- Few viable cost curves can collapse the meta into a few decks.
- New players may not understand resource trading and lose to cheap counters.

**잘 맞는 카테고리:** 모바일 캐주얼·경쟁

**실제 게임 사례**
- **Clash Royale (클래시 로얄)**: Elixir economy. Both players regenerate the same elixir; every card has a cost, so a cheap card that neutralises an expensive one creates an "elixir advantage" that can be converted into a winning push.

**같이 쓰면 좋은 패턴:** [known-odds-hidden-order](challenge.md#known-odds-hidden-order), [visible-ladder-map](challenge.md#visible-ladder-map), [compressed-match-arc](challenge.md#compressed-match-arc), [pooled-co-op-goal](fellowship.md#pooled-co-op-goal)

---

## single-fixed-defender
**Single fixed defender** · 고정된 단 하나의 방어탑 — 시그니처 훅 · 재미: challenge · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 2 · 이식 4 · 시장 3 (5점 만점)
Remove placement from tower defence - a single tower sits at the centre - and move all strategy into the upgrade economy, cards and modules. The visible result is how many waves the lone tower survives, which becomes the score.

**왜 다른 게임에도 통하나:** Subtracting a genre's spatial layer can reveal a simpler, more readable core.

**적용법**
- Fix the hero/tower position.
- Express all choices as upgrades, perks and loadouts.
- Make the wave count the single score.

**함정**
- Feels like watching if upgrades lack visible impact.
- Strategy hidden in menus can feel abstract without visible change on the field.

**잘 맞는 카테고리:** 방치·증분·데스크톱

**같이 쓰면 좋은 패턴:** [prestige-reset](discovery.md#prestige-reset), [slot-budget-loadout](expression.md#slot-budget-loadout), [single-number-to-beat](challenge.md#single-number-to-beat), [offline-progress-return-gift](submission.md#offline-progress-return-gift)

> 패널 토론: Psychology scored it 2 against producer's 5; kept as signature because it is a memorable hook a small team can build at small scale.

---

## single-number-to-beat
**A number to beat** · 깨야 할 숫자 하나 — 기본기 · 재미: challenge, fellowship · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 3 · 이식 2 · 시장 4 (5점 만점)
The game reduces to one target shown on every game-over screen: a personal best, tiered medals with a hidden developer-record medal, or a friend's score placed right where the player decides to continue. Small brackets of similar players keep the target reachable.

**왜 다른 게임에도 통하나:** A single, legible best score is the simplest retention goal for casual and arcade games.

**적용법**
- Pick one number that captures overall skill or progress.
- Show the best and the current run side by side at game over.
- Celebrate a new best loudly.
- Run on a fixed weekly calendar.
- Set Bronze to Gold times reachable by most, an Ace for experts.
- Keep the number climbing via permanent upgrades if it is idle.

**함정**
- One number may hide progress players made elsewhere.
- Plateaus kill motivation without intermediate goals.
- Ethics: Brackets that reward spenders need care; separate free brackets where possible.

**잘 맞는 카테고리:** 모바일 캐주얼·경쟁, 방치·증분·데스크톱, 모바일 RPG·방치형·수집형, 액션·메트로배니아·플랫포머

**실제 게임 사례**
- **AFK Journey (AFK: 새로운 여정)**: Fresh-server placement, daily ranked activities, ranker showcases and limited cosmetics, guild halls showing offline members.
- **Block Blast! (블록 블라스트)**: Sessions of a few minutes, instant restart, a single best-score number, and familiar Tetris-like shapes.
- **Candy Crush Saga (캔디 크러쉬 사가)**: A linear saga map with episodes and themed lands, showing the path ahead and friends' avatars at their current level.
- **Cuphead (컵헤드)**: Two weapon slots and one charm slot bought with coins from run-and-gun stages; simple, regular and expert difficulty per boss; letter grades up to S (and P for pacifist run-and-gun stages).
- **Hotline Miami (핫라인 마이애미)**: Before each chapter you pick an animal mask with a single perk (e.g., start with a knife, doors kill, faster executions, dogs ignore you); end-of-floor scoring rewards combos, variety and speed and labels your style (e.g., coward, sadist).
- **Legend of Mushroom (버섯커 키우기)**: Event leaderboards with exclusive mounts for top ranks, guild towns, inspect-and-compare panels, guild-vs-guild and a 3-player daily boss.

**같이 쓰면 좋은 패턴:** [instant-restart](challenge.md#instant-restart), [every-roll-pays-something](submission.md#every-roll-pays-something), [single-fixed-defender](challenge.md#single-fixed-defender), [sawtooth-difficulty-pacing](challenge.md#sawtooth-difficulty-pacing)

> 패널 토론: Transfer scored it 2 against producer's 5; kept as core because it is a broadly reusable foundation; merged small-bracket competition, graded targets and beating the developer, friend comparison nudges here because they deliver the same mechanic and feeling.

---

## single-undo-per-encounter
**One-time safety net** · 한 번뿐인 안전망 — 장르 특화 · 재미: challenge · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 3 · 시장 3 (5점 만점)
Each battle or lane offers exactly one rescue (a turn reset, an emergency clear), so a misclick or bad experiment is recoverable once but not twice.

**왜 다른 게임에도 통하나:** A scarce undo balances forgiveness and stakes in any deterministic tactics game.

**적용법**
- Grant one reset per battle or level.
- Restore exact prior state.
- Including randomness.
- Give each lane or zone one automatic emergency clear.
- Show whether the reset is used.
- Optionally reward not using it.

**함정**
- Unlimited undo would remove tension; one may feel stingy for beginners.
- Requires deterministic state.

**잘 맞는 카테고리:** 전략·전술·디펜스

**실제 게임 사례**
- **Into the Breach (인투 더 브리치)**: Battles last a fixed 4-5 turns with a "survive" goal plus optional bonus objectives; one Reset Turn per battle rewinds the current turn.
- **Plants vs. Zombies (식물 대 좀비)**: Each lane has a one-use lawnmower that clears it when a zombie reaches the end; flag waves are announced with a warning.

**같이 쓰면 좋은 패턴:** [protect-the-bystanders](challenge.md#protect-the-bystanders), [displacement-over-damage](challenge.md#displacement-over-damage), [telegraphed-intent](challenge.md#telegraphed-intent), [new-toy-every-level](discovery.md#new-toy-every-level)

> 패널 토론: Merged one-time lane save here because they deliver the same mechanic and feeling.

---

## stealable-income-engine
**Stealable income engine** · 훔쳐 갈 수 있는 수입원 — 시그니처 훅 · 재미: challenge, fellowship · 제작 비용: 보통  
패널 점수: 제작 3 · 심리 3 · 이식 5 · 시장 5 (5점 만점)
The assets that generate a player's income are physically in their base and can be carried away by other players. A button that locks your base for a short time, then must be re-pressed, creating a rhythm of returning home.

**왜 다른 게임에도 통하나:** Loss aversion plus revenge gives any idle game active tension and stories.

**적용법**
- Make each earner a visible object worth stealing, with its value displayed.
- Let thieves carry it slowly back home so owners can chase.
- Give owners a simple timed defence (lock, shield) and recovery.
- Protect newcomers and cap losses so theft stays dramatic, not demoralising.

**함정**
- Young players can be upset by repeated losses; cap losses or add protection for newcomers.
- Paid defences make it pay-to-win quickly.
- Scripts and exploits target theft first.

**잘 맞는 카테고리:** 로블록스

**실제 게임 사례**
- **Steal a Brainrot (스틸 어 브레인롯)**: Any player can enter another's base, pick up a Brainrot and carry it back to their own; the owner can chase, hit and recover it, and each base has a button that raises a temporary shield.
- **Steal An Egg (스틸 언 에그)**: Stealing and theft between players; a theft can thrill one player and frustrate another, and short sessions around 15 minutes.

**같이 쓰면 좋은 패턴:** [three-word-rules](challenge.md#three-word-rules), [random-golden-window](sensation.md#random-golden-window), [movement-as-currency](sensation.md#movement-as-currency), [variant-and-mutation-collection](discovery.md#variant-and-mutation-collection)

---

## streak-at-risk
**Streak at risk** · 잃을 수 있는 연승 보너스 — 장르 특화 · 재미: challenge · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 2 · 이식 3 · 시장 4 (5점 만점)
Consecutive wins build a visible bonus (free power-ups, multipliers) that is lost on a failure or quit. For example, in Royal Match: streak-at-risk systems. Butler's Gift and Win Streak place up to three power-ups on the next board for consecutive wins.

**왜 다른 게임에도 통하나:** Turning isolated attempts into a run with stakes raises tension in any repeated-attempt game.

**적용법**
- Show streak tiers and the next-attempt bonus clearly.
- Preview what will be lost when the player tries to quit after a fail.
- Cap the streak so it doesn't snowball.
- Cap the streak and never pair loss previews with purchase prompts.

**함정**
- Strong loss aversion can feel coercive, especially when paired with paid continues.
- Losing a long streak can make players quit for the day.
- Ethics: Loss-aversion streaks can be manipulative; avoid paid streak saves for minors.

**잘 맞는 카테고리:** 모바일 캐주얼·경쟁

**실제 게임 사례**
- **Royal Match (로얄 매치)**: Streak-at-risk systems. Butler's Gift and Win Streak place up to three power-ups on the next board for consecutive wins; collection events show what you will lose when you quit after a loss.

**같이 쓰면 좋은 패턴:** [easy-surface-deep-optimisation](expression.md#easy-surface-deep-optimisation), [sawtooth-difficulty-pacing](challenge.md#sawtooth-difficulty-pacing), [forgiving-input](challenge.md#forgiving-input), [reactive-dialogue-priority-queue](narrative.md#reactive-dialogue-priority-queue)

---

## streak-reset-tension
**Streak counter with full reset** · 한 번 실수에 0으로 — 시그니처 훅 · 재미: challenge · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 3 · 이식 4 · 시장 3 (5점 만점)
Progress is a visible streak counter (0 to N) and any single mistake resets it to zero. For example, in The Exit 8: one binary decision per loop (go forward or turn back) with an exit counter from 0 to 8.

**왜 다른 게임에도 통하나:** Loss aversion grows with every correct step, producing rising tension with no extra content.

**적용법**
- Show the counter prominently in the world (an exit sign number).
- Keep each step short so a reset costs minutes, not hours.
- Keep N small (around 8).

**함정**
- Long steps or opaque failure reasons make resets rage-inducing.
- Players may feel the reset is arbitrary if the mistake was unclear.

**잘 맞는 카테고리:** 서사·미스터리·퍼즐

**실제 게임 사례**
- **The Exit 8 (8번 출구)**: One binary decision per loop (go forward or turn back) with an exit counter from 0 to 8; any wrong judgement resets to 0.

**같이 쓰면 좋은 패턴:** [learn-the-baseline](challenge.md#learn-the-baseline), [slow-burn-unease](sensation.md#slow-burn-unease), [anomaly-as-hook](discovery.md#anomaly-as-hook), [knowledge-as-progression](discovery.md#knowledge-as-progression)

> 패널 토론: Producer wanted it merged into streak-at-risk; kept because a counter that is the only progress (The Exit 8) is the opposite structure from a bonus streak on top of progress.

---

## telegraphed-intent
**Telegraphed intent** · 적 의도 공개 — 기본기 · 재미: challenge · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 5 · 이식 4 · 시장 3 (5점 만점)
Show what enemies (or the system) will do next, including targets and resolution order, so each turn is a solvable puzzle; a short fixed turn count with bonus objectives keeps it tight.

**왜 다른 게임에도 통하나:** Showing the next threat turns luck into planning in any combat system.

**적용법**
- Display the next action and its magnitude in a compact icon.
- Use the information to create dilemmas (block now vs. attack now).
- Let some intents be hidden or uncertain at higher difficulties for tension.
- Display each enemy's next attack as a tile or arrow overlay with damage numbers.
- Set a fixed turn count per battle.

**함정**
- Full information can make puzzles solvable and dry; keep some randomness in draws or rewards.
- Icons must be learnable; too many symbols become noise.

**잘 맞는 카테고리:** 로그라이트·런 기반, 협동·파티·소셜, 액션·메트로배니아·플랫포머, 전략·전술·디펜스, 모바일 RPG·방치형·수집형, 로블록스

**실제 게임 사례**
- **Bloons TD 6 (블룬스 TD 6)**: Balloon properties require specific counters - camo needs detection, lead needs explosive or sharp-enough damage, purple is immune to magic, MOAB-class blimps need heavy damage; boss Bloons appear every 20 rounds from round 40 in boss events.
- **Buckshot Roulette (벅샷 룰렛)**: The number of live and blank shells is revealed at load (order is hidden); shooting yourself with a blank grants another turn.
- **DOORS (도어즈)**: Each entity has one audio/visual telegraph and one counter (e.g. flickering lights warn of Rush - hide in a closet; Screech - look at it; Eyes - look away; Figure is blind - move quietly).
- **Hollow Knight (할로우 나이트)**: Over 40 bosses with clear wind-up animations and fixed movesets, plus optional harder variants and boss-rush pantheons added in free DLC (Godmaster).
- **Honkai: Star Rail (붕괴: 스타레일)**: Team-wide shared skill point pool (max 5) — basics generate points, skills spend them — and toughness bars with displayed weakness elements that, when broken, delay enemies and trigger break effects.
- **Into the Breach (인투 더 브리치)**: Every Vek attack is telegraphed with its target tile and damage, and attacks resolve in a displayed numbered order; maps are 8x8 so the whole fight fits on one screen.

**같이 쓰면 좋은 패턴:** [counter-property-enemies](challenge.md#counter-property-enemies), [single-undo-per-encounter](challenge.md#single-undo-per-encounter), [protect-the-bystanders](challenge.md#protect-the-bystanders), [incremental-difficulty-ladder](challenge.md#incremental-difficulty-ladder)

> 패널 토론: Merged perfect-information puzzle combat, fixed-turn survival clock here because they deliver the same mechanic and feeling.

---

## three-word-rules
**Sayable in three words** · 세 단어로 말하는 규칙 — 기본기 · 재미: challenge, fellowship · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 3 · 이식 2 · 시장 5 (5점 만점)
Every premise, round or mode can be explained in about three words (run a shop, steal the brainrot, find the anomaly), so strangers can play instantly and the title or thumbnail already carries the pitch.

**왜 다른 게임에도 통하나:** Instant readability is key for party games, streams and casual audiences.

**적용법**
- Write the three-word pitch first; cut any mechanic that does not fit.
- Show the phrase on the round intro screen.
- Test the rules by explaining them to someone in one sentence before building.
- Choose an everyday activity with zero explanation needed.
- Verb plus object naming.
- Pick a job with a built-in comedic failure (shoplifters, mess) and make that failure visible.

**함정**
- Simplicity can mean shallow; rely on variety across rounds.
- Rules that are too simple may lack replay depth.

**잘 맞는 카테고리:** 협동·파티·소셜, 서사·미스터리·퍼즐, 코지·생활·직업 시뮬, 로블록스

**실제 게임 사례**
- **Fall Guys (폴 가이즈)**: Rounds must be simple, replayable and capable of memorable one-in-a-million moments; each mode should be explainable in three words; the target difficulty is when players blame themselves for failing.
- **Papers, Please (페이퍼스, 플리즈)**: Stark Soviet-bloc pixel aesthetic, the "Glory to Arstotzka" framing and deadpan humour amid bleakness.
- **Steal An Egg (스틸 언 에그)**: Stealing and theft between players; a theft can thrill one player and frustrate another, and short sessions around 15 minutes.
- **Supermarket Simulator (슈퍼마켓 시뮬레이터)**: Streamable comedy from customers and shoplifters, plus a later co-op mode for up to 4 players sharing stocking, checkout, deliveries and pricing.
- **The Exit 8 (8번 출구)**: Tiny scope; solo developer, about 6 months planning/prototype and 3 months production, reusing assets like the walking salaryman, cutting costly features.

**같이 쓰면 좋은 패턴:** [stealable-income-engine](challenge.md#stealable-income-engine), [satisfying-visible-cleanup](sensation.md#satisfying-visible-cleanup), [streak-reset-tension](challenge.md#streak-reset-tension), [learn-the-baseline](challenge.md#learn-the-baseline)

> 패널 토론: Psychology and transfer called title-is-the-pitch naming strategy; merged with readable mundane premises because all are the same "instantly sayable" rule.

---

## timer-as-reward-currency
**Timer as reward currency** · 잘하면 늘어나는 시간 — 시그니처 훅 · 재미: challenge · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 3 · 이식 4 · 시장 3 (5점 만점)
The session's remaining length (tiles, turns) is replenished by playing well, so skill buys more time in the calm activity. For example, in Dorfromantik: the tile count is the timer, and quests on certain tiles ask for features of a target size (the windmill wants to border 6 grain fields).

**왜 다른 게임에도 통하나:** Elegant tension without punishment; works for any session-based game.

**적용법**
- Use a finite stack or count as the game timer.
- Award extra stack for completing goals or perfect actions.
- End when it runs out, with a score.

**함정**
- RNG droughts can end good runs early; add a small safety net.
- Players who struggle get shorter sessions.
- Which can feel punishing in a calm game.

**잘 맞는 카테고리:** 코지·생활·직업 시뮬

**실제 게임 사례**
- **Dorfromantik (도르프로만틱)**: The tile count is the timer, and quests on certain tiles ask for features of a target size (the windmill wants to border 6 grain fields); completing them gives more tiles. Perfect placement, with all edges matching, also rewards.

**같이 쓰면 좋은 패턴:** [no-timer-placement-puzzle](challenge.md#no-timer-placement-puzzle), [opt-in-challenge-layers](challenge.md#opt-in-challenge-layers), [shareable-creations](expression.md#shareable-creations), [juicy-core-verb](sensation.md#juicy-core-verb)

---

## toy-economics
**Toy economics** · 장난감 같은 경제 시뮬 — 장르 특화 · 재미: challenge, discovery, fellowship · 제작 비용: 보통  
패널 점수: 제작 3 · 심리 3 · 이식 4 · 시장 3 (5점 만점)
A small but real economic model (fluctuating prices, speculation) sits at the centre, and different prices across players' worlds make visiting and trading worthwhile.

**왜 다른 게임에도 통하나:** A reactive mini-economy adds depth to any shop, tycoon or idle game.

**적용법**
- Model demand as a simple function of price and marketing.
- Let input costs fluctuate visibly on a timer.
- Show sales rate and margin live so changes have immediate feedback.
- Randomise sell prices per save or per server, changing on a schedule.
- Add one speculative instrument (stocks.
- Futures) for risk-takers.

**함정**
- Opaque formulas make prices feel random.
- A single optimal price kills the toy.

**잘 맞는 카테고리:** 코지·생활·직업 시뮬, 방치·증분·데스크톱

**실제 게임 사례**
- **Animal Crossing: New Horizons (모여봐요 동물의 숲)**: Dodo Airlines visits with Dodo codes (up to 8 players online), the Sunday turnip "stalk market" where prices change twice daily and differ per island, and sharing designs or island tours.
- **Supermarket Simulator (슈퍼마켓 시뮬레이터)**: A real-time market where buy prices fluctuate, so players buy when prices dip and set sale prices that balance satisfaction and profit.
- **Universal Paperclips (유니버설 페이퍼클립)**: Phase 1 is a small, real business sim - price elasticity, wire speculation, marketing levels, an investment engine with risk settings, and Strategic Modeling tournaments where the player picks iterated game-theory strategies to earn Yomi.

**같이 쓰면 좋은 패턴:** [satisfying-visible-cleanup](sensation.md#satisfying-visible-cleanup), [daily-cycle-pacing](submission.md#daily-cycle-pacing), [finite-idle-with-ending](narrative.md#finite-idle-with-ending), [escalating-scale-reveal](discovery.md#escalating-scale-reveal)

> 패널 토론: Merged asymmetric prices drive social trade here because they deliver the same mechanic and feeling.

---

## tug-of-war-health
**Tug-of-war health scale** · 줄다리기식 체력 — 시그니처 훅 · 재미: challenge · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 3 · 이식 4 · 시장 1 (5점 만점)
Instead of separate health bars, both sides push a single scale; overkill damage tips it further, and a win comes at a set margin. Every point of damage is both offence and defence.

**왜 다른 게임에도 통하나:** A single shared scale simplifies duels and creates swingy drama in any card or combat game.

**적용법**
- Replace HP bars with one shared scale.
- Carry overkill damage onto the scale.
- Set the win margin (for example 5).
- Visualise the scale physically.

**함정**
- Comebacks can feel impossible at big margins.
- Players used to HP may find it confusing.

**잘 맞는 카테고리:** 서사·미스터리·퍼즐

**실제 게임 사례**
- **Inscryption (인스크립션)**: Sacrifice economy; blood costs are paid by killing your own creatures on the board (squirrels as free fodder); combat is a tug-of-war scale where 5 net damage wins.

**같이 쓰면 좋은 패턴:** [sacrifice-economy](challenge.md#sacrifice-economy), [escape-room-meta-progression](discovery.md#escape-room-meta-progression), [legacy-from-past-runs](expression.md#legacy-from-past-runs), [skills-as-inner-voices](narrative.md#skills-as-inner-voices)

> 패널 토론: Market (1) called it an Inscryption detail; kept because one shared scale rewires every duel decision for one UI element.

---

## visible-ladder-map
**Visible progression ladder map** · 보이는 진행 사다리 지도 — 기본기 · 재미: challenge, submission, fantasy · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 2 · 시장 4 (5점 만점)
Progress is a visible path (saga map, arena ladder, follower count on an in-game social feed) where each step is a small goal and the next one is always in view.

**왜 다른 게임에도 통하나:** A spatial progress map makes long-term goals legible in any level or rank-based game.

**적용법**
- Lay out levels or ranks along one visible path.
- Put a reward or unlock at regular steps.
- Show upcoming themed lands or arenas ahead.
- Map progress to followers or stars.
- Mark the player's position prominently.

**함정**
- A linear road can feel endless without themed breaks.
- Losing rank on a ladder can feel like losing unlocks.

**잘 맞는 카테고리:** 모바일 캐주얼·경쟁, 코지·생활·직업 시뮬

**실제 게임 사례**
- **Candy Crush Saga (캔디 크러쉬 사가)**: A linear saga map with episodes and themed lands, showing the path ahead and friends' avatars at their current level.
- **Clash Royale (클래시 로얄)**: Trophy road with arenas as league tiers, each unlocking new cards and better rewards; wins give chests rather than currency.
- **Dave the Diver (데이브 더 다이버)**: Restaurant progression through Cooksta followers and star rank; recipe upgrades raise dish prices; staff can be hired and trained.

**같이 쓰면 좋은 패턴:** [shared-resource-clock](challenge.md#shared-resource-clock), [known-odds-hidden-order](challenge.md#known-odds-hidden-order), [new-toy-every-level](discovery.md#new-toy-every-level), [small-dense-world](discovery.md#small-dense-world)

> 패널 토론: Merged social feed as progress meter here because they deliver the same mechanic and feeling.
