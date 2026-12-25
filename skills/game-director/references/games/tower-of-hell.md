# Tower of Hell (타워 오브 헬)
2018 · YXCeptional Studios · obby, platformer, competitive · [로블록스](roblox.md)
**고유 훅:** No checkpoints plus a shared ticking clock that speeds up when someone finishes - a single-player platformer turned into a live, server-wide race with brutal loss.
A round-based obby where everyone races up a tower of 8 random sections with no checkpoints before an 8-minute timer ends; one slip sends you to the bottom, which makes every climb tense, every win public, and every round different.

**대상:** Roblox players of all ages who like obbies; competitive kids proving skill to friends; streamers doing rage/challenge content.

**첫 5~10분:** You spawn at the base of a neon tower with a server of strangers and an 8-minute clock already running. The first section is easy; the second has a moving or killing part, you fall, and you are back at the bottom watching others climb. When someone reaches the top, the clock speeds up and a gap opens between you and them.

**코어 루프:** Spawn with the whole server at the tower base as the round timer starts → Climb 8 randomly chosen sections with no checkpoints → Fall and restart from the bottom, or reach the top door to win → Earn coins for wins and spend them on gear, mutators and cosmetics → New tower generates next round; repeat for streaks and badges

**재미 요소**
- **[도전] No checkpoints; a fall anywhere returns you to the start of the tower.**  
  High stakes make every jump matter; loss aversion turns progress high up the tower into intense focus, and the eventual win releases all that tension at once.  
  패턴: [잃을 수 있는 위치 진행](../patterns/losable-physical-progress.md)
- **[발견] Each round assembles 8 sections at random from a pool of about 330 active (474 ever made, many by community builders).**  
  Freshness without new levels; players learn sections as vocabulary and recognize hard ones with dread or relief. Community-built sections scale content cheaply.  
  패턴: [손으로 만든 조각 무작위 조립](../patterns/random-section-assembly.md)
- **[교류] All players share one tower and one 8-minute timer; when someone wins, the timer multiplier doubles for everyone still climbing.**  
  Turns a solo platformer into a race with live social proof; seeing others above you creates rivalry, and the speed-up adds a late-round panic spike.  
  패턴: [1등이 재촉하는 공용 타이머 경주](../patterns/shared-clock-race.md)
- **[몰입·휴식] Rounds are short (at most 8 minutes) and restart automatically; no setup, no lobby.**  
  Instant drop-in play suits mobile and short attention spans; "one more round" is effortless.  
  패턴: [즉시 재시작](../patterns/instant-restart.md)
- **[감각] Bright neon parts on a dark sky, kill bricks, conveyors and spinners; falling from near the top is a visible, long drop.**  
  The physical fall makes failure spectacular and funny to watch, which suits streams and clips. _(가설)_  
  패턴: [한눈에 읽히는 장면](../patterns/instantly-readable-clip.md)

**수익 모델:** Free-to-play. Game passes such as Double Coins (195 Robux) and gear bundles (e.g. coils that let you jump higher), plus coin purchases. Paid gear can trivialize sections, so it is limited; cosmetics and coin boosts carry most of it.

**성과**
- Over 29.6 billion visits and 12.2 million favorites since its June 2018 release
- Still updated into December 2026, with sections rotated in and out over time

**따라 하면 안 되는 점**
- Brutal difficulty and no checkpoints frustrate casual players; approval rating is lower (about 74%) than most top games.
- Paid gear can feel like buying past the challenge.
- A June 2026 change of avatar rig type upset long-time players who said it altered movement feel.

**교훈**
- Shared timers turn solo challenges into social races.
- Random assembly of hand-made chunks gives replayability without procedural generation tech.
- Let the community build content blocks and credit them.
- Never change the movement feel of a precision game without testing with veterans.

<sub>근거 3건 확인됨 · status: draft · 원본: data/games/tower-of-hell.yaml</sub>
