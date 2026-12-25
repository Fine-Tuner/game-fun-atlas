# 협동·파티·소셜 게임 분석 (11개)

## among-us
**Among Us (어몽 어스)** · 2018 · Innersloth · social-deduction, party, multiplayer
**고유 훅:** Splits play into two phases with different rules for speech - a silent, spatial phase where evidence is generated, and a short timed meeting where the only weapon is talk - so the action half feeds the argument half.
A digital Mafia/Werewolf where silent task-walking around a ship produces alibis and suspicions, and short voice/text meetings turn them into lies, accusations and ejections.

**첫 5~10분:** You are told in a full-screen reveal whether you are Crewmate or Impostor, then dropped on a small map with a task list and an arrow. Within two minutes a body is reported, the meeting screen pops up, and you are already defending where you were. The role reveal plus the first accusation teach the whole game without a tutorial.

**코어 루프:** Secret role reveal (Crewmate or 1-3 Impostors among 4-15 players) → Crewmates walk to tasks on the map; Impostors fake tasks, vent, sabotage and kill on a cooldown → A body report or emergency button freezes everyone into a meeting → Timed discussion, then vote; the top-voted player is ejected (or skip) → Repeat until tasks are done, all Impostors are out, or Impostors reach parity → Lobby resets in seconds; host tweaks settings and roles for the next round

**재미 요소**
- **[교류] Hidden-role assignment (1-3 Impostors) with a lose condition of parity; everyone talks only during meetings and votes to eject one player through the airlock.**  
  Lying to friends' faces is socially taboo outside the game, so the game licenses it. The thrill is double - getting away with a lie as Impostor, or catching a friend's tell as Crewmate. Every accusation is personal, which makes the stories retellable.  
  패턴: [허락된 배신](../patterns/fellowship.md#licensed-betrayal)
- **[도전] Tasks are mundane minigames placed around the map. They give Crewmates a reason to split up, create alibis (who was where), and give Impostors something to fake. Visual tasks (e.g. the medbay scan) show an animation others can see and clear you.**  
  The tasks are an evidence generator, not the fun itself. They create the spatial memory ("I saw Red in Electrical") that meetings argue over, and visual tasks act as hard proof that can be turned off by the host to make games harder.  
  패턴: [허락된 배신](../patterns/fellowship.md#licensed-betrayal)
- **[교류] Strict speech rules - no talking outside meetings, dead players become ghosts who cannot speak to the living but still finish tasks; meetings have a discussion timer.**  
  Silence turns every observation into private knowledge that must be traded at the meeting, and it creates comic pressure. Ghosts who saw the murder but cannot speak watch their friends get it wrong, which is a delicious form of dramatic irony.  
  패턴: [허락된 배신](../patterns/fellowship.md#licensed-betrayal), [죽은 사람들의 관전 수다](../patterns/fellowship.md#dead-chat-commentary)
- **[도전] Impostor toolkit - kill cooldown, vents for teleporting between rooms, sabotages (lights cut vision, reactor/oxygen force everyone to a timed fix), doors locking.**  
  Gives the minority side agency to manufacture chaos and split the group, so the Impostor role feels like planning a heist rather than just hiding. Sabotage creates crowds and confusion that make a kill plausible.  
  패턴: [허락된 배신](../patterns/fellowship.md#licensed-betrayal)
- **[표현] Hosts customise speed, vision, kill cooldown, number of emergency meetings, task counts, visual tasks and confirm ejects; later updates added roles and Hide and Seek mode.**  
  Groups tune difficulty and house rules to their own culture, so the same simple game fits kids, casual friends and competitive streamers. Rules feel owned by the group.  
  패턴: [방장이 조절하는 규칙](../patterns/fellowship.md#host-tunable-ruleset)
- **[감각] Blob-astronaut avatars in bright colours named by colour ("Red is sus"), full-screen kill animation flashes and the ejection screen ("X was not The Impostor").**  
  Colour names are instantly sayable in a heated argument, and the cartoon tone keeps murder and accusations light enough to laugh at. The ejection reveal is a dramatic payoff after each vote.  
  패턴: [허락된 배신](../patterns/fellowship.md#licensed-betrayal), [한눈에 읽히는 장면](../patterns/fellowship.md#instantly-readable-clip)

**수익 모델:** Paid on PC/console (about US$5); free on mobile with ads and cosmetic purchases. Cosmetics never affect deduction, which keeps the social game fair.

**따라 하면 안 되는 점**
- No built-in voice chat for years; public lobbies relied on slow text chat and Discord, and rage-quitting had no penalty.
- Server overload and bugs during the 2020 peak; hard to find good public rooms.
- Mobile ads and controls (and Switch text input) felt clunky.
- Public lobbies degrade into instant accusations or hackers; the game depends on group etiquette.

**교훈**
- Separate the phase that generates evidence from the phase that argues about it; each makes the other matter.
- Give players a mundane activity that creates alibis; busywork becomes meaningful when others watch it.
- Restricting when and who can speak creates drama, not frustration, if the rule is clear and short.
- Keep the rules simple and let host settings absorb different play cultures.
- A game can be relaunched by streamers years later if it produces readable social drama.

<sub>근거 6건 확인됨 · status: draft</sub>

---

## buckshot-roulette
**Buckshot Roulette (벅샷 룰렛)** · 2023 · Mike Klubnika · tabletop, horror, strategy, push-your-luck
**고유 훅:** Turns pure-luck Russian roulette into probability play by announcing the shell count (e.g. 2 live, 3 blank) and letting a blank fired at yourself grant another turn, so each trigger pull is a calculated, nerve-wracking bet.
Russian roulette with a shotgun against a sinister Dealer - you are told how many live and blank shells are loaded, then shoot yourself or the Dealer, using items like a magnifying glass or handcuffs to bend the odds.

**첫 5~10분:** You sign a waiver, sit across from the Dealer in a grimy nightclub backroom, and see a few red and grey shells loaded. You do the mental maths, point the shotgun at your own head because blanks outnumber lives, hear the click, and get to shoot again. The whole game is taught in one round.

**코어 루프:** Dealer shows the round's shell mix, then loads them in random order → On your turn, use items, then shoot the Dealer or yourself → A blank at yourself keeps your turn; a live shell costs a life (defibrillator charge) and passes the gun → When the shotgun empties, a new mix and new random items are dealt → Win three rounds of increasing lives and items; round 3 ends in sudden death → Optional Double or Nothing mode doubles the payout endlessly; multiplayer pits up to 4 players

**재미 요소**
- **[도전] The number of live and blank shells is revealed at load (order is hidden); shooting yourself with a blank grants another turn.**  
  Players can count shells and compute odds, so luck becomes a decision under risk; self-shooting is a tempting gamble that feels brave and smart when it works and horrifying when it does not.  
  패턴: [확률은 알고 순서는 모른다](../patterns/challenge.md#known-odds-hidden-order), [적 의도 공개](../patterns/challenge.md#telegraphed-intent)
- **[도전] Random consumable items each reload (from round 2, capped at 8) - magnifying glass reveals the chambered shell, handcuffs skip the opponent's turn, hand saw doubles damage, beer ejects the current shell, cigarettes heal one charge; later items like an inverter or burner phone add more information tricks.**  
  Items turn probability into combo puzzles ("cuff, saw, check, shoot"), giving agency and memorable swing turns. Information items are the most satisfying because they convert doubt into certainty at the right moment.  
  패턴: [확률은 알고 순서는 모른다](../patterns/challenge.md#known-odds-hidden-order)
- **[감각] Grungy, low-poly nightclub backroom with industrial music, the Dealer's uncanny face, the defibrillator lives, and a physical shotgun pumping, sawing and firing.**  
  Lo-fi horror atmosphere makes a simple table game feel deadly; physical animations give each decision weight and ritual.  
  패턴: [점점 위험해지는 벌칙 룰렛](../patterns/challenge.md#escalating-consequence-roulette), [허우적대는 몸 개그](../patterns/sensation.md#clumsy-body-comedy)
- **[도전] Double or Nothing mode - after beating the Dealer you can keep playing to double winnings indefinitely, losing everything on death.**  
  Classic push-your-luck greed loop; the cash-out decision is a tense self-test that extends a 20-minute game into an endless one.  
  패턴: [들고 돌아와야 내 것](../patterns/challenge.md#extract-or-lose-it)
- **[교류] Watchable premise - a one-line hook (shotgun Russian roulette in a nightclub backroom), short rounds and visible stakes; viewers can do the shell maths along with the streamer.**  
  Spectators understand the stakes instantly and can shout advice, which made it spread on Twitch, TikTok and YouTube; the developer credits how engaging it is to watch.  
  패턴: [한눈에 읽히는 장면](../patterns/fellowship.md#instantly-readable-clip)

**수익 모델:** Very cheap premium (about US$3 on Steam, originally a tiny itch.io release); no microtransactions.

**따라 하면 안 되는 점**
- Very short single-player content; mastered quickly.
- Dealer AI and item randomness can feel swingy or unfair in late rounds.
- Multiplayer arrived later and has limited depth.

**교훈**
- Reveal the odds but hide the order; that turns gambling into a decision game.
- Give players a risky self-targeting option that rewards tempo.
- Information-revealing items are the most satisfying power-ups in luck games.
- A one-sentence premise plus visible stakes makes a game streamable.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## content-warning
**Content Warning (콘텐츠 워닝)** · 2024 · Landfall · co-op, horror, comedy
**고유 훅:** The camera is the loot - you do not collect objects, you collect footage, and the game scores how dangerous and how on-screen the monster was, so players deliberately walk into danger for the shot and then watch their own movie together.
Up to four would-be influencers dive into a monster-filled underworld with a single camera, film scares and stunts, and upload the footage to SpookTube to hit a view quota within three days.

**첫 5~10분:** You wake up in a house on Sky Island, pick up the camera, and take the diving bell down. Someone films a friend getting dragged away by a creature, you laugh in panic, return to the surface, and watch the recording on the TV as views tick up. The recap is the reward you didn't expect.

**코어 루프:** Buy gear at the kiosk (lights, med kits, gadgets, emotes) with 3 item slots per player → Dive once per day in the diving bell; oxygen lasts about 500 seconds below → Find monsters and film them, ideally up close, interacting or in funny situations → Get the camera back to the surface (if the camera holder dies, someone must retrieve it) → Upload each recording once and watch it together on the TV; views earn money → Hit the view quota in 3 days or lose everything; sponsor side jobs pay Meta-coins for cosmetics

**재미 요소**
- **[표현] One shared camera records footage; SpookTube views depend on monster danger, screen prominence and player interactions; emotes and props can be bought to make better content.**  
  Turns the horror flinch into its opposite - players run toward monsters for the shot. Being the director and the actor at once is a creative goal, and the scoring rewards bravery and comedy rather than survival.  
  패턴: [촬영 영상이 전리품](../patterns/expression.md#footage-as-loot)
- **[교류] After the dive, the group watches the uploaded clip together on the in-game TV while views and comments roll in.**  
  A built-in replay theatre turns the session into a shared highlight reel; reliving a friend's death from a funny angle produces a second wave of laughter and gives everyone a story to retell.  
  패턴: [하이라이트 다시 보기](../patterns/fantasy.md#post-clear-highlight-replay)
- **[도전] Three-day view quota, one dive per day, one upload per recording, oxygen timer underground; failing the quota wipes money and gear.**  
  Scarcity of dives and film makes each run's footage precious, so groups plan shots and take greater risks on the last day - a classic rising-stakes structure.  
  패턴: [짧은 마감의 오르는 할당량](../patterns/challenge.md#rising-quota-pressure)
- **[발견] About 32 monsters with distinct behaviours and procedurally generated rooms in the Old World.**  
  New monsters are both threats and content - discovering a never-seen creature is exciting because it is worth more views, so curiosity and the scoring align.  
  패턴: [촬영 영상이 전리품](../patterns/expression.md#footage-as-loot)
- **[교류] Launched free for the first 24 hours on April 1 (Landfall's April Fools tradition), then paid.**  
  A time-limited free claim removes the "one friend doesn't own it" barrier for groups and creates urgency and a viral spike; 6.2 million claims seeded huge friend networks.

**수익 모델:** Premium (about US$8) after a 24-hour free launch; Meta-coins from sponsor quests buy cosmetics in-game, no real-money store.

**따라 하면 안 되는 점**
- Thin content once the monster list is known; short lifespan for many groups.
- Retention dropped sharply after the free launch spike.
- Bugs and unstable lobbies around launch.

**교훈**
- Score the behaviour you want; rewarding the shot instead of survival flips how players treat danger.
- Give the group a built-in way to rewatch the session's highlights.
- A limited free window can remove the group-purchase barrier for co-op games.
- Making the game's theme a parody of streaming gets streamers to play it.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## fall-guys
**Fall Guys (폴 가이즈)** · 2020 · Mediatonic · party, battle-royale, platformer
**고유 훅:** Battle royale structure without weapons - elimination comes from a TV game show's obstacle courses (inspired by Takeshi's Castle and Total Wipeout), with deliberately clumsy ragdoll bodies that make losing funny.
A game-show battle royale where dozens of wobbly jellybeans race through randomly chosen obstacle, survival, team and logic rounds, eliminated round by round until one wins a crown.

**첫 5~10분:** You queue, a game-show host intro plays, and 40+ beans sprint down a course of spinning hammers and doors. You get bumped, fall, laugh, qualify on the last second, and the next round is a completely different game. Within five minutes you have played three minigames and either won or watched the finalists.

**코어 루프:** Queue into a show with dozens of players → Play a random round (race, survival, team, points, logic) with a cut-off for qualification → Survivors advance; eliminated players can spectate or requeue instantly → Final round decides one winner who earns a crown → Earn currency and season pass progress for cosmetics; seasons add themed rounds

**재미 요소**
- **[감각] Wobbly ragdoll physics, dives and grabs; falling over is intentional because the team believed falling is funny.**  
  Clumsy bodies make failure slapstick rather than humiliating, so losing does not feel bad, and mass pile-ups are spectacle. Imprecision levels the field between skilled and casual players.  
  패턴: [허우적대는 몸 개그](../patterns/sensation.md#clumsy-body-comedy)
- **[도전] Rounds must be simple, replayable and capable of memorable one-in-a-million moments; each mode should be explainable in three words; the target difficulty is when players blame themselves for failing.**  
  Instant readability means no learning time between rounds, and self-blame produces "one more go" rather than quitting. Memorable moments generate clips and stories.  
  패턴: [세 단어로 말하는 규칙](../patterns/challenge.md#three-word-rules), [너그러운 입력 판정](../patterns/challenge.md#forgiving-input)
- **[발견] Each show draws rounds at random from several types (Course, Survival, Points, Team, Logic, Final), so no two shows are the same and rounds vary in skill demand.**  
  Variety resets attention every two minutes and gives different players their moment; a weak racer might win the logic round. Uncertainty about the next round keeps anticipation high.  
  패턴: [2~3분 압축 매치](../patterns/challenge.md#compressed-match-arc)
- **[교류] Mass elimination with a cut-off count per round and team rounds (e.g. Wall Guys, team games) that create brief cooperation among strangers.**  
  Battle royale tension (only one wins) without violence; team rounds create temporary alliances and grudges, and grabbing other players creates spontaneous rivalries.  
  패턴: [2~3분 압축 매치](../patterns/challenge.md#compressed-match-arc)
- **[표현] Vinyl-toy-inspired bean characters with extensive costume cosmetics; themed seasons (e.g. medieval) bring new rounds and outfits together.**  
  Costumes are visible in a crowd of 40 beans, giving identity and status; seasonal themes create fresh novelty for both play and collection.  
  패턴: [규칙은 그대로, 내용은 순환](../patterns/discovery.md#rotating-setting-same-rules)

**수익 모델:** Started premium (US$20) with cosmetics; became free-to-play in 2022 with a season pass (Fame Pass), Show-Bucks currency and a cosmetic shop. Cosmetics never affect play.

**따라 하면 안 되는 점**
- Imprecise ragdoll controls and grabbing can feel unfair.
- Limited round variety and repetitive rounds; vaulting levels hurt replay.
- Cheaters on PC at launch and server problems.
- After the free-to-play move, shop prices and slow content drew a

**교훈**
- Clumsy, wobbly control makes losing funny and narrows skill gaps in party games.
- Rules you can explain in three words let strangers jump into any round instantly.
- Tune difficulty so players blame themselves, not the game.
- Randomising round types in a session keeps attention and lets different players shine.
- Battle royale tension does not need weapons.

<sub>근거 6건 확인됨 · status: draft</sub>

---

## it-takes-two
**It Takes Two (잇 테이크 투)** · 2021 · Hazelight Studios · co-op, action-adventure, platformer, puzzle
**고유 훅:** Mandatory two-player design with a new pair of interlocking abilities every chapter (nail and hammer, magnet poles, time rewind and clone), so the partners must constantly relearn how to need each other.
A two-player-only co-op romantic comedy where a divorcing couple turned into dolls must work together; every chapter gives each player a new, complementary ability that is rarely reused.

**첫 5~10분:** Cody and May argue about divorce, their daughter cries over dolls, and the parents wake up as those dolls. Within minutes you are given different tools and a ledge only reachable if one player helps the other, plus a talking therapy book telling you to cooperate. The theme and the mechanic are introduced as the same thing.

**코어 루프:** Enter a themed chapter with a fresh ability pair for each player → Solve platforming and puzzle setups that need both abilities together → Fight set-piece bosses that remix the chapter's abilities → Discover optional competitive minigames hidden along paths → Watch story scenes that frame the next chapter; abilities change again → Finish the 12-15 hour campaign together

**재미 요소**
- **[교류] No single-player mode; split-screen on one screen, local or online; each player has different abilities that only work in combination (e.g. Cody throws nails as anchors, May swings on them with a hammer head).**  
  Interdependence is enforced, so every success is shared and communication is the core skill. Each player constantly sees what the other sees, which builds trust and turns the couch into the game's real stage.  
  패턴: [맞물리는 협동 능력](../patterns/fellowship.md#interlocking-abilities)
- **[발견] Each chapter introduces new mechanics tied to its setting and story, then discards them; the team deliberately avoided reusing mechanics so each stays special.**  
  Constant novelty keeps both players in the curious beginner state together, so a skill gap between partners rarely forms. Players never get bored because a mechanic is retired before it is milked.  
  패턴: [매 판 새 장난감](../patterns/discovery.md#new-toy-every-level)
- **[교류] Optional competitive minigames (roughly two dozen by community count) (e.g. whack-a-mole, tug of war, shuffleboard) hidden in levels, with a persistent win counter between the two players.**  
  Short bursts of friendly rivalry relieve the constant cooperation and give pairs bragging rights; finding them also rewards exploration.
- **[서사] A romantic-comedy story about a couple who must cooperate to get back to their daughter; the guiding word for the project was collaboration, and gameplay is meant to carry the narrative.**  
  When the story's theme is the same as the mechanic, players feel the relationship arc through their hands - the real pair at the couch mirrors the fictional couple.  
  패턴: [규칙으로 감정 전하기](../patterns/narrative.md#mechanics-as-metaphor)
- **[교류] Friend's Pass lets one buyer invite a friend to play online for free.**  
  Removes the biggest barrier for a two-player-only game (both must buy) and turns every buyer into a recruiter, mirroring couch co-op where only one copy is needed.
- **[감각] Genre-hopping set pieces (shooter, racing, flight, fighting, rhythm sequences) with Pixar-like presentation and heavy polish on short scenes.**  
  Each scene feels like a movie moment; the variety and spectacle keep energy high and make it watchable for others in the room.  
  패턴: [매 판 새 장난감](../patterns/discovery.md#new-toy-every-level)

**수익 모델:** Premium (about US$40) with Friend's Pass; no microtransactions.

**따라 하면 안 되는 점**
- Story and writing tone are uneven; the protagonists can be unlikeable.
- Dr. Hakim, the talking book, was widely found irritating.
- Some scenes (notably a cruel sequence with the daughter's toy) felt tonally jarring.
- Little replay value for a linear campaign once completed.

**교훈**
- If cooperation is the point, make abilities interlock so neither player can progress alone.
- Retire mechanics before they get stale; novelty keeps mismatched partners on equal footing.
- Let the theme of the story be the mechanic the players perform.
- Remove purchase friction for the second player in mandatory co-op.
- Sprinkle small competitive breaks inside a cooperative experience.

<sub>근거 7건 확인됨 · status: draft</sub>

---

## lethal-company
**Lethal Company (리썰 컴퍼니)** · 2023 · Zeekerss · co-op, horror, extraction, roguelite
**고유 훅:** A horror game designed to be laughed at - Zeekerss calls it a game about laughing at death - where proximity voice chat makes friends vanish mid-sentence and the dead stay in the call to commentate.
Four employees loot scrap from procedurally generated facilities on hostile moons to hit a rising profit quota, while proximity voice and slapstick monsters turn death into comedy.

**첫 5~10분:** You spawn in the ship orbiting a moon, read a few terminal commands, land, and walk into a dark facility with a flashlight. Someone gets separated, their voice fades, a scream echoes down a corridor, and the survivors carry a cash register back to the ship before midnight. The first quota deadline is visible from minute one.

**코어 루프:** Route the ship to a moon via the terminal (riskier moons pay better and may cost credits) → Enter the procedurally generated facility in a group; split up to cover ground → Find scrap (4 hand slots plus weight), avoid traps and creatures, keep in voice range or use walkie-talkies → One player stays on the ship terminal to watch the radar, open doors and disable turrets → Return before the ship auto-departs at midnight; if nobody alive is aboard, the scrap is lost → Sell scrap at the Company moon to meet the 3-day quota; quotas rise every cycle → Spend credits on tools and ship furniture; fail a quota and the crew is ejected into space

**재미 요소**
- **[교류] Proximity voice chat with room echo; you hear teammates only when close or via walkie-talkies; dead players' voices are cut off for the living but keep talking with each other.**  
  Communication itself becomes a resource you can lose. The moment a friend's voice cuts out mid-scream is scarier than any monster, and the dead commentating together converts fear into laughter, so the session alternates between terror and comedy.  
  패턴: [거리 기반 음성 채팅](../patterns/fellowship.md#proximity-voice-as-mechanic), [죽은 사람들의 관전 수다](../patterns/fellowship.md#dead-chat-commentary)
- **[도전] Profit quota due every 3 days that rises each cycle; selling price and moon choice are the levers; failing means game over for the whole crew.**  
  A clear shared number gives the chaos a purpose and a ticking clock. Greed vs safety ("one more trip inside?") is decided as a group, so arguments about risk are part of the fun and the run builds toward a dramatic last day.  
  패턴: [짧은 마감의 오르는 할당량](../patterns/challenge.md#rising-quota-pressure), [들고 돌아와야 내 것](../patterns/challenge.md#extract-or-lose-it)
- **[도전] Ship autopilot leaves at midnight; heavy two-handed scrap blocks ladders and slows you; scrap is lost if the whole crew dies.**  
  Hauling loot is a physical commitment that makes you vulnerable, so every big item is a tense escort mission. The midnight timer forces a "leave now or risk it all" decision every day.  
  패턴: [들고 돌아와야 내 것](../patterns/challenge.md#extract-or-lose-it)
- **[발견] Creatures with single readable rules - the Bracken flees when looked at, the Coil-head moves only when unobserved, the Thumper is fast but turns poorly, the Jester winds up then hunts everyone - learned by dying.**  
  Each monster is a puzzle with one rule, so the first encounter is a scary mystery and later ones become mastery ("everyone look at it!"). Learning happens socially - the group shares discoveries and tells each other stories of how they died.  
  패턴: [괴물마다 규칙 하나](../patterns/challenge.md#one-rule-per-monster)
- **[교류] Asymmetric ship operator role - the player at the terminal sees teammates on a radar, can open blast doors and disable turrets and landmines by typing codes.**  
  Gives a less brave or dead-weight player a vital job and creates a radio-operator fantasy; information asymmetry between the operator and the people inside creates frantic, funny coordination.  
  패턴: [친구끼리 나누는 역할](../patterns/fellowship.md#friend-squad-roles)
- **[감각] Lo-fi, grainy visuals with minimal UI that appears only when needed (e.g. climb prompt at the ladder), strong sound design and ragdoll deaths.**  
  Low-fidelity hides detail so the imagination fills the dark, and an unobtrusive UI keeps the horror tension. Ragdoll deaths make the end of a life a punchline instead of a punishment.  
  패턴: [허우적대는 몸 개그](../patterns/sensation.md#clumsy-body-comedy), [세계 안에 녹인 최소 UI](../patterns/sensation.md#diegetic-minimal-ui)

**수익 모델:** Premium, about US$10, no microtransactions; low price makes a whole friend group buy in together.

**따라 하면 안 되는 점**
- Limited content and missing systems at launch; long-term groups exhaust moons and monsters quickly.
- Solo play is weak; the game relies on friends to supply the fun.
- Rough visuals and occasional bugs/desync; heavy reliance on mods for variety.
- Updates were slow and sparse for a solo developer.

**교훈**
- Make communication a resource that can be cut; losing a friend's voice is a stronger scare than a monster.
- Let the dead keep talking - it turns failure into a comedy show and keeps eliminated players engaged.
- A single rising number plus a hard daily deadline gives emergent chaos a clear spine.
- Design monsters around one learnable rule so groups can discover and teach them.
- Horror and slapstick reinforce each other in co-op; tension makes the release of laughter bigger.

<sub>근거 7건 확인됨 · status: draft</sub>

---

## liars-bar
**Liar's Bar (라이어스 바)** · 2024 · Curve Animation · party, bluffing, card-game, multiplayer
**고유 훅:** Attaches a lethal physical consequence (revolver roulette with one bullet in six chambers) to a classic bluffing card game, so each called bluff becomes a tense, watchable execution moment in first person.
Four animal misfits sit around a dingy bar table playing bluffing games (Liar's Deck, Liar's Dice); anyone caught lying, or who wrongly calls a lie, must pull the trigger of a revolver or drink from a poison jar.

**첫 5~10분:** You sit as a pig, fox, dog or buffalo at a table, the table card is announced (King), and you play two cards face down claiming they are Kings. Someone calls "Liar!", the cards flip, and the loser lifts a revolver to their head while everyone watches. Within one round you understand the rules and the stakes.

**코어 루프:** A table card (Ace, King or Queen) is declared for the round → Players take turns playing 1-3 face-down cards claiming they match → The next player may call Liar; cards are revealed → The liar, or the wrong accuser, spins the revolver and pulls the trigger (chance grows as chambers are used) → Survivors continue; last player alive wins; other modes swap the roulette for poison drinks or special cards

**재미 요소**
- **[교류] Bluffing card game (based on Cheat/Bullshit) where claims are verbal and face-down, played over proximity voice with expressive animal avatars.**  
  Reading friends' voices and bluffing to their faces is a licensed social transgression; the table framing makes conversation, table talk and trash talk the game itself.  
  패턴: [허락된 배신](../patterns/fellowship.md#licensed-betrayal)
- **[도전] Losing a challenge means Russian roulette with a six-chamber revolver holding one bullet; survivors keep playing with worse odds next time.**  
  Escalating punishment gives each challenge real weight and a dramatic reveal; the accuser also risks the gun, so calling a lie is itself a bet. The trigger pull is a shared breath-holding moment for the table and viewers.  
  패턴: [점점 위험해지는 벌칙 룰렛](../patterns/challenge.md#escalating-consequence-roulette)
- **[감각] First-person seat at a grimy bar table, animal characters, the revolver raised to the head, a poison jar in Liar's Dice.**  
  Embodied presentation turns an abstract card game into a scene; the ritual of the gun is memorable and clip-friendly.  
  패턴: [점점 위험해지는 벌칙 룰렛](../patterns/challenge.md#escalating-consequence-roulette)
- **[교류] Streamer-driven spread - streams and YouTube videos with group play created a steadily rising player curve from about 2,000 to 113,000 concurrent players in three weeks.**  
  Viewers instantly understand bluffing and the gun, can see each player's reaction, and enjoy betrayal between familiar streamers; critics noted it is often more fun to watch than to play.  
  패턴: [한눈에 읽히는 장면](../patterns/fellowship.md#instantly-readable-clip)

**수익 모델:** Low-price premium early access (about US$7) with planned in-game cosmetics monetization at 1.0.

**따라 하면 안 되는 점**
- Elimination leaves players waiting with little to do; rounds can feel short and samey.
- Cheaters and toxic public lobbies.
- Critics argued it is more fun to watch than to play and popularity faded quickly.
- Very thin content beyond two core modes.

**교훈**
- Attach a dramatic, escalating consequence to an old social game to make it new.
- Make the accuser share the risk so calling a bluff is itself a gamble.
- Embodied table presentation turns abstract rules into a watchable scene.
- Plan for eliminated players; waiting kills retention in party games.

<sub>근거 4건 확인됨 · status: draft</sub>

---

## meccha-chameleon
**MECCHA CHAMELEON** · 2026 · lemorion_1224 · party, hide-and-seek, multiplayer
**고유 훅:** Camouflage is a drawing skill - instead of turning into a prop (Prop Hunt), you paint your own body to match the wall, light and texture, so hiding becomes an art challenge and getting found is a critique of your painting.
A 2-10 player hide-and-seek game where Hiders paint their plain white bodies with an eyedropper and brush, pick a pose, and freeze in plain sight while Seekers scan the stage for broken patterns before the timer ends.

**첫 5~10분:** You spawn as a blank white figure, open the paint menu, sample the wall colour with the eyedropper, brush yourself in, add shading, choose a pose and freeze against a painting. Seekers walk past you, inches away. Either the adrenaline of not being seen or the laugh of being spotted with a badly painted arm hooks you in the first round.

**코어 루프:** Players are split into Hiders and Seekers each round → Prep phase - Hiders pick a spot, sample colours with the eyedropper, paint body (with metallic/roughness sliders) and choose a pose → Hide phase - Hiders freeze; Seekers sweep the stage looking for silhouette, shadow and pattern errors → Round ends when all Hiders are tagged (Seekers win) or the timer expires with one survivor (Hiders win) → Tagged Hiders spectate with a free camera and whistle taunts; roles rotate; Workshop maps add new stages

**재미 요소**
- **[표현] Hiders start as white characters and use a brush, eyedropper and metallic/roughness sliders to paint themselves to match the stage, then choose a pose to complete the illusion.**  
  Hiding becomes a creative act with visible craft - shading the lit side lighter, matching a texture - so a good hide feels like an artwork and gives pride of authorship. Low floor (paint one colour) and high ceiling (light-aware shading) suit both casual and dedicated players.  
  패턴: [직접 칠하는 위장과 찾기](../patterns/expression.md#camouflage-and-perceptual-hunt)
- **[도전] Seekers must find every Hider before the timer runs out by scanning for pattern breaks, silhouettes, tonal shifts and shadows that do not match the light source.**  
  Seeking is a spot-the-difference perceptual puzzle with a ticking clock; the "found you!" moment of noticing a misaligned pattern is a strong aha, and near-misses (walking past a hider) create screams on both sides.  
  패턴: [직접 칠하는 위장과 찾기](../patterns/expression.md#camouflage-and-perceptual-hunt)
- **[교류] Asymmetric roles that rotate each round; tagged Hiders become free-camera spectators with whistle taunts; proximity voice; servers can be opened to stream viewers.**  
  Being hunted by friends and hunting them in turn is a childhood game everybody knows, so no explanation is needed. Spectators watching Seekers walk past a hider build dramatic irony and keep the eliminated engaged.  
  패턴: [죽은 사람들의 관전 수다](../patterns/fellowship.md#dead-chat-commentary)
- **[감각] Clip-ready reveal moments - a seeker discovering a perfectly painted hider centimetres away, or a terribly painted one in plain view.**  
  The before/after image of a camouflage is instantly readable to viewers who do not play, which made it spread via short-form video and streams.  
  패턴: [한눈에 읽히는 장면](../patterns/fellowship.md#instantly-readable-clip)
- **[발견] Steam Workshop custom maps (including Minecraft-style stages) and host settings such as hiding-time length.**  
  New stages are new camouflage puzzles; community maps keep the game fresh at no cost to the solo developer.  
  패턴: [공유할 수 있는 창작물](../patterns/expression.md#shareable-creations), [방장이 조절하는 규칙](../patterns/fellowship.md#host-tunable-ruleset)

**수익 모델:** Premium, about US$6; impulse price for groups. No known microtransactions.

**따라 하면 안 되는 점**
- Unstable public servers that sometimes close mid-game.
- Cheaters making themselves nearly impossible to find.
- Workshop maps raised security concerns about embedded code.
- Depth beyond the core hide-and-seek loop is limited; copycats appeared quickly.

**교훈**
- Turn a familiar playground game into a craft skill and you get instant onboarding plus a mastery ceiling.
- Make the defence a creative act - players invest more in being found or not when they made the disguise.
- Design for the before/after reveal; a single image that non-players understand spreads on short video.
- Let eliminated players spectate with taunts so they enjoy the dramatic irony.

<sub>근거 6건 확인됨 · status: draft</sub>

---

## peak
**PEAK (피크)** · 2025 · Aggro Crab and Landfall · co-op, climbing, survival, comedy
**고유 훅:** Stamina is a single bar that every bad thing permanently shortens, and the only reliable fix is other people - grabbing a hand, giving a boost, sharing food - so the climbing system itself forces cooperation and comic failure.
Up to four lost scouts climb a mountain together with a stamina bar that shrinks from hunger, injury, cold, poison and weight, pulling and boosting each other up a map that changes every 24 hours.

**첫 5~10분:** You wake up at a plane crash on a beach, look up at an enormous mountain, and start climbing. Within minutes someone runs out of stamina and slides off a cliff, someone else reaches down to grab their hand, and the group realises they must ration food and wait for each other.

**코어 루프:** Climb walls and ledges while managing a stamina bar → Forage items and open luggage for food, ropes, pitons and medicine → Status effects (hunger, injury, cold, poison, weight) shrink maximum stamina until treated → Help teammates - pull up, boost, revive unconscious friends before they die → Reach the campfire/altar at the end of each biome to rest and revive → Complete six biomes to the peak; unlock harder difficulty and Accolade cosmetics; map rotates daily

**재미 요소**
- **[도전] One stamina bar governs climbing and sprinting; afflictions (hunger, injury, weight, poison, cold/heat) eat into the bar's maximum and persist until cured with the right item; empty stamina makes you fall or pass out.**  
  Every mistake compounds visibly on one readable bar, so tension rises gradually and each bad decision is felt. The "just reach the next ledge" compulsion against a shrinking bar creates constant small cliffhangers.  
  패턴: [서로 얽힌 생존 게이지](../patterns/challenge.md#interlocking-survival-meters)
- **[교류] Players can grab a falling friend's hand, boost each other, share consumables and revive unconscious teammates with items or at end-of-level altars; a monster (the Scoutmaster) appears if a player strays about 200 m above the group.**  
  The system punishes running ahead and rewards waiting, so altruism is mechanically necessary. Saving a friend at the last second is a peak emotional moment, and dragging a friend's body up the mountain is both heroic and absurd.  
  패턴: [구조가 곧 메커니즘](../patterns/fellowship.md#rescue-is-a-mechanic)
- **[교류] Designed explicitly as "friendslop" - a low-key co-op hangout that assumes friends will supply comedy; development was driven by asking whether a situation would be funny.**  
  The game provides situations rather than content - the group's banter is the content. Low stakes and quick restarts keep it a social hangout instead of a test of skill.  
  패턴: [허우적대는 몸 개그](../patterns/sensation.md#clumsy-body-comedy)
- **[발견] The mountain layout and biome variants rotate every 24 hours at 17:00 UTC for all players; later biomes alternate between pairs (Tropics/Roots, Alpine/Mesa, Caldera/Kiln).**  
  A shared daily map is a reason to come back and a talking point across the community ("today's mountain is brutal"), while keeping hand-made quality instead of pure randomness.  
  패턴: [모두에게 같은 오늘의 맵](../patterns/fellowship.md#shared-daily-seed), [하루 단위 진행](../patterns/submission.md#daily-cycle-pacing)
- **[감각] Floppy, physics-based bodies and limbs, proximity voice, and comedic items (e.g. the talking Bing Bong toy, mystery foods with random effects).**  
  Clumsy bodies make failure funny instead of frustrating, and mystery consumables invite dares ("you eat it first"), creating shared laughter and gamble moments.  
  패턴: [허우적대는 몸 개그](../patterns/sensation.md#clumsy-body-comedy), [정체 모를 소모품 도박](../patterns/discovery.md#mystery-consumable-gamble)

**수익 모델:** Premium at about US$8 with free biome updates; merch and collaborations (plushies, Fortnite bundle) extend the brand.

**따라 하면 안 되는 점**
- Limited content at launch for groups who finish the climb quickly; replay depends on daily maps and updates.
- Physics climbing can feel imprecise and punishing when playing solo.
- Built as a one-month jam game, so polish and depth are lighter than full-scale games.

**교훈**
- Make the core traversal system need other players; cooperation should be mechanical, not just encouraged.
- One readable resource that every threat drains creates a clear tension curve.
- Punish running ahead (a leash or monster) to keep groups together and talking.
- Prototype by asking "would it be funny if this happened?" for social games.
- A daily shared seed gives a small game a community rhythm.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## phasmophobia
**Phasmophobia (파스모포비아)** · 2020 · Kinetic Games · co-op, horror, investigation, deduction
**고유 훅:** The ghost hears you - speech recognition lets players say a ghost's name or ask questions through the Spirit Box and Ouija board, so your own voice is both the investigation tool and the thing that gets you killed.
Up to four ghost hunters use real-feeling equipment to collect three of seven evidence types and identify one of about 30 ghost types, while sanity drains and the ghost listens to their voices.

**첫 5~10분:** You pull up in a van outside a dark house, carry an EMF reader and thermometer inside, and nervously ask "are you here?" into a Spirit Box. A reply crackles back, the lights flicker, and a friend in the van watches your sanity meter drop. The game sets up its two jobs at once - gather evidence and get out alive.

**코어 루프:** Choose contract, difficulty and loadout from unlocked equipment → Set up in the van (cameras, sound monitors, sanity monitor), then enter the location → Find the ghost room; use equipment and voice to provoke evidence (EMF 5, spirit box, fingerprints, ghost orbs, writing, freezing temps, D.O.T.S.) → Cross off ghost types in the journal; take photos/video/audio for extra money → Survive hunts when sanity is low by hiding, staying silent or using crucifixes and smudge sticks → Leave, get paid and XP per correct ID and objectives; unlock and upgrade gear

**재미 요소**
- **[판타지] Speech recognition - certain equipment, cursed possessions and the ghost respond to spoken keywords and phrases (Spirit Box questions, saying the ghost's name), and talking near the ghost during a hunt can draw it to you.**  
  Speaking into the dark is an act of courage that feels like a real séance, and the game answering is uncanny. Because voice also attracts danger, players whisper and hush each other, which makes real-world behaviour part of the horror.  
  패턴: [목소리를 듣는 게임](../patterns/challenge.md#noise-attracts-threat)
- **[도전] Each ghost type shows exactly three of seven evidence types, recorded in a journal that crosses off candidates; higher difficulties show two, one or zero evidence so players must read behaviour (speed, hunt thresholds).**  
  A clean elimination puzzle (like Clue) gives the fear a purpose and a satisfying "aha" when the list narrows to one. Reducing evidence on higher difficulty turns beginners' checklist into experts' behavioural reading, a long mastery curve.  
  패턴: [증거로 후보 지우기](../patterns/challenge.md#evidence-elimination)
- **[도전] Sanity starts at 100% and drains in darkness and during ghost events; low sanity enables hunts where doors lock, lights flicker and electronics fail.**  
  A slow-rising danger meter makes every minute spent investigating a risk, so the group must choose between more evidence and safety. Hunts are the release of accumulated dread.  
  패턴: [정신력 자원](../patterns/challenge.md#sanity-as-resource), [욕심과 안전 사이](../patterns/challenge.md#greed-vs-tempo)
- **[교류] Role split between the van (watching cameras, sound sensors and sanity monitor) and the investigators inside; walkie-talkie style comms; dead players become ghosts who can still roam but not be heard.**  
  The person in the van hears screams and watches meters without being able to help, while those inside feel watched - asymmetric information creates funny and scary radio drama.  
  패턴: [친구끼리 나누는 역할](../patterns/fellowship.md#friend-squad-roles), [죽은 사람들의 관전 수다](../patterns/fellowship.md#dead-chat-commentary)
- **[감각] Diegetic, physical tools (EMF reader, thermometer, UV light, video camera, parabolic mic) held in hand, plus VR support and strong positional audio.**  
  Hands-on tools ground the fantasy of being a real paranormal investigator and make each reading a small reveal; a needle jumping on an EMF reader is an exciting confirmation.  
  패턴: [세계 안에 녹인 최소 UI](../patterns/sensation.md#diegetic-minimal-ui)
- **[발견] Cursed possessions (Ouija board, music box, tarot cards, monkey paw, voodoo doll, summoning circle, haunted mirror) trade sanity or safety for information or rewards.**  
  Tempting gambles with clear costs give players stories ("we used the monkey paw and it went horribly") and add push-your-luck choices to a deduction game.  
  패턴: [정체 모를 소모품 도박](../patterns/discovery.md#mystery-consumable-gamble)

**수익 모델:** Premium early access (US$14 at launch), free content updates and reworks over several years.

**따라 하면 안 되는 점**
- Many bugs and rough animations in early access.
- Voice recognition is unreliable for some accents and languages.
- Fear fades once players learn the system; the game becomes a checklist for veterans.
- Long early access and slow major updates (console versions delayed by a studio fire).

**교훈**
- Make the player's voice an input the game reacts to; it bridges real and virtual fear.
- Pair horror with a clean deduction puzzle so fear has a goal.
- Raise difficulty by removing information rather than adding damage.
- A slow-rising danger meter creates push-your-luck decisions in an investigation.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## repo
**R.E.P.O. (레포)** · 2025 · Semiwork · co-op, horror, extraction, physics
**고유 훅:** Loot is a physics object whose value drops each time it hits something, so the extraction game becomes a slapstick moving-company job - two friends carrying a piano down stairs while a monster listens.
Up to six robots haul fragile, physics-simulated valuables out of haunted levels to fill an extraction quota; every bump costs money and every noise draws monsters.

**첫 5~10분:** You spawn at a truck, grab a vase with the physics beam, and immediately clip it on a door frame - the dollar value ticks down on screen. A friend's robot mouth flaps wildly as they shout, a monster turns towards the noise, and the group learns in one minute that care, quiet and teamwork are the whole game.

**코어 루프:** Enter a randomised modular level from the truck → Find valuables and lift them with a physics grab beam (heavy items need several players) → Carry them to an extraction point without bumping, dropping or alerting sound-hunting monsters → Fill each extraction point's quota, then return to the truck → Spend shared SURPLUS money at the Service Station on upgrades, weapons, health and tools → Next level with higher quotas and nastier monsters; dead players can be revived by carrying their head to extraction

**재미 요소**
- **[감각] All valuables are physics objects with a visible price tag that drops every time they collide with something; large items like pianos need several players lifting together with grab beams.**  
  Loss aversion is made physical and visible - the number ticking down when a friend slams a vase into a wall is both painful and hilarious. Shared carrying forces coordination ("left, LEFT!") and produces slapstick that no scripted joke could.  
  패턴: [함께 들어 나르기](../patterns/fellowship.md#co-carry-physics)
- **[교류] Proximity voice chat where the robot's mouth/jaw opens with mic volume; monsters hunt by sound, so shouting, dropping items and opening doors lure them.**  
  Your voice is both your comedy and your danger. Players visibly scream through a flapping robot face and then get punished for it, which makes panic itself the joke; whispering creates intimacy and tension.  
  패턴: [목소리를 듣는 게임](../patterns/challenge.md#noise-attracts-threat)
- **[도전] Extraction quotas per point; taking more valuables pays more but raises risk of losing them or meeting monsters.**  
  Greed vs safety tension; the group negotiates whether to push for one more heavy item. The quota gives a clear shared goal for a chaotic six-player crowd.  
  패턴: [들고 돌아와야 내 것](../patterns/challenge.md#extract-or-lose-it), [짧은 마감의 오르는 할당량](../patterns/challenge.md#rising-quota-pressure)
- **[표현] Between levels, shared money buys permanent upgrades (strength, stamina, health, grab range), weapons, explosives and tools at the Service Station.**  
  Adds a light roguelite progression arc to a session and creates shopping debates; upgrades visibly change what the group can lift and survive, giving a sense of growth across a run.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks)
- **[서사] Physics also applies to players and monsters - bodies ragdoll, monsters can be hit with objects, and dead players leave a head that teammates can carry back to revive them.**  
  Systemic physics produces unique stories every run (killing a monster with a thrown toilet, carrying a friend's head to safety), and revival-by-carrying keeps the dead invested instead of bored.  
  패턴: [구조가 곧 메커니즘](../patterns/fellowship.md#rescue-is-a-mechanic), [허우적대는 몸 개그](../patterns/sensation.md#clumsy-body-comedy)

**수익 모델:** Premium early access at about US$10; a cosmetic system was added later. Low price suits buying as a friend group.

**따라 하면 안 되는 점**
- No public matchmaking at launch; you needed a friend group (developer later asked the community how to design lobbies).
- Content runs thin after a few sessions; monster and level variety is limited in early access.
- Physics jank and bugs can feel unfair (items breaking through no fault of the player).
- Heavy similarity to Lethal Company invited copycat criticism.

**교훈**
- Put a visible number on loss and attach it to a physical action; players will both care and laugh.
- Objects that need several people to move force spontaneous coordination and comedy.
- Make the player's own voice a game input with consequences.
- Give the dead a way back that requires teammates to take a risk for them.

<sub>근거 4건 확인됨 · status: draft</sub>
