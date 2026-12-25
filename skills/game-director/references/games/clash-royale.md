# Clash Royale (클래시 로얄)
2016 · Supercell · pvp, real-time-strategy, card-battler, tower-defense · [모바일 캐주얼·경쟁](mobile-casual-competitive.md)
**고유 훅:** A full RTS/TCG duel in three minutes on a phone. A 4-card hand cycling from an 8-card deck plus a shared elixir clock make every placement a readable trade of cost and counter.
A three-minute 1v1 real-time duel that compresses RTS, MOBA lanes and collectible card games into an 8-card deck, a regenerating elixir bar and three towers on a two-lane arena.

**대상:** Competitive mobile players from teens upward who like short, skill-expressive PvP and deck theory; also a large spectator and esports audience.

**첫 5~10분:** A short scripted tutorial against a bot teaches dropping a unit, the river and towers. The first real match is against an equally new player within a minute, wins give a chest and trophies, and a new arena unlock appears after a few victories.

**코어 루프:** Build an 8-card deck from your collection → In a 3-minute match, spend elixir (roughly 1 point every 2-3 s, max 10; doubles in the last minute) to drop units and spells from a 4-card hand → Defend efficiently, then counterpush across one of two lanes to destroy towers (1 crown each; king tower = 3 crowns and instant win) → Win trophies to climb arenas; earn chests and cards → Upgrade cards with duplicates and gold; request and donate cards in your clan → Refine the deck against the shifting meta and seasonal balance changes

**재미 요소**
- **[도전] Elixir economy. Both players regenerate the same elixir; every card has a cost, so a cheap card that neutralises an expensive one creates an "elixir advantage" that can be converted into a winning push.**  
  Every placement is a visible trade with an immediately felt result, which produces rapid mastery feedback. Out-trading the opponent feels like outthinking them, and the shared clock keeps tension high with no downtime.  
  패턴: [같은 속도로 차는 자원](../patterns/shared-resource-clock.md)
- **[도전] Three-minute matches with a visible timer, double elixir in the final minute and sudden-death overtime; destroying the king tower ends the match instantly.**  
  A built-in dramatic arc (careful opening, escalating final minute, sudden death) fits a bus ride and guarantees a climax every match; comebacks remain possible until the last second.  
  패턴: [2~3분 압축 매치](../patterns/compressed-match-arc.md)
- **[표현] 8-card decks (versus 30-40 in typical card games) drawn from 100+ cards, with frequent balance changes; card Evolutions and Tower Troops added new twists to owned cards.**  
  A small deck makes each choice weighty and the player's style legible ("hog cycle", "golem beatdown"). Small size keeps theory-crafting accessible while the meta keeps shifting.  
  패턴: [슬롯 예산 로드아웃](../patterns/slot-budget-loadout.md)
- **[교류] Clans where members request cards on a timer and donate duplicates for gold and XP; friendly battles with no cost; spectating of top matches (TV Royale).**  
  Donations make generosity personally rewarding, creating daily reciprocal ties. Friendly battles and spectating turn the duel into a shared hobby and a way to learn.  
  패턴: [함께 채우는 공동 목표](../patterns/pooled-co-op-goal.md)
- **[발견] Trophy road with arenas as league tiers, each unlocking new cards and better rewards; wins give chests rather than currency.**  
  Climbing gives visible status and steady novelty; giving chests (not cash) for wins removes the incentive to deliberately lose and keeps matches honest.  
  패턴: [눈에 보이는 진행 사다리 지도](../patterns/visible-ladder-map.md)
- **[도전] Hidden hand information. Players cannot see the opponent's next cards, so tracking the opponent's 8-card cycle becomes an expert skill.**  
  Partial information makes bluffing and baiting possible, keeping matches tense and watchable while rewarding memory and prediction.  
  패턴: [확률은 알고 순서는 모른다](../patterns/known-odds-hidden-order.md)

**수익 모델:** Free-to-play with gems, a battle pass (Pass Royale) and offers. Spending accelerates card levels, which affects PvP stats; originally chest timers and gem skips, later Magic Items to choose upgrades. Monetization rides on the desire to field your favourite deck at a competitive level.

**성과**
- Billion-dollar Supercell title since 2016; team staged a comeback in 2024-2025 with DAU growing at its fastest rate in years
- Card balance lead presented "Quest for the Healthy Metagame" at GDC 2017

**따라 하면 안 되는 점**
- Pay-to-win perception, because card levels raise stats in PvP.
- Random chests made progression feel slow and arbitrary for years (later partly fixed by Magic Items).
- Several updates (Goblin Queen's Journey, Season Shop removal) caused backlash and metric dips.
- Stagnant periods with little new content (only three novel releases in 2022).

**교훈**
- Compress a deep genre into a short, fixed-length match with an escalating final phase.
- A shared, visible resource clock makes every action a readable trade.
- Small decks or loadouts make choices weighty and player identity legible.
- Make generosity rewarding (donations) to build daily social bonds.

<sub>근거 7건 확인됨 · status: draft · 원본: data/games/clash-royale.yaml</sub>
