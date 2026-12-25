# 서사·미스터리·퍼즐 게임 분석 (10개)

## baba-is-you
**Baba Is You (바바 이즈 유)** · 2019 · Hempuli (Arvi Teikari) · puzzle, sokoban, logic
**고유 훅:** The rules of each level are physical objects inside the level. Breaking a sentence breaks the law it describes, so every puzzle asks "which rule can I change?" instead of "which move can I make?".
A Sokoban where the rules themselves are pushable word blocks; line up BABA IS YOU or WALL IS STOP and the rule takes effect instantly, so solving means rewriting what the level is.

**첫 5~10분:** The first level shows BABA IS YOU, FLAG IS WIN, WALL IS STOP, ROCK IS PUSH as tiles on the board. Within two or three levels you push WALL out of WALL IS STOP and walk through walls, then make ROCK IS WIN. The moment you realise the text is not decoration but law is the whole pitch.

**코어 루프:** Read the level's rule sentences laid out as word tiles → Push words to break, extend or form new sentences (noun IS property, noun IS noun) → Watch the rules update instantly and test the consequences → Undo freely or restart to try a different interpretation → Find the trick, reach an object that is both YOU and WIN → Unlock new areas on the world map where new words are introduced and recombined

**재미 요소**
- **[발견] Words are blocks; three in a row (noun, operator, property) form a rule that takes effect immediately, and pushing a word out of line removes the rule. The rule table is rebuilt only when words move.**  
  Makes abstract rules tangible and directly manipulable, so the player feels like they are hacking the game itself. The instant cause-and-effect loop invites play, and the "I'm allowed to do that?" moment is pure transgressive delight.  
  패턴: [규칙을 물건처럼 다루기](../patterns/discovery.md#rules-as-objects)
- **[도전] Levels are built backward from a surprising interaction between words, with the intended solution enforced; levels are cut if the trick cannot be enforced or needs too many supporting rules.**  
  Each level has one core insight, so the solve is a crisp aha rather than fiddly execution. Players feel smart because the solution is short once seen; difficulty lives entirely in perception.  
  패턴: [퍼즐 하나에 깨달음 하나](../patterns/challenge.md#one-insight-per-puzzle)
- **[발견] Tester-found unintended solutions became "variant" levels that disable the previous trick, often with almost identical layouts.**  
  The player's cheese becomes the next puzzle's premise, acknowledging cleverness while forcing deeper understanding. Near-identical twins make the player re-examine assumptions they thought were settled.  
  패턴: [숨은 조합 발견](../patterns/discovery.md#hidden-combo-discovery), [퍼즐 하나에 깨달음 하나](../patterns/challenge.md#one-insight-per-puzzle)
- **[도전] World map organised by the word each area introduces; harder levels marked "Extra" so players can skip ahead and return later; unlimited undo.**  
  Being stuck is the main risk in pure puzzle games. Parallel options and soft-gated extras let players swap problems instead of quitting, and undo removes execution punishment so all frustration is about thinking.  
  패턴: [여러 퍼즐 동시 개방](../patterns/challenge.md#parallel-puzzle-gating), [부담 없는 고치기](../patterns/expression.md#free-revision)
- **[발견] Meta words introduced late (TEXT, LEVEL) let players apply rules to words themselves or to the level as an object, plus hidden meta-structure in the world map.**  
  Just as the system feels fully understood, the game reveals a new layer of the same grammar, renewing wonder without new mechanics and rewarding the deep investment of experts.  
  패턴: [규칙을 물건처럼 다루기](../patterns/discovery.md#rules-as-objects)

**수익 모델:** Premium one-time purchase; large free content update plus level editor and community levels.

**따라 하면 안 되는 점**
- Very high late-game difficulty; Game Informer called later stages exhausting.
- Some word meanings and interactions are vague, making certain puzzles feel obscure (GameSpot).
- Incremental level numbering implied a linear order and pushed players into walls; partially fixed with Extra levels.

**교훈**
- Turn a system's rules into objects the player can touch, and the system itself becomes the puzzle.
- Design each puzzle backward from one surprising interaction and cut anything that needs too much scaffolding.
- Recycle players' unintended solutions as the premise for follow-up challenges.
- Give stuck players somewhere else to go; soft-gate the hardest content.
- Prototype at a game jam to test whether a core twist has legs before committing.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## disco-elysium
**Disco Elysium (디스코 엘리시움)** · 2019 · ZA/UM · rpg, detective, narrative, isometric
**고유 훅:** Skills are characters. Each of the 24 skills speaks as its own narrator inside dialogue, so stats are not just numbers but competing inner voices, and failing a check produces some of the best writing.
A combat-free detective RPG where your 24 skills are voices in your head that interrupt conversations, argue with you and lie to you, so building a character means building a personality.

**첫 5~10분:** You wake up hungover and nameless in a trashed hostel room, and your Ancient Reptilian Brain and Limbic System talk to you before you even open your eyes. Getting your tie off the ceiling fan and finding your shoes are mini skill-check puzzles; you then meet your partner Kim Kitsuragi and see the corpse hanging behind the hostel.

**코어 루프:** Talk to characters; skills interject with ideas, warnings and jokes based on their level → Choose dialogue options, some gated by visible dice checks (2d6 plus skill vs difficulty) → Pass or fail; both branches produce new content and consequences → Collect clues and leads, follow up with Kim and witnesses across the district → Internalise thoughts in the Thought Cabinet over in-game time for bonuses and drawbacks → Spend skill points to shape which voices are loudest → Close the murder case and decide what kind of person and politics your detective has

**재미 요소**
- **[서사] Four attributes (Intellect, Psyche, Physique, Motorics) with six skills each, for 24 skills; each skill speaks as a distinct voice in dialogue via passive checks the player does not trigger.**  
  Character progression becomes characterisation. Raising Electrochemistry or Inland Empire changes what you hear and therefore who you are, so a build is a personality and the player feels genuinely inhabited by a mind.  
  패턴: [말을 거는 시스템](../patterns/narrative.md#skills-as-inner-voices)
- **[서사] Visible active checks show the odds before you choose; failure branches are fully written, often funnier or more revealing than success.**  
  Removes the urge to save-scum because failing is content, not punishment. Players lean into risky choices, and the game feels like a tabletop session with a game master who rewards bold role-play.  
  패턴: [실패도 콘텐츠](../patterns/narrative.md#failure-is-content)
- **[표현] The Thought Cabinet; ideas unlocked in conversation can be internalised in limited slots over in-game time, granting bonuses and sometimes penalties.**  
  Turns beliefs into equipment. Players choose ideologies and obsessions that shape stats, so expression of identity has mechanical weight and delayed payoff creates anticipation.  
  패턴: [생각을 장착하기](../patterns/expression.md#beliefs-as-equipment)
- **[표현] Political and personal alignment emerges from dialogue picks (communist, fascist, ultraliberal, moralist and many more); the protagonist has limited material power by design.**  
  The designers chose a Yojimbo-style hero who cannot reshape the world, only what it means to him. Role-play is about meaning rather than conquest, which makes small choices feel intimate and honest.  
  패턴: [생각을 장착하기](../patterns/expression.md#beliefs-as-equipment)
- **[발견] A small but deep map (Martinaise) with many reasons to revisit characters and locations as skills, time of day and case progress open new lines.**  
  Density over size means every corner hides writing; returning to a known person with a new clue or a higher skill feels like unlocking a hidden door made of words.  
  패턴: [작지만 촘촘한 세계](../patterns/discovery.md#small-dense-world)
- **[교류] Kim Kitsuragi, a calm partner who reacts to everything you do, keeps a notebook and quietly judges or supports you.**  
  A grounded companion gives emotional feedback on the player's absurd choices, providing a moral mirror and a relationship that grows through shared work.  
  패턴: [상황에 반응하는 대사와 표정](../patterns/narrative.md#reactive-dialogue-priority-queue)

**수익 모델:** Premium purchase; The Final Cut was a free upgrade for existing owners.

**따라 하면 안 되는 점**
- Enormous amount of text; players who are not heavy readers bounce off.
- Critics noted limited role-playing impact on the main plot and a lack of focus.
- Console launch of The Final Cut shipped with quest-breaking bugs.
- The Thought Cabinet was reportedly called by its lead designer a feature that nearly sank the project (GameSpot interview, not verified); complex systems cost a lot for small teams.

**교훈**
- Make stats speak; a skill that has a voice teaches the player who they are becoming.
- Write failure branches as lovingly as success so players take risks.
- Turn beliefs or opinions into slot-limited equipment to give identity mechanical weight.
- A small, dense space with layered revisits beats a big, thin one.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## doki-doki-literature-club
**Doki Doki Literature Club! (두근두근 문예부!)** · 2017 · Team Salvato · visual-novel, psychological-horror, meta
**고유 훅:** The genre disguise. Hours of cute dating-sim tropes are the setup, and the horror comes from the game itself becoming aware of you, down to its character files on your computer.
A free, pastel school-club dating visual novel that slowly corrupts into psychological horror, breaking the fourth wall by speaking to the player and requiring them to manipulate the game's own files.

**첫 5~10분:** A cheerful childhood friend drags you into the literature club where three more cute members greet you with cupcakes. The poem-writing minigame lets you pick words to woo a girl. The only hint of what is coming is a content warning at launch and small oddities; the first few minutes deliberately feel like a generic dating sim.

**코어 루프:** Read slice-of-life club scenes with four characters → Write a poem by choosing 20 words; each girl likes different word styles → Share poems; the girl whose words you chose reacts and her route advances → Notice small glitches and disturbing details as the story progresses → Story breaks, the game restarts corrupted, characters address the player → Manipulate actual game files (delete a character file) to progress toward the ending

**재미 요소**
- **[서사] Genre disguise; a pink, cheerful anime visual novel with stock archetypes (childhood friend, tsundere, shy bookworm, club president) and a dating minigame, before a sudden tragic turn.**  
  Salvato built the cute surface on purpose to make players care about the characters before turning dark. Expectations subverted after investment create shock and grief that a horror game's normal warnings would blunt.  
  패턴: [장르가 바뀌는 반전](../patterns/narrative.md#genre-shift-reveal)
- **[발견] Fourth-wall breaks; the game deletes characters, corrupts its own text and UI, a character addresses the player by their computer username, and the player must delete a character file in the game directory to continue.**  
  Extends the play space beyond the window into the player's own computer, which feels transgressive and uncanny. The player's real-world action becomes part of the story, making them complicit.  
  패턴: [게임 밖으로 넘어오는 게임](../patterns/discovery.md#fourth-wall-break)
- **[표현] Poem minigame; choose words from sets, each girl prefers different word styles and reacts to the poem.**  
  A simple, readable affection mechanic lets players signal preference and feel ownership of a route, and later the minigame itself becomes a vector for corruption.  
  패턴: [호감도 이벤트](../patterns/narrative.md#relationship-meter-events)
- **[서사] Horror through unease rather than jump scares; characters show inner lives only in glimpses, and mental-health themes (depression, self-harm) are treated seriously.**  
  Discomfort lingers longer than shock. Glimpses of characters' hidden struggles trigger a protective instinct, so losing them feels personal.  
  패턴: [서서히 스며드는 불안](../patterns/sensation.md#slow-burn-unease)
- **[교류] Free download plus pay-what-you-want; spread largely through Twitch and YouTube reaction videos, with secrets hidden in files encouraging community digging.**  
  The twist is a shareable shock, ideal for reaction content; free price removes friction for curious viewers.  
  패턴: [장르가 바뀌는 반전](../patterns/narrative.md#genre-shift-reveal)

**수익 모델:** Free with optional pay-what-you-want fan pack; later a premium Plus! edition with side stories.

**따라 하면 안 되는 점**
- Long stretches of tedious slice-of-life conversation before the twist.
- Critics argued it risks fetishising real mental-health issues; content raised age-rating debates.
- Little to do after the central twist is known; Plus! criticised for changing too little.

**교훈**
- Invest players in a familiar genre before subverting it; the twist's power equals the attachment you built.
- The player's own system (files, username) is a potent stage when used sparingly.
- Unease beats jump scares for lasting impact.
- A shareable twist plus zero price is a distribution engine.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## inscryption
**Inscryption (인스크립션)** · 2021 · Daniel Mullins Games · deckbuilder, roguelite, escape-room, meta-horror
**고유 훅:** A roguelike deckbuilder that is also an escape room and a meta-fiction; the card table, the cabin around it and the "real" game files beneath it are all layers of the same mystery.
A creepy card game played against a masked figure in a dark cabin, where you sacrifice creatures to summon stronger ones, solve escape-room puzzles between runs, and the game itself keeps breaking into new genres.

**첫 5~10분:** You sit across from a shadowy dealer who narrates a card game in candlelight. A talking Stoat card advises you, you learn to sacrifice squirrels to pay blood costs, and you lose. When you die, your death becomes a card, and you are free to stand up and explore the cabin, where clocks, safes and paintings hint at a way out.

**코어 루프:** Pick a path on a branching map toward card battles, events and totems → Battle on a 3x4 lane grid; sacrifice creatures for blood cost and tip the damage scale by 5 to win → Grow the deck with odd sigils and sacrifices (merging cards, losing a finger) → Die and craft a death card from parts of your deck that can appear in future runs → Between runs, explore the cabin and solve escape-room puzzles for permanent items → Break out of Act 1 into a new act with a different game style and new mysteries

**재미 요소**
- **[도전] Sacrifice economy; blood costs are paid by killing your own creatures on the board (squirrels as free fodder); combat is a tug-of-war scale where 5 net damage wins.**  
  Every summon is a trade-off with your own board, creating constant painful micro-decisions. The scale makes comebacks visible and tense; you can see exactly how close disaster is.  
  패턴: [희생으로 내는 비용](../patterns/challenge.md#sacrifice-economy), [줄다리기식 체력](../patterns/challenge.md#tug-of-war-health)
- **[발견] Escape-room puzzles in the cabin around the card table, solved between runs, grant permanent items and progress toward breaking out.**  
  Gives roguelike persistence a physical, mysterious form; each run is a step toward a bigger secret, and the shift from first-person card table to exploring the room reframes the game as a trap you can escape.  
  패턴: [런 사이 영구 해금](../patterns/discovery.md#meta-unlocks), [방탈출식 메타 진행](../patterns/discovery.md#escape-room-meta-progression)
- **[서사] Talking cards (Stoat, Stinkbug, Stunted Wolf), a masked antagonist who role-plays as game master, and strange cabin fixtures.**  
  Personifying game pieces makes mechanics feel haunted and characters out of components; Mullins credits much of the pull to these elements outside the rules.  
  패턴: [말을 거는 시스템](../patterns/narrative.md#skills-as-inner-voices)
- **[표현] Death cards; losing creates a custom card combining cost, stats and sigils of cards from your deck, which can show up in later runs.**  
  Turns loss into authorship. Failure leaves a personal artifact behind, softening the sting and giving a reason to look forward to the next run.  
  패턴: [지난 판이 다음 판에 남기는 유산](../patterns/expression.md#legacy-from-past-runs)
- **[발견] Genre shifts per act; Act 1 roguelike in a cabin, Act 2 a top-down Pokemon-style card RPG, Act 3 a robot-factory roguelike; plus found-footage and an ARG layer.**  
  Repeatedly breaking the frame keeps the player unsure what game they are playing, sustaining the mystery and producing strong "you have to play it" word of mouth.  
  패턴: [장르가 바뀌는 반전](../patterns/narrative.md#genre-shift-reveal)

**수익 모델:** Premium purchase published by Devolver Digital; later a free Kaycee's Mod endless mode.

**따라 하면 안 되는 점**
- Many critics felt Acts 2 and 3 lose the grip and eerie tension of Act 1.
- Low-resolution cards hurt legibility; Mullins had to swap portraits for icons.
- The meta/ARG layer is opaque without community help.

**교훈**
- Wrap a mechanic loop in a physical space the player can explore; persistence feels like escape, not grind.
- Give game pieces voices and the ruleset becomes a cast.
- Turn losing into the creation of something the player owns.
- Genre shifts are a powerful hook, but the opening act sets a bar later acts must meet.

<sub>근거 6건 확인됨 · status: draft</sub>

---

## outer-wilds
**Outer Wilds (아우터 와일즈)** · 2019 · Mobius Digital · exploration, mystery, adventure, time-loop
**고유 훅:** Zero avatar progression. No upgrades, keys or collectibles; every door was technically open from minute one, and the game is beaten by knowing, not by owning.
A hand-built solar system that resets every 22 minutes, where the only thing you keep is what you learned, so curiosity and understanding are the entire progression system.

**첫 5~10분:** You wake by a campfire, roast a marshmallow, and walk through a village whose residents explain the ship, the translator and the signalscope. You get launch codes and fly freely; within the first loop the sun explodes without warning, you wake at the campfire again, and the game has revealed its premise by doing rather than telling.

**코어 루프:** Pick a planet or open question from the ship log and fly there with fully physics-driven flight → Explore a hand-made location, reading Nomai text and noticing things that do not fit → Get a partial answer plus a new question that points to another planet → Die (sun, hazard, misjudged physics) or reach the 22-minute supernova; loop resets to the campfire → Ship log updates its rumor map with photos (seen) and question marks (heard about) → Chain several pieces of knowledge from different planets to reach a previously "locked" place → Assemble the whole story and use that understanding to reach the ending

**재미 요소**
- **[발견] Knowledge is the only thing carried across loops; collectibles, upgrades and tangible progression were deliberately removed so curiosity is the sole reason to explore.**  
  Every breakthrough happens in the player's head, so the "aha" belongs to them alone. Because nothing is handed out, a realization (where a hidden path is, when a sand tower drains) feels like a personal superpower, and it is irreversible in the best way.  
  패턴: [숨은 조합 발견](../patterns/discovery.md#hidden-combo-discovery), [아는 것이 유일한 진행](../patterns/discovery.md#knowledge-as-progression)
- **[발견] The world runs on its own physics clock every loop (Ash Twin sand flows, Brittle Hollow crumbles into a black hole, Giant's Deep islands get flung by cyclones) whether the player is there or not.**  
  A clockwork world rewards timing knowledge ("be at X at minute 14") and makes the place feel indifferent and real rather than staged for you. Seeing the same event from a new vantage point is itself a discovery, turning repetition into a lens.  
  패턴: [시계처럼 도는 세계](../patterns/discovery.md#clockwork-world-schedule)
- **[발견] Ship log "rumor mode" visualises knowledge as a graph; visited entries are photographs, only-heard-of entries are question marks, with lines linking clues across planets.**  
  It externalises the curiosity gap. Players see exactly what they do not yet know without being told where to go, so the log nudges without becoming a quest marker and preserves self-direction.  
  패턴: [아는 것이 유일한 진행](../patterns/discovery.md#knowledge-as-progression)
- **[발견] Curiosity is provoked with four repeated devices; a visible distant object, repeated mentions of a place (the Quantum Moon), a pattern with one exception, and contradicting records (a failed launch next to a screen saying it succeeded).**  
  These create specific, nameable questions instead of vague wonder. A concrete question ("why is that one different?") is far more motivating than a waypoint because the reward is closure of an itch the player chose to scratch.  
  패턴: [이상한 점이 호기심을 끈다](../patterns/discovery.md#anomaly-as-hook)
- **[서사] Story is delivered almost entirely through found Nomai conversations whose writers faced the same situations the player faces; each text contains usable knowledge, not just lore.**  
  Reading is never homework because every log might be the key. Playtesting showed players care more about text when the characters face the player's own predicament, so narrative and puzzle merge, and the emotional ending lands because the player reconstructed it.  
  패턴: [아는 것이 유일한 진행](../patterns/discovery.md#knowledge-as-progression), [사물과 장소에 담긴 이야기](../patterns/narrative.md#environmental-lore-fragments)
- **[감각] Newtonian ship flight with momentum, gravity wells, a fragile ship and a match-velocity autopilot; landings are hard and crashes are funny.**  
  Physical clumsiness adds slapstick and real stakes to travel, and gives a skill layer to an otherwise cerebral game. It also makes every location feel physically far, increasing the wonder on arrival.  
  패턴: [허우적대는 몸 개그](../patterns/sensation.md#clumsy-body-comedy)

**수익 모델:** Premium one-time purchase plus one paid expansion (Echoes of the Eye); spoilers are the real currency, so it relies on players protecting each other's first playthrough.

**따라 하면 안 되는 점**
- Some players are uncomfortable with no assigned objective; the team added a curator question about your plan to soften this.
- Physics flight and dying to timing can frustrate players who just want to read and think.
- Some clue chains are messier than intended and certain clues lead nowhere, causing aimless wandering.
- Entirely spoiler-fragile; one-time experience with near-zero replay value once solved.

**교훈**
- If you remove all material rewards, the player's own understanding becomes the reward; protect it by never handing over the answer.
- Show the shape of what is unknown (question marks, links) instead of marking the destination.
- A world that runs on its own schedule turns repetition into investigation.
- Make every piece of lore mechanically useful so reading is never filler.
- Players can only be curious about anomalies against a background they already know; teach the normal first.

<sub>근거 6건 확인됨 · status: draft</sub>

---

## papers-please
**Papers, Please (페이퍼스, 플리즈)** · 2013 · Lucas Pope (3909 LLC) · simulation, puzzle, narrative, dystopian
**고유 훅:** Bureaucracy as gameplay. The tedious act of comparing documents is the fun, and the piece-rate wage turns every moral choice (let the desperate couple through?) into a concrete cost to your own family.
A border-checkpoint inspector cross-checks documents against rules that grow every day, paid per traveler processed, while his family's rent, food and heat depend on speed and moral compromises.

**첫 5~10분:** Day 1 has one rule (only Arstotzkans) and a tiny desk. You learn to drag a passport, stamp, and hand it back. Each new day adds a rule via bulletin, a new document or a tool, and by the end of day 1 the end-of-day budget screen shows rent and heat you can barely pay.

**코어 루프:** Read the morning bulletin for today's new rules or documents → Call the next traveler and drag their papers onto the desk → Cross-check fields (name, photo, dates, issuing city, seals) against the rulebook and other documents → Interrogate discrepancies, fingerprint or scan, then stamp approve or deny → Receive citations for mistakes; earn per traveler processed → End of day; pay rent, food, heat and medicine for family members → Make story choices (EZIC, bribes, people pleading) that lead to one of 20 endings

**재미 요소**
- **[도전] Physical desk interface; drag documents, place side by side, enter inspect mode to click two matching fields and highlight a discrepancy, then interrogate.**  
  Spotting a mismatch is a tiny detective win repeated dozens of times a day. Pope found that simply moving papers around was fun, and the tactile manipulation makes paperwork feel like a craft.  
  패턴: [손으로 만지는 책상 UI](../patterns/sensation.md#tactile-desk-ui)
- **[도전] New rules arrive through a daily bulletin (new documents, banned countries, required permits), scripted encounters mixed with random travelers.**  
  Each day adds one layer to a now-automatic skill, keeping the player at the edge of competence. Mastery and throughput pressure grow together, so the routine never fully settles.  
  패턴: [단계형 난이도 사다리](../patterns/challenge.md#incremental-difficulty-ladder), [매일 하나씩 추가되는 규칙](../patterns/challenge.md#daily-rule-bulletin)
- **[서사] Piece-rate wage; income depends on how many travelers you process, and family upkeep (rent, food, heat, medicine) is paid from it on an end-of-day screen.**  
  Turns morality into a resource trade. Showing mercy costs time and citations, which costs heat for your son. The player feels complicity in their own body, which is far stronger than a dialogue-wheel morality meter.  
  패턴: [도덕적 대가가 있는 법과 선택](../patterns/narrative.md#irreversible-moral-tradeoffs)
- **[서사] Scripted pleas embedded in the queue (a couple with mismatched papers, a bribe while your child is sick, EZIC agents asking favours); the family is kept vague, dialogue minimal; 20 endings.**  
  Ambiguity lets players project their own family and values, so choices feel personal. Stories arrive inside the work loop, interrupting routine at the exact moment you are trying to be efficient, which maximises the moral sting.  
  패턴: [도덕적 대가가 있는 법과 선택](../patterns/narrative.md#irreversible-moral-tradeoffs)
- **[판타지] Stark Soviet-bloc pixel aesthetic, the "Glory to Arstotzka" framing and deadpan humour amid bleakness.**  
  A strong, coherent role (the small cog in a regime) gives every boring action thematic weight. Pope intended moments to be funny and touching, which keeps the bleakness bearable.  
  패턴: [세 단어로 말하는 규칙](../patterns/challenge.md#three-word-rules)

**수익 모델:** Low-priced premium purchase; no microtransactions.

**따라 하면 안 되는 점**
- Late-game rule stacking becomes busywork for some players, especially with small-screen ports.
- Tight interdependence of scripted days made content hard to change; even Pope found adding one encounter could disrupt the schedule.
- Repeat playthroughs to see 20 endings require replaying long stretches of routine.

**교훈**
- A mundane task becomes compelling if each day adds exactly one new rule to a habit the player has already mastered.
- Tie morality to a resource the player needs; let systems, not dialogue, make choices hurt.
- Put story beats inside the core loop where they interrupt the player's flow.
- Leave characters vague enough for players to project onto.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## portal-2
**Portal 2 (포탈 2)** · 2011 · Valve · puzzle, first-person, co-op
**고유 훅:** One tool, two holes, and a whole campaign of spatial insight; plus a co-op campaign where every single puzzle requires both players.
First-person physics puzzles built around a two-portal gun, layered with gels, light bridges and lasers, held together by sharp comedic characters and a separate co-op campaign that cannot be solved alone.

**첫 5~10분:** You wake in a fake motel room that turns out to be a decayed test facility. Wheatley, a chatty robot, crashes your room through the ruined facility; you get a single-portal gun and solve gentle chambers in rubble while GLaDOS is accidentally revived and begins rebuilding the facility around you in real time.

**코어 루프:** Enter a test chamber and read the space (portal-able white surfaces, exits, hazards) → Experiment with portal placement, momentum, cubes and new elements → Find the insight and execute the solution → Hear character dialogue between chambers; story escalates → New element introduced in isolation, then combined with earlier ones → Co-op; two players coordinate with pings, timers and gestures to solve two-person chambers

**재미 요소**
- **[발견] Portal gun with two linked portals placeable on specific white surfaces; momentum is preserved through portals ("speedy thing goes in, speedy thing comes out").**  
  A tiny rule set with deep spatial consequences produces "think with portals" insight moments; the player constantly feels clever because the solution is a new way of seeing the room.  
  패턴: [한 동작을 깊게](../patterns/discovery.md#one-verb-deep-system)
- **[발견] Gels (blue repulsion bounce, orange propulsion speed, white conversion makes surfaces portal-able) painted by flowing liquid; only one gel per surface, water cleans.**  
  Gels extend portal placement naturally instead of adding buttons, letting players modify the level's physical rules. Valve kept Portal's simplicity by making surface changes an extension of the existing verb.  
  패턴: [한 동작을 깊게](../patterns/discovery.md#one-verb-deep-system)
- **[교류] Co-op campaign of about six hours with two robots (Atlas and P-Body), each with a portal gun; every puzzle requires two players; ping tags, countdown timers and gestures for non-verbal communication.**  
  Forcing interdependence makes communication the puzzle; players verbalise their thinking and push through instead of looking up answers. Pinging solves the frustration of describing locations.  
  패턴: [맞물리는 협동 능력](../patterns/fellowship.md#interlocking-abilities)
- **[서사] Characters delivered through voice between and during chambers; GLaDOS's passive-aggressive narration, Wheatley (Stephen Merchant) as the bumbling ally who betrays you, Cave Johnson (J.K. Simmons) recordings revealing Aperture's history.**  
  Comedy rewards completion of every chamber with a joke; characters give the abstract tests a dramatic arc, and the betrayal recontextualises the whole facility. Valve learned players do not want to listen while actively thinking, so lines cluster around solving.  
  패턴: [상황에 반응하는 대사와 표정](../patterns/narrative.md#reactive-dialogue-priority-queue)
- **[도전] Heavy playtesting; chambers solved in unintended ways were reworked or removed, and elements are introduced alone before combinations.**  
  A smooth, almost invisible tutorial curve keeps players in flow; failure always feels like a missing idea rather than an unfair design.  
  패턴: [단계형 난이도 사다리](../patterns/challenge.md#incremental-difficulty-ladder)
- **[표현] Perpetual Testing Initiative; free level editor with Steam Workshop sharing (May 2012), including co-op levels.**  
  Turns players into designers, extending the game's life; over 150,000 maps within a month.  
  패턴: [공유할 수 있는 창작물](../patterns/expression.md#shareable-creations)

**수익 모델:** Premium purchase; free DLC and level editor.

**따라 하면 안 되는 점**
- Some felt it easier than the original, with puzzles often clearly signposted by limited portal surfaces.
- Co-op requires a reliable partner; online pairing with strangers is awkward.
- Story-light co-op campaign compared to single player.

**교훈**
- Extend your core verb instead of adding new buttons.
- Introduce each new element in isolation, then combine it with known ones.
- In co-op puzzles, make it impossible to solve alone and give players a precise way to point.
- Deliver comedy as a reward around the puzzle, not during the thinking.

<sub>근거 7건 확인됨 · status: draft</sub>

---

## return-of-the-obra-dinn
**Return of the Obra Dinn (오브라 딘 호의 귀환)** · 2018 · Lucas Pope (3909 LLC) · deduction, mystery, first-person, logic-puzzle
**고유 훅:** A deduction game that refuses to confirm single guesses. Correct fates lock in only in sets of three, so the player must reason, not brute-force, and the confirmation chime becomes one of the most earned rewards in games.
An insurance investigator uses a watch that freezes the moment of each death to identify all 60 crew of a ghost ship, filling a logbook that only confirms answers three at a time.

**첫 5~10분:** You row to an abandoned ship, find a corpse, and the Memento Mortem watch plays its last words in darkness, then drops you into a frozen 3D diorama of the death. You learn the logbook (drawings, crew roster, deck plan), name your first victim easily, and the game then reveals the sheer scale of 60 unknown faces.

**코어 루프:** Find remains on the ship and use the watch to enter the frozen death scene → Listen to the final audio, then walk the frozen diorama to inspect every person present → Note clues (uniforms, accents, bunk numbers, who stands with whom, tattoos) → Assign names and causes of death (from a catalogue, plus killer) in the logbook → Get confirmation when three fates are correct at once; keep partial hypotheses otherwise → Unlock new scenes and chapters, re-examine old scenes with new knowledge → Finish all 60 fates or file the insurance report early for an ending

**재미 요소**
- **[도전] Fates are checked only in batches of three correct answers (last six in pairs); no feedback for individual entries.**  
  Removing single-guess feedback kills trial-and-error and makes every confirmation a proof of reasoning. The delayed batch reward creates tension and a strong release; certainty, not luck, gets you there.  
  패턴: [증거로 후보 지우기](../patterns/challenge.md#evidence-elimination)
- **[발견] Each death is a frozen 3D tableau plus a few seconds of audio; the player can walk anywhere inside it and spot people who are not the victim.**  
  A single moment holds dozens of incidental clues, so close observation is rewarded. Coming back to an old scene with new knowledge and suddenly seeing a face differently is a powerful re-reading pleasure.  
  패턴: [멈춘 순간 속을 조사](../patterns/discovery.md#frozen-moment-investigation), [아는 것이 유일한 진행](../patterns/discovery.md#knowledge-as-progression)
- **[도전] The central puzzle is identity, a Clue-like matrix of features versus names, rather than cause of death, which is usually visible.**  
  Pope changed focus late because cause of death was too easy to read. Identity requires cross-referencing many weak signals (accents, uniforms, bunk position, who someone is near), which makes the eventual click feel like detective work rather than spotting.  
  패턴: [증거로 후보 지우기](../patterns/challenge.md#evidence-elimination)
- **[감각] 1-bit dithered monochrome inspired by Macintosh Plus games, with every shape outlined in the inverse color and a dither pattern fixed to the scene.**  
  Instantly memorable look that also serves the puzzle; low detail forces attention to silhouettes and context, and the period-appropriate starkness sells the eerie, frozen-in-time fantasy.  
  패턴: [제약에서 나온 독특한 화풍](../patterns/sensation.md#distinctive-constrained-art-style)
- **[서사] The story is told backwards through chapters of disasters, and scenes are experienced out of order; the logbook organises them into a book.**  
  Reverse chronology creates constant "how did it come to this" curiosity, and the player builds the timeline themselves, making the reconstructed tragedy feel discovered rather than narrated.  
  패턴: [멈춘 순간 속을 조사](../patterns/discovery.md#frozen-moment-investigation)
- **[표현] The logbook is the player's notebook; tentative names can be entered and changed freely without penalty.**  
  Holding hypotheses in the UI supports "maybe" thinking and reduces memory load, so players can focus on reasoning rather than bookkeeping.  
  패턴: [부담 없는 고치기](../patterns/expression.md#free-revision)

**수익 모델:** Premium one-time purchase; no extra content.

**따라 하면 안 되는 점**
- Some identities rely on very thin or ambiguous evidence (e.g. accents, positions), leading to forced guessing late game.
- The 1-bit style can cause visual discomfort or eye strain for some players.
- Very little replay value once solved.
- Scaling from 4 to about 60 crew nearly cost an extra year of development, a scope warning for small teams.

**교훈**
- Feedback granularity is a design lever; confirming answers in batches turns guessing into reasoning.
- A single frozen moment, densely staged, can carry more story than a cutscene.
- Pick the hard question (who) over the obvious one (how) when building deduction.
- Let the player's notebook live in the UI so cognitive load goes to thinking, not memory.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## the-exit-8
**The Exit 8 (8번 출구)** · 2023 · Kotake Create · walking-sim, spot-the-difference, liminal-horror
**고유 훅:** A complete game from one binary rule (anomaly, turn back; no anomaly, go forward) applied to a single realistic hallway, where any mistake resets the counter to 0.
A looping Japanese subway passage where you must spot whether anything is wrong; turn back if there is an anomaly, keep going if not, and eight correct calls in a row get you out.

**첫 5~10분:** A sign on the wall states the rules. You walk a white-tiled underground corridor past ads and a salaryman walking toward you. The next loop looks the same, and you start studying posters, doors and lights; within minutes something subtly wrong appears and you must decide whether you really saw it.

**코어 루프:** Walk the same corridor and study every detail → Decide whether something is different (anomaly) or normal → Turn back if anomalous, continue if normal → Correct call raises the exit number; wrong call resets to Exit 0 → Learn the baseline corridor ever more precisely and reach Exit 8

**재미 요소**
- **[도전] One binary decision per loop (go forward or turn back) with an exit counter from 0 to 8; any wrong judgement resets to 0.**  
  Ultra-clear rules make the stakes legible to players and viewers instantly. The streak-reset creates escalating tension as the counter rises, because loss aversion grows with every correct loop.  
  패턴: [한 번 실수에 0으로](../patterns/challenge.md#streak-reset-tension)
- **[발견] Anomalies range from blatant (flooding, a smiling salaryman) to tiny (a poster detail, a door handle) in a hallway modelled on real Japanese passages with a wide-angle lens and camera shake.**  
  Spot-the-difference against an intimately learned baseline turns the player's memory into the game; realism makes small wrongnesses uncanny and the player doubts their own perception.  
  패턴: [익숙한 공간에서 이상 찾기](../patterns/challenge.md#learn-the-baseline)
- **[감각] A "borderline horror" tone; anomalies are unsettling rather than frightening, and the player is never killed (even scares end in a fade to black).**  
  Liminal unease without gore widens the audience and keeps players calm enough to observe, while the dread keeps attention high.  
  패턴: [서서히 스며드는 불안](../patterns/sensation.md#slow-burn-unease)
- **[교류] Short (15-30 minute) session with readable, binary stakes; viewers can spot anomalies alongside the streamer.**  
  Audience participation; chat often sees the anomaly first, creating shared tension and comedy when the streamer misses it, which drove massive streaming and word of mouth.  
  패턴: [한눈에 읽히는 장면](../patterns/fellowship.md#instantly-readable-clip)
- **[도전] Tiny scope; solo developer, about 6 months planning/prototype and 3 months production, reusing assets like the walking salaryman, cutting costly features.**  
  For developers, a single tightly polished rule beats breadth; for players, the focus makes the experience feel crafted rather than cheap.  
  패턴: [세 단어로 말하는 규칙](../patterns/challenge.md#three-word-rules)

**수익 모델:** Very low-priced premium purchase on PC, ports on console and mobile.

**따라 하면 안 되는 점**
- Very short (roughly 15-30 minutes), with little replay value.
- Less scary than hoped for some players.
- Resetting to 0 after one missed anomaly can feel frustrating, especially with very subtle anomalies.

**교훈**
- A single binary decision is enough for a full game if the input is perception, not dexterity.
- Teach the normal first; anomalies only matter against a known baseline.
- Streak counters with full reset create rising tension cheaply.
- Design stakes readable in one sentence and the game becomes streamable.

<sub>근거 5건 확인됨 · status: draft</sub>

---

## undertale
**Undertale (언더테일)** · 2015 · Toby Fox · rpg, bullet-hell, narrative
**고유 훅:** The game treats killing as a choice with memory. You can finish without a single kill, and characters remember deaths and even reloads, so the save file itself becomes part of the story.
A small RPG where every monster can be spared through ACT and talk, enemy attacks are bite-sized bullet patterns that express personality, and the game remembers what you did, even across resets.

**첫 5~10분:** You fall into the underground and meet Flowey, a smiling flower who teaches you the battle basics, then tries to kill you with "friendliness pellets". Toriel rescues you and teaches you to talk to monsters instead of fighting, then a dummy battle lets you choose to fight or ACT. The game sets up the core question (will you kill?) within minutes.

**코어 루프:** Explore small rooms with light puzzles and jokes → Random or scripted encounter starts; choose FIGHT, ACT, ITEM or MERCY → Dodge a short bullet pattern inside the battle box as your SOUL → Use ACT options (compliment, pet, joke) to change monster mood until it can be spared → Spare or kill; EXP and LOVE rise only if you kill → Meet bosses whose fights express their characters and react to your past choices → Finish Neutral, then replay toward True Pacifist or Genocide routes

**재미 요소**
- **[서사] MERCY system; every enemy can be spared by finding the right ACT options, and killing is optional for the entire game, leading to Pacifist, Neutral and Genocide routes.**  
  Reframes combat from "how to win" to "how to understand this creature". Each monster becomes a little social puzzle and a person, so sparing feels morally rewarding and killing feels heavy.  
  패턴: [죽이지 않고 해결하기](../patterns/narrative.md#non-violent-resolution)
- **[도전] Short bullet-pattern attacks (inspired by Touhou and WarioWare) dodged inside a box; enemy patterns combine when several monsters attack together; encounters rarely repeat.**  
  Defence becomes active and expressive, and each enemy's attack doubles as characterisation. Since the game cannot rely on leveling up for fun, constant novelty in short bursts keeps battles fresh.  
  패턴: [공격 패턴이 곧 성격](../patterns/challenge.md#attack-as-characterisation)
- **[발견] Persistent memory across resets; some characters (Flowey, Sans, bosses) comment on actions from earlier runs or reloads.**  
  Breaks the safe-reload contract players assume, which makes choices feel truly consequential and creates an eerie, personal relationship with the game. It also seeds community speculation and replays.  
  패턴: [게임 밖으로 넘어오는 게임](../patterns/discovery.md#fourth-wall-break)
- **[서사] Flowey's betrayal in the tutorial, then Toriel's boss fight that hides the possibility of sparing, nudging most first-time players into at least one kill.**  
  The game teaches distrust of tutorials and quietly makes the player complicit early, so the replay toward pacifism becomes a deliberate redemption the player chose.  
  패턴: [장르가 바뀌는 반전](../patterns/narrative.md#genre-shift-reveal)
- **[감각] Toby Fox's leitmotif-heavy soundtrack, with each major character's theme recurring and remixed into their battle.**  
  Music carries emotional memory; hearing a familiar theme transformed in a boss fight makes the encounter feel like a culmination of a relationship.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/sensation.md#juicy-core-verb)
- **[서사] Dense, frequent jokes and odd characters (skeleton brothers, a dating sim with a skeleton, a cooking show robot) delivered in small rooms.**  
  Humour builds attachment cheaply and makes the later emotional and dark turns hit harder by contrast.  
  패턴: [귀여움과 어둠의 대비](../patterns/fantasy.md#soft-presentation-of-dark-themes)

**수익 모델:** Low-priced premium purchase funded by a small Kickstarter.

**따라 하면 안 되는 점**
- ACT options often come down to trial and error; Fox himself admitted they are less fun and fair than they could be.
- Low-fidelity visuals put off some players.
- Genocide route demands repetitive grinding.
- Overwhelming fandom and spoiler culture can shape newcomers' experience.

**교훈**
- Give the player a non-violent verb with equal mechanical depth and the meaning of combat changes.
- Let enemy attacks say who the enemy is.
- Remembering choices across reloads turns save-scumming into story.
- Build your core interaction first and grow the rest of the game from it.

<sub>근거 5건 확인됨 · status: draft</sub>
