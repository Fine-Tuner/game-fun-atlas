# Into the Breach (인투 더 브리치)
2018 · Subset Games · tactics, turn-based, roguelite, puzzle · [전략·전술·디펜스](strategy-tactics.md)
**고유 훅:** The enemy declares every attack and its exact target tile before you move, and your best tool is not damage but displacement - you win by redirecting their attacks onto each other, not by out-damaging them.
Turn-based mech tactics on an 8x8 board where every enemy attack is shown before it lands, so each turn is a solvable puzzle about pushing monsters into each other while protecting the city that is your real health bar.

**대상:** Strategy and puzzle players who want XCOM-style tactics in 20-40 minute bites, and chess-minded players who enjoy perfect-information problem solving.

**첫 5~10분:** A short tutorial battle teaches move, attack and push on one screen; within the first mission you see a Vek target a building, shove it so its attack hits another Vek instead, and the game clicks. Losing is framed by time travel, so the first death sends a pilot back to a new timeline rather than to a menu.

**코어 루프:** Read the board - every Vek shows its attack tile, damage and resolution order; emerging Vek are marked on the ground → Move three mechs and use push, pull and blocking to redirect or cancel attacks (one Reset Turn per battle as a safety valve) → Survive a fixed number of turns (usually 4-5) while completing a bonus objective for rewards → Pick the next battle on an island map, trading safety for reputation, power or cores → Spend reputation on power grid, cores and weapons; level up pilots → Clear 2-4 corporate islands in any order, then the final volcano mission → Win or lose, send one pilot back in time and unlock new squads and pilots via achievements

**재미 요소**
- **[도전] Every Vek attack is telegraphed with its target tile and damage, and attacks resolve in a displayed numbered order; maps are 8x8 so the whole fight fits on one screen.**  
  Perfect information turns a strategy game into a deterministic puzzle. The player never feels cheated because the threat was visible; the felt emotion is the "aha" of finding a move that defuses three threats at once, and every loss reads as a solvable mistake.  
  패턴: [적 의도 공개](../patterns/telegraphed-intent.md)
- **[도전] The run's health is a shared Power Grid (max 7 points) that drops when civilian buildings take damage; mechs fully heal after every battle and a destroyed mech returns next battle with an AI pilot.**  
  Moving the loss condition from your units to bystanders flips the usual tactics instinct. Mechs become tools you are willing to sacrifice, so players take bold body-block plays; the felt tension is protectiveness rather than self-preservation. Keeping the grid short (7) makes every single point matter.  
  패턴: [내 유닛보다 지켜야 할 것](../patterns/protect-the-bystanders.md)
- **[발견] Weapons mostly push, pull, swap or block rather than just deal damage; terrain (water, chasms, mountains), fire, smoke and acid interact with displacement.**  
  Damage is weak, so players look for leverage - shoving a Vek into water, into another Vek's line of fire, or onto an emerging spawn. Discovering these chain interactions gives the pleasure of judo, using the enemy's power against itself.  
  패턴: [피해보다 밀어내기](../patterns/displacement-over-damage.md)
- **[도전] Battles last a fixed 4-5 turns with a "survive" goal plus optional bonus objectives; one Reset Turn per battle rewinds the current turn.**  
  A short turn limit forces aggressive play and keeps battles to minutes, unlike XCOM's long attrition. The single Reset Turn forgives misclicks without removing stakes, so experimentation feels safe once per fight.  
  패턴: [한 번뿐인 안전망](../patterns/single-undo-per-encounter.md)
- **[서사] Time-travel framing - when a timeline is lost, the player picks one surviving pilot (with XP) to jump to a new timeline; islands can be cleared in any order.**  
  Permadeath becomes a story beat instead of a punishment screen, and carrying a veteran pilot gives a thread of continuity that softens restarting.  
  패턴: [죽음이 이야기를 진행시킨다](../patterns/death-advances-story.md), [지난 판이 다음 판에 남기는 유산](../patterns/legacy-from-past-runs.md)
- **[표현] 8+ mech squads (more in Advanced Edition) with very different toolkits, unlocked by achievement coins; pilots have unique passive abilities.**  
  Each squad rewrites the puzzle grammar (e.g. a squad that relies on swapping vs one relying on fire), so replays feel like learning a new language, and achievement-locked squads give a clear next goal.  
  패턴: [도전 과제로 해금](../patterns/achievement-gated-unlocks.md), [캐릭터마다 다른 규칙](../patterns/character-as-ruleset.md)
- **[감각] UI shows animated tooltips where the player's own unit demonstrates a weapon; hovering previews push arrows and resulting damage.**  
  Showing instead of telling reduces cognitive load so the brain spends effort on planning, not decoding rules. The team cut cool weapons that testers could not read.  
  패턴: [적 의도 공개](../patterns/telegraphed-intent.md)

**수익 모델:** Premium (about $15), no microtransactions; a free Advanced Edition update in 2022 added squads, enemies and Unfair difficulty.

**성과**
- Metacritic 90 (PC), Metacritic's best-reviewed PC game of 2018; GDC Award Best Design, D.I.C.E. Strategy/Simulation GOTY, The Game Awards Best Strategy, BAFTA Original Property
- Design postmortem given at GDC 2019 by Matthew Davis

**따라 하면 안 되는 점**
- Short campaign; some players exhaust the variety of maps and enemies quickly once solved.
- Deterministic puzzles can feel solved rather than played for players who like improvisation under uncertainty.
- Small hard-to-read cases (attack order, environmental effects) cause frustrating misreads despite heavy clarity work.

**교훈**
- Show the enemy's next move and let difficulty come from combining threats; perfect information makes losses feel fair.
- Make the thing the player protects not the player's units - it changes what risk feels like.
- Give tools that redirect threats rather than only removing them; leverage feels smarter than damage.
- Keep health pools and numbers small so each point is felt.
- Cut features that hurt readability, even good ones.

<sub>근거 7건 확인됨 · status: draft · 원본: data/games/into-the-breach.yaml</sub>
