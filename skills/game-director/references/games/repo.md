# R.E.P.O. (레포)
2025 · Semiwork · co-op, horror, extraction, physics · [협동·파티·소셜](coop-social.md)
**고유 훅:** Loot is a physics object whose value drops each time it hits something, so the extraction game becomes a slapstick moving-company job - two friends carrying a piano down stairs while a monster listens.
Up to six robots haul fragile, physics-simulated valuables out of haunted levels to fill an extraction quota; every bump costs money and every noise draws monsters.

**대상:** Friend groups of 3-6 who enjoyed Lethal Company and want more physical comedy, streamers, players who like co-op chaos more than hard horror.

**첫 5~10분:** You spawn at a truck, grab a vase with the physics beam, and immediately clip it on a door frame - the dollar value ticks down on screen. A friend's robot mouth flaps wildly as they shout, a monster turns towards the noise, and the group learns in one minute that care, quiet and teamwork are the whole game.

**코어 루프:** Enter a randomised modular level from the truck → Find valuables and lift them with a physics grab beam (heavy items need several players) → Carry them to an extraction point without bumping, dropping or alerting sound-hunting monsters → Fill each extraction point's quota, then return to the truck → Spend shared SURPLUS money at the Service Station on upgrades, weapons, health and tools → Next level with higher quotas and nastier monsters; dead players can be revived by carrying their head to extraction

**재미 요소**
- **[감각] All valuables are physics objects with a visible price tag that drops every time they collide with something; large items like pianos need several players lifting together with grab beams.**  
  Loss aversion is made physical and visible - the number ticking down when a friend slams a vase into a wall is both painful and hilarious. Shared carrying forces coordination ("left, LEFT!") and produces slapstick that no scripted joke could.  
  패턴: [함께 들어 나르기](../patterns/co-carry-physics.md)
- **[교류] Proximity voice chat where the robot's mouth/jaw opens with mic volume; monsters hunt by sound, so shouting, dropping items and opening doors lure them.**  
  Your voice is both your comedy and your danger. Players visibly scream through a flapping robot face and then get punished for it, which makes panic itself the joke; whispering creates intimacy and tension.  
  패턴: [목소리를 듣는 게임](../patterns/noise-attracts-threat.md), [거리 기반 음성 채팅](../patterns/proximity-voice-as-mechanic.md)
- **[도전] Extraction quotas per point; taking more valuables pays more but raises risk of losing them or meeting monsters.**  
  Greed vs safety tension; the group negotiates whether to push for one more heavy item. The quota gives a clear shared goal for a chaotic six-player crowd.  
  패턴: [들고 돌아와야 내 것](../patterns/extract-or-lose-it.md), [짧은 마감의 오르는 할당량](../patterns/rising-quota-pressure.md)
- **[표현] Between levels, shared money buys permanent upgrades (strength, stamina, health, grab range), weapons, explosives and tools at the Service Station.**  
  Adds a light roguelite progression arc to a session and creates shopping debates; upgrades visibly change what the group can lift and survive, giving a sense of growth across a run.  
  패턴: [웨이브 사이 상점](../patterns/shop-between-waves.md)
- **[서사] Physics also applies to players and monsters - bodies ragdoll, monsters can be hit with objects, and dead players leave a head that teammates can carry back to revive them.**  
  Systemic physics produces unique stories every run (killing a monster with a thrown toilet, carrying a friend's head to safety), and revival-by-carrying keeps the dead invested instead of bored. _(가설)_  
  패턴: [동료 구조가 핵심](../patterns/rescue-is-a-mechanic.md), [허우적대는 몸 개그](../patterns/clumsy-body-comedy.md)

**수익 모델:** Premium early access at about US$10; a cosmetic system was added later. Low price suits buying as a friend group.

**성과**
- Steam's highest-grossing paid game for the week of 11-18 March 2025 and second overall behind Counter-Strike 2; reportedly about 230k peak concurrents in its first weeks
- Golden Joystick Award for Best Early Access Game 2025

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

<sub>근거 4건 확인됨 · status: draft · 원본: data/games/repo.yaml</sub>
