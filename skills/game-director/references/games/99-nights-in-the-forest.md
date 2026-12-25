# 99 Nights in the Forest (숲속의 99일 밤)
2025 · Grandma's Favourite Games · survival, horror, co-op, crafting · [로블록스](roblox.md)
**고유 훅:** A campfire that is both your light radius and your progress bar - feeding it pushes the scary forest back, and the 99-night counter turns one cosy-horror camping trip into a run that the whole friend group plans around.
A four-player co-op survival-craft game that turns a "survive N days" Roblox meme into a cosy-scary campfire loop, with a kid-safe monster deer, rescue goals and weekly updates that drove it to a 14M concurrent peak.

**대상:** Roblox players roughly 9-16 who play with friends; horror-curious kids who want scares without gore; YouTube/TikTok viewers who saw "surviving 99 nights" challenge videos.

**첫 5~10분:** You spawn at a campfire with friends, are told to keep it lit and survive; within a minute you are chopping trees with an axe, and the first night brings the Deer - a two-legged creature that stalks you if you leave the light. You learn the core rule (stay lit, keep the fire fed) by fear, not text, and the night counter ticks to 2 within a few minutes.

**코어 루프:** Gather logs, scrap and food in the forest during the day → Feed the campfire to grow its safe light radius and upgrade the crafting bench → Survive the night - hide in the light, avoid or flash the Deer, fight wolves and cultists → Explore farther each day to find chests, the four lost children and new biomes → Rescue children and reach higher night counts for diamonds and badges → Spend diamonds on classes and talents, then start a new run with a different role

**재미 요소**
- **[감각] The campfire is a visible safe circle; night darkens the map and the Deer only threatens players outside the light. Feeding logs and scrap expands the radius in clear steps.**  
  Turns abstract progress into a physical bubble of safety that you can see shrinking and growing; the edge of the light is a constant tension line that makes every supply trip feel brave.  
  패턴: [함께 지키는 연약한 기지](../patterns/shared-fragile-base.md), [안전한 집과 위험한 바깥](../patterns/tension-calm-alternation.md), [넓어지는 땅으로 보는 성장](../patterns/visible-land-expansion.md)
- **[판타지] The Deer mascot is a creature standing on two legs with an unnerving open mouth, designed to scare without gore so younger players stay.**  
  A single iconic, meme-able antagonist gives kids a safe "brave" story to tell; scary-but-not-traumatic keeps parents and under-13s in, and the creature becomes the thumbnail for every video.
- **[교류] Squads of up to four split roles naturally - one keeps the fire, others scout, chop or fight; friends join via Roblox's friend-join and private servers.**  
  Shared fragile resource (the fire) creates interdependence and blame/praise moments; Roblox's friend graph means the whole group arrives together, so retention is social not individual.  
  패턴: [함께 지키는 연약한 기지](../patterns/shared-fragile-base.md), [친구끼리 나누는 역할](../patterns/friend-squad-roles.md)
- **[발견] Four missing children are hidden in far corners of the map, guarded by enemies; rescuing them and reaching new biomes (caves, cultist stronghold) is the run's long goal.**  
  Gives exploration a concrete reason and a checklist of four; the curiosity gap ("where is the last kid?") pushes players past the safety circle.  
  패턴: [수집 체크리스트](../patterns/collection-checklist.md)
- **[표현] Diamonds (earned from chests, badges, the repeatable Cultist Stronghold, or bought) unlock classes with distinct perks and talents; a rotating "stock" decides which classes are buyable.**  
  Classes give a reason to replay the same map with a new role and give friend groups complementary builds; scarcity of stock adds urgency.  
  패턴: [런 사이 영구 해금](../patterns/meta-unlocks.md), [서버 공용 상점](../patterns/shared-restock-shop.md)
- **[감각] Client-side instant hit feedback with server verification and rollback; low part/vertex counts so a big forest runs on phones.**  
  Combat feels snappy on low-end mobile, which is most of the Roblox audience; the team accepted small visual glitches for responsiveness.

**수익 모델:** Free-to-play. Diamonds sold as developer products (roughly 99 Robux for a small pack up to 2,500 Robux for 700) buy classes and talents; class rerolls on the rotating stock cost Robux after one free reroll; limited-time event items. Spending accelerates role variety rather than run success directly, but the stock reroll was seen as a paywall.

**성과**
- Peaked at about 14 million concurrent players in 2025, one of the largest peaks in Roblox history
- #3 most-played Roblox experience of 2026 by playtime and 7M+ peak concurrent in 2026 (Roblox Replay 2026)
- Weekly update cadence plus a 45-minute pre-update "Update Party" sandbox where devs meet players; Halloween shipped as a 3-part update with limited-time items
- Built in about 3 months by a 5-person NZ team, starting from a one-week jam

**따라 하면 안 되는 점**
- The July 2025 class "stock" system with Robux rerolls drew a player petition calling it a paywall on classes.
- Expensive top classes take very long to earn free, pushing kids toward Robux.
- Late-run nights become repetitive once the fire is maxed; long runs suit friend groups more than solo players.

**교훈**
- Ride a proven platform trend (survive N days) but wrap it in a fresher mood (cosy-horror) - familiar enough to click, new enough to share.
- One iconic, non-gory monster is a marketing asset; design it for thumbnails and fan art.
- Make the base a fragile shared resource so co-op roles emerge on their own.
- Ship small and fast (jam to launch in 3 months), then hold a weekly cadence with live dev-player events before each update.
- Rotating paid shops boost revenue but can read as gating; keep the core role variety reachable through play.

<sub>근거 6건 확인됨 · status: draft · 원본: data/games/99-nights-in-the-forest.yaml</sub>
