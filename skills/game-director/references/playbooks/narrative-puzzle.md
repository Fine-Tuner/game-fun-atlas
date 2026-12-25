# 서사·미스터리·퍼즐 플레이북 (Narrative, mystery and puzzle)

## 플레이어가 이 장르에 오는 이유
Players come to feel clever in a way that belongs to them alone: the moment a rule they took for granted turns out to be breakable (Baba Is You), a face in a frozen scene suddenly has a name (Obra Dinn), or a scrap of alien text explains why the sun keeps exploding (Outer Wilds). The second promise is being changed by a story they helped assemble: the game notices what they did, remembers it, and makes them complicit (Undertale's memory across resets, Papers, Please's rent versus mercy, DDLC reaching into the game folder). Progress is understanding, not stats; the payoff is an aha, a reveal or a moral sting they will retell to friends while refusing to spoil it.

## 코어 루프 원형
### Rule-insight puzzle chain
You have one verb or one rule grammar with deep consequences and can build levels backward from surprising interactions. Best for small teams with a strong prototype from a jam; story is optional seasoning delivered between puzzles.

30 s: read a small, fully visible space and its rules; try one move; undo instantly → Session: crack 3-8 single-insight puzzles, each one clean aha; switch to another open puzzle when stuck → Long-term: each area introduces one new element or word, then recombines it with old ones until a late meta-layer (LEVEL, TEXT, co-op) reframes the whole grammar  
예: Baba Is You (바바 이즈 유), Portal 2 (포탈 2)

### Knowledge-gated investigation
The fantasy is detective or explorer and you can author a world whose secrets are facts, timings or identities rather than keys. Accept near-zero replay value and heavy spoiler sensitivity; scope the number of mysteries (Obra Dinn grew 4 to 60 crew and lost a year).

30 s: notice an anomaly or examine a frozen moment; write a hypothesis into the journal → Session: follow 2-3 leads across a small dense world; a loop reset or chapter end banks only what was learned → Long-term: chain facts from different places into a deduction that opens a door that was technically open from minute one; reconstruct the whole story  
예: Outer Wilds (아우터 와일즈), Return of the Obra Dinn (오브라 딘 호의 귀환), The Exit 8 (8번 출구)

### Routine with moral interruptions
You want the story to land through systems rather than cutscenes: morality tied to a resource the player needs, or a familiar genre loop that the story can corrupt. Works at low art budgets because the routine carries the hours.

30 s: perform a tactile, slightly tedious task (check a document, choose poem words, ACT on a monster) → Session: a day or encounter adds one rule, while scripted pleas, bribes or glitches interrupt the routine at its most efficient moment → Long-term: end-of-day ledgers, relationship states or kill counts accumulate into one of many endings; routes invite a second playthrough  
예: Papers, Please (페이퍼스, 플리즈), Undertale (언더테일), Doki Doki Literature Club! (두근두근 문예부!)

### Run loop wrapped in a meta-mystery
You want replayable systems depth plus a single authored mystery. The loop must stand alone; the meta-layer gives every run a reason beyond score. Budget for later acts to meet the bar of the first.

30 s: a tense micro-decision inside a replayable system (sacrifice a card, pass or fail a visible check) → Session: finish or lose a run or a conversation chain; failure leaves an artifact, a written consequence or a clue → Long-term: between runs explore a room or district whose puzzles use what runs taught; breaking out changes the game itself (new act, new genre)  
예: Inscryption (인스크립션), Disco Elysium (디스코 엘리시움)

## 필수 패턴 (기본기)
- [퍼즐 하나에 깨달음 하나](../patterns/one-insight-per-puzzle.md)
- [아는 것이 유일한 진행](../patterns/knowledge-as-progression.md)
- [이상한 점이 호기심을 끈다](../patterns/anomaly-as-hook.md)
- [보이지 않는 튜토리얼](../patterns/invisible-tutorial.md)
- [부담 없는 고치기](../patterns/free-revision.md)
- [여러 퍼즐 동시 개방](../patterns/parallel-puzzle-gating.md)
- [사물과 장소에 담긴 이야기](../patterns/environmental-lore-fragments.md)
- [단계형 난이도 사다리](../patterns/incremental-difficulty-ladder.md)

## 시그니처 패턴 (차별화 후보)
- [규칙을 물건처럼 다루기](../patterns/rules-as-objects.md)
- [장르가 바뀌는 반전](../patterns/genre-shift-reveal.md)
- [게임 밖으로 넘어오는 게임](../patterns/fourth-wall-break.md)
- [멈춘 순간 속을 조사](../patterns/frozen-moment-investigation.md)
- [증거로 후보 지우기](../patterns/evidence-elimination.md)
- [익숙한 공간에서 이상 찾기](../patterns/learn-the-baseline.md)
- [한 번 실수에 0으로](../patterns/streak-reset-tension.md)
- [매일 하나씩 추가되는 규칙](../patterns/daily-rule-bulletin.md)
- [말을 거는 시스템](../patterns/skills-as-inner-voices.md)
- [죽이지 않고 해결하기](../patterns/non-violent-resolution.md)
- [생각을 장착하기](../patterns/beliefs-as-equipment.md)
- [한 동작을 깊게](../patterns/one-verb-deep-system.md)
- [주제 선율 되부르기](../patterns/leitmotif-callback.md)
- [조작 전에 겪는 상실](../patterns/loss-before-control.md)

## 잘 맞는 조합
- [익숙한 공간에서 이상 찾기](../patterns/learn-the-baseline.md) + [이상한 점이 호기심을 끈다](../patterns/anomaly-as-hook.md) + [한 번 실수에 0으로](../patterns/streak-reset-tension.md): The Exit 8 formula. One space learned by heart makes any change legible; the 0-to-8 counter turns each correct call into mounting loss aversion. Whole game from one environment plus prop swaps, readable to stream viewers in one sentence.
- [멈춘 순간 속을 조사](../patterns/frozen-moment-investigation.md) + [증거로 후보 지우기](../patterns/evidence-elimination.md) + [부담 없는 고치기](../patterns/free-revision.md): Obra Dinn's engine. Dense tableaux supply weak signals, batch-of-three confirmation kills guessing, and a free-edit logbook holds maybes so the brain spends effort on reasoning instead of memory. The confirmation chime becomes the most earned reward in the game.
- [아는 것이 유일한 진행](../patterns/knowledge-as-progression.md) + [시계처럼 도는 세계](../patterns/clockwork-world-schedule.md) + [이상한 점이 호기심을 끈다](../patterns/anomaly-as-hook.md): Outer Wilds' loop. A world that runs on its own timetable turns every reset into a lens; anomalies give nameable questions, and only the ship log carries over, so the player's head is the progression system.
- [매일 하나씩 추가되는 규칙](../patterns/daily-rule-bulletin.md) + [손으로 만지는 책상 UI](../patterns/tactile-desk-ui.md) + [도덕적 대가가 있는 법과 선택](../patterns/irreversible-moral-tradeoffs.md): Papers, Please. One new rule per day keeps a mastered routine at the edge of competence, physical documents make spotting a mismatch a tiny win, and a piece-rate wage makes mercy cost your family's heat. Morality is felt in the hands.
- [장르가 바뀌는 반전](../patterns/genre-shift-reveal.md) + [게임 밖으로 넘어오는 게임](../patterns/fourth-wall-break.md) + [서서히 스며드는 불안](../patterns/slow-burn-unease.md): DDLC and Inscryption. Commit to a cosy or familiar surface, seed deniable wrong details, then turn at peak attachment and reach outside the window (files, saves, username). Produces reaction clips and 'you have to play it blind' word of mouth.
- [죽이지 않고 해결하기](../patterns/non-violent-resolution.md) + [공격 패턴이 곧 성격](../patterns/attack-as-characterisation.md) + [귀여움과 어둠의 대비](../patterns/soft-presentation-of-dark-themes.md): Undertale. Every fight is a social puzzle whose bullet pattern says who the monster is; jokes lower the guard so a kill, or a remembered reload, hits like a betrayal.

## 첫 10분 설계
- Minute 0-1: state the premise by doing, not telling. Baba Is You shows BABA IS YOU on the board; The Exit 8 puts the rules on a wall sign; Outer Wilds hands you a marshmallow and a launch code. No text tutorial screens.
- Minute 1-3: deliver the first aha within three minutes and make it trivially small (push WALL out of WALL IS STOP; name the first Obra Dinn victim, who is easy by design). The player must learn that this game rewards thinking.
- Minute 2-5: teach the normal before any anomaly. Outer Wilds' crash-into-the-village opening failed playtests because players had no baseline; the village walk works. Exit 8 shows several clean loops before the first wrong poster.
- Minute 3-6: show the scale of the unknown right after the first success: 60 blank faces in the logbook, a ship log full of question marks, a world map of unvisited word areas. The gap is the motivation.
- Minute 5-8: let the game notice the player once. Flowey betrays the tutorial, Wheatley crashes the room, Kim reacts to your tie on the ceiling fan, the Stoat card talks. A reactive line tells the player their choices are watched.
- Minute 6-10: end the first session slice on a reframing event (the sun explodes and you wake at the campfire; you die at the card table and stand up to explore the cabin; day 1 ends with a rent screen you can barely pay). The premise is now a question the player wants answered.
- Throughout: one insight per beat, unlimited undo or instant restart, and dialogue placed around solving, never during it (Valve found players stop listening while thinking).

## 세션·리텐션
- Retention is curiosity, not dailies: always leave at least two open, nameable questions when a session ends (a question mark in the log, an unconfirmed trio of fates, an Extra level you peeked at).
- Open 5-10 puzzles in parallel with only a subset required; label the hardest Extra and avoid numbering that implies linear order (Baba Is You's own post-mortem).
- Bank progress in the player's notebook UI (ship log, logbook, case board) so a player returning after a week can pick up the thread without replaying.
- Use natural session breakers: a 22-minute loop, an in-game day, a chapter of disasters, a run. Each should end on a ledger, reveal or reset that invites one more.
- Fight the stuck-wall churn with tiered hints that point to where to look, never the answer, plus an alternative problem to switch to.
- Long tail comes from routes and memory (Undertale's Pacifist and Genocide, Papers, Please's 20 endings), a free level editor (Portal 2, Baba Is You) or an endless mode (Inscryption's Kaycee's Mod), not from grind.
- Accept and design for a finite experience: 15-30 minutes (The Exit 8) to 20 hours is fine if the ending lands; a satisfying ending drives recommendations more than playtime does.

## 수익화
- Premium one-time purchase is the genre norm; every reference game sells once with no microtransactions.
- Low price is a growth lever for short or twist-driven games: The Exit 8 at a very low price, Papers, Please and Undertale low-priced, DDLC free with pay-what-you-want fan pack.
- Free major updates (Disco Elysium's Final Cut free for owners, Baba Is You's New Adventures plus editor, Portal 2's free DLC) create a second wave of press and streams.
- One substantial paid expansion works when it is a new mystery, not more of the same (Outer Wilds' Echoes of the Eye).
- Backfired or weak: DDLC Plus! was criticised for changing too little for a paid edition; replays of Papers, Please to see 20 endings required long stretches of repeated routine; Undertale's Genocide route demands grinding. Do not monetise hints, skips or answers: selling solutions destroys the only reward the genre has.
- Small-scale crowdfunding can validate a quirky premise (Undertale raised about 10x its goal) but promise only what the core interaction already delivers.

## 입소문·바이럴
- Design one binary, readable stake for stream chat to shout at (go back or keep going in The Exit 8; spare or kill in Undertale). Chat spotting the anomaly first is free comedy.
- A twist that hits after attachment is the purest reaction-clip generator (DDLC's turn, Inscryption standing up from the table); keep the store page on the surface genre and let a content warning hint.
- Spoiler culture is a feature: players protect each other's first playthrough and say 'go in blind', which works as a marketing message. Build trailers that show the premise and mood, never solutions.
- Make the pitch a three-word sentence on the store page: find the anomaly, the rules are blocks, name the dead crew.
- A distinctive constrained art style sells from one screenshot (Obra Dinn's 1-bit dither, Papers, Please's Soviet pixel desk).
- Hidden files, ARG layers and memory across resets seed community digging and wiki threads (Inscryption, Undertale, DDLC), but keep the main path solvable without them.
- A level editor or shareable puzzles turns players into marketers (35,000 Portal 2 maps within days).
- Jam prototypes double as proof of concept and early buzz (Baba Is You at Nordic Game Jam, Inscryption at Ludum Dare).

## 흔한 실패
- Ambiguous rules or evidence that force guessing late game: Baba Is You's vague word meanings, Obra Dinn identities that hinge on a thin accent clue, Undertale's trial-and-error ACT options. Every solution must be provable from what the game shows.
- Linear numbering that traps players on one hard puzzle and makes them quit instead of switching problems; Baba Is You's own post-mortem regrets numbers that implied an order.
- Anomalies or mysteries before the baseline is known, so nothing registers as strange; The Exit 8 only works because several clean loops come first.
- Clue chains that lead nowhere or red herrings that breed distrust (some Outer Wilds threads cause aimless wandering).
- Rule stacking that turns into busywork after mastery (late Papers, Please, worse on small screens); prune or automate old rules.
- A twist with nothing after it: DDLC has little left once the turn is known; Inscryption's later acts lose Act 1's grip. Budget the post-reveal game as carefully as the opening.
- A slow surface-genre opening that loses players who dislike that genre before the turn (DDLC's tedious slice-of-life stretches).
- Wall-of-text delivery that bounces non-readers (Disco Elysium's main criticism); every text should carry usable knowledge or a laugh.
- Feature systems that nearly sink small teams: the Thought Cabinet, 60 crew, physics-driven clockwork events. Scope by counting tableaux, voices and events before production.
- Dexterity gates in a thinking game: Outer Wilds' flight and timing deaths frustrate players who just want to read and think. Offer assists or keep execution forgiving.
- Streak resets with ultra-subtle changes feel arbitrary and rage-inducing; subtle anomalies need fair telegraphing.
- Fourth-wall tricks that actually touch the system unsafely, break on consoles, or exploit mental-health themes without warnings.

## 아직 덜 파인 차별화 아이디어
- Anomaly loop with a deduction journal: graft evidence-elimination onto learn-the-baseline and streak-reset-tension. Each correct loop reveals one fact about why the corridor exists; the 0-to-8 counter becomes 8 confirmed deductions, so The Exit 8's tiny scope gains a story spine.
- Bureaucracy with talking documents: daily-rule-bulletin plus tactile-desk-ui plus skills-as-inner-voices, where three stamps or rulebooks have personalities that argue about each traveler. Scope to 3-4 voices so writing stays affordable.
- Rules-as-objects in a narrative frame: a visual novel where key sentences of the story are pushable blocks (HE IS FRIEND, DOOR IS LOCKED); rewriting them changes scenes, combining rules-as-objects with genre-shift-reveal and relationship-meter-events.
- Shared daily mystery: a small Obra Dinn-style frozen-moment-investigation case refreshed daily with shared-daily-seed, confirmed with evidence-elimination batches; players compare solve times without spoilers, giving a finite genre a daily habit.
- Desktop-resident haunted helper: desktop-strip-ui plus fourth-wall-break plus slow-burn-unease, a cute idle companion bar whose small wrong details accumulate over a week of real use; safe virtual-desktop file tricks only.
- Co-op asymmetric investigation: interlocking-abilities plus frozen-moment-investigation, where one player can see the frozen scene and the other holds the logbook and roster; describing faces becomes the puzzle, with ping tools as in Portal 2.
- Clockwork village in miniature: a 5-minute clockwork-world-schedule loop in one small-dense-world street, where knowledge-as-progression is the only carry-over and death-advances-story adds one written scene per failure, so a solo developer gets Outer Wilds' structure at a tenth of the scope.
- Mercy as a card mechanic: non-violent-resolution grafted onto sacrifice-economy and tug-of-war-health, where sparing an enemy card turns it into an ally on your side of the scale but costs a sacrifice, making pacifism a strategic and moral cost in a run-based game.

## 디렉터 체크리스트
- [ ] Can you state each puzzle's single insight in one sentence before building it?
- [ ] Is every gate a fact, timing, identity or rule the player can learn, rather than an item or stat?
- [ ] Is the normal baseline taught before the first anomaly or twist appears?
- [ ] Is every intended solution provable from information on screen, with no guessing required?
- [ ] Does feedback granularity block brute force (batch confirmation, binary stakes) without hiding whether the player is on track?
- [ ] When stuck, does the player always have another open puzzle or lead to switch to?
- [ ] Is undo, restart or note revision free, so all frustration is about thinking, not execution?
- [ ] Does every lore fragment or line of dialogue double as a usable clue, a joke or a character beat?
- [ ] Does the game notice and remember at least one player choice in a way that surprises them?
- [ ] Can the store page and trailer sell the premise and mood without showing a single solution or the twist?
- [ ] If there is a twist, does the game after the twist hold up on its own?
- [ ] Has the scope of authored tableaux, voices, endings or clockwork events been counted and cut to what the team can finish?

## 참고 게임
- [Outer Wilds (아우터 와일즈)](../games/outer-wilds.md) — Zero avatar progression. No upgrades, keys or collectibles; every door was technically open from minute one, and the game is beaten by knowing, not by owning.
- [Return of the Obra Dinn (오브라 딘 호의 귀환)](../games/return-of-the-obra-dinn.md) — A deduction game that refuses to confirm single guesses. Correct fates lock in only in sets of three, so the player must reason, not brute-force, and the confirmation chime becomes one of the most earned rewards in games.
- [Baba Is You (바바 이즈 유)](../games/baba-is-you.md) — The rules of each level are physical objects inside the level. Breaking a sentence breaks the law it describes, so every puzzle asks "which rule can I change?" instead of "which move can I make?".
- [Papers, Please (페이퍼스, 플리즈)](../games/papers-please.md) — Bureaucracy as gameplay. The tedious act of comparing documents is the fun, and the piece-rate wage turns every moral choice (let the desperate couple through?) into a concrete cost to your own family.
- [Portal 2 (포탈 2)](../games/portal-2.md) — One tool, two holes, and a whole campaign of spatial insight; plus a co-op campaign where every single puzzle requires both players.
- [Undertale (언더테일)](../games/undertale.md) — The game treats killing as a choice with memory. You can finish without a single kill, and characters remember deaths and even reloads, so the save file itself becomes part of the story.
- [Disco Elysium (디스코 엘리시움)](../games/disco-elysium.md) — Skills are characters. Each of the 24 skills speaks as its own narrator inside dialogue, so stats are not just numbers but competing inner voices, and failing a check produces some of the best writing.
- [Inscryption (인스크립션)](../games/inscryption.md) — A roguelike deckbuilder that is also an escape room and a meta-fiction; the card table, the cabin around it and the "real" game files beneath it are all layers of the same mystery.
- [The Exit 8 (8번 출구)](../games/the-exit-8.md) — A complete game from one binary rule (anomaly, turn back; no anomaly, go forward) applied to a single realistic hallway, where any mistake resets the counter to 0.
- [Doki Doki Literature Club! (두근두근 문예부!)](../games/doki-doki-literature-club.md) — The genre disguise. Hours of cute dating-sim tropes are the setup, and the horror comes from the game itself becoming aware of you, down to its character files on your computer.
