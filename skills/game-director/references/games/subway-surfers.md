# Subway Surfers (서브웨이 서퍼)
2012 · SYBO (with Kiloo) · endless-runner, casual, arcade · [모바일 캐주얼·경쟁](mobile-casual-competitive.md)
**고유 훅:** A near-perfect swipe runner kept fresh for 14 years by a rotating "World Tour" setting, with around half of its ~4.9 billion downloads being reinstalls from people who return to it on every new phone.
A three-lane endless runner where a graffiti kid flees an inspector and his dog over trains, using swipes to jump, roll and change lanes, with hoverboards, power-ups and a city that changes every few weeks.

**대상:** Everyone, especially children and teens, but spanning young to old; a TikTok and meme-culture staple.

**첫 5~10분:** The chase starts instantly with a bright cartoon world and an inspector in pursuit. Swiping is intuitive (up to jump, down to roll, left/right to switch lanes), the first crash comes within a minute, the restart is instant, and coins and missions immediately show what to aim for next.

**코어 루프:** Swipe left/right/up/down to dodge trains, barriers and tunnels in three lanes as speed increases → Collect coins and power-ups (jetpack, super sneakers, coin magnet, 2x multiplier) → Use a hoverboard to absorb one crash; spend keys to revive → Complete mission sets to raise the permanent score multiplier → Spend coins on characters, boards and power-up durations → Return for daily challenges and each new World Tour city

**재미 요소**
- **[감각] Four-direction swipe controls mapped to three lanes, with steadily rising speed, smooth animations and a cartoon chase (inspector and dog).**  
  The input-to-action mapping is so direct that the game is learnable in seconds by any age; rising speed creates flow, and narrowly dodging a train delivers a constant stream of micro-thrills.  
  패턴: [동작 하나로 하는 게임](../patterns/one-verb-interface.md)
- **[도전] Instant restart after a crash, with a single-number high score and friend leaderboards.**  
  Failure costs only seconds, so the "one more go" urge almost never meets friction; beating a personal best is a simple, self-set goal.  
  패턴: [즉시 재시작](../patterns/instant-restart.md), [깨야 할 숫자 하나](../patterns/single-number-to-beat.md)
- **[도전] Mission sets of three tasks (e.g. collect coins, jump on trains) that raise a permanent score multiplier when completed.**  
  Missions give each run a mini-objective beyond survival and link short runs to long-term progress, so even bad runs can count.  
  패턴: [런 사이 영구 해금](../patterns/meta-unlocks.md), [도전 과제로 해금](../patterns/achievement-gated-unlocks.md)
- **[발견] World Tour updates move the setting to a new real-world city every few weeks with new visuals, characters, boards and collectibles.**  
  Cheap environmental novelty refreshes a familiar loop without changing the rules, giving lapsed players a reason to return and keeping the game current.  
  패턴: [규칙은 그대로, 내용은 순환](../patterns/rotating-setting-same-rules.md)
- **[표현] Collectible characters, outfits and hoverboards with special abilities, bought with coins or event tokens.**  
  Lets players personalise an otherwise identical run and gives coins a desirable purpose; characters double as social and meme currency. _(가설)_

**수익 모델:** About 90% of revenue from ads (rewarded video for revives, keys and boosts) with light IAP for coins, keys and characters. The model depends on virality and huge engagement because the most engaged players spend little; downloads came almost entirely without paid UA.

**성과**
- Around 4.8-4.9 billion lifetime downloads (about half reinstalls), still ~1M new installs per day nearly 15 years in
- First game to pass 1 billion downloads on Google Play (2018)

**따라 하면 안 되는 점**
- Very shallow mechanically; long-term goals are mostly cosmetic.
- Ad frequency and reward-ad revives interrupt runs.
- The sequel attempt (Subway Surfers City) was too similar to the original and needed a pivot.

**교훈**
- Map each gesture to exactly one action so anyone can play in seconds.
- Keep retry instant and the goal a single number.
- Refresh the setting, not the rules, to keep a classic alive for years.
- Do not "fix" a classic core; build around it.

<sub>근거 2건 확인됨 · status: draft · 원본: data/games/subway-surfers.yaml</sub>
