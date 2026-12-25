# Factorio (팩토리오)
2016 · Wube Software · automation, factory-building, strategy, sandbox · [생존·샌드박스·자동화](survival-sandbox.md)
**고유 훅:** The game is about automating yourself out of the game - every hand-crafted item is an invitation to build a machine that makes it forever, and the factory itself is the player's evolving solution to a giant logistics puzzle.
A top-down factory game where you replace your own manual crafting with belts, inserters and assemblers, then scale those systems endlessly while bottlenecks, pollution and native biters keep demanding redesign.

**대상:** Systems-minded, engineering and programming types; optimisers who enjoy debugging; long-session PC players; multiplayer megabase groups.

**첫 5~10분:** You crash-land with a pickaxe and quickly mine iron and coal by hand, feeding a stone furnace manually. The first burner drill placed on ore and pointed into a furnace produces iron plates with no input from you - the "aha" of automation within ten minutes. Hand-crafting soon becomes slow enough that you build an assembler and belts to make it for you, and a research screen lights up with dozens of technologies.

**코어 루프:** Hand-mine and hand-craft the first machines → Automate production chains with drills, belts, inserters, furnaces and assemblers → Feed science packs to labs to research new technology, each tier needing a more complex production chain → Find and fix bottlenecks (throughput, power, ratios) and rebuild sections at larger scale → Defend against biters drawn by pollution with turrets and walls, and expand to new ore patches → Launch a rocket (or reach other planets in Space Age), then keep optimising for megabases

**재미 요소**
- **[도전] Every product requires a chain of intermediate products with fixed recipe ratios and crafting times; belts have hard throughput caps (15/30/45 items per second), so growth exposes bottlenecks that must be diagnosed and redesigned.**  
  The game is an endless series of self-revealing puzzles. Each fix creates a new visible bottleneck elsewhere, a perfect "one more fix" engine. Debugging your own system gives the engineer's satisfaction of understanding and control.  
  패턴: [스스로 드러나는 병목](../patterns/self-revealing-bottlenecks.md)
- **[감각] Everything visibly moves - items ride belts, inserters swing, trains run - and the developers optimise so huge factories run smoothly ("everything is moving, everything has a purpose").**  
  Watching a self-running machine you designed is intrinsically satisfying; the visible flow makes abstract throughput tangible and lets players spot problems by eye.  
  패턴: [손으로 하다 자동화로](../patterns/earned-automation.md)
- **[몰입·휴식] Growth is exponential - better tech increases expansion speed, which increases growth rate - and the team optimises for "density of fun" (less searching, more designing) via quality-of-life tools like blueprints, copy-paste and robots.**  
  Increasing power compounds, so players feel constant acceleration; QoL tools remove drudgery so time is spent on the satisfying design decisions. This produces flow states measured in hours.  
  패턴: [손으로 하다 자동화로](../patterns/earned-automation.md)
- **[도전] Pollution spreads from the factory and triggers biter attacks; biters evolve over time and with pollution, forcing defences and pollution management.**  
  An external pressure tied to your own growth adds stakes and trade-offs (expand fast versus clean and defend) and prevents purely static optimisation.  
  패턴: [성장이 위협을 부른다](../patterns/growth-generates-threat.md)
- **[표현] No single correct layout; main bus, city blocks, spaghetti and train networks are all viable; blueprints can be shared as strings; circuit network allows programmable logic.**  
  Solutions are personal and recognisable, which gives pride, shareability and a community of design styles.  
  패턴: [쉬운 겉, 깊은 최적화](../patterns/easy-surface-deep-optimisation.md), [공유할 수 있는 창작물](../patterns/shareable-creations.md)
- **[교류] Lockstep deterministic multiplayer with large co-op factories, plus extensive official mod support.**  
  Shared factories let groups specialise (trains, defence, production) and mods extend the long tail indefinitely. _(가설)_  
  패턴: [친구끼리 나누는 역할](../patterns/friend-squad-roles.md)

**수익 모델:** Premium with a strict no-discount policy; one paid expansion (Space Age); weekly Friday Facts dev blogs drive community loyalty.

**성과**
- 3.5 million copies sold by end of 2021, at around 500,000 per year, never discounted
- Space Age expansion sold over 400,000 copies in under a week in October 2024 with a record concurrent player count

**따라 하면 안 되는 점**
- Very steep learning curve and long time to "get it"; casual players bounce.
- Biters annoy players who just want to build (many turn them off).
- Late game can become repetitive scaling rather than new problems.
- Sessions consume huge amounts of time, which some players see as a downside.

**교훈**
- Let players replace their own manual labour with systems; automation is a powerful reward.
- Make throughput limits visible so the next problem is always obvious.
- Invest in QoL that removes searching and repetition so time goes to decisions.
- Tie external threat to player growth to create trade-offs.
- Transparent dev blogs build a long-lived, loyal community.

<sub>근거 2건 확인됨 · status: draft · 원본: data/games/factorio.yaml</sub>
