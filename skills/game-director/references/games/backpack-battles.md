# Backpack Battles (백팩 배틀)
2024 · PlayWithFurcifer · autobattler, inventory-management, asynchronous-pvp, roguelite · [전략·전술·디펜스](strategy-tactics.md)
**고유 훅:** Spatial inventory Tetris is the build system - item shape, placement and adjacency (stars and recipes) decide combat power, so organising a backpack becomes the deck-building.
An asynchronous PvP autobattler where your build is a grid backpack - you buy oddly shaped items from a shop, fit and arrange them for adjacency bonuses and recipes, then watch your bag fight another player's recorded bag.

**대상:** Autobattler and deckbuilder fans, players who love inventory management (Diablo, Backpack Hero), and people who want PvP without real-time pressure or toxic contact.

**첫 5~10분:** You pick a class, get a small bag and a handful of gold, and the shop offers a wooden sword, a banana and a stone. You drag them into the grid, see a star highlight where items synergise, then watch an auto-fight against another player's bag. Within a few rounds you combine two items into a stronger recipe.

**코어 루프:** Buy items and bags from a small shop each round; reroll or reserve items with gold → Fit items into the backpack grid; bags expand space; arrange for adjacency (star) effects → Combine recipe items placed together into upgraded items in the next shop phase → Watch an automatic fight against another player's snapshot from the same round; stamina, cooldowns and status effects resolve → Win to progress toward 10 wins; losses cost lives (5 losses ends the run) → Unlock recipes and climb ranked; try other classes and subclasses

**재미 요소**
- **[표현] Items have physical shapes on a grid backpack; many items buff neighbours or specific item types marked by stars; bags themselves add slots and some grant effects to items inside.**  
  Spatial optimisation taps the satisfying "everything fits" feeling of packing, while adjacency makes every placement a decision; finding a layout that triggers many stars produces the pleasure of solving a jigsaw and building a combo at once.  
  패턴: [가방 배치가 곧 빌드](../patterns/spatial-inventory-as-build.md)
- **[발견] Recipe combinations (e.g. a weapon next to a whetstone) merge into new items; discovered recipes are saved to a recipe book for future runs.**  
  Hidden recipes reward experimentation and create a collection to fill; the merge moment is a mini jackpot because it upgrades power and frees space.  
  패턴: [숨은 조합 발견](../patterns/hidden-combo-discovery.md)
- **[교류] Asynchronous PvP - you fight recorded builds of real players at the same round, so you plan at your own pace and never interact directly.**  
  Real opponents keep the meta alive and surprising, while removing time pressure and toxic contact makes PvP comfortable for players who avoid live competition. The developers credit async play as a major reason for the demo's success.  
  패턴: [비동기 대전과 습격](../patterns/async-ghost-pvp.md)
- **[도전] Shop with gold economy, rerolls and reservation; developers describe buying as low-risk because items can be sold back; let-the-shop-decide builds are viable.**  
  Low cost of trying items encourages experimentation and adaptive builds, and players can pivot around what the shop offers - the autobattler draft tension with a forgiving floor.  
  패턴: [웨이브 사이 상점](../patterns/shop-between-waves.md)
- **[도전] Auto-combat resolves item cooldowns, stamina (weapons cost stamina per hit; too many weapons drain it) and status effects like poison, regeneration and luck.**  
  Watching your bag fight is the payoff and the debugging session - you see which item underperformed and fix it next round, a tight build-test loop.  
  패턴: [콤보가 한 단계씩 터지는 연출](../patterns/watch-the-machine-run.md)
- **[감각] Tactile objects you pick up and drag with Hearthstone-inspired visuals and sound; anime-influenced art.**  
  Items feel like physical things you handle, making shopping and arranging satisfying in itself.  
  패턴: [손으로 만지는 책상 UI](../patterns/tactile-desk-ui.md)

**수익 모델:** Premium (about $13) Early Access, no microtransactions; frequent free class and item updates.

**성과**
- Sold over 100,000 copies in two days of Early Access (March 2024)
- Free demo peaked at about 18,000 concurrent players; 171,000 demo downloads in Germany and 168,000 in Japan

**따라 하면 안 되는 점**
- Balance swings - dominant builds and luck in shop rolls or matchups decide many runs.
- Asynchronous ghosts mean no adaptation from the opponent and limited counterplay, which some find less satisfying than live PvP.
- Complex item text and many interactions overwhelm new players.

**교훈**
- Spatial arrangement can replace card lists as a build system; shape and adjacency add a second dimension to choice.
- Asynchronous ghost opponents give PvP freshness without PvP stress.
- Make shop experimentation cheap so players pivot rather than lock in early.
- A free demo plus streamer-friendly visuals can build momentum before launch.

<sub>근거 5건 확인됨 · status: draft · 원본: data/games/backpack-battles.yaml</sub>
