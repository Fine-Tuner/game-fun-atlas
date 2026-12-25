# Kingdom Two Crowns (킹덤 투 크라운)
2018 · Noio, Coatsink (publisher Raw Fury) · side-scrolling-strategy, base-defense, roguelite, co-op · [전략·전술·디펜스](strategy-tactics.md)
**고유 훅:** The entire economy and interface is one physical coin pouch and one "drop coin" button on a 1D strip of land - no menus, no numbers, no text tutorial - so strategy is learned purely by experimenting with where you drop gold.
A wordless side-scrolling kingdom builder where your only verb is dropping physical coins from a pouch as a monarch on horseback - hiring, building and arming subjects by day, then watching them hold the walls against the Greed at night.

**대상:** Players who like strategy but dislike menus, couch co-op pairs, and fans of moody pixel art who enjoy slow, atmospheric discovery.

**첫 5~10분:** You ride in with a handful of coins and no instructions. Glowing coin markers appear over a campfire and vagrants; dropping coins hires a villager, then you find a hammer stall and an archer stall. The first night the Greed come out of the woods and your two archers barely hold; you learn the rules by survival.

**코어 루프:** Ride left and right along a 1D kingdom collecting coins from archers' hunting, farms and chests → Drop coins at markers to recruit vagrants, buy tools that assign jobs, and build walls and towers → Expand outwards by day while managing the shrinking safe zone at night → Defend against Greed waves at night; lost coins, tools and walls are the punishment → Unlock mounts, hermits and statues with gems; repair the boat → Sail to the next of five islands with a chosen crew, eventually destroying Greed portals → Losing the crown passes rule to an heir; partial progress persists

**재미 요소**
- **[발견] No text tutorial and almost no UI - only a coin pouch, glowing coin slots over interactable objects, and a ghost guide on the first island; what each building or shrine does is learned by paying and seeing.**  
  Every purchase is a small experiment with a visible outcome, so the player's mental model is self-built, which makes knowledge feel earned and owned. The mystery of unexplained shrines and hermits creates a steady curiosity gap.  
  패턴: [보이지 않는 튜토리얼](../patterns/invisible-tutorial.md), [동작 하나로 하는 게임](../patterns/one-verb-interface.md)
- **[감각] Coins are physical 1:1 objects - they fill the pouch, drop one by one onto markers with a clink, and overflow coins spill into the water and are lost.**  
  Spending feels tactile and weighty because you watch each coin leave. The overflow rule creates loss aversion that pushes players to spend rather than hoard.  
  패턴: [동작 하나로 하는 게임](../patterns/one-verb-interface.md), [손맛 나는 핵심 동작과 피드백](../patterns/juicy-core-verb.md)
- **[판타지] Indirect control - you never command subjects directly; you only fund jobs (bow, hammer, scythe) and they act autonomously, defending walls at night.**  
  You feel like a monarch rather than a general - your power is patronage. Watching your archers hold the wall you paid for creates pride and anxious spectatorship.  
  패턴: [조종 말고 지휘](../patterns/command-not-control.md)
- **[도전] Day/night cycle with Greed attacks from both sides at night; Greed steal coins, tools and finally the crown; unprotected villagers revert to vagrants.**  
  Night is a recurring exam on your daytime investments; tension rises at dusk and releases at dawn, a reliable rhythm that makes each day's plan matter.  
  패턴: [안전한 집과 위험한 바깥](../patterns/tension-calm-alternation.md)
- **[교류] Two-player split-screen (and online) co-op; players share coins by throwing them and lose only when both crowns are taken.**  
  Dividing labour (one defends, one explores) and handing gold to a partner creates lightweight cooperation that suits mixed-skill couples.  
  패턴: [친구끼리 나누는 역할](../patterns/friend-squad-roles.md)
- **[도전] Losing the crown passes to an heir who inherits a partly decayed realm; the sequel shifted focus toward protecting what you built.**  
  Partial persistence softens roguelike loss so players keep investing; decay rather than wipe means failure stings without erasing hours of work.  
  패턴: [죽음이 이야기를 진행시킨다](../patterns/death-advances-story.md)

**수익 모델:** Premium (about $20) with paid campaign DLC (Norse Lands, Call of Olympus) alongside free crossover and challenge updates.

**성과**
- Over 300,000 players within six months; Kingdom franchise over four million copies by 2019
- Long tail of free and paid content (Challenge Islands, Dead Lands, Norse Lands, Call of Olympus) through 2026

**따라 하면 안 되는 점**
- Slow pace and long rides back and forth; rebuilding after a bad night is tedious.
- Lack of direct control over villagers frustrates players who want to fix problems.
- Opaque mechanics push many players to wikis, undermining the wordless design.
- Co-op can reduce the stress central to the experience.

**교훈**
- One physical verb (drop a coin) can carry a whole strategy game if every object answers it visibly.
- Make currency tangible and cap it so players spend instead of hoard.
- Use a day/night rhythm as build-then-test pacing.
- On failure, decay progress instead of wiping it.

<sub>근거 6건 확인됨 · status: draft · 원본: data/games/kingdom-two-crowns.yaml</sub>
