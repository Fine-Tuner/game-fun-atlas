# 액션·메트로배니아·플랫포머 플레이북 (Action, metroidvania and platformer)

## 플레이어가 이 장르에 오는 이유
Players come for the feeling that their hands got better. The hits in this category sell one moment: a screen, room, boss or level that was impossible twenty attempts ago and is now executed cleanly, with the proof visible (a Celeste death counter, Cuphead's progress line climbing to 100%, a Katana Zero VHS replay with the hesitation edited out, a Neon White time one tenth under a friend's). The difficulty itself is not the product; fair difficulty is. Every death must read as "my fault, and I know what to try next", which is why the best games hide forgiveness in the controls, make a retry cost about one second, and telegraph every threat. Around that core sit two secondary promises that decide sub-genre: the metroidvania promise that a strange world will slowly become yours (Hollow Knight's earned map, Animal Well's toys with unexplained uses, a hidden layer after the credits), and the style promise that moving through the game is itself a pleasure to watch and hear (Ori's Bash chains, Hotline Miami's music cutting to silence, Cuphead's 1930s animation).

## 코어 루프 원형
### Screen-sized mastery loop (precision rooms)
Small team, tight moveset (3-4 verbs), strongest in hand-authored levels rather than systems. Works when you can make each room a puzzle with one intended idea and keep the challenge unit under 60 seconds. Pair one-hit lethality with instant restart for the action variant.

30 s: read one screen or room, attempt a line, die, respawn at its start in about a second → Minutes: clear the room; the next one teaches, tests or twists a single mechanic → Session: finish a chapter built around one new environmental mechanic, ending on a combined finale and a story beat → Long term: optional detours (strawberries, cassettes), remixed hard versions, deathless runs and speedruns  
예: Celeste (셀레스트), Katana Zero (카타나 제로), Hotline Miami (핫라인 마이애미)

### Explore-earn-reopen loop (metroidvania)
You have budget for a dense interconnected world (Animal Well kept 256 of 500+ rooms) and want 20-60 hour retention from a premium price. Choose it when discovery and orientation can be rewards, and budget run-back distance as a difficulty knob from the start.

30 s: fight or avoid creatures in an unmapped room, gaining the resource you also heal or save with → Minutes: push to the next bench or save point, deciding whether to cash in or risk carrying currency further → Session: find a boss, map vendor or movement ability that reopens earlier dead ends → Long term: fill the map, swap loadouts for walls, chase optional bosses, multiple endings and a hidden post-credits layer  
예: Hollow Knight (할로우 나이트), Hollow Knight: Silksong (할로우 나이트: 실크송), Ori and the Blind Forest (오리와 눈먼 숲), Animal Well (애니멀 웰)

### Learn-the-fight loop (boss rush and score attack)
When spectacle per encounter is your strength (each phase a reveal) or when your core verb has a measurable optimum (time, score). Keep each attempt 15 seconds to 3 minutes and always show a number or bar after failure.

30 s: survive a phase by reading tells; parry or deflect to build a meter → Minutes: die, see how far you got, retry instantly with a tweak (loadout, route, kill order) → Session: beat a boss or level, receive a grade or medal, unlock the next on an overworld or level list → Long term: higher grades, expert modes, red or developer medals, friend leaderboards  
예: Cuphead (컵헤드), Neon White (네온 화이트), Hotline Miami (핫라인 마이애미)

### Continuous loss loop (Foddian climb)
Short, cheap, streamer-targeted projects with one physics control scheme you can make fully deterministic. Narrow audience by design; only pick it if spectators watching falls is your marketing plan.

30 s: inch upward with an unusual but deterministic control → Minutes: slip and lose a chunk of altitude; climb back faster because your skill improved → Session: pass a named landmark obstacle; a narrator or companion reacts to the fall → Long term: summit for a finisher-only reward, then speedrun  
예: Getting Over It with Bennett Foddy (항아리 게임)

## 필수 패턴 (기본기)
- [너그러운 입력 판정](../patterns/forgiving-input.md)
- [즉시 재시작](../patterns/instant-restart.md)
- [손맛 나는 핵심 동작과 피드백](../patterns/juicy-core-verb.md)
- [적 의도 공개](../patterns/telegraphed-intent.md)
- [보이지 않는 튜토리얼](../patterns/invisible-tutorial.md)
- [선택형 고난도 층](../patterns/opt-in-challenge-layers.md)
- [눈치 주지 않는 도움 옵션](../patterns/visible-assist-options.md)

## 시그니처 패턴 (차별화 후보)
- [두 방향으로 당기는 자원](../patterns/offense-funds-healing.md)
- [한 방에 죽는 안무 퍼즐](../patterns/one-hit-choreography.md)
- [슬롯 예산 로드아웃](../patterns/slot-budget-loadout.md)
- [하이라이트 다시 보기](../patterns/post-clear-highlight-replay.md)
- [엔딩 뒤에도 커지는 게임](../patterns/the-game-keeps-getting-bigger.md)
- [아는 것이 유일한 진행](../patterns/knowledge-as-progression.md)
- [잃을 수 있는 위치 진행](../patterns/losable-physical-progress.md)
- [세계 안에 녹인 최소 UI](../patterns/diegetic-minimal-ui.md)
- [제약에서 나온 독특한 화풍](../patterns/distinctive-constrained-art-style.md)
- [규칙으로 감정 전하기](../patterns/mechanics-as-metaphor.md)
- [작지만 촘촘한 세계](../patterns/small-dense-world.md)
- [적을 발판으로](../patterns/enemies-as-anchors.md)
- [직접 놓는 체크포인트](../patterns/self-placed-checkpoint.md)
- [연출된 탈출 추격전](../patterns/scripted-escape-chase.md)
- [지도는 얻어야 한다](../patterns/earned-map.md)

## 잘 맞는 조합
- [너그러운 입력 판정](../patterns/forgiving-input.md) + [즉시 재시작](../patterns/instant-restart.md) + [선택형 고난도 층](../patterns/opt-in-challenge-layers.md): The Celeste triangle. Coyote time and jump buffering make near-misses succeed, a one-second respawn makes attempts free, and optional strawberries and B-sides let experts raise the bar themselves, so one tuned main path serves both the player who quits hard games and the speedrunner.
- [한 방에 죽는 안무 퍼즐](../patterns/one-hit-choreography.md) + [즉시 재시작](../patterns/instant-restart.md) + [하이라이트 다시 보기](../patterns/post-clear-highlight-replay.md): Symmetric one-hit deaths turn rooms into stunt puzzles, press-R restart keeps it in flow, and a full-speed replay of only the successful attempt (Katana Zero) converts forty stuttering tries into a highlight reel the player feels they authored and wants to clip.
- [두 방향으로 당기는 자원](../patterns/offense-funds-healing.md) + [적 의도 공개](../patterns/telegraphed-intent.md) + [슬롯 예산 로드아웃](../patterns/slot-budget-loadout.md): Hollow Knight and Silksong fights. Healing must be earned by hitting and cashed in during a read recovery window, so every boss becomes a rhythm of earn, find the gap, spend; a notch or Crest budget lets a stuck player change the matchup instead of grinding stats or lowering a slider.
- [아는 것이 유일한 진행](../patterns/knowledge-as-progression.md) + [숨은 조합 발견](../patterns/hidden-combo-discovery.md) + [엔딩 뒤에도 커지는 게임](../patterns/the-game-keeps-getting-bigger.md): Animal Well's layers. Tools with undocumented second uses and information gates mean the map a player already finished becomes new again after the credits, producing the "this game is deeper than I thought" word of mouth that sells metroidvanias years after launch.
- [깨야 할 숫자 하나](../patterns/single-number-to-beat.md) + [즉시 재시작](../patterns/instant-restart.md) + [아는 것이 유일한 진행](../patterns/knowledge-as-progression.md): Neon White's medal loop. A 20-second level, an explicit medal time and an obvious path that is deliberately not the fastest make each restart a search for a shortcut, and a friend's time just above yours supplies the next target.
- [갇혀 싸우는 보스 구간](../patterns/arena-lock-boss-beat.md) + [세계 안에 녹인 최소 UI](../patterns/diegetic-minimal-ui.md) + [한 판 더 (게임 오버 훅)](../patterns/one-more-run.md): Cuphead's bosses. No health bar keeps eyes on tells, each phase transformation is a reveal worth dying for, and the post-death progress line ("80% this time") turns a loss into measurable progress that pulls the next attempt.

## 첫 10분 설계
- Minute 0-1: give every core verb immediately. Celeste hands over jump, climb and dash in the first minute; Neon White's first level is about 20 seconds long. No menus or lore dumps before the player moves.
- Minute 0-1: ship coyote time (~100 ms) and jump buffer (~100 ms) in the opening screens, not just later ones; first impressions of the controls decide refunds.
- Minute 1-3: teach with level geometry, not text. Hollow Knight teaches the pogo off spikes, Animal Well teaches with a light and a switch, Celeste's first screens contain no instructions.
- Minute 1-3: let the player die early and cheaply on purpose. The first death should respawn in about a second (Hotline Miami's R, Celeste's screen reset) so the player learns death is a tool, not a punishment.
- Minute 2-5: show the core verb at full juice in a safe space: freeze frame and shake on Celeste's dash, the music drop after Hotline Miami's first cleared floor, Katana Zero's first VHS replay.
- Minute 3-6: show one piece of resource state on the character rather than the HUD (Madeline's hair colour for dash), so the player learns to watch the avatar, not meters.
- Minute 5-8: plant one anomaly or emotional stake that pulls forward: Badeline's chase, Ori's wordless prologue and Naru's death, Cuphead's devil contract, Animal Well's dark well with no stated goal.
- Minute 8-12: end the opening on a first boss or set piece with a clear telegraph and a punish window (Hollow Knight's False Knight around 20 minutes, Cuphead's first bosses within minutes), and after a loss show how close the player got.
- First session: keep the first hour's difficulty sawtoothed (hard room, then a breather) and make sure nothing in it can lose more than a minute of progress unless loss is the whole premise.

## 세션·리텐션
- Keep the challenge unit short (one screen, one 15-60 second level, a 1-3 minute boss) so a session can end at any natural stop and resume without relearning.
- Chapter or area structure with one new mechanic each (Celeste's wind, feathers, core heat) gives a session-sized arc: teach, test, twist, combine, story beat.
- Budget run-back distance as its own difficulty knob. Silksong's long run-backs and 2-mask hits were the most contested element; players resent travel far more than the boss itself. Put a bench or respawn point within 15-30 seconds of every major boss.
- Death penalties take something recoverable (Hollow Knight's Geo and Shade), never abilities or map progress, unless continuous loss is the entire premise (Getting Over It).
- Long-term retention comes from optional layers: remixed B-sides and C-sides, deathless collectibles, expert modes, medal tiers and leaderboards, boss-rush pantheons, all of which reuse existing assets.
- Free content updates on a low-priced premium game sustain years of tail: Hollow Knight's four free updates, Celeste's Farewell, Silksong's announced free expansion.
- Give metroidvania players explicit reasons to revisit (Silksong's Wish board, Neon White's gifts), but critics called Silksong's Wishes monotonous; each revisit quest should require a new ability or route, not just walking.
- A hidden post-credits layer or act (Animal Well's eggs and bunnies, Silksong's Act 3) re-engages finishers and generates a second wave of videos.

## 수익화
- Premium is the norm and it works: Celeste and Cuphead about US$20, Hollow Knight US$15, Hotline Miami US$10, Getting Over It US$8, Silksong US$20 for 40+ hours. A low price for the size was singled out by critics and drives word of mouth.
- Match price to length honestly. Hotline Miami's US$10 for about five hours and Katana Zero's US$15 were accepted; short length becomes a criticism when the price is higher.
- Paid expansions work when they are substantial and arrive as events (Cuphead's Delicious Last Course sold over 2 million); free updates build goodwill that compounds sales of the base game.
- Soundtracks, vinyl and art books are a real secondary revenue line in this genre (Hotline Miami's vinyl Kickstarter, Cuphead's Billboard jazz chart album).
- Backfired: promising free DLC and delaying it for years (Katana Zero) became a lasting criticism. Announce only what is in production.
- Backfired: a difficulty mode that gates content (Cuphead's Simple mode stops at each isle's end) read as judgment and was cited by the Celeste team as what to avoid. Never sell or gate accessibility.
- Avoid paid continues, lives, ads on death or retry upsells; they directly break the instant-restart loop that the whole category depends on.

## 입소문·바이럴
- Design deaths and clears that read in three seconds of video: a Getting Over It fall that erases an hour, a Katana Zero bullet deflected back at the shooter, a Cuphead phase transformation.
- Streamers are the main channel; nearly every reference game lists streamer_friendly. Spectacular, legible failure turns a stream into content even when the streamer is losing.
- A single striking art direction can sell the game from one trailer years early (Cuphead's 2014 E3 trailer). Pick a constraint that reads in a store thumbnail.
- Build for speedrunning from day one: deterministic physics, an in-game timer, level select and a visible non-hidden shortcut in every level (Neon White's design rule). Speedrun communities produce years of free videos.
- Secrets that need many players (Animal Well's puzzle requiring combined partial solutions from 50+ players) turn a single-player game into a community event and a stream of discussion threads.
- Shareable numbers: death counters, medal times and grades (S rank, Ace medal) give players something to post and friends something to beat.
- A finisher-only reward (Getting Over It's summit chat room) creates status that viewers want to see earned.

## 흔한 실패
- Floaty or laggy controls in the first minute. Without coyote time, jump buffer and corner correction, players blame the game, not themselves; console ports of Hotline Miami were criticised for exactly this.
- Long run-backs between death and the challenge. Silksong's boss run-backs drove damage-halving mods; Animal Well's backtracking after death was a top complaint.
- Checkpoint-free set pieces inside an otherwise checkpointed game. Ori's escape sequences were praised as climaxes and flagged as spikes because a death restarted the whole sequence.
- Player-managed saves without a safety net. Ori's Soul Links lost progress for forgetful players and were dropped in the sequel.
- Boss fights that break the core rule (Hotline Miami's bosses ignored one-hit choreography and were called arbitrary).
- Combat bolted onto a movement game without depth (Ori's auto-target Spirit Flame) or secondary stages less inventive than the headline content (Cuphead's run-and-gun levels).
- Static abilities over the whole game, so the last hour plays like the first (Polygon on Katana Zero). Introduce one mechanic or twist per chapter.
- Difficulty that only rises. Cuphead's and Celeste's final content was called a different game by casual players; keep the hardest tiers optional and sawtooth the main path.
- Stingy economies and padding quests that make the game tedious rather than hard (Silksong's rosaries and Wishes).
- Copying punishment without craft. Foddian imitators that copy the lost progress but not the hand-built obstacles, deterministic control and narrator became hollow rage bait.
- Unreadable threats in one-hit games: Hotline Miami's inconsistent enemy AI and engine bugs make some deaths feel random, which breaks the my-fault contract that one-hit-choreography depends on. Every lethal threat needs a wind-up the player could have seen on screen.
- An aimless first hour in a metroidvania. Hollow Knight reviewers said it only clicked later; give a clear first path before opening the world.

## 아직 덜 파인 차별화 아이디어
- Daily precision course: one hand-made Celeste-style chapter remixed per day from a chunk pool, the same for everyone, with a ghost of the friend just above you. Combines shared-daily-seed, random-section-assembly, instant-restart and single-number-to-beat; gives a tight platformer a reason to open daily without live-service content costs.
- Death notes in a metroidvania: when a player dies at a boss or trap, they leave a short legacy artifact (a ghost replay or a one-line warning) that appears in other players' worlds at the same spot. Grounds legacy-from-past-runs and async-ghost-pvp in the extract-or-lose-it run-back, turning the most hated part of the genre into a social moment.
- Rules you can carry: a one-hit room-clearer where the room's rules (gravity, one-hit, time scale) are physical objects you can pick up, throw or break. Combines rules-as-objects with one-hit-choreography and instant-restart for a Katana Zero-length game whose clips explain themselves.
- Tethered Foddian co-op: two players share one continuous mountain with no checkpoints, and only one can anchor at a time, so a fall drags the partner. Combines losable-physical-progress, rescue-is-a-mechanic and instantly-readable-clip; the blame-your-friend drama is built for streams.
- Clockwork metroidvania: a small, dense world on a fixed repeating timetable (doors open at certain minutes, a creature passes a bridge on schedule), where the only progression is knowing when to be where. Combines clockwork-world-schedule, knowledge-as-progression and small-dense-world; replaces lock-and-key items with timing knowledge, cheap in content.
- Speed is the key: a platformer where defeating enemies stylishly grants movement stats that are also the gates to new zones, and taking damage drains them. Combines movement-as-currency with offense-funds-healing and juicy-core-verb, so aggression, survival and exploration share one meter.
- Learn the corridor: one 30-second hallway replayed many times, where each loop changes one detail that is either harmless or lethal and you must spot which. Combines learn-the-baseline, one-hit-choreography and instant-restart into a horror-tinged precision game with tiny art scope.
- Directed replay as reward: after each cleared boss the game cuts your successful attempt into a stylised trailer with camera angles and score overlay, exportable as a clip. Extends post-clear-highlight-replay with footage-as-loot so the reward for mastery is marketing material the player shares for you.

## 디렉터 체크리스트
- [ ] Does the core verb feel good in an empty room before any level exists (hit-stop, shake, sound, animation)?
- [ ] Are coyote time, jump buffering and corner correction implemented and invisible to the player?
- [ ] Is the player back in control within about one second of dying, with no menu, and is no challenge unit longer than about 60 seconds of replay (or 3 minutes for a boss)?
- [ ] Can every death be traced to a telegraphed threat the player could have read?
- [ ] Is the first minute free of text tutorials, with all core verbs available?
- [ ] Does each chapter or area add exactly one new mechanic and end by combining it with what came before?
- [ ] Is there a bench, checkpoint or respawn within 30 seconds of every boss and hard set piece?
- [ ] Does death take only recoverable resources, never abilities or map knowledge (unless loss is the premise)?
- [ ] Is there an optional layer for experts (collectibles, remixes, medals, deathless goals) that grants no power?
- [ ] Are assists available as granular toggles that lock no content, story or ending?
- [ ] After a failure, does the player see a number or bar showing how close they got?
- [ ] Is there an in-game timer, level select and a visible shortcut in every level, so speedrunners can make content from day one (Neon White, Celeste)?
- [ ] In an open metroidvania map, can a lost player always name a next lead (a remembered locked door, a ledge just out of reach, a map pin) within the first hour (Hollow Knight's aimless-start criticism)?

## 참고 게임
- [Celeste (셀레스트)](../games/celeste.md) — Difficulty and kindness at once - the screens are extremely demanding, but dozens of hidden grace mechanics fudge every timing in the player's favor, death costs about a second, and an Assist Mode lets anyone reach the summit without judgment.
- [Hollow Knight (할로우 나이트)](../games/hollow-knight.md) — Navigation is a resource you must earn inside the world (find Cornifer to buy an incomplete map, buy a quill to draw on it, and the map only updates when you rest at a bench), so orientation itself becomes a discovery reward.
- [Hollow Knight: Silksong (할로우 나이트: 실크송)](../games/hollow-knight-silksong.md) — The protagonist was made deliberately stronger and faster, and instead of nerfing her the designers raised the whole world to her level - even basic enemies get complex, intelligent movesets - so the game is about a skilled hunter meeting worthy prey.
- [Cuphead (컵헤드)](../games/cuphead.md) — Every frame is hand-drawn and watercolor-backed in authentic 1930s Fleischer-style animation with a live big-band score, so a hard boss fight doubles as a cartoon you unlock by beating it.
- [Hotline Miami (핫라인 마이애미)](../games/hotline-miami.md) — The hypnotic press-R loop - die, restart in under a second, try a new kill order - fused with neon 1989 Miami style and a soundtrack that cuts to silence when the floor is cleared, forcing you to walk back through what you did.
- [Katana Zero (카타나 제로)](../games/katana-zero.md) — Death and restart are written into the fiction - the drug Chronos lets Zero foresee outcomes, so dying is just a plan that won't work, and the real-time replay after each clear plays back the one timeline that did.
- [Neon White (네온 화이트)](../games/neon-white.md) — Every gun doubles as a movement ability you get only by throwing the gun away - shooting versus discarding is the core decision, so ammo is also your route.
- [Ori and the Blind Forest (오리와 눈먼 숲)](../games/ori-and-the-blind-forest.md) — Bash - freeze time, grab any enemy or projectile, aim, and launch off it while flinging it the other way - turns enemies and bullets into platforms; combined with player-placed Soul Link saves that cost the same energy you need for combat.
- [Animal Well (애니멀 웰)](../games/animal-well.md) — Multiple games superimposed on one map - a normal metroidvania on top, then an egg hunt, then a bunny/ARG layer so deep that one puzzle required at least 50 players to combine partial solutions.
- [Getting Over It with Bennett Foddy (항아리 게임)](../games/getting-over-it.md) — Progress is physical altitude that can be lost in seconds - no saves, no checkpoints, one continuous mountain - and the designer himself talks you through the despair, turning loss into the subject of the game.
