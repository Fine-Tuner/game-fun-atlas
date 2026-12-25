# Mini Metro (미니 메트로)
2014 · Dinosaur Polo Club · puzzle-strategy, transit-sim, minimalist, management · [전략·전술·디펜스](strategy-tactics.md)
**고유 훅:** The game is a living transit diagram - the interface, the art and the rules are the same thing (a Beck-style metro map), and you can rip up and redraw any line at any moment while the trains keep running.
A minimalist subway-map puzzle where you draw colored lines between shape-coded stations in a growing city, redraw them live as demand shifts, and survive as long as possible before one station overcrowds.

**대상:** Casual and puzzle players, commuters, design lovers; anyone wanting a calm-looking but quietly stressful 10-20 minute session.

**첫 5~10분:** Three stations (circle, triangle, square) appear; you drag a line between them and a train starts moving passengers immediately. Within a minute a new station pops up, then a river; within five minutes passengers pile up and you are re-routing lines and waiting for the next weekly upgrade.

**코어 루프:** New stations of different shapes spawn as the city grows; passengers appear as small shapes wanting any station of that shape → Draw, extend and redraw lines by dragging; place trains and carriages; cross rivers with limited tunnels or bridges → Watch passenger buildup and overcrowding timers on stations → Each week, choose one of two upgrades (new line, carriage, interchange, extra tunnel) → Survive until one station stays overcrowded too long; score is passengers delivered → Retry or try another of 30+ real cities, daily challenges and harder modes

**재미 요소**
- **[몰입·휴식] Clean flat visuals in the style of real metro maps, no menus or hidden stats, and procedural audio by Disasterpeace where each station and train contributes notes to an evolving minimalist score.**  
  The calm aesthetic lowers the threat of a management game so it feels like doodling; the music grows out of your own network, so the act of building is literally composing. Players enter a flow state where the stress of overcrowding is wrapped in a soothing surface.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/juicy-core-verb.md), [제약에서 나온 독특한 화풍](../patterns/distinctive-constrained-art-style.md)
- **[도전] Limited line, train and tunnel supply; stations hold about six passengers before an overcrowding timer starts; game over when the timer completes.**  
  Scarcity makes every line a trade-off and the visible timer creates rising tension with clear cause. Losing is always a specific station you saw coming, so players immediately want to retry with a better layout.  
  패턴: [부족한 연결 수단](../patterns/scarce-connectors.md)
- **[표현] Lines can be redrawn at any time by dragging endpoints or segments; trains finish their journey then follow the new route.**  
  Unlimited non-destructive editing invites constant tinkering and turns mistakes into fixable drafts, giving a strong sense of agency and authorship over "my network".  
  패턴: [부담 없는 고치기](../patterns/free-revision.md)
- **[도전] Weekly upgrade - each in-game week the player picks one of two random assets (line, carriage, interchange, tunnel/bridge).**  
  A regular, small strategic decision paces the session and offers relief exactly when pressure peaks; the two-option choice is quick but meaningful.  
  패턴: [3지선다 선택](../patterns/pick-one-of-few.md)
- **[발견] 30+ real-world city maps (London, Paris, New York with historic variants) with distinct rivers and geography; rare unique shapes (star, diamond, cross) appear late.**  
  Real cities add recognisable fantasy ("I'm designing the Tube") and each map's geography forces new patterns, extending variety cheaply.

**수익 모델:** Premium (about $10 PC, a few dollars on mobile) with free city updates; a premium mobile title that still sold comparably to PC.

**성과**
- Sold over 1 million copies by 2018 and reportedly 5-7 million later
- IGF 2016 Excellence in Audio winner, BAFTA Debut Game nominee; began as a Ludum Dare 26 entry ranked first in Innovation

**따라 하면 안 되는 점**
- Can become repetitive; each session plays similarly once core strategies are learned.
- End state feels inevitable - you always eventually lose in normal mode, which some find unsatisfying.
- Limited depth in transit simulation for players expecting a fuller management game.

**교훈**
- When the visuals are the rules, readability becomes the main design tool - no menus, everything visible.
- Let players edit their structure freely while the simulation runs; low-cost undo invites experimentation.
- Generate audio from the player's own actions to make building feel like creating.
- Use a regular small choice (pick 1 of 2 each week) as both pacing and relief.

<sub>근거 4건 확인됨 · status: draft · 원본: data/games/mini-metro.yaml</sub>
