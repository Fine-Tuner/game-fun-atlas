# Neon White (네온 화이트)
2022 · Angel Matrix (Ben Esposito; publisher Annapurna Interactive) · fps, speedrun-platformer, time-attack, visual-novel · [액션·메트로배니아·플랫포머](action-platformer.md)
**고유 훅:** Every gun doubles as a movement ability you get only by throwing the gun away - shooting versus discarding is the core decision, so ammo is also your route.
A first-person speedrun shooter where every weapon is a card you can fire or discard for a movement burst, turning short heavenly levels into route-finding puzzles chased against medal times and friends' leaderboards.

**대상:** Speedrun-curious players, movement-shooter fans, leaderboard competitors; also anime/visual-novel fans drawn by the cast.

**첫 5~10분:** A short visual-novel intro drops you in Heaven as a dead assassin competing to kill demons. The first level is about 20 seconds long - grab a pistol card, shoot, discard it for a double jump, hit the goal - and you immediately get a medal and a time to beat. Within minutes you are restarting levels just to shave a second.

**코어 루프:** Start a 15-60 second level; pick up Soul Cards (hold two types, up to three of the same) → Fire a card as a gun, or discard it for its movement ability (double jump, dash, stomp, grapple-like zip) → Kill every demon and reach the goal as fast as possible; restart instantly on any mistake → Earn Bronze/Silver/Gold/Ace medal for time; Insight unlocks route hints and hidden shortcut ghosts → Compare times against friends and global leaderboards; chase the developer's red medal → Find hidden gifts per level, give them to characters in the hub, and unlock story and side missions

**재미 요소**
- **[도전] Soul Cards: each card is a gun (fire mode) and a one-shot movement ability (discard). E.g., the pistol card discards into a double jump; Purify has so much ammo that discarding it early is a real sacrifice. Only about seven simple discard abilities made the final cut.**  
  Every pickup poses a tiny dilemma - fight with it or move with it - and the best routes come from realising a gun is worth more as mobility. Keeping abilities simple meant players could improvise quickly instead of solving puzzles slowly.  
  패턴: [두 방향으로 당기는 자원](../patterns/offense-funds-healing.md)
- **[도전] Level design rules: the player always knows where to go next, always has the right tool, and every level has at least one non-trivial, non-hidden shortcut using only main-path cards; the obvious path is intentionally not the fastest.**  
  Clarity removes frustration on the first run, then the deliberately misleading obvious path creates a discovery moment when you spot the shortcut, so replay feels like uncovering a secret rather than grinding.  
  패턴: [쉬운 겉, 깊은 최적화](../patterns/easy-surface-deep-optimisation.md), [아는 것이 유일한 진행](../patterns/knowledge-as-progression.md)
- **[교류] Medal tiers (Bronze to Ace) with explicit target times, a secret red medal for beating the director's time, and friends/global leaderboards revealed after hitting medal goals.**  
  Close-but-not-quite targets and a friend's time just above yours exploit near-miss motivation; asynchronous competition was the original spark for the design when score-trading with a friend.  
  패턴: [깨야 할 숫자 하나](../patterns/single-number-to-beat.md)
- **[발견] Insight earned by improving times unlocks hint ghosts showing a shortcut; hidden gifts appear after first completion and require slowing down to explore the level.**  
  Hints arrive exactly when players are trying to improve, keeping them in the flow channel rather than stuck; gifts make players learn a level's geometry before speedrunning, which seeds later shortcut discovery.  
  패턴: [보이지 않는 튜토리얼](../patterns/invisible-tutorial.md), [아는 것이 유일한 진행](../patterns/knowledge-as-progression.md)
- **[감각] Very short levels (often under 30 seconds), instant restart, demons that pop with a satisfying burst, and an electronic soundtrack by Machine Girl.**  
  Micro-length attempts make retries nearly free, so players restart dozens of times in a row; the arcade rhythm produces flow.  
  패턴: [즉시 재시작](../patterns/instant-restart.md)
- **[서사] A visual-novel hub with anime-styled characters, relationship ranks from gifts, and memories unlocked over time.**  
  Gives a softer between-levels rest and a long-term motivation for collecting gifts; divisive tone makes it memorable either way.  
  패턴: [호감도 이벤트](../patterns/relationship-meter-events.md)

**수익 모델:** Premium at about US$25, no microtransactions.

**성과**
- Nominated at The Game Awards 2022, D.I.C.E. and IGF; Game Developers Choice honorable mentions including Game of the Year
- Became a speedrunning community staple shortly after launch; designed with speedrunning in mind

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

<sub>근거 7건 확인됨 · status: draft · 원본: data/games/neon-white.yaml</sub>
