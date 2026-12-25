# Clicker Heroes (클리커 히어로즈)
2014 · Playsaurus · idle, clicker, rpg · [방치·증분·데스크톱](idle-incremental.md)
**고유 훅:** Wrapped the idle formula in a fantasy RPG frame with zone-by-zone monster fights and timed boss walls, and let the prestige upgrades (Ancients) split players into deliberate idle vs. active-clicking builds.
Click monsters for gold, hire heroes who deal damage automatically, and push through zones with timed bosses. Ascensions convert progress into hero souls spent on Ancients that define idle or active playstyles.

**대상:** Browser and Steam players who want an RPG-flavoured idle game; office distraction seekers; optimizers who read guides.

**첫 5~10분:** Click a monster, gold pops out, hire Cid and then a second hero; damage numbers rise and monsters fall faster. Every fifth zone a boss appears with a countdown timer, and failing teaches you to level heroes before trying again. Within 10 minutes multiple heroes are attacking automatically.

**코어 루프:** Click monsters (10 kills per zone) to earn gold; heroes deal DPS automatically → Level and upgrade heroes; hero damage multiplies at level milestones → Beat a timed boss every 5 zones; if too weak, farm and retry → Collect gilds and rubies from random clickables and achievements → Ascend to reset for hero souls; buy and level Ancients that boost idle or clicking play → Long-term, Transcend to trade souls and Ancients for Outsiders that power future ascensions

**재미 요소**
- **[도전] Every fifth zone is a boss with a countdown timer; failing sends you back to farm.**  
  A soft, clear wall that turns passive accumulation into a goal - "can I beat this boss yet?" - with a satisfying breakthrough when the numbers finally beat the clock.  
  패턴: [갇혀 싸우는 보스 구간](../patterns/arena-lock-boss-beat.md)
- **[표현] Ancients bought with hero souls favour different styles - some boost damage while idle, others boost clicking and combos - so players commit to idle or active builds.**  
  Lets the player choose their relationship with the game (leave it running vs. click hard for bursts), giving identity and replanning at every ascension.
- **[발견] Ascension resets progress for hero souls from primal bosses; Transcension is a second-layer reset into Outsiders.**  
  Two nested prestige layers keep long-term goals open for hundreds of hours and make each reset faster, the core long-tail retention engine of the genre.  
  패턴: [선물 같은 환생 리셋](../patterns/prestige-reset.md)
- **[판타지] A roster of named fantasy heroes, monsters per zone and RPG-style bosses on top of the numbers.**  
  A familiar hero-party fantasy gives context to raw DPS and makes each new hero a character unlock rather than a stat. _(가설)_

**수익 모델:** Free-to-play with ruby premium currency (never required to progress, but later systems orbit it). The studio later said a few players spent thousands, and chose a premium model for Clicker Heroes 2 for ethical reasons.

**성과**
- Game of the Year on Armor Games; its Steam popularity helped spur other incremental games on Steam
- Developer said F2P worked too well - some players spent many thousands of dollars on rubies, leading them to make the sequel premium

**따라 하면 안 되는 점**
- Becomes a waiting game; later progress relies on guides and math.
- Unlimited ruby spending enabled very high individual spending, which the developer itself regretted.
- The premium sequel changed too much and underperformed, showing the audience valued the F2P formula.

**교훈**
- Put clear, timed walls into an idle economy to create goals and breakthrough moments.
- Let prestige choices define playstyle (idle vs. active) so the reset is a strategic decision.
- Cap or watch high-spend paths; uncapped premium currency in a compulsive loop can harm players and reputation.

<sub>근거 3건 확인됨 · status: draft · 원본: data/games/clicker-heroes.yaml</sub>
