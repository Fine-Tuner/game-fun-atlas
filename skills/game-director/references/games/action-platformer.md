# 액션·메트로배니아·플랫포머 게임 분석 (10개)

## animal-well
**Animal Well (애니멀 웰)** · 2024 · Shared Memory (Billy Basso); publisher Bigmode · metroidvania, puzzle-platformer, exploration, secrets
**고유 훅:** Multiple games superimposed on one map - a normal metroidvania on top, then an egg hunt, then a bunny/ARG layer so deep that one puzzle required at least 50 players to combine partial solutions.
A combat-free pixel metroidvania where you explore a dark well with toys (frisbee, bubble wand, slinky) whose uses are never explained, and the credits are only the first of several nested layers of secrets.

**첫 5~10분:** You emerge as a small blob from a flower in a dark, beautifully lit room with no text and no stated goal. You cannot attack; animals are threats you avoid. A firecracker scares a creature away, a telephone saves your game, and within minutes a puzzle with a light and switch teaches that the world itself is the tutorial. Curiosity, not instructions, is the drive.

**코어 루프:** Explore interconnected single-screen rooms with careful platforming → Avoid or manipulate animals and ghosts with toys rather than weapons → Find a new tool and experiment to discover its non-obvious uses → Use new uses to reopen earlier rooms and reach hidden areas → Collect eggs and other secrets beyond the main goal → Finish the first layer (about 5-8 hours), then descend into the egg, bunny and community puzzle layers

**재미 요소**
- **[발견] Layered secrets: layer 1 ends with the credits after the main bosses; layer 2 hides dozens of eggs; layer 3 involves hidden bunnies and ARG elements including a puzzle that required combining partial solutions from at least 50 players; layer 4 rewards repeat playthroughs and speedrunning. Basso describes it as multiple games superimposed on each other.**  
  Each layer reframes the familiar map as unexplored, so finishing is not ending; the realisation that the game is deeper than you thought produces an intense curiosity gap and a sense of belonging to an in-group of discoverers.  
  패턴: [엔딩 뒤에도 커지는 게임](../patterns/discovery.md#the-game-keeps-getting-bigger)
- **[발견] Tools are toys (frisbee you can ride, bubble wand that makes platforms, slinky, yo-yo, firecrackers, matches that banish ghosts) with several unexplained, emergent uses rather than single-purpose lock-and-key abilities.**  
  Because the game never tells you everything a tool can do, finding a second use feels like your own invention - an aha moment that a key-and-door ability cannot deliver - and it rewards experimentation across the whole map.  
  패턴: [숨은 조합 발견](../patterns/discovery.md#hidden-combo-discovery)
- **[교류] The deepest secrets cannot realistically be solved alone; players across the world must pool clues, and the publisher Bigmode's community amplified the hunt.**  
  Shared mystery turns a single-player game into a community event, generating discussion threads and videos that market the game; contributing a clue confers status.
- **[감각] A custom C++ engine renders tiny pixel art with dynamic lighting, fluid simulation, reflections and particles; animals are expressive and often unsettling (a giant chasing dog, a ghost cat).**  
  The atmosphere makes a small, combat-free world feel dangerous and mysterious, so avoidance and chase sequences create tension without combat systems.  
  패턴: [싸울 수 없어서 무섭다](../patterns/challenge.md#no-combat-keeps-fear)
- **[도전] Each room is built around a few things to teach the player, and Basso cut at least 500 encounters to keep 256; puzzles rely on physics and creature behaviour rather than combat.**  
  Dense curation means nearly every room has a reason to exist, which trains players to believe every odd detail is meaningful - fuel for secret hunting.  
  패턴: [작지만 촘촘한 세계](../patterns/discovery.md#small-dense-world)

**수익 모델:** Premium at about US$25, no microtransactions; publisher Bigmode's YouTube-driven audience provided launch reach.

**따라 하면 안 되는 점**
- Backtracking after death can be laborious, and platforming is not very challenging.
- The map is hard to use and annotate (PC Gamer).
- The last section of the first layer felt stale to some (Game Informer); music is sparse.
- The deepest secrets require external community effort, which excludes solo players.

**교훈**
- Hide a second and third game under the first; the moment players realise the credits are not the end creates huge word of mouth.
- Give tools multiple undocumented uses; self-discovered uses feel like inventions.
- Design a few secrets that need many players - it turns a single-player game into a community event.
- Cut ruthlessly so every room earns its place and players trust that details matter.

<sub>근거 4건 확인됨 · status: draft</sub>

---

## celeste
**Celeste (셀레스트)** · 2018 · Maddy Makes Games (Maddy Thorson, Noel Berry) · precision-platformer, action-platformer, narrative
**고유 훅:** Difficulty and kindness at once - the screens are extremely demanding, but dozens of hidden grace mechanics fudge every timing in the player's favor, death costs about a second, and an Assist Mode lets anyone reach the summit without judgment.
A brutally hard single-screen precision platformer that feels kind - a tiny moveset (jump, climb, one 8-way air dash), invisible input forgiveness, instant respawn and a story about anxiety make hundreds of deaths feel like progress.

**첫 5~10분:** Within a minute you have every core verb - jump, wall-climb, and an air dash that refills on landing - and the hair color shows whether your dash is available. The first screens teach by doing with no text; death is instant and you reappear at the screen's start in about a second. A chase by a dark reflection of Madeline and a mountain-climbing goal set the emotional stakes by the end of chapter 1.

**코어 루프:** Read a single-screen room and plan a line through it → Attempt it with jump, climb (limited stamina) and one 8-direction air dash that refills on landing or green crystals → Die and respawn at the screen start in about a second, keeping the lesson → Clear the screen; the next screen introduces or twists one mechanic → Optionally detour for a strawberry or the hidden cassette tape → Finish the chapter's story beat; unlock B-side and later C-side remixes → Return for golden strawberries (whole chapter without dying), Farewell DLC and speedruns

**재미 요소**
- **[도전] Hidden forgiveness systems: coyote time (jump still allowed briefly after leaving a ledge), jump buffering (a press shortly before landing triggers on the landing frame), halved gravity at the jump peak, jump and dash corner correction, a wall-jump window 2 pixels from the wall (about 5 for the super wall-jump), and stamina refunds.**  
  Players attribute success to their own skill while the game silently widens every timing window, so near-misses become successes and failures feel like your fault rather than the controls'. Thorson describes this as fudging everything a tiny bit in the player's favor - a major reason the game feels kind despite its difficulty.  
  패턴: [너그러운 입력 판정](../patterns/challenge.md#forgiving-input)
- **[도전] Death restarts only the current screen, respawning the player in about one second with no lives, no lost collectibles on screen restart, and a death counter that loading screens frame as something to be proud of.**  
  Near-zero cost of failure turns death into an experiment; players attempt risky lines because trying costs nothing, and the reframed death count recasts failure as evidence of persistence.  
  패턴: [즉시 재시작](../patterns/challenge.md#instant-restart)
- **[표현] Layered optional difficulty: strawberries hidden behind harder detours (worth nothing but bragging rights), cassette tapes unlocking B-sides, C-sides after all B-sides, golden strawberries for deathless chapters, and Assist Mode (game speed down to 50%, infinite stamina, infinite dashes, invincibility).**  
  Each player self-selects their challenge level without a global difficulty menu, so the main path stays tuned while experts and newcomers both find their edge. Naming it Assist rather than Cheat removed the shame; Thorson says the team valued empowering players even though it breaks the intended design.  
  패턴: [선택형 고난도 층](../patterns/challenge.md#opt-in-challenge-layers), [눈치 주지 않는 도움 옵션](../patterns/expression.md#visible-assist-options)
- **[감각] The dash has strong feedback - a freeze frame, screen shake, hair color change from red to blue when the dash is spent, particle trail - and an 8-way digital input that is crisp and predictable.**  
  Clear state readouts (hair color) let the player know their resources without UI, and the punchy dash makes the single most important verb feel powerful every time, which sustains hundreds of retries.  
  패턴: [세계 안에 녹인 최소 UI](../patterns/sensation.md#diegetic-minimal-ui), [손맛 나는 핵심 동작과 피드백](../patterns/sensation.md#juicy-core-verb)
- **[서사] The climb of Celeste Mountain is a metaphor for anxiety and depression; Madeline's dark reflection becomes a chase sequence, then a boss, then an ally, and the mechanics change with the story (e.g., a chapter where you must calm down to float).**  
  Mechanical struggle mirrors emotional struggle, so the player's own perseverance becomes part of the story; reaching the summit feels like a personal victory with meaning beyond skill.  
  패턴: [규칙으로 감정 전하기](../patterns/narrative.md#mechanics-as-metaphor)
- **[도전] Each chapter introduces one new environmental mechanic (moving blocks, wind, bubbles, feathers, core heat/cold) and develops it across its screens, escalating to a combined finale.**  
  Teach, test, twist, combine gives a steady learning curve where the player always has one new idea to master, keeping novelty high without expanding the core moveset.  
  패턴: [단계형 난이도 사다리](../patterns/challenge.md#incremental-difficulty-ladder)

**수익 모델:** Premium at about US$20; the Farewell chapter was a free update in 2019.

**따라 하면 안 되는 점**
- Late-game content (C-sides, Farewell) is extremely hard and can feel like a different game to casual players who came for the story.
- Some players find the celebrated death counter at odds with the game's otherwise gentle tone.
- Narrative beats can feel heavy-handed to some; the platforming-first audience sometimes skips dialogue.

**교훈**
- Fudge timing windows in the player's favor invisibly; players will credit their own skill.
- Make failure nearly free (one-second respawn) and players will attempt harder, more creative actions.
- Put challenge in optional layers (collectibles, remixed levels) so the main path can stay tuned for the median player.
- Offer accessibility options without shame by naming and framing them carefully.
- Show resource state on the character (hair color) instead of HUD so attention stays on the action.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## cuphead
**Cuphead (컵헤드)** · 2017 · Studio MDHR · run-and-gun, boss-rush, action-platformer
**고유 훅:** Every frame is hand-drawn and watercolor-backed in authentic 1930s Fleischer-style animation with a live big-band score, so a hard boss fight doubles as a cartoon you unlock by beating it.
A boss-rush run-and-gun drawn like a 1930s rubber-hose cartoon, where each boss is a multi-phase animated spectacle you learn by dying, with a parry that turns danger into super meter.

**첫 5~10분:** A storybook intro explains the devil's bargain, a short tutorial teaches jump, dash, shoot and the pink-object parry, and within minutes you are on an overworld map choosing the first bosses (a potato-onion-carrot trio, a frog duo). The first death shows a progress line telling you how close you were - and the art alone makes you want to see the next phase.

**코어 루프:** Pick a boss or run-and-gun stage from an overworld map → Fight through 3-4 animated phases with 3 hit points, shooting, dashing and parrying pink objects → Die and see a progress bar showing how far into the fight you got, then retry instantly → Win, get a letter grade (time, HP left, parries, super use, difficulty) and collect the boss's soul contract → Spend coins from run-and-gun stages on weapons and charms to change your loadout → Clear each isle's bosses to unlock the next; return for Expert mode and S/P ranks

**재미 요소**
- **[감각] Fully hand-drawn 1930s rubber-hose animation for every boss and attack, watercolor backgrounds, film grain filter and a 51-track live big-band jazz score; bosses transform between phases into new animated characters.**  
  Each new phase is a reveal, so the desire to see what comes next pulls players through repeated deaths; the authentic style is novel enough that it sold the game from a single trailer and makes clips shareable.  
  패턴: [원형 결계 보스 구간](../patterns/challenge.md#arena-lock-boss-beat), [제약에서 나온 독특한 화풍](../patterns/sensation.md#distinctive-constrained-art-style)
- **[도전] No boss health bar. On death a progress line with phase markers shows how far you got; the developers said health bars felt wrong for the cartoon look and would push players to watch a DPS meter instead of attack cues.**  
  Hiding the bar keeps eyes on the boss's tells (readability), while the post-death progress line converts every loss into measurable progress ('I got 80% this time'), which is a powerful one-more-try motivator.  
  패턴: [한 판 더 (게임 오버 훅)](../patterns/submission.md#one-more-run), [세계 안에 녹인 최소 UI](../patterns/sensation.md#diegetic-minimal-ui)
- **[도전] Pink objects (projectiles, enemies) can be parried by jumping and pressing jump again on them; each parry fills a super meter (5 cards), spent for EX shots or a full-meter Super Art.**  
  Parry converts the most dangerous moment into a reward, adding a risk-reward layer that experts can chase for grades and that turns defense into offense.  
  패턴: [두 방향으로 당기는 자원](../patterns/challenge.md#offense-funds-healing)
- **[도전] Bosses use pattern pools with some randomness per phase, a small arena, 3 HP, and phases designed so the final phase is not the longest or hardest - difficulty rises by shrinking space rather than adding attacks.**  
  Short fights (often 1-3 minutes) make retries cheap; learnable patterns build a sense of mastery, and the slight randomness prevents pure rote memorisation.  
  패턴: [즉시 재시작](../patterns/challenge.md#instant-restart), [원형 결계 보스 구간](../patterns/challenge.md#arena-lock-boss-beat)
- **[표현] Two weapon slots and one charm slot bought with coins from run-and-gun stages; simple, regular and expert difficulty per boss; letter grades up to S (and P for pacifist run-and-gun stages).**  
  Loadout swaps give stuck players a lever to change the matchup, and the grade system gives experts a reason to replay mastered bosses.  
  패턴: [슬롯 예산 로드아웃](../patterns/expression.md#slot-budget-loadout), [깨야 할 숫자 하나](../patterns/challenge.md#single-number-to-beat)
- **[교류] Two-player local co-op (Cuphead and Mugman), where a downed partner can be revived by parrying their ghost.**  
  Shared suffering and revives create memorable couch moments; parry-to-revive reuses the core skill for a social act.  
  패턴: [구조가 곧 메커니즘](../patterns/fellowship.md#rescue-is-a-mechanic)

**수익 모델:** Premium at about US$20, with one paid DLC expansion.

**따라 하면 안 되는 점**
- The final bosses were seen by some critics as going too far in difficulty.
- Run-and-gun stages were considered less inventive than the bosses; 8-direction aiming felt clunky to some.
- Simple mode does not let you progress past each isle's end, which critics and players saw as judgmental (cited by the Celeste team as something to avoid).
- GameSpot felt the game failed to show progress or player capability.

**교훈**
- Spectacle can be the reward for difficulty - each phase transition is a reveal worth dying for.
- If you hide a boss health bar, give a post-death progress meter so losses still feel like progress.
- A parry that converts danger into resource rewards bold play over safe play.
- Keep fights short so a death costs a minute, not ten.
- A difficulty mode that gates content signals judgment; avoid it if accessibility is a goal.

<sub>근거 7건 확인됨 · status: draft</sub>

---

## getting-over-it
**Getting Over It with Bennett Foddy (항아리 게임)** · 2017 · Bennett Foddy · rage-game, physics-climber, foddian
**고유 훅:** Progress is physical altitude that can be lost in seconds - no saves, no checkpoints, one continuous mountain - and the designer himself talks you through the despair, turning loss into the subject of the game.
A man in a cauldron climbs a mountain using only a sledgehammer moved by the mouse, with no checkpoints - one slip can drop you back to the start - while the designer narrates philosophy about failure and perseverance.

**첫 5~10분:** You are given a hammer controlled by mouse position with physics-driven leverage and nothing else; it takes minutes just to climb the first rock. Foddy's calm voice begins musing about the game's origin. The first notable fall - often from the tree or the paddle - drops you back near the start, and the narrator responds with a quote about disappointment. You either quit or become obsessed.

**코어 루프:** Push, hook and vault with a mouse-driven hammer using physics leverage → Gain altitude through a hand-built obstacle course of junk (furniture, pipes, a slide, a snake) → Fall, sometimes losing minutes or hours of progress in a single slip → Hear the narrator respond with a quote or reflection on failure → Climb back faster because your skill has improved, reaching the next obstacle → Summit after hours (first time) or minutes (once mastered); speedrun for the community

**재미 요소**
- **[도전] No checkpoints in a single continuous mountain; falling sends you down whatever ground you have covered and you resume from where you land. Foddy says this is emotionally different from a restart.**  
  Accumulated altitude feels like a possession, so loss aversion makes every move high-stakes; Foddy argues the possibility of loss raises stakes and changes how people play. Climbing back faster after a fall gives undeniable proof of personal improvement.  
  패턴: [잃을 수 있는 위치 진행](../patterns/challenge.md#losable-physical-progress)
- **[도전] The only control is a hammer whose head follows the mouse cursor relative to the cauldron, with physics leverage; controllers are supported but harder.**  
  An unfamiliar input with a steep but fair learning curve makes early competence feel earned; the skill is fully deterministic, so mastery is visible (speedruns in under two minutes) and failure is unambiguously the player's.  
  패턴: [잃을 수 있는 위치 진행](../patterns/challenge.md#losable-physical-progress)
- **[서사] Foddy narrates the climb himself - about game design, disposable culture and the game's inspiration (Jazzuo's Sexy Hiking) - and plays quotes on failure and perseverance after big falls. He rewrote a more sarcastic first draft to be mostly encouraging with a slight wink of goading.**  
  A human voice turns solitary frustration into a shared, almost therapeutic experience; the encouraging tone keeps players going while a hint of teasing keeps it from feeling patronising.  
  패턴: [상황에 반응하는 대사와 표정](../patterns/narrative.md#reactive-dialogue-priority-queue)
- **[교류] Falls are spectacular and legible to viewers; the summit grants access to a chat room of other finishers (offered only if not recording).**  
  Watching someone lose an hour in two seconds is shared drama for audiences; the finishers' chat room is an exclusive social reward that confers real status.  
  패턴: [한눈에 읽히는 장면](../patterns/fellowship.md#instantly-readable-clip), [선택형 고난도 층](../patterns/challenge.md#opt-in-challenge-layers)

**수익 모델:** Premium at about US$8; growth driven by streamers and viral clips rather than marketing.

**따라 하면 안 되는 점**
- Intentionally hostile design means many players quit after the first big fall; it is not for most audiences.
- Some players read certain narration lines (e.g., after a long fall) as mocking rather than consoling.
- Short content for players who master it; value depends on enjoying the struggle.
- Imitators often copy the punishment without the hand-crafted obstacles and narration, producing hollow rage bait.

**교훈**
- Progress that can be physically lost creates extreme stakes and unforgettable moments; it only works when the controls are deterministic.
- Give frustration a voice - a human narrator or companion can make failure feel meaningful.
- Design for spectators - spectacular, legible failure makes your game a content generator.
- A status reward only finishers can access (secret room, chat, title) is powerful when the climb is hard.

<sub>근거 4건 확인됨 · status: draft</sub>

---

## hollow-knight
**Hollow Knight (할로우 나이트)** · 2017 · Team Cherry · metroidvania, action-platformer, soulslike, exploration
**고유 훅:** Navigation is a resource you must earn inside the world (find Cornifer to buy an incomplete map, buy a quill to draw on it, and the map only updates when you rest at a bench), so orientation itself becomes a discovery reward.
A hand-drawn metroidvania that makes getting lost the content - you buy partial maps from a cartographer you must first find, heal by spending the same resource you earn by hitting, and drop your money where you die.

**첫 5~10분:** You drop into a nearly silent ruined town with no tutorial text beyond a few signposts, descend a well into the Forgotten Crossroads with no map, learn the nail pogo off spikes and the Focus heal under pressure, and within ~20 minutes hit the False Knight, a large telegraphed boss that teaches read-then-punish. The hook is the feeling that the world is vast, unexplained and not designed around you.

**코어 루프:** Fight small bugs with a short-range nail swing that also fills the Soul meter → Spend Soul to Focus-heal (hold, ~1 second, vulnerable) or cast spells - the same resource for offense and survival → Push into unmapped rooms, read chalk bench signs and Cornifer's humming to orient yourself → Rest at a bench to save, swap charms in limited notches and have new exploration drawn onto your map → Beat a boss or find a movement ability that reopens earlier dead ends → Die, lose all Geo to a Shade at the death spot, and run back to reclaim it → Over 30-60 hours, fill the map, unlock fast travel, and pursue optional bosses, multiple endings and the free DLC challenges

**재미 요소**
- **[발견] No map on entering a new area. Cornifer the cartographer sits somewhere in each region and sells a rough fog-of-war map; the quill (bought in Dirtmouth) lets you fill it in, and new exploration is only committed to the map when you sit at a bench. The compass charm, which shows your own position, costs a charm notch.**  
  Orientation becomes a scarce good, so the moment you find Cornifer (by following his humming or his paper trail) is a genuine relief spike. Because the map is partial and updated only at rest, players carry a mental model of the space, which makes the world feel real and makes every shortcut back to a known bench a small eureka.
- **[도전] Soul is earned only by landing nail hits and spent either to Focus-heal one mask (33 Soul, a stationary ~1 second channel) or to cast spells. Healing mid-fight must be squeezed into a boss's recovery window.**  
  Tying healing to aggression flips the usual defensive instinct; you must hit to survive, and every heal is a risk-reward bet against the boss's pattern. Fights become a rhythm of earn, find the gap, cash in, which feels like mastery when it works and clearly your fault when it fails.  
  패턴: [두 방향으로 당기는 자원](../patterns/challenge.md#offense-funds-healing)
- **[도전] On death you lose all Geo and a Shade of yourself appears where you died; beating it returns the Geo. Dying again before reclaiming it deletes that Geo forever.**  
  Loss aversion turns a run-back into a tense second attempt with something concrete at stake, and recovering the Shade is a mini-victory. Map progress and abilities are never lost, so the punishment stings without erasing hours.  
  패턴: [들고 돌아와야 내 것](../patterns/challenge.md#extract-or-lose-it)
- **[표현] Charms equip into a limited number of notches (starting at 3, expandable to 11); each charm costs 1-5 notches and can be overcharmed at the cost of taking double damage. Charms change heal speed, spell damage, nail range, summons, and more.**  
  A tight budget forces trade-offs, so a loadout reads as a personal answer to a specific boss or area. Returning to a wall with a new charm set gives a fresh angle on the same problem without grinding stats.  
  패턴: [슬롯 예산 로드아웃](../patterns/expression.md#slot-budget-loadout)
- **[서사] Lore is delivered through sparse NPC dialogue, ruined architecture, lore tablets and dream-nail whispers read from enemies; nothing is explained up front.**  
  The curiosity gap pulls players forward and spills into community theorising; piecing together Hallownest's fall feels like detective work rather than being told.  
  패턴: [사물과 장소에 담긴 이야기](../patterns/narrative.md#environmental-lore-fragments)
- **[도전] Over 40 bosses with clear wind-up animations and fixed movesets, plus optional harder variants and boss-rush pantheons added in free DLC (Godmaster).**  
  Readable patterns make each death a lesson, so the retry loop feels like learning a song; the optional tiers let experts keep climbing without blocking ordinary players.  
  패턴: [적 의도 공개](../patterns/challenge.md#telegraphed-intent), [단계형 난이도 사다리](../patterns/challenge.md#incremental-difficulty-ladder), [선택형 고난도 층](../patterns/challenge.md#opt-in-challenge-layers)

**수익 모델:** Premium at about US$15 with four free content updates; the free DLC cadence kept word of mouth alive for years.

**따라 하면 안 되는 점**
- Difficulty and run-backs to bosses frustrate some players; Eurogamer called it occasionally unfair.
- Early hours can feel aimless before the map and movement abilities click; some reviewers said it only clicked later.
- Currency loss on death is seen as derivative of Dark Souls.
- Late-game backtracking to complete the map and find the last items can drag.

**교훈**
- Make navigation a reward the player earns inside the world rather than a free UI service; finding the map vendor becomes an event.
- Tie healing to offense so aggression and survival share one resource; every heal becomes a decision.
- Punish death by taking something recoverable, never by deleting long-term progress.
- A tight loadout budget (notches) makes cheap content (small modifiers) feel strategic.
- Generous free updates to a low-priced premium game can sustain a decade-long tail.

<sub>근거 7건 확인됨 · status: draft</sub>

---

## hollow-knight-silksong
**Hollow Knight: Silksong (할로우 나이트: 실크송)** · 2025 · Team Cherry · metroidvania, action-platformer, soulslike, exploration
**고유 훅:** The protagonist was made deliberately stronger and faster, and instead of nerfing her the designers raised the whole world to her level - even basic enemies get complex, intelligent movesets - so the game is about a skilled hunter meeting worthy prey.
Hollow Knight's sequel swaps the slow Knight for the fast, acrobatic Hornet and raises every enemy to match, adding a burst heal, swappable Crests that change your moveset, consumable Tools and a quest board economy.

**첫 5~10분:** Hornet is dragged as a captive into Pharloom, and the first area immediately shows off speed - dash, wall-cling and a needle that bounces off enemies diagonally - against small bugs that already dodge and counter. Early rosary collection, a bench-and-shop rhythm and a first boss establish that the game will not ease you in.

**코어 루프:** Move fast through rooms with dash, sprint and a diagonal down-strike pogo, attacking to build Silk → Spend a full Silk spool on a Bind heal (restores 3 masks at once) or on Silk Skills → Use red Tools with limited charges (throwing pins, traps) refilled with Shell Shards at benches → Take Wishes from NPCs and quest boards to earn rosaries, items and story progress → Find Crests and movement abilities (Clawline, Drifter's Cloak, Cling Grip, Silk Soar) that reopen old areas → Die, leave a silk cocoon holding your rosaries, and retrieve it → Climb the citadel over 40+ hours toward multiple endings and Act 3

**재미 요소**
- **[도전] Hornet is fast, so even basic enemies have multi-move patterns, feints and aggressive pursuit; many attacks deal 2 masks of damage, which raises the cost of every mistake.**  
  Team Cherry chose to match the world to a skilled hero rather than weaken her, so fights feel like duels between equals. Because everything hits hard and moves fast, a clean no-hit room or boss produces a strong mastery high; the flip side is that players with lower execution feel walled.  
  패턴: [파워 판타지 상승 곡선](../patterns/fantasy.md#power-fantasy-escalation)
- **[감각] The Bind heal spends a full Silk spool to restore 3 masks in one burst, instead of Hollow Knight's one-mask-per-Focus.**  
  A big lumpy heal creates a sharp tension and release moment; you must survive until the spool is full, then find a single safe window, and success feels like a dramatic comeback rather than incremental topping-up.  
  패턴: [두 방향으로 당기는 자원](../patterns/challenge.md#offense-funds-healing)
- **[표현] Crests change attack speed, range and the down-strike angle, set how many blue, yellow and red Tool slots you have, and add a unique mechanic each. Red Tools are active with limited charges; blue/yellow are passive.**  
  Swapping a Crest is swapping a fighting style, so a hard boss can be reapproached with a different kit; the developers explicitly point to exploration and loadouts as ways to mitigate difficulty, which gives stuck players agency instead of a difficulty slider.  
  패턴: [슬롯 예산 로드아웃](../patterns/expression.md#slot-budget-loadout)
- **[발견] A vast interconnected world inherited from Hollow Knight's earned-map approach, plus a quest board of Wishes that sends you back through areas, and a hidden third act that recontextualises the world.**  
  Quests give explicit reasons to revisit areas with new abilities, layering a to-do list onto pure curiosity; the hidden act rewards players who thought they had finished, a strong word-of-mouth moment.  
  패턴: [작지만 촘촘한 세계](../patterns/discovery.md#small-dense-world), [엔딩 뒤에도 커지는 게임](../patterns/discovery.md#the-game-keeps-getting-bigger)
- **[판타지] Hornet speaks, has a personality and a goal (climb to the citadel), unlike the silent Knight; movement abilities like the Clawline grapple and Silk Soar make her feel like a hunter rather than a vessel.**  
  Inhabiting a capable, known character makes the speed fantasy coherent - the game feels like being an expert - and gives fans of the first game a payoff for years of anticipation.  
  패턴: [파워 판타지 상승 곡선](../patterns/fantasy.md#power-fantasy-escalation)

**수익 모델:** Premium at a low price for its size (about US$20) with free expansions announced (Sea of Sorrow); critics singled out the low price point.

**따라 하면 안 되는 점**
- Difficulty was the most contested element - long boss run-backs, frequent 2-mask damage and scarce rosaries; modders released damage-halving mods.
- Side quests (Wishes) were called uninspired or monotonous by some critics; tedium rather than combat was the complaint.
- The resource economy (rosaries, shell shards) felt stingy; early patches had to nerf some early bosses.
- Simplified Chinese translation drew negative Steam reviews at launch.

**교훈**
- If the hero is powerful, raise the opposition rather than nerfing the hero - but budget the cost of failure (damage, run-back length) separately from enemy complexity.
- A burst heal that needs a full meter creates bigger tension peaks than incremental healing.
- Offer difficulty mitigation through loadouts and exploration rather than a menu slider if you want to keep a single tuned experience - and accept that some players will still bounce.
- Run-back distance is a hidden difficulty knob that players resent far more than boss difficulty itself.

<sub>근거 4건 확인됨 · status: draft</sub>

---

## hotline-miami
**Hotline Miami (핫라인 마이애미)** · 2012 · Dennaton Games (Jonatan Söderström, Dennis Wedin) · top-down-shooter, action, puzzle-action
**고유 훅:** The hypnotic press-R loop - die, restart in under a second, try a new kill order - fused with neon 1989 Miami style and a soundtrack that cuts to silence when the floor is cleared, forcing you to walk back through what you did.
A top-down massacre game where both you and every enemy die in one hit and pressing R restarts the floor instantly, turning each level into a violent choreography you rehearse to a pounding synthwave soundtrack.

**첫 5~10분:** A cryptic scene with three masked figures questions you, then a phone message gives an address. You pick an animal mask, walk in, and die within seconds; R restarts instantly. Within five minutes you have killed a room with a thrown bat and a door slam, heard the music drop out, and walked back to your car through the bodies.

**코어 루프:** Get a phone call with an address and choose an animal mask that grants one perk → Scout a floor; enemies patrol predictably and react inconsistently → Kill everyone with melee, thrown weapons, doors and guns - one hit kills you or them → Die and press R to restart the floor instantly, adjusting the kill order → Clear the floor; the music stops and you walk back through the carnage → Get a score and grade with a play-style label; high scores unlock new masks and weapons

**재미 요소**
- **[도전] Symmetric one-hit death - any bullet, stab or punch kills the player, and nearly every enemy dies in one hit too; restart is a single key press and loads in well under a second.**  
  Equal lethality makes every encounter a split-second puzzle and every death traceable to your own error, so it feels fair; the instant restart removes the frustration of losing progress and creates a flow-state loop players describe as hypnotic.  
  패턴: [한 방에 죽는 안무 퍼즐](../patterns/challenge.md#one-hit-choreography), [즉시 재시작](../patterns/challenge.md#instant-restart)
- **[도전] Floors are hand-placed enemy layouts with fixed patrols but semi-random weapon spawns and inconsistent AI reactions; success needs a choreographed plan that still adapts to surprises (a guard who turns early, a gun you didn't expect).**  
  Planning gives agency, improvisation gives tension; the mix makes each clean clear feel authored by you, like executing a stunt sequence.  
  패턴: [한 방에 죽는 안무 퍼즐](../patterns/challenge.md#one-hit-choreography)
- **[감각] A driving electronic/synthwave soundtrack (licensed from Bandcamp artists like M.O.O.N. and Perturbator plus Scattle) plays during the slaughter, screen sways and pulses, and the music abruptly cuts out after the last kill.**  
  The music pushes tempo and aggression; the sudden silence acts as an emotional release and a moment of reflection, making the player confront what they did and giving each floor a clear end beat.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/sensation.md#juicy-core-verb)
- **[표현] Before each chapter you pick an animal mask with a single perk (e.g., start with a knife, doors kill, faster executions, dogs ignore you); end-of-floor scoring rewards combos, variety and speed and labels your style (e.g., coward, sadist).**  
  One small rule tweak per run reframes the same level, and the score and label reflect the player's personal style back to them, encouraging replays for different approaches.  
  패턴: [캐릭터마다 다른 규칙](../patterns/expression.md#character-as-ruleset), [깨야 할 숫자 하나](../patterns/challenge.md#single-number-to-beat)
- **[서사] A surreal, unreliable story - masked figures ask whether you like hurting other people, scenes repeat with changes, and a second playable perspective reframes events.**  
  The game implicates the player in the violence it rewards, creating discomfort and discussion that made it more than a score attack and fuelled critical attention.  
  패턴: [규칙으로 감정 전하기](../patterns/narrative.md#mechanics-as-metaphor)

**수익 모델:** Premium at about US$10; the low price matched its short (about five hours) length.

**따라 하면 안 되는 점**
- Controls felt poor on some platforms (notably console ports) and aiming lock-on takes time to learn.
- Boss fights were seen as arbitrary and out of step with the core loop.
- Some critics felt the story lacked depth and did not justify its violence.
- Inconsistent enemy AI and bugs (GameMaker limitations) occasionally make deaths feel random.

**교훈**
- Symmetric lethality plus instant restart turns trial and error into flow rather than frustration.
- A short, dense level is a choreography puzzle; let the player plan but keep some randomness so execution still matters.
- Use audio state changes (silence after the last kill) as an emotional punctuation mark.
- A single-perk run modifier is a cheap way to multiply replay value of hand-made levels.

<sub>근거 7건 확인됨 · status: draft</sub>

---

## katana-zero
**Katana Zero (카타나 제로)** · 2019 · Askiisoft (Justin Stander) · action-platformer, hack-and-slash, neo-noir
**고유 훅:** Death and restart are written into the fiction - the drug Chronos lets Zero foresee outcomes, so dying is just a plan that won't work, and the real-time replay after each clear plays back the one timeline that did.
A one-hit-kill neo-noir slasher that frames every death as a failed precognitive plan and every clear as a VHS replay of the plan that worked, wrapped around a story where you can interrupt anyone mid-sentence.

**첫 5~10분:** A tutorial-as-mission teaches slash, roll, slow motion and bullet deflection with your katana. You clear a room, and a VHS-styled replay shows your run at full speed with the slow-mo stripped out, making you look superhuman. Then a therapist session lets you interrupt his lines, which first reveals the dialogue system.

**코어 루프:** Enter a room; you and nearly every enemy die in one hit → Slash, roll, throw objects and deflect bullets, using a slowly refilling Chronos meter to slow time → Die and instantly rewind to the room start ('No, that won't work') → Clear the room and watch a full-speed VHS replay of your successful run → Between missions, make dialogue choices or interrupt characters; choices alter scenes and unlock a secret boss → Finish the roughly 5-hour story, then replay for alternate branches and speedruns

**재미 요소**
- **[판타지] After each cleared room the game plays back your run in real time without the slow-motion you used, styled as a VHS tape.**  
  The replay shows the player an edited, cinematic version of themselves - fluid, superhuman, no hesitation - so the power fantasy is delivered after the fact, and the stuttering, slowed attempts are retroactively hidden. It reframes trial-and-error as a highlight reel.  
  패턴: [하이라이트 다시 보기](../patterns/fantasy.md#post-clear-highlight-replay)
- **[서사] Death is diegetic - the Chronos drug lets Zero see possible futures, so each death is presented as a rejected plan and the restart as returning to the present.**  
  Ludonarrative harmony removes the jarring break of a game-over screen; dying feels like part of being a precognitive assassin, and the drug's dependency themes slowly become the story.  
  패턴: [죽음이 이야기를 진행시킨다](../patterns/narrative.md#death-advances-story)
- **[표현] NPC dialogue can be interrupted at any time with a timed red option; interrupting has social consequences (characters react to rudeness), and small choices add up to scene changes and a secret boss.**  
  Interrupting fits the impatient action-player mindset and the assassin's character, so even skipping text is a role-playing choice; consequences make players curious about what they missed, driving replays.
- **[도전] One-hit-kill rooms with a katana that deflects bullets back at shooters when timed; a slowly refilling slow-motion meter; small rooms with environmental kills (doors, thrown items, lasers).**  
  Deflecting a bullet back is a high-skill, high-payoff moment that looks spectacular, and the limited slow-mo meter makes time control a resource to plan around rather than a crutch.  
  패턴: [한 방에 죽는 안무 퍼즐](../patterns/challenge.md#one-hit-choreography)
- **[감각] Neon pixel art, VHS glitch effects, a synthwave soundtrack by Bill Kiley and Thijs Lodewijk (LudoWic), and a music player Zero switches on at the start of each level.**  
  Turning on your own walkman before a mission ritualises the start of each level and binds the soundtrack to the character's fantasy, while glitch effects reinforce the unreliable-reality theme.  
  패턴: [제약에서 나온 독특한 화풍](../patterns/sensation.md#distinctive-constrained-art-style)

**수익 모델:** Premium at about US$15; mobile version distributed via Netflix subscription.

**따라 하면 안 되는 점**
- Story ends abruptly on an unresolved cliffhanger; long-promised free DLC was delayed for years.
- Abilities are static over the game; Polygon felt the puzzle-like room design restricted expression.
- Visual glitch effects can cause headaches for some players.
- Enemies resetting on every death annoyed some reviewers; short length divided opinion.

**교훈**
- Write retry into the fiction so restarting never breaks immersion.
- A post-success replay without the player's hesitations turns trial-and-error into a self-made highlight reel.
- Let impatient players skip text, but make the act of skipping meaningful.
- Meter your time-slowing power so it stays a resource, not a permanent crutch.

<sub>근거 4건 확인됨 · status: draft</sub>

---

## neon-white
**Neon White (네온 화이트)** · 2022 · Angel Matrix (Ben Esposito; publisher Annapurna Interactive) · fps, speedrun-platformer, time-attack, visual-novel
**고유 훅:** Every gun doubles as a movement ability you get only by throwing the gun away - shooting versus discarding is the core decision, so ammo is also your route.
A first-person speedrun shooter where every weapon is a card you can fire or discard for a movement burst, turning short heavenly levels into route-finding puzzles chased against medal times and friends' leaderboards.

**첫 5~10분:** A short visual-novel intro drops you in Heaven as a dead assassin competing to kill demons. The first level is about 20 seconds long - grab a pistol card, shoot, discard it for a double jump, hit the goal - and you immediately get a medal and a time to beat. Within minutes you are restarting levels just to shave a second.

**코어 루프:** Start a 15-60 second level; pick up Soul Cards (hold two types, up to three of the same) → Fire a card as a gun, or discard it for its movement ability (double jump, dash, stomp, grapple-like zip) → Kill every demon and reach the goal as fast as possible; restart instantly on any mistake → Earn Bronze/Silver/Gold/Ace medal for time; Insight unlocks route hints and hidden shortcut ghosts → Compare times against friends and global leaderboards; chase the developer's red medal → Find hidden gifts per level, give them to characters in the hub, and unlock story and side missions

**재미 요소**
- **[도전] Soul Cards: each card is a gun (fire mode) and a one-shot movement ability (discard). E.g., the pistol card discards into a double jump; Purify has so much ammo that discarding it early is a real sacrifice. Only about seven simple discard abilities made the final cut.**  
  Every pickup poses a tiny dilemma - fight with it or move with it - and the best routes come from realising a gun is worth more as mobility. Keeping abilities simple meant players could improvise quickly instead of solving puzzles slowly.  
  패턴: [두 방향으로 당기는 자원](../patterns/challenge.md#offense-funds-healing)
- **[도전] Level design rules: the player always knows where to go next, always has the right tool, and every level has at least one non-trivial, non-hidden shortcut using only main-path cards; the obvious path is intentionally not the fastest.**  
  Clarity removes frustration on the first run, then the deliberately misleading obvious path creates a discovery moment when you spot the shortcut, so replay feels like uncovering a secret rather than grinding.  
  패턴: [아는 것이 유일한 진행](../patterns/discovery.md#knowledge-as-progression)
- **[교류] Medal tiers (Bronze to Ace) with explicit target times, a secret red medal for beating the director's time, and friends/global leaderboards revealed after hitting medal goals.**  
  Close-but-not-quite targets and a friend's time just above yours exploit near-miss motivation; asynchronous competition was the original spark for the design when score-trading with a friend.  
  패턴: [깨야 할 숫자 하나](../patterns/challenge.md#single-number-to-beat)
- **[발견] Insight earned by improving times unlocks hint ghosts showing a shortcut; hidden gifts appear after first completion and require slowing down to explore the level.**  
  Hints arrive exactly when players are trying to improve, keeping them in the flow channel rather than stuck; gifts make players learn a level's geometry before speedrunning, which seeds later shortcut discovery.  
  패턴: [보이지 않는 튜토리얼](../patterns/challenge.md#invisible-tutorial), [아는 것이 유일한 진행](../patterns/discovery.md#knowledge-as-progression)
- **[감각] Very short levels (often under 30 seconds), instant restart, demons that pop with a satisfying burst, and an electronic soundtrack by Machine Girl.**  
  Micro-length attempts make retries nearly free, so players restart dozens of times in a row; the arcade rhythm produces flow.  
  패턴: [즉시 재시작](../patterns/challenge.md#instant-restart)
- **[서사] A visual-novel hub with anime-styled characters, relationship ranks from gifts, and memories unlocked over time.**  
  Gives a softer between-levels rest and a long-term motivation for collecting gifts; divisive tone makes it memorable either way.  
  패턴: [호감도 이벤트](../patterns/narrative.md#relationship-meter-events)

**수익 모델:** Premium at about US$25, no microtransactions.

**따라 하면 안 되는 점**
- Writing and anime tone are divisive; GameSpot cited slow-paced story and weak writing, PC Gamer joked about the cringe.
- Some late-game gift locations are obtuse.
- Sales figures were never published, so commercial scale is unclear.

**교훈**
- Make one resource serve two uses (offense versus mobility) and the decision fills every second.
- Make the obvious path deliberately slower so replay becomes discovery.
- Guarantee at least one visible shortcut per level so improvement is always possible.
- Deliver hints exactly when the player is trying to improve, not before.
- Short levels with instant restart turn optimisation into an addiction loop.

<sub>근거 7건 확인됨 · status: draft</sub>

---

## ori-and-the-blind-forest
**Ori and the Blind Forest (오리와 눈먼 숲)** · 2015 · Moon Studios · metroidvania, action-platformer, precision-platformer
**고유 훅:** Bash - freeze time, grab any enemy or projectile, aim, and launch off it while flinging it the other way - turns enemies and bullets into platforms; combined with player-placed Soul Link saves that cost the same energy you need for combat.
A painterly, emotional metroidvania with Nintendo-grade movement - chaining double jump, wall run and Bash off enemies and projectiles - where you place your own save points by spending scarce energy.

**첫 5~10분:** A wordless prologue of about 10 minutes - the spirit Ori is adopted by Naru, they share life in the forest, the forest withers, and Naru dies - sets an emotional bond before any real gameplay. Then Ori is alone, and the first jumps and wall-climbs feel immediately responsive. Many players cite the prologue as the moment they committed to the game.

**코어 루프:** Traverse painterly rooms with responsive jump, wall jump and later double jump, glide, Bash and Charge Jump → Collect spirit light and ability cells to buy upgrades in three skill trees → Decide when to spend an energy cell on a Soul Link save versus on attacks → Find an elemental area's ability, which reopens earlier zones → Survive a scripted escape sequence as the area collapses → Restore the forest's three elements and reach the ending

**재미 요소**
- **[감각] Bash pauses time while Ori latches onto an enemy, projectile or lantern; you aim with the stick and launch in that direction while the target is flung the opposite way, enabling puzzles where projectiles are redirected into enemies or switches.**  
  One verb merges traversal and combat; using an enemy's attack as your stepping stone is a satisfying reversal, and chaining Bash, double jump and wall run produces long airborne flow without touching the ground.
- **[도전] Soul Links - hold a button to create a checkpoint anywhere stable, costing one energy cell; energy is also used for powerful attacks. Some fixed save points exist, but most saving is manual.**  
  Saving becomes a risk-reward bet that the player owns; skipping a save to bank energy creates tension in the next room, and placing a link right before a hard section feels like clever self-management. The cost is that forgetful players lose progress, which is why Moon dropped it in the sequel.
- **[서사] A wordless prologue (Naru adopting Ori, famine, Naru's death) and a narrator-spirit frame; music by Gareth Coker swells at story beats.**  
  Establishing loss before control gives the player a personal motive and makes the art and music feel meaningful; front-loading emotion is rare in action games and becomes the scene everyone remembers.
- **[도전] Each major area ends with a scripted escape sequence - rising water in the Ginso Tree, wind and fire elsewhere - with no checkpoints inside and no room for error.**  
  Escapes are high-adrenaline tests of the movement set and the climax of each act; done well they are euphoric, but reviewers flagged them as difficulty spikes because death restarts the whole sequence.  
  패턴: [손으로 만든 조각 무작위 조립](../patterns/discovery.md#random-section-assembly)
- **[감각] Hand-painted layered art, heavy foreground/background parallax, award-winning orchestral score, and controls the team spent over 1.5 years honing.**  
  Movement that feels Nintendo-tight paired with gorgeous art makes simply moving through the world a pleasure in itself, which carries the metroidvania backtracking.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/sensation.md#juicy-core-verb)

**수익 모델:** Premium at about US$20; Definitive Edition added areas and fixed backtracking issues.

**따라 하면 안 되는 점**
- Combat is less refined than the platforming (Spirit Flame auto-targeting is shallow).
- Escape sequences are punishing difficulty spikes with no checkpoints.
- Manual Soul Link saving led to lost progress when players forgot to save.
- Original release locked some areas after quests (fixed in Definitive Edition); short with low replay value.

**교훈**
- Merge traversal and combat into one verb (use enemies as platforms) to make movement the content.
- Player-placed saves can add tension, but forgetful players will be punished - consider auto-checkpoints as a safety net.
- A short, wordless emotional prologue can bind players to a character before they touch the controls.
- Escape sequences are memorable climaxes only if their checkpointing is fair.

<sub>근거 3건 확인됨 · status: draft</sub>
