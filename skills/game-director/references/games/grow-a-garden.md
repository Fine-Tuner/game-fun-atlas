# Grow a Garden (그로우 어 가든)
2025 · BMWLux / Splitting Point Studios (Jandel), with DoBig Studios as minority owner · farming-sim, idle, collecting, social-sim · [로블록스](roblox.md)
**고유 훅:** A global, timed seed shop plus server-wide weather mutations make an idle farm a shared, live event; everyone in the server watches the same restock and the same rare weather, so a solo chore becomes a group moment.
A no-combat Roblox farming idle game where crops keep growing while you are offline, a shared seed shop restocks every five minutes, and rare weather mutations turn a quiet plot into a jackpot you show off to the whole server.

**대상:** Roblox's young core (roughly 9-16), many of them casual or non-gamer players who want a calm, combat-free hangout; also families and older players drawn in by TikTok and YouTube coverage.

**첫 5~10분:** You spawn on an empty plot in a row of other players' gardens with a few Sheckles and a carrot seed. Planting takes one tap, a sprout appears at once, and within a minute you harvest, walk to the sell stand and see coins jump. The seed shop timer is already ticking toward the next restock, and you can see a neighbour's giant glowing fruit next door, so you learn both the loop and the aspiration in under five minutes.

**코어 루프:** Plant seeds on your plot (one tap per seed, multi-harvest plants keep fruiting) → Wait or go offline while crops grow; return to a fuller garden → Harvest and sell at the stand for Sheckles → Check the shared seed and gear shop every 5-minute restock for rare seeds before they sell out → Buy better seeds, sprinklers and pets from eggs that boost growth or mutations → Hope for weather (rain, thunderstorms, admin events) that mutates fruit into far more valuable variants → Show off, trade or gift rare fruit and pets; chase new weekly update plants and limited events

**재미 요소**
- **[몰입·휴식] Crops grow in real time even while the player is logged out; returning shows bigger plants and new fruit waiting to be harvested. There is no combat, no fail state and no time pressure to play.**  
  Offline growth turns absence into progress, so the game rewards coming back rather than punishing leaving. The developer called offline growth novel for Roblox, and the calm, fail-free tone lets young players hang out without stress.  
  패턴: [자리 비운 사이 쌓이는 선물](../patterns/offline-progress-return-gift.md)
- **[교류] One seed shop and gear shop shared by the whole server restocks every 5 minutes with a random stock; rare seeds appear briefly and the restock countdown is always visible.**  
  A visible shared timer creates appointment play in five-minute slices and a variable reward each time. Because everyone sees the same shop, players call out rare stock, rush together and talk about it, which YouTuber Leah Ashe credited with keeping players engaged.  
  패턴: [서버 공용 상점](../patterns/shared-restock-shop.md)
- **[발견] Weather events (rain, frost, thunderstorms and developer-triggered "admin abuse" events) apply random mutations to growing fruit that multiply its sell value; mutated fruit is visibly different (glowing, frozen, shocked).**  
  A slot-machine layer sits on top of a predictable farm. The player cannot control weather, so every storm is a lottery the whole server shares, and a lucky mutation creates a story and a screenshot. The predictable base keeps the gamble feeling like a bonus, not a loss.  
  패턴: [서버 전체 이벤트](../patterns/world-jackpot-event.md), [변종·돌연변이 수집](../patterns/variant-and-mutation-collection.md)
- **[표현] Gardens sit side by side on one server map; anyone can walk into a neighbour's plot and see what they have grown, including oversized and mutated fruit.**  
  Making progress physically visible turns a private farm into a social flex. Naavik notes Roblox hits must make menu-based mobile systems walkable, visible and shareable, and neighbouring farms do exactly that for FarmVille-style progress.  
  패턴: [모두가 보는 공간의 지위 표시](../patterns/visible-status-in-shared-spaces.md)
- **[교류] Live "admin abuse" events where the developer joins servers and triggers rare weather or giveaways, including the staged "admin war" with Steal a Brainrot on 23 August 2025.**  
  Players log in at a fixed time because something rare and unrepeatable will happen to everyone at once. The scarcity and spectacle produce FOMO and creator content, and the rivalry framing turned two games' events into a platform-wide moment.  
  패턴: [서버 전체 이벤트](../patterns/world-jackpot-event.md)
- **[도전] Pets hatched from eggs give passive boosts (growth speed, mutation chance), and players optimise plant mix, sprinklers and pet loadouts to maximise income per hour.**  
  Zero-skill entry hides a long optimisation tail. Casual players never need it, while engaged players get a numbers game that justifies months of play and gives them knowledge to share.  
  패턴: [쉬운 겉, 깊은 최적화](../patterns/easy-surface-deep-optimisation.md), [모은 캐릭터가 일꾼](../patterns/collectibles-as-workforce.md)

**수익 모델:** Free to play. Robux developer products skip growth timers, buy restock-shop items and rare seeds instantly, buy eggs and gear, and (per Naavik and Wikipedia) steal crops from neighbours; limited-time event shops and weekly update items create urgency. Paid shortcuts sit on top of a loop that is fully playable for free, so spending feels like speeding up rather than unlocking, though co-owner DoBig drew criticism for excessive monetization.

**성과**
- Peaked at 21.3-21.6 million concurrent users in June 2025 and at least 22.3 million on 23 August 2025, beating Fortnite's 15.3 million single-game record.
- Reached one billion visits in 33 days, the fastest for a Roblox game; over 35 billion visits by May 2026.
- At its June 2025 peak it accounted for more than two-thirds of all concurrent Roblox players, with no ad spend.
- Built in about three days by a 16-year-old; Splitting Point bought in at about 1,000 CCU in April 2025 and moved it to weekly updates.

**따라 하면 안 되는 점**
- Critics called it shallow, a standard AFK game that looks like a prototype; the depth is in luck and numbers, not play.
- Monetization pushed harder after DoBig's involvement, and paid stealing and shop skips feel unfair to young players.
- The trading economy was fragile; RoWatcher reports a duplication exploit and a roughly 99.8% CCU collapse from the peak, showing the risk of an economy that is the main reason to play.
- Analysts briefly alleged bot inflation of CCU (later retracted), a reminder that viral numbers attract scrutiny.

**교훈**
- Make absence productive (offline growth) so returning always feels like opening a present.
- A visible shared countdown (5-minute restock) gives a calm game a heartbeat and a reason to talk to strangers.
- Put a luck layer (mutations) on top of a predictable base loop so jackpots feel like a bonus, not a gamble you can lose.
- Turn menu progress into something other players can walk up to and see.
- Treat a live economy as critical infrastructure; one exploit can erase a hit faster than any competitor.

<sub>근거 5건 확인됨 · status: draft · 원본: data/games/grow-a-garden.yaml</sub>
