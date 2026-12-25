# Brotato (브로테이토)
2022 · Blobfish · roguelite, arena-shooter, bullet-heaven, auto-shooter · [로그라이트·런 기반](roguelite.md)
**고유 훅:** Survivors-like action fused with an auto-battler shop. Each wave (20-90 s) ends in a shop with rerolls and locks, and materials double as XP and money, so build-crafting happens in calm, deliberate pauses rather than mid-action.
A $5 survivors-like that chops the run into 20 short arena waves with an auto-chess style shop between each, so a potato wielding up to six auto-firing weapons becomes a stat-stacking build puzzle in under 30 minutes.

**대상:** Survivors-like fans and auto-battler players who want fast, readable build-crafting; budget and Steam Deck/mobile players.

**첫 5~10분:** Pick a potato character (each with a twist like 'Lucky' or 'One Armed'), and wave 1 lasts only 20 seconds. Weapons fire automatically while you move. Green materials drop from aliens; the wave ends and a shop with four items appears, plus a level-up choosing 1 of 4 stat upgrades. By wave 5 you are reading numbers like '+3 Speed, -2 Armor' and planning a build. Short waves make the first 10 minutes dense with decisions.

**코어 루프:** Move to kite enemies while up to six weapons auto-attack in a single arena wave of 20-90 seconds → Collect materials (money + XP) from enemies and trees; leftover materials go to the bag for next wave → Level up and pick 1 of 4 stat upgrades → Shop between waves; buy weapons and items, combine duplicate weapons into higher tiers, reroll (rising cost), lock items → Survive 20 waves and the final boss; climb Danger levels 0-5 per character → Unlock new characters, weapons and items via character-specific challenges

**재미 요소**
- **[표현] Between every wave, a shop of four random weapons/items (tiered by rarity) with locking and increasingly expensive rerolls; weapons of the same type combine into higher tiers; items trade stats (e.g. +damage, -speed).**  
  The shop gives an auto-chess style planning rhythm: calm pauses to think after intense waves. Players feel clever composing a build, and the lock/reroll controls give agency over luck.  
  패턴: [웨이브 사이 상점](../patterns/shop-between-waves.md), [중복 합쳐 등급 올리기](../patterns/duplicate-merge-ladder.md)
- **[도전] Waves start at 20 seconds and grow to 60-90 s; a boss at wave 20; if you are overpowered the wave ends soon, if underpowered you die quickly and restart.**  
  Short bursts keep the player in flow; the difficulty self-corrects through brevity, and deaths cost little time, feeding one more run.  
  패턴: [웨이브 사이 상점](../patterns/shop-between-waves.md)
- **[표현] 40+ characters (later 50+) each with hard rules (e.g. one with 12 weapon slots but weaker per-weapon damage, engineering-focused turret builds, melee-only) that redefine which shop items are good.**  
  Constraints act as pre-baked strategies, giving each run a fresh puzzle and a reason to try every character on every Danger level.  
  패턴: [캐릭터마다 다른 규칙](../patterns/character-as-ruleset.md)
- **[몰입·휴식] Weapons aim and fire automatically by default (manual aim optional); visible stats are simple numbers; only movement is required in the arena.**  
  Low input load and easy-to-hold-in-head choices create a compulsive, absorbing flow state; the shallowness is a feature for quick sessions.  
  패턴: [적은 조작, 큰 결과](../patterns/low-input-high-output.md)
- **[판타지] Stacking the right items 'breaks' the simulation: a build can melt the wave-20 boss almost instantly with dozens of projectiles or turrets.**  
  Breaking the game feels like an earned discovery, and the escalation from fragile potato to screen-clearer is the payoff.  
  패턴: [파워 판타지 상승 곡선](../patterns/power-fantasy-escalation.md)

**수익 모델:** Very low-priced premium game ($5) with paid DLC expansions (Abyssal Terrors, Primal Dread); mobile versions also exist.

**성과**
- Over 2 million copies on Steam by the June 2023 1.0 release at a $5 price; demo had 40,000 wishlists before early access
- Overwhelmingly Positive on Steam (96% of 34,000+ English reviews)

**따라 하면 안 되는 점**
- Single arena and limited enemy variety make runs look alike.
- Late waves can hinge on shop luck; heavy rerolling can still miss key items.
- Shallow by design; no story or deep meta-progression.
- Compulsive enough that some players feel uneasy about the time it consumes.

**교훈**
- Separate building from action; deliberate shop pauses deepen strategy without adding control complexity.
- Very short waves self-correct difficulty and keep players in flow.
- Use characters as rule constraints to multiply replay value from the same item pool.
- A single-developer game can win with a tight loop and a demo during Steam festivals.

<sub>근거 8건 확인됨 · status: draft · 원본: data/games/brotato.yaml</sub>
