# Risk of Rain 2 (리스크 오브 레인 2)
2019 · Hopoo Games · roguelite, third-person-shooter, co-op · [로그라이트·런 기반](roguelite.md)
**고유 훅:** Time itself is the difficulty curve—an on-screen timer drives enemy scaling—so the core decision is always 'loot more or move on', and unlimited item stacking lets a winning bet snowball into absurd power.
A 3D co-op roguelite shooter where difficulty rises with the clock, so every minute spent looting chests for infinitely stacking items is a bet against an ever-harder world.

**대상:** Co-op friend groups and action-roguelite players who like chaotic, escalating sessions of 30-90 minutes; build theorycrafters.

**첫 5~10분:** You land on an alien planet as the Commando and the difficulty bar in the corner starts ticking from 'Easy'. Chests cost gold that enemies drop, and the first item (e.g. a Soldier's Syringe) visibly sticks onto your character and speeds up your shots. You find the teleporter, hold out while it charges against a boss, and realise the bar has moved to 'Medium' while you were exploring—the core tension clicks within one stage.

**코어 루프:** Shoot enemies to earn gold while the difficulty timer climbs → Spend gold on chests, shrines and printers for random items that stack without limit → Find and activate the teleporter, survive the boss and charge-up event → Decide whether to keep looting or advance to the next stage before difficulty climbs further → Loop the stages for higher scaling, or head to the final boss → Unlock survivors, skills and items through achievements; earn Lunar Coins for risky Lunar items

**재미 요소**
- **[도전] Enemy level and spawn intensity scale with elapsed time (plus stages completed, player count and chosen difficulty), shown by a difficulty bar that moves from Easy to 'HAHAHAHA'. Natural regeneration rewards retreating but costs time.**  
  Constant time pressure means the player never feels safe; every chest is a greed-vs-safety gamble, and moving fast is rewarded with easier enemies.  
  패턴: [행동마다 다가오는 파멸](../patterns/advancing-doom-front.md), [욕심과 안전 사이](../patterns/greed-vs-tempo.md)
- **[판타지] Items stack without limit (linear, hyperbolic or exponential scaling depending on item), so late loops produce dozens of procs per shot and screen-wide chain reactions.**  
  An escalating power fantasy where your build can outrace the clock; the runaway snowball is the payoff for every risky detour.  
  패턴: [파워 판타지 상승 곡선](../patterns/power-fantasy-escalation.md)
- **[감각] Every collected item is rendered on the character model; this visibility was a major reason the sequel moved to 3D.**  
  Build progress becomes visible at a glance, to yourself and to co-op partners, which makes accumulation tangible and spectacular.  
  패턴: [파워 판타지 상승 곡선](../patterns/power-fantasy-escalation.md)
- **[교류] Online co-op for up to 4 players; difficulty scales with player count; items are shared from the same chests, and dead players revive at the next stage.**  
  Shared escalation and chaos produce stories; the loot division and speed decisions are group negotiations.  
  패턴: [들어오면 맞춰지는 협동](../patterns/scaled-drop-in-co-op.md)
- **[표현] Items designed to give choices, not raw stats (e.g. Monster Tooth orbs collected when you choose); Lunar items offer big power with harsh drawbacks; printers let you convert unwanted items into a chosen one.**  
  Gives players agency to steer random loot into a build and to take memorable risks.  
  패턴: [대가가 붙은 강력한 보상](../patterns/power-with-a-drawback.md)
- **[발견] Survivors, alternate skills and items unlock via achievements (e.g. reach a hidden area, beat a stage without taking damage); environment logs and secret stages.**  
  Achievement-based unlocks double as challenge prompts and teach players to explore systems they might ignore.  
  패턴: [도전 과제로 해금](../patterns/achievement-gated-unlocks.md), [런 사이 영구 해금](../patterns/meta-unlocks.md)

**수익 모델:** Premium one-time purchase with paid expansions (Survivors of the Void, Seekers of the Storm, later ones).

**성과**
- Over 1 million copies within a month of early access and over 4 million PC units by March 2021
- Metacritic 85 (PC), OpenCritic 93% recommend

**따라 하면 안 되는 점**
- Late loops become unreadable visual noise; deaths can be sudden and unclear.
- Item randomness can leave weak runs with no counterplay; printers only partly mitigate.
- Gearbox's 2024 Seekers of the Storm expansion shipped with game-breaking bugs that affected the base game, drawing heavy negative reviews.

**교훈**
- Making time the difficulty driver turns every reward pickup into a meaningful gamble.
- Show accumulated power on the avatar; visible progress is shareable progress.
- Let stacking go unbounded in single-player/co-op PvE; runaway builds are the memory players keep.
- Protect the base game when shipping paid content; regressions erode trust fast.

<sub>근거 6건 확인됨 · status: draft · 원본: data/games/risk-of-rain-2.yaml</sub>
