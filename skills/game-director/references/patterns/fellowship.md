# 교류 (Fellowship) 패턴

Game as social framework — co-op, competition, community, sharing.

## activity-as-social-excuse
**Hangout first** · 먼저 어울리는 공간 — 장르 특화 · 재미: fellowship, submission, discovery · 제작 비용: 보통  
패널 점수: 제작 3 · 심리 3 · 이식 3 · 시장 4 (5점 만점)
Build a space where friends enjoy simply hanging out: a low-attention shared activity (fishing), open toys (chalk, instruments, emotes), or a roleplay stage where every prop is free from the start. A collection layer can come later.

**왜 다른 게임에도 통하나:** Third places need something to do; any multiplayer game can include a lounge activity.

**적용법**
- Make the core activity simple, slow and penalty-free.
- Keep the map small so players are near each other.
- Show chat as speech bubbles above avatars.
- Start with a place and roles that make hanging out easy.
- Spawnable props and roles in a menu from second one.

**함정**
- Public lobbies need moderation tools.
- Shallow activity leads to drop-off once novelty fades.
- Ethics: Hangouts for minors need strong moderation and chat safety.

**잘 맞는 카테고리:** 코지·생활·직업 시뮬, 로블록스

**실제 게임 사례**
- **Adopt Me! (입양하세요!)**: Players own and decorate houses and role-play as parents or babies; family role-play was the original core before pets were added in summer 2019.
- **Brookhaven RP (브룩헤이븐 RP)**: All roleplay tools (24+ vehicles, 8+ house types, every job and location) are free and spawn instantly from menus; avatar outfits and names can be changed any time.
- **Brookhaven RP (브룩헤이븐 RP)**: Servers are always full of people already role-playing; players can join friends directly or host private servers for planned scenes.
- **Brookhaven RP (브룩헤이븐 RP)**: Emergent stories built from realistic everyday settings (homes, school, hospital, bank, police station) plus hidden secrets and lore spots around the map.
- **Fish It! (피쉬 잇!)**: Players fish side by side on shared islands and chat while auto-fishing.
- **PowerWash Simulator (파워워시 시뮬레이터)**: Online co-op; help a friend in Career Mode or up to 6 players in Free Play on jobs the host has completed.

**같이 쓰면 좋은 패턴:** [care-builds-attachment](narrative.md#care-builds-attachment), [collection-checklist](discovery.md#collection-checklist), [show-the-odds](discovery.md#show-the-odds), [three-word-rules](challenge.md#three-word-rules)

> 패널 토론: Merged social space first, then collect, props, not progression, social sandbox toys here because they deliver the same mechanic and feeling.

---

## async-ghost-pvp
**Asynchronous PvP and raids** · 비동기 대전과 습격 — 시그니처 훅 · 재미: fellowship · 제작 비용: 보통  
패널 점수: 제작 4 · 심리 4 · 이식 4 · 시장 4 (5점 만점)
Players fight recorded snapshots of other players' builds at the same progress point. For example, in Backpack Battles: asynchronous PvP - you fight recorded builds of real players at the same round, so you plan at your own pace and never interact directly.

**왜 다른 게임에도 통하나:** PvP freshness without matchmaking cost, toxicity or time pressure; cheap for small teams.

**적용법**
- Save builds per round/stage; match against stored snapshots.
- Show opponent name and build after the fight.
- Match snapshots by progress point (round.
- Upload builds to a simple key-value store keyed by round; fall back to bots when empty.
- Trophies) so fights are fair.

**함정**
- No live adaptation; meta can stagnate without updates.
- Players may suspect bots if opponents feel artificial.

**잘 맞는 카테고리:** 전략·전술·디펜스, 모바일 캐주얼·경쟁

**실제 게임 사례**
- **Backpack Battles (백팩 배틀)**: Asynchronous PvP - you fight recorded builds of real players at the same round, so you plan at your own pace and never interact directly.
- **MONOPOLY GO! (모노폴리 고)**: Railroad spaces send the player to friends' or strangers' cities to shut down landmarks or play a bank heist tile-reveal (match three of coins, bills or rings); a shield system blocks attacks.

**같이 쓰면 좋은 패턴:** [spatial-inventory-as-build](expression.md#spatial-inventory-as-build), [tactile-desk-ui](sensation.md#tactile-desk-ui), [shop-between-waves](expression.md#shop-between-waves), [watch-the-machine-run](sensation.md#watch-the-machine-run)

---

## co-carry-physics
**Co-carry physics** · 함께 들어 나르기 — 시그니처 훅 · 재미: fellowship, sensation, challenge · 제작 비용: 보통  
패널 점수: 제작 3 · 심리 4 · 이식 4 · 시장 4 (5점 만점)
Objects too heavy for one player must be carried together, and fragile loot loses value on every bump, forcing spontaneous coordination and comedy.

**왜 다른 게임에도 통하나:** Shared physical tasks are the simplest way to force talk and create slapstick in co-op.

**적용법**
- Give items weights that require 2+ players at full speed.
- Let each player's grab point affect rotation so communication is needed.
- Add awkward geometry (stairs.
- Show a floating value tag that ticks down with an audio cue on each hit.
- Doors) that forces coordination.

**함정**
- Frustrating if network desync makes the object jitter.
- Solo players cannot progress without alternatives.

**잘 맞는 카테고리:** 협동·파티·소셜

**실제 게임 사례**
- **R.E.P.O. (레포)**: All valuables are physics objects with a visible price tag that drops every time they collide with something; large items like pianos need several players lifting together with grab beams.

**같이 쓰면 좋은 패턴:** [proximity-voice-as-mechanic](fellowship.md#proximity-voice-as-mechanic), [shared-daily-seed](fellowship.md#shared-daily-seed), [rescue-is-a-mechanic](fellowship.md#rescue-is-a-mechanic), [noise-attracts-threat](challenge.md#noise-attracts-threat)

> 패널 토론: Merged fragile loot with visible value decay here as the reviewers suggested.

---

## dead-chat-commentary
**Dead chat commentary** · 죽은 사람들의 관전 수다 — 시그니처 훅 · 재미: fellowship, narrative · 제작 비용: 낮음  
패널 점수: 제작 3 · 심리 5 · 이식 4 · 시장 4 (5점 만점)
Eliminated players stay as spectators who can talk among themselves and watch the living act without knowing the truth, turning dramatic irony into comedy.

**왜 다른 게임에도 통하나:** Elimination is the main source of boredom in multiplayer; making it a spectator show retains players and generates retellable stories.

**적용법**
- Route dead players to a separate voice channel and a free or follow camera.
- Let them see things the living cannot (the monster, the impostor) to create dramatic irony.
- Give small interactions (taunts, ghost tasks, whistles) so they still feel involved.
- Reveal hidden information to eliminated players or a designated observer role.

**함정**
- Letting the dead talk to the living breaks tension and deduction.
- Long rounds with nothing for the dead to do cause quitting.

**잘 맞는 카테고리:** 협동·파티·소셜

**실제 게임 사례**
- **Among Us (어몽 어스)**: Strict speech rules - no talking outside meetings, dead players become ghosts who cannot speak to the living but still finish tasks; meetings have a discussion timer.
- **Lethal Company (리썰 컴퍼니)**: Proximity voice chat with room echo; you hear teammates only when close or via walkie-talkies; dead players' voices are cut off for the living but keep talking with each other.
- **MECCHA CHAMELEON**: Asymmetric roles that rotate each round; tagged Hiders become free-camera spectators with whistle taunts; proximity voice; servers can be opened to stream viewers.
- **Phasmophobia (파스모포비아)**: Role split between the van (watching cameras, sound sensors and sanity monitor) and the investigators inside; walkie-talkie style comms; dead players become ghosts who can still roam but not be heard.

**같이 쓰면 좋은 패턴:** [host-tunable-ruleset](fellowship.md#host-tunable-ruleset), [proximity-voice-as-mechanic](fellowship.md#proximity-voice-as-mechanic), [camouflage-and-perceptual-hunt](expression.md#camouflage-and-perceptual-hunt), [instantly-readable-clip](fellowship.md#instantly-readable-clip)

> 패널 토론: Merged dramatic irony for spectators here as the reviewers suggested.

---

## friend-squad-roles
**Friend squad roles** · 친구끼리 나누는 역할 — 장르 특화 · 재미: fellowship, expression · 제작 비용: 보통  
패널 점수: 제작 3 · 심리 4 · 이식 3 · 시장 4 (5점 만점)
Co-op work splits naturally into jobs (one keeps the fire or drives, others scout, gather or fight), so every friend has a place without a class system. Variants: characters with a strong perk and a real drawback that make players need each other, and a mission-control seat where one player stays safe with maps, cameras or a manual and guides those in danger.

**왜 다른 게임에도 통하나:** Emergent role splits give every friend a purpose in any co-op survival, factory or business game.

**적용법**
- Design 3-4 parallel jobs that all matter at the same time (maintain.
- Gather.
- Defend.
- Give each character one rule-bending perk tied to a survival system.
- Give the base player unique information (radar, cameras) and actions (open doors, disable traps).
- Design each drawback so only a teammate's perk covers it, otherwise it duplicates character-as-ruleset.

**함정**
- One boring job (stoking.
- Waiting) that nobody wants.
- Solo play becomes impossible if jobs are strictly required.

**잘 맞는 카테고리:** 생존·샌드박스·자동화, 로블록스, 협동·파티·소셜

**실제 게임 사례**
- **99 Nights in the Forest (숲속의 99일 밤)**: Squads of up to four split roles naturally - one keeps the fire, others scout, chop or fight; friends join via Roblox's friend-join and private servers.
- **Dead Rails (데드 레일즈)**: Squads split jobs - driver/stoker, looters, defenders on the roof.
- **Don't Starve Together (돈 스타브 투게더)**: Co-op for up to 6 with character roles (Wickerbottom crafts books, Wigfrid fights, Warly cooks), ghost players who must be revived, and shared base resources.
- **Don't Starve Together (돈 스타브 투게더)**: Over 20 characters with distinct perks and drawbacks, plus a cosmetic skin system and Workshop mods.
- **Factorio (팩토리오)**: Lockstep deterministic multiplayer with large co-op factories, plus extensive official mod support.
- **Lethal Company (리썰 컴퍼니)**: Asymmetric ship operator role - the player at the terminal sees teammates on a radar, can open blast doors and disable turrets and landmines by typing codes.

**같이 쓰면 좋은 패턴:** [sanity-as-resource](challenge.md#sanity-as-resource), [shared-fragile-base](fellowship.md#shared-fragile-base), [proximity-voice-as-mechanic](fellowship.md#proximity-voice-as-mechanic), [one-rule-per-monster](challenge.md#one-rule-per-monster)

> 패널 토론: Reviewers split perk-and-drawback roles between character-as-ruleset and friend-squad-roles; placed here because Don't Starve Together's point is interdependence, and mission-control seats join as a role variant.

---

## host-tunable-ruleset
**Host-tunable ruleset** · 방장이 조절하는 규칙 — 장르 특화 · 재미: fellowship, expression · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 3 · 시장 4 (5점 만점)
The lobby host can tune core numbers - speed, vision, cooldowns, number of meetings, hiding time, task counts - so each friend group shapes the game to its own taste and skill. House rules keep a simple game fresh for years.

**왜 다른 게임에도 통하나:** Tunable rules let any party or social game adapt to different groups at almost no content cost.

**적용법**
- Expose 8-15 core parameters as lobby sliders with sane defaults.
- Group them into presets (casual.
- Standard.
- Hardcore).
- Show active settings to everyone before the round starts.

**함정**
- Extreme settings can produce broken.
- Unfun rounds.
- Public lobbies with odd settings confuse newcomers.

**잘 맞는 카테고리:** 협동·파티·소셜

**실제 게임 사례**
- **Among Us (어몽 어스)**: Hosts customise speed, vision, kill cooldown, number of emergency meetings, task counts, visual tasks and confirm ejects; later updates added roles and Hide and Seek mode.
- **MECCHA CHAMELEON**: Steam Workshop custom maps (including Minecraft-style stages) and host settings such as hiding-time length.

**같이 쓰면 좋은 패턴:** [dead-chat-commentary](fellowship.md#dead-chat-commentary), [camouflage-and-perceptual-hunt](expression.md#camouflage-and-perceptual-hunt), [licensed-betrayal](fellowship.md#licensed-betrayal), [instantly-readable-clip](fellowship.md#instantly-readable-clip)

---

## instantly-readable-clip
**Instantly readable moment** · 한눈에 읽히는 장면 — 기본기 · 재미: fellowship · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 3 · 이식 2 · 시장 5 (5점 만점)
Design peak moments and decisions that non-players understand from a few seconds of video (a reveal, a gunshot, shoot-or-not), so streams, chat and conversation spread the game.

**왜 다른 게임에도 통하나:** Short-form video is the main discovery channel for small games.

**적용법**
- Identify the game's single most dramatic beat and make it visually clear.
- Add before/after framing (hidden vs found, click vs bang).
- Make failure spectacular and legible (big falls.
- Ask of each feature whether a viewer would comment on it in a clip.
- Make the key decision binary or with few options.
- Screams) so viewers enjoy it.

**함정**
- Optimising for viewers can make the game more fun to watch than to play.
- Clip-friendly moments can overshadow quieter core play.
- Ethics: Controversy can invite IP or ratings trouble; stay on the meme side of the line.

**잘 맞는 카테고리:** 협동·파티·소셜, 액션·메트로배니아·플랫포머, 로블록스, 생존·샌드박스·자동화, 서사·미스터리·퍼즐

**실제 게임 사례**
- **Among Us (어몽 어스)**: Blob-astronaut avatars in bright colours named by colour ("Red is sus"), full-screen kill animation flashes and the ejection screen ("X was not The Impostor").
- **Buckshot Roulette (벅샷 룰렛)**: Watchable premise - a one-line hook (shotgun Russian roulette in a nightclub backroom), short rounds and visible stakes; viewers can do the shell maths along with the streamer.
- **DOORS (도어즈)**: Up to four players run together; dead players spectate; shared screams and "who opened that door" moments.
- **Getting Over It with Bennett Foddy (항아리 게임)**: Falls are spectacular and legible to viewers; the summit grants access to a chat room of other finishers (offered only if not recording).
- **Liar's Bar (라이어스 바)**: Streamer-driven spread - streams and YouTube videos with group play created a steadily rising player curve from about 2,000 to 113,000 concurrent players in three weeks.
- **MECCHA CHAMELEON**: Clip-ready reveal moments - a seeker discovering a perfectly painted hider centimetres away, or a terribly painted one in plain view.

**같이 쓰면 좋은 패턴:** [dead-chat-commentary](fellowship.md#dead-chat-commentary), [losable-physical-progress](challenge.md#losable-physical-progress), [licensed-betrayal](fellowship.md#licensed-betrayal), [host-tunable-ruleset](fellowship.md#host-tunable-ruleset)

> 패널 토론: Transfer scored it 2 against market's 5; kept as core because it is a broadly reusable foundation; merged designed for conversation, backseat-friendly decisions here because they deliver the same mechanic and feeling.

---

## interlocking-abilities
**Interlocking abilities** · 맞물리는 협동 능력 — 시그니처 훅 · 재미: fellowship, challenge · 제작 비용: 높음  
패널 점수: 제작 1 · 심리 5 · 이식 4 · 시장 4 (5점 만점)
Each player gets a different ability that only solves problems in combination with the partner's, changing every chapter. Co-op puzzles that cannot be solved by one player, with precise non-verbal communication tools (pings, countdowns, gestures).

**왜 다른 게임에도 통하나:** Enforced interdependence guarantees communication in any co-op design.

**적용법**
- Design abilities as pairs (anchor and swing, magnet poles, rewind and clone).
- Build each puzzle so both are required.
- Retire the pair after one chapter.

**함정**
- High content cost; one player can feel like the helper if abilities are unbalanced.
- One player dominating; awkward with strangers.

**잘 맞는 카테고리:** 협동·파티·소셜, 서사·미스터리·퍼즐

**실제 게임 사례**
- **It Takes Two (잇 테이크 투)**: No single-player mode; split-screen on one screen, local or online; each player has different abilities that only work in combination (e.g. Cody throws nails as anchors, May swings on them with a hammer head).
- **Portal 2 (포탈 2)**: Co-op campaign of about six hours with two robots (Atlas and P-Body), each with a portal gun; every puzzle requires two players; ping tags, countdown timers and gestures for non-verbal communication.

**같이 쓰면 좋은 패턴:** [one-verb-deep-system](discovery.md#one-verb-deep-system), [one-insight-per-puzzle](challenge.md#one-insight-per-puzzle), [skills-as-inner-voices](narrative.md#skills-as-inner-voices), [new-toy-every-level](discovery.md#new-toy-every-level)

> 패널 토론: Producer (1) priced a full It Takes Two campaign; kept because a two-verb co-op puzzle prototype is a weekend of work.

---

## licensed-betrayal
**Licensed betrayal** · 허락된 배신 — 시그니처 훅 · 재미: fellowship, challenge · 제작 비용: 낮음  
패널 점수: 제작 3 · 심리 5 · 이식 4 · 시장 5 (5점 만점)
A secret role or bluffing rule gives players permission to lie to friends' faces. Structure it as an action phase that silently produces alibis and a short talk phase, with players identified by sayable colours or shapes.

**왜 다른 게임에도 통하나:** Breaking a social norm in a protected space is a universal pleasure; any group game can add a hidden-claim layer.

**적용법**
- Assign a hidden role or require hidden claims (face-down cards, alibis).
- Make the lie verifiable later (ejection reveal, card flip) so there is a payoff moment.
- Keep rounds short so grudges stay playful.
- Give players spatial busywork that spreads them out and makes their positions observable.
- Give each player one distinct colour or symbol shown everywhere.
- Make tasks spatial so positions become alibis.

**함정**
- Public lobbies with strangers lack the social stakes; it works best among people who know each other.
- Lies with no reveal leave players unsatisfied.

**잘 맞는 카테고리:** 협동·파티·소셜

**실제 게임 사례**
- **Among Us (어몽 어스)**: Hidden-role assignment (1-3 Impostors) with a lose condition of parity; everyone talks only during meetings and votes to eject one player through the airlock.
- **Among Us (어몽 어스)**: Tasks are mundane minigames placed around the map. They give Crewmates a reason to split up, create alibis (who was where), and give Impostors something to fake. Visual tasks (e.g. the medbay scan) show an animation others can see and clear you.
- **Among Us (어몽 어스)**: Strict speech rules - no talking outside meetings, dead players become ghosts who cannot speak to the living but still finish tasks; meetings have a discussion timer.
- **Among Us (어몽 어스)**: Impostor toolkit - kill cooldown, vents for teleporting between rooms, sabotages (lights cut vision, reactor/oxygen force everyone to a timed fix), doors locking.
- **Among Us (어몽 어스)**: Blob-astronaut avatars in bright colours named by colour ("Red is sus"), full-screen kill animation flashes and the ejection screen ("X was not The Impostor").
- **Liar's Bar (라이어스 바)**: Bluffing card game (based on Cheat/Bullshit) where claims are verbal and face-down, played over proximity voice with expressive animal avatars.

**같이 쓰면 좋은 패턴:** [host-tunable-ruleset](fellowship.md#host-tunable-ruleset), [escalating-consequence-roulette](challenge.md#escalating-consequence-roulette), [instantly-readable-clip](fellowship.md#instantly-readable-clip), [dead-chat-commentary](fellowship.md#dead-chat-commentary)

> 패널 토론: Alibi-and-argument phases scored higher (3555) but describe the same permission-to-lie fun; merged as the structure of the pattern.

---

## player-trading-economy
**Player-run trading economy** · 플레이어 간 거래 경제 — 장르 특화 · 재미: fellowship, challenge, expression · 제작 비용: 높음  
패널 점수: 제작 2 · 심리 3 · 이식 3 · 시장 4 (5점 만점)
Players trade items directly or through an auction board; community value lists, retired items and trade-to-complete albums turn the collection into a social economy.

**왜 다른 게임에도 통하나:** Trading converts content into a social market that can outlive the content itself.

**적용법**
- Two-sided trade window with confirmations and visible item values.
- Trade licences or age gates for high-value items.
- Plan sinks and watch for duplication exploits.
- Make some items too rare to complete alone.
- Announce the retirement date in advance.

**함정**
- Scams on young players; real-money trading; a single exploit can collapse the game.
- Scams.
- Dupes.
- Ethics: Add trade confirmation, value display and anti-scam safeguards for minors.
- Ethics: Album completion with paid packs is close to loot boxes; disclose odds.

**잘 맞는 카테고리:** 방치·증분·데스크톱, 로블록스, 모바일 캐주얼·경쟁

**실제 게임 사례**
- **Adopt Me! (입양하세요!)**: Two-player trade window with item slots; trade licences required for rare pets, slots expanded from 4 to 9 to 18 after 2020; pets from retired eggs and past events never return.
- **Adopt Me! (입양하세요!)**: Seasonal and themed eggs and events (e.g. Halloween, Christmas) introduce limited pets for a few weeks, then retire them; hatch results are random within rarity tiers.
- **Blox Fruits (블록스 피스 / 블록스 프루츠)**: Player-to-player trading (added Update 15, 2022) creates a fruit market; crews, PvP bounties and raids are group activities.
- **Bongo Cat (Steam) (봉고 캣)**: Item drops use explicit rarity odds (Common 90%, Uncommon 9.5%, Rare 0.49%, Epic 0.01%, Legendary 1 in 500,000) and items are tradable on the Steam market.
- **MONOPOLY GO! (모노폴리 고)**: Seasonal sticker albums with sets; packs drop from events, duplicates can be traded with friends (with special gold-sticker trade windows), and the album expires at a deadline.
- **Murder Mystery 2 (머더 미스터리 2)**: Knife and gun skins in tiers (Godly, Chroma, Ancient, Unique) from boxes and seasonal events; event items start abundant and appreciate as supply shrinks.

**같이 쓰면 좋은 패턴:** [shared-restock-shop](fellowship.md#shared-restock-shop), [world-jackpot-event](discovery.md#world-jackpot-event), [visible-status-in-shared-spaces](fellowship.md#visible-status-in-shared-spaces), [collection-checklist](discovery.md#collection-checklist)

> 패널 토론: Producer scored it 1 against market's 4, producer wanted to drop it; kept as situational because it is strong in the genres it fits, even if narrow; merged tradeable collection album, retirement scarcity appreciation here because they deliver the same mechanic and feeling.

---

## pooled-co-op-goal
**Pooled co-op goal** · 함께 채우는 공동 목표 — 장르 특화 · 재미: fellowship · 제작 비용: 보통  
패널 점수: 제작 3 · 심리 4 · 이식 3 · 시장 4 (5점 만점)
A time-limited goal where every member's output is pooled, so any contribution helps and nobody competes. Requests and donations between group members, or large team factions, are variants.

**왜 다른 게임에도 통하나:** Adds social obligation to solitary loops without PvP stress.

**적용법**
- Set a deadline and tiered reward thresholds.
- Show each member's share and total progress.
- Offer public and private groups.
- Let players post a request on a cooldown.
- Offer 3 factions with distinct colour and mascot.

**함정**
- Free riders frustrate active players.
- Coordination overhead for casual players.
- Free-riders and inactive partners cause frustration; allow replacements.

**잘 맞는 카테고리:** 모바일 캐주얼·경쟁, 방치·증분·데스크톱, 모바일 RPG·방치형·수집형

**실제 게임 사례**
- **Brawl Stars (브롤스타즈)**: 3v3 and duo modes with friends, club events (Mega Pig with low entry and accumulated rewards), and peer word of mouth among school-age players.
- **Clash Royale (클래시 로얄)**: Clans where members request cards on a timer and donate duplicates for gold and XP; friendly battles with no cost; spectating of top matches (TV Royale).
- **Egg, Inc. (에그 주식회사)**: Time-limited contracts (often themed on real-world events) where co-op members' shipped eggs pool toward shared goals for rewards including prophecy eggs.
- **MapleStory: Idle RPG (메이플 키우기)**: Guilds unlock extra progression, raids and boss fights; seasonal leaderboards inside and between guilds; party stages, town visits and real-time chat; premium cosmetics are visible to everyone in shared spaces.
- **MONOPOLY GO! (모노폴리 고)**: Partner events (e.g. Backing Partners) pair the player with up to four friends to complete shared builds; each partner contributes rolls on a wheel, and four completions unlock the grand prize.
- **Pokémon GO (포켓몬 GO)**: Pokémon appear in the player's own surroundings (map and optional AR camera), and the player chooses one of three teams.

**같이 쓰면 좋은 패턴:** [rotating-setting-same-rules](discovery.md#rotating-setting-same-rules), [compressed-match-arc](challenge.md#compressed-match-arc), [shared-resource-clock](challenge.md#shared-resource-clock), [offline-progress-return-gift](submission.md#offline-progress-return-gift)

> 패널 토론: Merged group help and donation, pick a team identity here because they deliver the same mechanic and feeling.

---

## proximity-voice-as-mechanic
**Proximity voice as a mechanic** · 거리 기반 음성 채팅 — 시그니처 훅 · 재미: fellowship, sensation · 제작 비용: 보통  
패널 점수: 제작 3 · 심리 5 · 이식 4 · 시장 5 (5점 만점)
Voice chat fades with distance and walls (and is cut on death), so staying in contact is a resource players can lose; losing a friend's voice mid-sentence becomes the scariest or funniest moment. For example, in Lethal Company: proximity voice chat with room echo; you hear teammates only when close or via walkie-talkies.

**왜 다른 게임에도 통하나:** Any co-op game where separation is possible gains tension and comedy when communication depends on position.

**적용법**
- Build in-game positional voice with falloff and room reverb rather than relying on Discord.
- Add items or roles (walkie-talkies, radios) that extend range at a cost (slot, battery).
- Design levels that naturally split groups (branching corridors, vertical shafts).

**함정**
- Without a reason to split up, proximity chat is just a worse Discord.
- Players bypass it with external voice apps; make in-game audio better than the alternative (echo, muffling, avatar mouth).
- Ethics: Voice features with minors need age verification and moderation on Roblox and consoles.

**잘 맞는 카테고리:** 협동·파티·소셜

**실제 게임 사례**
- **Lethal Company (리썰 컴퍼니)**: Proximity voice chat with room echo; you hear teammates only when close or via walkie-talkies; dead players' voices are cut off for the living but keep talking with each other.

**같이 쓰면 좋은 패턴:** [noise-attracts-threat](challenge.md#noise-attracts-threat), [mystery-consumable-gamble](discovery.md#mystery-consumable-gamble), [co-carry-physics](fellowship.md#co-carry-physics), [rising-quota-pressure](challenge.md#rising-quota-pressure)

---

## rescue-is-a-mechanic
**Rescue is a mechanic** · 구조가 곧 메커니즘 — 장르 특화 · 재미: fellowship, sensation · 제작 비용: 낮음  
패널 점수: 제작 3 · 심리 4 · 이식 4 · 시장 4 (5점 만점)
Core traversal or survival depends on teammates physically helping (grab a hand, boost, revive), and when the designated defender falls anyone can pick up their key item and become the hero.

**왜 다른 게임에도 통하나:** Last-second saves are among the strongest co-op emotions and cost little to implement.

**적용법**
- Add hand-grab, boost and revive actions that work only with another player.
- Create failure states (exhaustion, unconsciousness) that only a teammate can reverse within a short window.
- Let fallen players come back through a teammate action (carrying.
- Make the item visible on the map.
- A parry.
- A ghost revive).

**함정**
- Solo play becomes miserable; scale or provide alternatives.
- Repeated rescues of the same player can create resentment.

**잘 맞는 카테고리:** 로그라이트·런 기반, 협동·파티·소셜, 생존·샌드박스·자동화, 액션·메트로배니아·플랫포머, 로블록스

**실제 게임 사례**
- **Cuphead (컵헤드)**: Two-player local co-op (Cuphead and Mugman), where a downed partner can be revived by parrying their ghost.
- **Don't Starve Together (돈 스타브 투게더)**: Co-op for up to 6 with character roles (Wickerbottom crafts books, Wigfrid fights, Warly cooks), ghost players who must be revived, and shared base resources.
- **Murder Mystery 2 (머더 미스터리 2)**: Dropped gun when the Sheriff dies lets any Innocent grab it and become the hero.
- **PEAK (피크)**: Players can grab a falling friend's hand, boost each other, share consumables and revive unconscious teammates with items or at end-of-level altars; a monster (the Scoutmaster) appears if a player strays about 200 m above the group.
- **R.E.P.O. (레포)**: Physics also applies to players and monsters - bodies ragdoll, monsters can be hit with objects, and dead players leave a head that teammates can carry back to revive them.
- **Slay the Spire 2 (슬레이 더 스파이어 2)**: Online co-op for up to 4 players via Steam friend invites; each player has their own deck, co-op-only cards create team synergies, and a fallen player returns at 1 HP after the fight if a teammate survives.

**같이 쓰면 좋은 패턴:** [interlocking-survival-meters](challenge.md#interlocking-survival-meters), [co-carry-physics](fellowship.md#co-carry-physics), [proximity-voice-as-mechanic](fellowship.md#proximity-voice-as-mechanic), [shared-daily-seed](fellowship.md#shared-daily-seed)

> 패널 토론: Merged hero hand-off here because they deliver the same mechanic and feeling.

---

## shared-clock-race
**Shared clock race (winner accelerates timer)** · 1등이 시간을 빠르게 — 시그니처 훅 · 재미: fellowship, challenge · 제작 비용: 낮음  
패널 점수: 제작 3 · 심리 3 · 이식 4 · 시장 3 (5점 만점)
Everyone plays the same course on one timer; when someone finishes, the timer speeds up for the rest. For example, in Tower of Hell: all players share one tower and one 8-minute timer.

**왜 다른 게임에도 통하나:** Turns solo challenges into social races with built-in late-round panic.

**적용법**
- Start all players together.
- Show other players' progress.
- Accelerate the clock on first finish.

**함정**
- Experts end rounds too fast for newcomers.
- Losing because of someone else's speed can feel unfair.

**잘 맞는 카테고리:** 로블록스

**실제 게임 사례**
- **Tower of Hell (타워 오브 헬)**: All players share one tower and one 8-minute timer; when someone wins, the timer multiplier doubles for everyone still climbing.

**같이 쓰면 좋은 패턴:** [losable-physical-progress](challenge.md#losable-physical-progress), [random-section-assembly](discovery.md#random-section-assembly), [instantly-readable-clip](fellowship.md#instantly-readable-clip), [one-more-run](submission.md#one-more-run)

---

## shared-daily-seed
**Shared daily seed** · 모두에게 같은 오늘의 맵 — 시그니처 훅 · 재미: fellowship, discovery · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 3 · 이식 4 · 시장 4 (5점 만점)
The level layout or map rotates once per real day at a fixed time, identical for every player. Everyone talks about the same mountain or dungeon today, and tomorrow brings a new one.

**왜 다른 게임에도 통하나:** A shared daily seed creates common conversation and fair comparison in any procedural game.

**적용법**
- Generate content from a date-based seed.
- Rotate at a fixed global time and show a countdown.
- Keep a few fixed anchor sections so the run stays learnable.
- Seed from UTC date and show a share string at the end.
- Add a daily leaderboard or shared talking point.

**함정**
- A bad seed spoils a whole day.
- Players in different time zones get uneven windows.

**잘 맞는 카테고리:** 협동·파티·소셜

**실제 게임 사례**
- **PEAK (피크)**: The mountain layout and biome variants rotate every 24 hours at 17:00 UTC for all players; later biomes alternate between pairs (Tropics/Roots, Alpine/Mesa, Caldera/Kiln).

**같이 쓰면 좋은 패턴:** [mystery-consumable-gamble](discovery.md#mystery-consumable-gamble), [interlocking-survival-meters](challenge.md#interlocking-survival-meters), [co-carry-physics](fellowship.md#co-carry-physics), [proximity-voice-as-mechanic](fellowship.md#proximity-voice-as-mechanic)

---

## shared-fragile-base
**Shared fragile base** · 함께 지키는 연약한 기지 — 시그니처 훅 · 재미: fellowship, challenge, discovery · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 3 · 이식 4 · 시장 4 (5점 만점)
The whole team depends on one breakable or fuelled object (fire, generator, a train that is also the moving base), framed as keeping people alive against a hostile world.

**왜 다른 게임에도 통하나:** Any co-op game benefits from one shared stake that forces communication.

**적용법**
- Make the base consume a resource over time.
- Require someone to stay and maintain it.
- Let threats target it.
- Show distance remaining.
- Give a central, visible life-support structure (furnace).

**함정**
- One player stuck babysitting is bored - give the keeper something to do.
- When the base dies everyone loses at once.
- Which can feel unfair to players far away.

**잘 맞는 카테고리:** 로블록스, 모바일 캐주얼·경쟁

**실제 게임 사례**
- **99 Nights in the Forest (숲속의 99일 밤)**: Squads of up to four split roles naturally - one keeps the fire, others scout, chop or fight; friends join via Roblox's friend-join and private servers.
- **Dead Rails (데드 레일즈)**: Train fuel burns constantly; leaving the train to loot risks it running dry or zombies boarding while you are away.
- **Dead Rails (데드 레일즈)**: Squads split jobs - driver/stoker, looters, defenders on the roof.
- **Dead Rails (데드 레일즈)**: Procedural landmarks along the line (towns, forts, a castle, a lab) with unique loot and bosses.
- **Whiteout Survival (화이트아웃 서바이벌)**: Survival framing. A central furnace, temperature readouts, survivors who get sick at night if the furnace is off, and storm warnings.

**같이 쓰면 좋은 패턴:** [friend-squad-roles](fellowship.md#friend-squad-roles), [greed-vs-tempo](challenge.md#greed-vs-tempo), [one-rule-per-monster](challenge.md#one-rule-per-monster), [genre-shift-reveal](narrative.md#genre-shift-reveal)

> 패널 토론: Merged moving base, warmth survival framing here because they deliver the same mechanic and feeling.

---

## shared-restock-shop
**Shared server stock** · 서버 공용 상점 — 장르 특화 · 재미: fellowship, discovery, expression · 제작 비용: 낮음  
패널 점수: 제작 3 · 심리 3 · 이식 3 · 시장 4 (5점 만점)
Random stock (a shop, a conveyor belt of items, other players' pulls) is the same for everyone in the server and refreshes on a short visible clock, so the server reacts together.

**왜 다른 게임에도 통하나:** A shared clock turns solo shopping into a group event and creates appointment play in short slices.

**적용법**
- Show the countdown on screen at all times.
- Make rare stock appear rarely and sell out per player or per server.
- Announce rare stock to the server so players call it out together.
- Show recent pulls from friends and random players.
- Show rarity and price clearly on each item.

**함정**
- Too short a timer makes it noise; too long removes the heartbeat.
- Paid restock skips can feel unfair if rare items are only practically reachable with money.
- Paid rerolls read as paywall (player petitions).
- Ethics: Paid restock skips risk pay pressure; keep restock earned.

**잘 맞는 카테고리:** 로블록스, 모바일 RPG·방치형·수집형

**실제 게임 사례**
- **99 Nights in the Forest (숲속의 99일 밤)**: Diamonds (earned from chests, badges, the repeatable Cultist Stronghold, or bought) unlock classes with distinct perks and talents; a rotating "stock" decides which classes are buyable.
- **Blox Fruits (블록스 피스 / 블록스 프루츠)**: Fruits spawn randomly in the world on a timer and despawn; the fruit dealer's stock rotates on a schedule; a gamepass notifier announces spawns.
- **Grow a Garden (그로우 어 가든)**: One seed shop and gear shop shared by the whole server restocks every 5 minutes with a random stock; rare seeds appear briefly and the restock countdown is always visible.
- **Pokémon TCG Pocket (포켓몬 카드 게임 Pocket)**: Wonder Pick — browse packs friends and random players opened, spend stamina to pick one random card from their five; opener gets a thanks reward.
- **Steal a Brainrot (스틸 어 브레인롯)**: A single conveyor shared by the server sends random Brainrots of different rarities past every base; rare ones show up briefly and anyone with cash can grab them first.

**같이 쓰면 좋은 패턴:** [world-jackpot-event](discovery.md#world-jackpot-event), [player-trading-economy](fellowship.md#player-trading-economy), [visible-status-in-shared-spaces](fellowship.md#visible-status-in-shared-spaces), [stealable-income-engine](challenge.md#stealable-income-engine)

> 패널 토론: Merged pick from others' luck, shared loot conveyor here because they deliver the same mechanic and feeling.

---

## tiny-hidden-role-round
**Tiny hidden-role round** · 짧은 숨은 역할 라운드 — 시그니처 훅 · 재미: fellowship, fantasy, challenge · 제작 비용: 낮음  
패널 점수: 제작 3 · 심리 4 · 이식 3 · 시장 5 (5점 만점)
A 2-4 minute round with three roles (killer, detective, innocent) that kids understand without tutorial. Each round randomly assigns one rare high-power role (murderer, killer); waiting for it drives replay.

**왜 다른 게임에도 통하나:** Minimal rules, maximal social drama; fits any multiplayer party game.

**적용법**
- Show role card at round start.
- Give innocents a busywork objective (coins).
- Give the detective one risky shot.

**함정**
- Teaming and metagaming in public lobbies.
- Long droughts frustrate - add pity timers.

**잘 맞는 카테고리:** 로블록스

**실제 게임 사례**
- **Forsaken (포세이큰)**: Being the killer is a rare, high-agency turn; survivors coordinate rescues and stuns.
- **Murder Mystery 2 (머더 미스터리 2)**: Hidden roles with asymmetric goals; the Murderer must hide in a crowd; the Sheriff gets one gun and a miss can kill an Innocent.
- **Murder Mystery 2 (머더 미스터리 2)**: Being picked as the Murderer (random, with a visible chance boost via perks) gives a short power-trip round.

**같이 쓰면 좋은 패턴:** [asymmetric-1-vs-many](challenge.md#asymmetric-1-vs-many), [one-rule-per-monster](challenge.md#one-rule-per-monster), [rescue-is-a-mechanic](fellowship.md#rescue-is-a-mechanic), [collection-checklist](discovery.md#collection-checklist)

> 패널 토론: Producer and transfer folded it into licensed-betrayal; kept separate because a 2-4 minute three-role round that kids learn without a tutorial is a different product from long-form deduction.

---

## visible-status-in-shared-spaces
**Visible status in shared spaces** · 모두가 보는 공간의 지위 표시 — 장르 특화 · 재미: fellowship, expression, challenge · 제작 비용: 보통  
패널 점수: 제작 2 · 심리 4 · 이식 3 · 시장 5 (5점 만점)
Show players' gear, cosmetics and rankings in shared spaces, and sell items that change how you look to others but never your power.

**왜 다른 게임에도 통하나:** An audience makes numbers meaningful in any progression game.

**적용법**
- Add a shared hub or inspect panel.
- Award limited cosmetics to top rankers.
- Place player bases or plots in one shared map.
- Mark paid items visually (star, tag).
- Render rare items with oversized or glowing visuals.

**함정**
- Without catch-up, late joiners churn.
- Visible wealth gaps can discourage new players; give newcomers a quick early showpiece.

**잘 맞는 카테고리:** 모바일 RPG·방치형·수집형, 로블록스

**실제 게임 사례**
- **AFK Journey (AFK: 새로운 여정)**: Fresh-server placement, daily ranked activities, ranker showcases and limited cosmetics, guild halls showing offline members.
- **Blox Fruits (블록스 피스 / 블록스 프루츠)**: Devil-fruit-style powers (Dragon, Kitsune, Dough, etc.) with flashy, screen-filling moves; mythical fruits as the visible status tier.
- **Brookhaven RP (브룩헤이븐 RP)**: Paid Premium (around 275 Robux) and VIP passes unlock star-marked mansions, helicopters, jets, special chat tags and no house-switch cooldown; paid cars differ by look, not speed.
- **Grow a Garden (그로우 어 가든)**: Gardens sit side by side on one server map; anyone can walk into a neighbour's plot and see what they have grown, including oversized and mutated fruit.
- **Legend of Mushroom (버섯커 키우기)**: Event leaderboards with exclusive mounts for top ranks, guild towns, inspect-and-compare panels, guild-vs-guild and a 3-player daily boss.
- **MapleStory: Idle RPG (메이플 키우기)**: Guilds unlock extra progression, raids and boss fights; seasonal leaderboards inside and between guilds; party stages, town visits and real-time chat; premium cosmetics are visible to everyone in shared spaces.

**같이 쓰면 좋은 패턴:** [world-jackpot-event](discovery.md#world-jackpot-event), [player-trading-economy](fellowship.md#player-trading-economy), [shared-restock-shop](fellowship.md#shared-restock-shop), [every-roll-pays-something](submission.md#every-roll-pays-something)

> 패널 토론: Producer scored it 2 against market's 5; kept as situational because it is strong in the genres it fits, even if narrow; merged status, not power, monetisation here because they deliver the same mechanic and feeling.
