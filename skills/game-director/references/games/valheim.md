# Valheim (발헤임)
2021 · Iron Gate Studio · survival, crafting, co-op, open-world, action · [생존·샌드박스·자동화](survival-sandbox.md)
**고유 훅:** Survival needs are framed entirely as rewards - food raises max health and stamina, a warm furnished home grants the Rested buff - so the "survival" chores feel like preparation for adventure rather than upkeep.
A Viking co-op survival game that strips out punishing needs (no hunger damage, no thirst) and replaces them with buffs for eating and resting, sending small groups on biome-by-biome expeditions gated by boss trophies and ore.

**대상:** Groups of 2-10 friends on PC who want an adventure-survival game with low tedium; also solo players drawn by atmosphere and exploration.

**첫 5~10분:** A raven-delivered intro drops you on a stone altar in the calm Meadows. Huginn the raven pops up with short hints as you pick up stones and branches, craft a club and hammer, and place a workbench that unlocks building. You eat berries and mushrooms and immediately see your health bar grow, then build a lean-to with a fire, sit by it, and receive the Rested buff. The first boss altar (Eikthyr) is pointed out early, giving a goal within the first hour.

**코어 루프:** Eat up to three foods to raise max health/stamina, then venture out from a Rested state → Explore a biome, gather materials and fight its creatures → Return home (by boat, portal or on foot) to craft and upgrade gear at stations whose level depends on surrounding upgrades → Find and summon the biome's boss with collected offerings; its trophy/drop unlocks the tool needed for the next biome's resources → Build and furnish bases that raise Comfort and the Rested duration → Push into the next, more dangerous biome (Meadows -> Black Forest -> Swamp -> Mountain -> Plains -> Mistlands -> Ashlands)

**재미 요소**
- **[도전] Food has no starvation penalty; each of three food slots adds max health/stamina for a timed duration that decays, and Comfort around beds/fires extends the Rested buff (faster stamina regen, skill gain) from roughly 8 minutes upward by comfort level.**  
  Positive reinforcement instead of punishment turns upkeep into a pre-expedition ritual players want to perform. Players feel stronger for engaging with systems rather than nagged when they forget, which keeps the tone adventurous and lowers churn from tedium.  
  패턴: [욕구는 벌이 아니라 버프](../patterns/needs-as-buffs.md)
- **[발견] Procedurally generated seeds with biomes of clearly tiered danger; metal ores cannot pass through portals, forcing ore to be carried by boat or cart over land and sea.**  
  The portal restriction turns resource gathering into planned journeys with real logistics and risk, generating memorable co-op stories (a boat full of iron, a storm, a sea serpent). Visible but unreachable dangers (looming mountains, plains) create anticipation.  
  패턴: [운반 제약이 여정을 만든다](../patterns/logistics-restriction-creates-journeys.md), [재료 등급 사다리](../patterns/material-tier-ladder.md)
- **[도전] Stamina-based melee with parry, block and dodge; bosses are summoned at altars with offerings found in the world; boss trophies hung at the start altar grant a selectable power.**  
  Souls-lite combat with clear tells rewards skill over grind; summoning means players choose when to commit, and the trophy ritual is a tangible, shared memory marker.  
  패턴: [플레이어가 부르는 보스](../patterns/player-summoned-boss.md)
- **[감각] Low-poly models with modern lighting, volumetric fog, dynamic weather and water; boat sailing with sail physics and waves.**  
  The look is cheap to produce but atmospherically rich; sailing into a storm at sunset is a frequent "screenshot moment" that sells the fantasy and spreads on social media.  
  패턴: [제약에서 나온 독특한 화풍](../patterns/distinctive-constrained-art-style.md)
- **[표현] Freeform structural building with structural integrity (colour-coded stability), roof requirements for fires, and comfort items that have mechanical value.**  
  Building has stakes (collapse, rain, smoke) and functional payoff (Comfort), so decorating is never purely cosmetic; groups take pride in shared longhouses.  
  패턴: [욕구는 벌이 아니라 버프](../patterns/needs-as-buffs.md)
- **[교류] Up to 10 players on a dedicated or hosted world; characters are portable between worlds; enemy difficulty scales with nearby players.**  
  Shared expeditions and shared bases make the game a social hangout; the viral spread came largely from friend groups pulling each other in.  
  패턴: [들어오면 맞춰지는 협동](../patterns/scaled-drop-in-co-op.md)

**수익 모델:** Premium, about 20 USD; no microtransactions; biome updates delivered free during a long Early Access.

**성과**
- 12 million copies sold (reported by Embracer in 2023)
- Over 2 million copies in under two weeks of Early Access with a very small team

**따라 하면 안 되는 점**
- Very slow Early Access update cadence after the viral launch frustrated players.
- Late-game grinding for materials and long sailing trips can feel tedious.
- Some biomes (Swamp, Mistlands) frustrate with visibility and difficulty spikes.
- Death penalty (corpse run plus skill loss) can be harsh for solo players.

**교훈**
- Reward players for engaging with maintenance systems instead of punishing neglect.
- Constrain one logistic (e.g. no teleporting ore) to create journeys and stories.
- Let players choose when to start the big fight via summonable bosses.
- Strong lighting and atmosphere can carry cheap, stylised assets.
- Small co-op groups spread a game faster than marketing.

<sub>근거 0건 확인됨 · status: draft · 원본: data/games/valheim.yaml</sub>
