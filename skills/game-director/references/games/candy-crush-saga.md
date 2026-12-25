# Candy Crush Saga (캔디 크러쉬 사가)
2012 · King · puzzle, match-3, casual · [모바일 캐주얼·경쟁](mobile-casual-competitive.md)
**고유 훅:** A content machine at unmatched scale. More than 20,000 hand-designed levels, each tuned by bots and live data, with the least fun levels continuously found and rewritten.
The match-3 that defined the "saga map" — thousands of hand-made, data-pruned levels on a linear path, with a complexity staircase of blockers, a lives timer and friend-visible progress.

**대상:** Broad casual audience of all ages, historically strongest with adult women; mostly non-payers (millions have passed level 10,000 without paying).

**첫 5~10분:** The map path is visible from level 1 with friends' avatars further along. Early levels teach one special candy each (striped, wrapped, color bomb) with almost guaranteed success and big audio-visual praise ("Sweet!", "Delicious!"), so the player experiences cascades before any challenge.

**코어 루프:** Swap candies to meet a level objective (score, jelly, ingredients, orders) within limited moves → Create special candies and combine them (e.g. striped + wrapped) for large clears → Win to advance one step on the saga map, or lose a life → Learn a new blocker as it appears on the complexity staircase → When lives run out, wait, ask friends, or buy; return later → Chase friends on the map and in event leaderboards over months and years

**재미 요소**
- **[도전] A "complexity staircase" introduces blockers in order of difficulty; new levels mix one recent blocker with long-established ones, and a hard level is usually followed by an easier one.**  
  Each new mechanic feels like discovery rather than overload, and the rhythm of hard/easy levels creates tension and release across a session, so players get relief right after a struggle.  
  패턴: [톱니형 난이도와 행운 배치](../patterns/sawtooth-difficulty-pacing.md), [보이지 않는 튜토리얼](../patterns/invisible-tutorial.md)
- **[도전] King measures fun separately from difficulty ("time to abandon", "time to pass", per-player skill profiles) and repeatedly finds and fixes the 100 least fun levels; harder levels are kept shorter.**  
  Players rarely hit a level that feels unfair or tedious, so frustration stays below the quit threshold. King found crazy-hard levels convert short-term but churn players; retention wins over time.
- **[감각] Exaggerated feedback on cascades, a deep male voice calling out "Sweet!", "Tasty!", "Divine!", and screen-filling special-candy combinations.**  
  Large chain reactions caused by gravity feel like luck the player earned; vocal praise gives an instant, almost tactile reward for each good move.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/juicy-core-verb.md), [상황에 반응하는 대사와 표정](../patterns/reactive-dialogue-priority-queue.md)
- **[발견] A linear saga map with episodes and themed lands, showing the path ahead and friends' avatars at their current level.**  
  A visible journey turns abstract levels into territory; seeing friends ahead creates gentle social comparison and a concrete next goal.  
  패턴: [눈에 보이는 진행 사다리 지도](../patterns/visible-ladder-map.md)
- **[몰입·휴식] Five lives that regenerate on a timer (roughly 30 minutes each), refillable by friends' gifts or purchase.**  
  Lives create natural session ends and appointment returns, keeping the game a short break activity; scarcity also makes each attempt matter a little more.  
  패턴: [하루 단위 진행](../patterns/daily-cycle-pacing.md)

**수익 모델:** Free-to-play with IAP (gold bars for extra moves, lives, boosters) plus ads. Like Royal Match, the purchase moment is the end of a close loss; King's data shows retention of non-payers matters more than squeezing conversions from hard levels.

**성과**
- King reported the Candy Crush franchise passed $20B lifetime revenue in 2023
- Over 20,000 levels and nearly 14 years of live operation; millions of players beyond level 10,000

**따라 하면 안 되는 점**
- Some levels historically felt designed to force purchases (level 65 is King's own example of a churn spike).
- Lives timer and friend-invite spam on Facebook were seen as intrusive.
- Luck from cascades and candy spawns can make outcomes feel out of player control.

**교훈**
- Introduce one new rule at a time and remix it with old ones; complexity should be a staircase, not a wall.
- Alternate hard and easy content so tension always has a release.
- Measure fun separately from difficulty and keep pruning the worst content; long-term retention beats short-term conversion.
- A visible map with friends on it turns a list of levels into a journey and a race.

<sub>근거 2건 확인됨 · status: draft · 원본: data/games/candy-crush-saga.yaml</sub>
