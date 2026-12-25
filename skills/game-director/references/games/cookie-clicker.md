# Cookie Clicker (쿠키 클리커)
2013 · Orteil (Julien Thiennot) / DashNet · idle, incremental, clicker · [방치·증분·데스크톱](idle-incremental.md)
**고유 훅:** The absurd premise is played straight and escalated into cosmic horror (grandmas turning into an eldritch hive mind) purely through flavour text, building art and a news ticker, so the number going up doubles as a narrative.
A one-click joke that codified the modern idle game. Exponential building costs, random golden-cookie windows, a deadpan news ticker that turns sinister, and a prestige reset make watching a number grow feel like an unfolding story.

**대상:** Office and school browser players, completionists and spreadsheet optimizers; broad, non-gamer friendly. Long-tail Steam audience of idle fans.

**첫 5~10분:** A giant cookie and one obvious verb. Within 30 seconds you can afford a Cursor, within 2 minutes a Grandma, and each new building tier visibly doubles your rate. The first golden cookie usually appears within the first 5-15 minutes and teaches that paying attention pays. The news ticker starts mundane and sprinkles hints that something is off.

**코어 루프:** Click the big cookie (early) to earn cookies → Buy buildings (Cursor, Grandma, Farm, Mine ... about 20 tiers) whose price rises about 15% per copy → Buy upgrades that multiply specific buildings or clicking → Click golden cookies the moment they appear and stack buffs into combos → Unlock achievements, which raise milk, which kittens upgrades turn into global multipliers → Ascend to convert lifetime cookies into heavenly chips and prestige levels, buy heavenly upgrades, restart faster → Long-term, grow sugar lumps on a real-time clock to level buildings and unlock minigames (garden, stock market, grimoire, pantheon)

**재미 요소**
- **[도전] Each building costs about 1.15x the previous copy while upgrades multiply output, so the next purchase is always a small ROI puzzle (cheap Cursor now vs. save for a Factory).**  
  There is always a visible, reachable next goal a few seconds to minutes away. The geometric cost curve guarantees diminishing returns per building, which pushes players to diversify and rediscover the decision every few minutes; the feeling is of steady, earned competence with almost no failure.  
  패턴: [기하급수 가격 곡선](../patterns/geometric-cost-curve.md)
- **[감각] Golden cookies spawn at random intervals (roughly every 5-15 minutes), stay on screen for only a few seconds, and grant buffs such as Frenzy (x7 production) or Click Frenzy (x777 click power) that can be stacked into combos.**  
  A variable-ratio reward inside an otherwise deterministic economy. It converts passive watching into vigilance and creates rare jackpot moments players remember and share; combo hunting gives experts a skill expression layer on top of an idle game.  
  패턴: [랜덤 황금 찬스](../patterns/random-golden-window.md)
- **[서사] A scrolling news ticker and building descriptions comment on your output; researching certain grandma upgrades triggers the Grandmapocalypse, where grandmas mutate, the background turns red and wrinklers latch onto the cookie (popping one returns more than it ate).**  
  Turns raw scale into dark comedy and a mystery. Players keep going partly to see what absurd thing the world says next; the Grandmapocalypse is an opt-in moral choice with a mechanical trade-off (wrinkler payout vs. wrath cookies), giving the number a story without cutscenes.  
  패턴: [점점 황당해지는 규모](../patterns/escalating-scale-reveal.md)
- **[발견] Ascension resets cookies and buildings for heavenly chips; each prestige level gives +1% production and chips buy a branching heavenly-upgrade tree that changes how the next run plays.**  
  Prestige reframes stagnation as a choice. The player gives up a big number for a faster restart, and the second run blazes through what took hours, which is a strong felt proof of growth. Commentators credit Cookie Clicker with popularizing this reset structure across the genre.  
  패턴: [선물 같은 환생 리셋](../patterns/prestige-reset.md)
- **[발견] 500+ achievements (including hidden "shadow" ones) and 600+ upgrades; achievements raise "milk", which kitten upgrades turn into a production multiplier.**  
  Collecting is folded back into power, so completionism is never wasted effort. Hidden achievements reward poking at odd behaviour (e.g. clicking the news ticker), creating curiosity and wiki sharing.  
  패턴: [수집 체크리스트](../patterns/collection-checklist.md)
- **[몰입·휴식] Production continues while the tab is open (and partially offline after a heavenly upgrade); sugar lumps ripen on a real-time 24-hour clock.**  
  Lets the game live in a background tab during work or study. Players dip in for a minute, feel instant progress, and leave; real-time sugar lumps add a gentle daily return reason without punishing absence.  
  패턴: [자리 비운 사이 쌓이는 선물](../patterns/offline-progress-return-gift.md)

**수익 모델:** Free on web with no microtransactions (creator avoided them; Patreon for support); premium about $5 on Steam/console with a paid soundtrack. Fun is not gated by money.

**성과**
- 50,000 players within hours of a 4chan link; 1.5 million hits in one day in August 2013
- Steam release (2021) peaked over 60,000 concurrent players; Overwhelmingly Positive, 96% of about 55,700 English reviews
- IGN and others credit it as one of the games that established the idle/incremental genre

**따라 하면 안 되는 점**
- Critics (e.g. Destructoid) call it an illusion of progress; late game becomes waiting and spreadsheet min-maxing.
- Ian Bogost framed it as a game for a computer to play while a human watches; many players eventually use auto-clickers.
- Optimal play (combo stacking, garden/stock exploits) relies on external wikis and calculators, opaque to casual players.

**교훈**
- Write the escalation into flavour text; a ticker and item descriptions can turn a spreadsheet into a story at almost zero cost.
- Put a random, time-limited bonus on top of a deterministic economy to reward attention without punishing absence.
- Make the reset feel like a gift - the first minutes of run two should demonstrate how much stronger the player is.
- Feed collection back into power so completionists and optimizers pursue the same goal.

<sub>근거 8건 확인됨 · status: draft · 원본: data/games/cookie-clicker.yaml</sub>
