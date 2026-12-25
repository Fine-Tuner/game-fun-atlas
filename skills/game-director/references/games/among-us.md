# Among Us (어몽 어스)
2018 · Innersloth · social-deduction, party, multiplayer · [협동·파티·소셜](coop-social.md)
**고유 훅:** Splits play into two phases with different rules for speech - a silent, spatial phase where evidence is generated, and a short timed meeting where the only weapon is talk - so the action half feeds the argument half.
A digital Mafia/Werewolf where silent task-walking around a ship produces alibis and suspicions, and short voice/text meetings turn them into lies, accusations and ejections.

**대상:** Friend groups, streamers and their communities, kids and teens on mobile; anyone who likes bluffing games but has no physical group to play Werewolf with.

**첫 5~10분:** You are told in a full-screen reveal whether you are Crewmate or Impostor, then dropped on a small map with a task list and an arrow. Within two minutes a body is reported, the meeting screen pops up, and you are already defending where you were. The role reveal plus the first accusation teach the whole game without a tutorial.

**코어 루프:** Secret role reveal (Crewmate or 1-3 Impostors among 4-15 players) → Crewmates walk to tasks on the map; Impostors fake tasks, vent, sabotage and kill on a cooldown → A body report or emergency button freezes everyone into a meeting → Timed discussion, then vote; the top-voted player is ejected (or skip) → Repeat until tasks are done, all Impostors are out, or Impostors reach parity → Lobby resets in seconds; host tweaks settings and roles for the next round

**재미 요소**
- **[교류] Hidden-role assignment (1-3 Impostors) with a lose condition of parity; everyone talks only during meetings and votes to eject one player through the airlock.**  
  Lying to friends' faces is socially taboo outside the game, so the game licenses it. The thrill is double - getting away with a lie as Impostor, or catching a friend's tell as Crewmate. Every accusation is personal, which makes the stories retellable.  
  패턴: [허락된 배신](../patterns/licensed-betrayal.md)
- **[도전] Tasks are mundane minigames placed around the map. They give Crewmates a reason to split up, create alibis (who was where), and give Impostors something to fake. Visual tasks (e.g. the medbay scan) show an animation others can see and clear you.**  
  The tasks are an evidence generator, not the fun itself. They create the spatial memory ("I saw Red in Electrical") that meetings argue over, and visual tasks act as hard proof that can be turned off by the host to make games harder.  
  패턴: [할 일이 알리바이가 된다](../patterns/tasks-as-alibis.md)
- **[교류] Strict speech rules - no talking outside meetings, dead players become ghosts who cannot speak to the living but still finish tasks; meetings have a discussion timer.**  
  Silence turns every observation into private knowledge that must be traded at the meeting, and it creates comic pressure. Ghosts who saw the murder but cannot speak watch their friends get it wrong, which is a delicious form of dramatic irony.  
  패턴: [죽은 사람들의 관전 수다](../patterns/dead-chat-commentary.md)
- **[도전] Impostor toolkit - kill cooldown, vents for teleporting between rooms, sabotages (lights cut vision, reactor/oxygen force everyone to a timed fix), doors locking.**  
  Gives the minority side agency to manufacture chaos and split the group, so the Impostor role feels like planning a heist rather than just hiding. Sabotage creates crowds and confusion that make a kill plausible.  
  패턴: [1대 다수 비대칭](../patterns/asymmetric-1-vs-many.md)
- **[표현] Hosts customise speed, vision, kill cooldown, number of emergency meetings, task counts, visual tasks and confirm ejects; later updates added roles and Hide and Seek mode.**  
  Groups tune difficulty and house rules to their own culture, so the same simple game fits kids, casual friends and competitive streamers. Rules feel owned by the group.  
  패턴: [방장이 조절하는 규칙](../patterns/host-tunable-ruleset.md)
- **[감각] Blob-astronaut avatars in bright colours named by colour ("Red is sus"), full-screen kill animation flashes and the ejection screen ("X was not The Impostor").**  
  Colour names are instantly sayable in a heated argument, and the cartoon tone keeps murder and accusations light enough to laugh at. The ejection reveal is a dramatic payoff after each vote. _(가설)_  
  패턴: [허락된 배신](../patterns/licensed-betrayal.md), [한눈에 읽히는 장면](../patterns/instantly-readable-clip.md), [귀여움과 어둠의 대비](../patterns/soft-presentation-of-dark-themes.md)

**수익 모델:** Paid on PC/console (about US$5); free on mobile with ads and cosmetic purchases. Cosmetics never affect deduction, which keeps the social game fair.

**성과**
- Peaked at about 3.8 million concurrent players in September 2020 after a streamer-led surge two years after launch
- SuperData estimated around 500 million players by November 2020 (97% mobile; paid PC version made 64% of revenue)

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

<sub>근거 6건 확인됨 · status: draft · 원본: data/games/among-us.yaml</sub>
