# 모바일 캐주얼·경쟁 플레이북 (Mobile casual and competitive)

## 플레이어가 이 장르에 오는 이유
A complete, satisfying arc that fits in the gap of a day: a bus stop, a queue, the minute before sleep. Players come for a hit of competence they can feel in their thumb within seconds (a cascade they set up in Royal Match, a triple clear in Block Blast, a cheap card out-trading an expensive one in Clash Royale, a train dodged by a pixel in Subway Surfers), for a single visible next step that is always almost reached (the next saga node, the next arena, the next story scene, the next landmark), and for a light social layer that makes the solo habit feel shared: clanmates donating cards, friends ahead on the map, partners waiting on your dice, strangers at a Community Day. The felt promise is 'I can stop any time, and I'm always one try from something good', with depth available for those who want it but never required to enjoy a session.

## 코어 루프 원형
### Fixed-length skill duel
When the core verb has real skill expression and a readable counter system. Requires matchmaking volume (or convincing bots early), a balance team and a plan for pay-to-win perception, since upgrades affect stats.

30 seconds: read the opponent, spend a shared regenerating resource or aim a skill shot, see the trade resolve immediately → Session: 2-3 minute matches with a timer, escalating final phase and instant rematch; win trophies and a reward drop, lose only a few trophies → Long-term: climb an arena or trophy road, collect and upgrade a roster or 8-card deck, adapt to rotating modes and balance patches, play with a clan or friends  
예: Clash Royale (클래시 로얄), Brawl Stars (브롤스타즈)

### Level-ladder puzzle with move or life limits
When you can produce and data-prune a large level pipeline. Best for adult casual audiences who want the puzzle itself; pair with a story sink (Gossip Harbor) if your audience comes for drama rather than difficulty.

30 seconds: swap or place pieces, trigger a power-up or cascade with big praise feedback → Session: beat 3-10 hand-tuned levels on a visible map; near-miss losses offer a continue; lives or a win streak shape when the session ends → Long-term: walk the saga map past friends, unlock blockers one at a time on a complexity staircase, restore a thin meta (castle, restaurant, story) and feed overlapping events with the same wins  
예: Royal Match (로얄 매치), Candy Crush Saga (캔디 크러쉬 사가), Gossip Harbor: Merge & Story (가십 하버)

### Endless score run
When the verb is learnable in seconds by any age and the business is ad volume. Needs almost no content pipeline but lives or dies on feel, ad cadence and a single number to beat.

30 seconds: one-gesture input (swipe, drag a block) against rising pressure or tightening space → Session: runs of 1-5 minutes ending in a crash or a dead board; score versus best, optional ad continue, restart in under two seconds → Long-term: mission sets raise a permanent multiplier, cosmetics and characters, rotating settings (World Tour) give lapsed players a reason to reinstall  
예: Block Blast! (블록 블라스트), Subway Surfers (서브웨이 서퍼)

### Energy-throttled meta loop with social obligation
When the core action has little skill and the fun is anticipation, collection and belonging. Highest revenue ceiling and highest ethical risk; only choose it with explicit limits on gambling-like pressure and FOMO.

30 seconds: spend a regenerating resource (dice roll, generator tap, walk) for a variable reward → Session: burn the resource down across a stack of overlapping 1-2 day events whose rewards feed each other; stop when energy runs out → Long-term: build landmarks or a city, fill a seasonal album, contribute to partner or alliance goals, return on regeneration and event timers  
예: MONOPOLY GO! (모노폴리 고), Whiteout Survival (화이트아웃 서바이벌), Pokémon GO (포켓몬 GO)

## 필수 패턴 (기본기)
- [손맛 나는 핵심 동작과 피드백](../patterns/juicy-core-verb.md)
- [즉시 재시작](../patterns/instant-restart.md)
- [한 판 더 (게임 오버 훅)](../patterns/one-more-run.md)
- [이미 아는 규칙 빌려 오기](../patterns/familiar-ruleset-as-onboarding.md)
- [보이지 않는 튜토리얼](../patterns/invisible-tutorial.md)
- [톱니형 난이도와 행운 배치](../patterns/sawtooth-difficulty-pacing.md)
- [눈에 보이는 진행 사다리 지도](../patterns/visible-ladder-map.md)
- [규칙은 그대로, 내용은 순환](../patterns/rotating-setting-same-rules.md)

## 시그니처 패턴 (차별화 후보)
- [같은 속도로 차는 자원](../patterns/shared-resource-clock.md)
- [2~3분 압축 매치](../patterns/compressed-match-arc.md)
- [시간 제한 없는 배치 퍼즐](../patterns/no-timer-placement-puzzle.md)
- [잃을 수 있는 연승 보너스](../patterns/streak-at-risk.md)
- [화폐로 여는 이야기](../patterns/story-as-currency-sink.md)
- [함께 채우는 공동 목표](../patterns/pooled-co-op-goal.md)
- [장르가 바뀌는 반전](../patterns/genre-shift-reveal.md)
- [의식처럼 여는 보상](../patterns/ritualized-reveal.md)
- [상황에 반응하는 대사와 표정](../patterns/reactive-dialogue-priority-queue.md)
- [서버 전체 이벤트](../patterns/world-jackpot-event.md)
- [캐릭터마다 다른 규칙](../patterns/character-as-ruleset.md)
- [수집 체크리스트](../patterns/collection-checklist.md)
- [판돈 배수 고르기](../patterns/stake-multiplier.md)

## 잘 맞는 조합
- [같은 속도로 차는 자원](../patterns/shared-resource-clock.md) + [2~3분 압축 매치](../patterns/compressed-match-arc.md) + [슬롯 예산 로드아웃](../patterns/slot-budget-loadout.md): Clash Royale's engine. A visible elixir bar makes every placement a readable trade, the 3-minute timer with double elixir guarantees a climax, and an 8-card deck makes identity legible ('hog cycle'), giving depth that a short match alone would lack.
- [손맛 나는 핵심 동작과 피드백](../patterns/juicy-core-verb.md) + [즉시 재시작](../patterns/instant-restart.md) + [너그러운 입력 판정](../patterns/forgiving-input.md): Royal Match's feel. Concurrent matching while cascades fall, zero-load retries and retargeting propellers mean the hand never waits and big moments always land, so a loss costs seconds rather than mood.
- [톱니형 난이도와 행운 배치](../patterns/sawtooth-difficulty-pacing.md) + [잃을 수 있는 연승 보너스](../patterns/streak-at-risk.md) + [한 판 더 (게임 오버 훅)](../patterns/one-more-run.md): A labelled Hard level after easy ones, with a win-streak bonus at stake, turns each level into a run with something to protect and makes the near-miss game-over screen pull hard. Keep continues off the loss-preview screen or it becomes predatory.
- [화폐로 여는 이야기](../patterns/story-as-currency-sink.md) + [중복 합쳐 등급 올리기](../patterns/duplicate-merge-ladder.md) + [자리 비운 사이 쌓이는 선물](../patterns/offline-progress-return-gift.md): Gossip Harbor's page-turner. A calm tidy-up verb earns a currency with exactly one use (the next scene), a free generator means there is always one action left, and sessions end on unfinished orders and begin on easy wins.
- [규칙은 그대로, 내용은 순환](../patterns/rotating-setting-same-rules.md) + [함께 채우는 공동 목표](../patterns/pooled-co-op-goal.md) + [서버 전체 이벤트](../patterns/world-jackpot-event.md): Live ops that add pressure without adding chores. Event currencies drop from the normal core action, a group goal makes your play matter to others, and a scheduled communal window (Community Day) becomes a ritual with social proof.
- [이미 아는 규칙 빌려 오기](../patterns/familiar-ruleset-as-onboarding.md) + [시간 제한 없는 배치 퍼즐](../patterns/no-timer-placement-puzzle.md) + [깨야 할 숫자 하나](../patterns/single-number-to-beat.md): Block Blast's reach. A known shape language removes all teaching, removing the clock removes the one stressor that kept non-gamers away, and one best score gives purpose without stress.

## 첫 10분 설계
- Second 0-30: the core verb is in the player's hand before any text, account screen or story. Block Blast, Subway Surfers and Royal Match open straight onto the board or the chase; Gossip Harbor's melodrama is one short scene, then the board.
- Minute 0-1: the first three actions are rigged to succeed spectacularly. Royal Match makes power-ups almost every move, Candy Crush calls 'Sweet!', Monopoly GO's first rolls land on generous spaces. Teach by letting the player cause a big effect, not by explaining it.
- Minute 1-2: the first fail arrives early, costs seconds and is clearly the player's own doing (Subway Surfers crash, Block Blast dead board), immediately followed by a one-tap retry. This teaches that failure is cheap.
- Minute 1-3 for PvP: a scripted bot tutorial of under a minute, then a real or bot-filled match against an equally new player (Clash Royale, Brawl Stars). Win rate in the first 5 matches should be high, with a chest or Starr Drop on each win.
- Minute 2-5: show the long path. The saga map with friends' avatars, the trophy road with the next arena, King Robert's castle room, the next highlighted story beat. One visible next node, never a menu of goals.
- Minute 3-6: introduce exactly one new rule (a special candy, a blocker, a super, a gadget) and let the player use it immediately in a level built around it.
- Minute 5-8: deliver the first meta payoff (castle task done, first landmark built, first arena unlock, Pikachu as a secret starter) so the player has 'built' or 'earned' something persistent.
- Minute 5-10: show a locked feature in plain sight (Whiteout's World button, clans, ranked) to create curiosity, but do not open it yet. Social and competitive layers unlock after the player has a reason to care.
- Minute 8-10: end the first session on an unfinished, nearly complete goal (one order left, two stars from the next area, three wins from a chest) so the first return is pulled, not pushed.
- Throughout: no energy wall, ad interstitial or purchase offer in the first 10 minutes. Gossip Harbor and Whiteout criticisms show that walls arriving right after a generous opening are remembered as a bait-and-switch.

## 세션·리텐션
- Design the natural session end. Lives (Candy Crush), dice (Monopoly GO), energy (Gossip Harbor) or simply short runs (Block Blast) give a stopping point; a game with no stopping point burns out, one with an abrupt wall annoys.
- Target 2-3 minute matches or 1-5 minute runs; a full session is 3-10 of them. Supercell's data and Brawl Stars' cut of all pre-fight dead time show seconds of downtime matter.
- End sessions on hard, unfinished goals and start the next session on easy wins (Gossip Harbor order refresh, Candy Crush easy level after a hard one).
- Run 2-4 overlapping events fed by the same core action (Royal Match's King's Cup, Sky Race, Team Treasure; Monopoly GO's reward flow) so one session advances several goals and there is always a near-complete milestone.
- Refresh the setting, not the rules: Subway Surfers' World Tour city every few weeks, Brawl Stars' mode rotation, Clash Royale's seasonal balance changes. About half of Subway Surfers' installs are reinstalls drawn back by new cities.
- Make generosity a retention loop: Clash Royale card donations and Whiteout's one-tap Help both reward the giver, creating daily reciprocal ties.
- Use variable rewards on success, not only fixed ones. Brawl Stars removed random boxes, saw retention fall, and recovered D30 after reintroducing Starr Drops on wins.
- Measure fun separately from difficulty (King's 'time to abandon' versus 'time to pass') and continuously rewrite the least fun content; crazy-hard levels convert short-term but churn.
- Scheduled communal appointments (Pokemon GO Community Day, a one-hour Lightning Rush) give lapsed players a dated reason to come back and create social proof.

## 수익화
- Ad-funded endless games (Block Blast, Subway Surfers ~90% ads) monetize through rewarded continues and boosts offered at peak tension; they need massive DAU, so ad cadence must be A/B tested against churn and kept out of the core loop.
- Puzzle IAP sells the end of a close loss (+5 moves). It works, but near-miss tuning plus sharply escalating continue prices is the most cited criticism of Royal Match and a dark pattern under EU consumer guidance; cap continue prices and never tune levels to fail for revenue.
- Battle passes and cosmetics (Brawl Pass, Pass Royale, skins) are the healthiest PvP revenue; stat upgrades in PvP drive the persistent pay-to-win perception that dogged Clash Royale and Whiteout Survival.
- Random reward reveals should be earned from play (Starr Drops on wins). Ritual reveals on paid random packs fall under loot-box rules in several countries; show odds and age-gate.
- Backfired: Clash Royale's random chest timers made progression feel arbitrary for years until Magic Items let players choose upgrades; Goblin Queen's Journey and Season Shop removal caused metric dips.
- Backfired: Monopoly GO's album deadlines and short gold-sticker windows created FOMO that made players quit, and trading attracted scams until safe exchange was added.
- Backfired: Whiteout Survival's monetization updates triggered organised player boycotts and forced revisions; whale-centred VIP tiers crush non-spenders in state wars.
- Backfired: Gossip Harbor removes the free ad energy chest after a first purchase and escalates energy refill prices; quests that take 43 days because of generator caps read as a paywall.
- Brawl Stars' comeback borrowed social-casino offers and grew revenue 8.8x, but monetization intensity became a top criticism; growth from offers should follow, not replace, fixing progression and rewards.

## 입소문·바이럴
- Sound-off legibility: Subway Surfers became a TikTok background staple because a run reads with no sound and no context. Test the core loop as a silent, vertical, looping video; a screen-clearing Block Blast combo and a last-second Clash Royale tower kill pass, a menu-heavy meta does not.
- Streamers and esports: fixed-length skill duels with hidden hands and deck identity (Clash Royale TV Royale, Brawl Stars) are watchable; luck-driven meta loops are not, so they rely on paid UA instead.
- Friends: make friends functionally necessary, not just visible. Partner events (Monopoly GO), card donations (Clash Royale), raids that need up to 20 nearby players (Pokemon GO) and 3v3 with classmates (Brawl Stars as a Korean playground phenomenon) spread by word of mouth.
- Reinstalls: a game people install on every new phone (Subway Surfers, Block Blast) is its own channel; protect the 'familiar in one second' core so returnees feel at home.
- Store page: show the actual core verb in the first frame. Gossip Harbor and Whiteout Survival ads promising choices or mini-games not in the game are recurring criticisms that erode trust and raise churn after install.
- Brands and familiar rules (Monopoly, Pokemon, Tetris-like shapes) lower the click barrier for non-gamers, but cost licensing or invite purist comparison.

## 흔한 실패
- Feature creep on a working core. Subway Surfers City was too similar to the original yet tried to rebuild it and needed a pivot; Block Blast's lesson is to resist adding systems and test relentlessly around the one loop.
- Difficulty walls tuned to sell boosters (Candy Crush level 65 churn spike, Royal Match's steep curve after the early hundreds). Short-term conversion, long-term churn.
- Hidden adaptive generation or rigged-feeling outcomes that players notice (Block Blast piece droughts, Monopoly GO 'hidden tables'). Bias generators toward rescue, never toward engineered loss.
- Pay-to-win in competitive modes: card or hero levels that raise stats (Clash Royale, Whiteout state wars) and overpowered new characters at launch (Brawl Stars collaboration brawler).
- Progression too slow or random to plan: ~10 months for a Brawl Stars Legendary from boxes, years of random Clash Royale chests.
- Repeated progression overhauls that confuse the base; Brawl Stars' team admitted working in an echo chamber.
- Content drought on live games (Clash Royale had only three novel card releases in 2022) or remix fatigue over thousands of levels (Royal Match).
- Energy or timer walls immediately after a generous opening (Gossip Harbor), and FOMO deadlines stacked on deadlines (Monopoly GO albums).
- Social that only compares: friend avatars on a saga map or a leaderboard add envy but no reason to open the app for someone else. The retained social layers (Clash Royale donations, Whiteout's Help button, Monopoly GO partner events) all let one player's action pay another.
- Store ads that misrepresent the game, which drives install-then-uninstall and review bombing.
- Real-world or server dependencies that fail at launch (Pokemon GO server outages, missing trading) or exclude players (rural and mobility-limited).

## 아직 덜 파인 차별화 아이디어
- Daily-seed placement duel: Block Blast's no-timer board (no-timer-placement-puzzle) with a shared-daily-seed piece sequence, scored as async-ghost-pvp against a friend's replay of the same seed; single-number-to-beat per day keeps it calm but competitive with near-zero server cost.
- Tug-of-war match-3: a 90-second 1v1 where both players match on their own boards and every cascade pushes one shared bar (tug-of-war-health, compressed-match-arc); a shared-resource-clock power meter decides when to fire a board-swapping attack, so comebacks stay possible to the last second.
- Dice board with agency: Monopoly GO's multiplier bet, but the next three rolls are shown (telegraphed-intent, known-odds-hidden-order), so choosing when to stake x10 becomes a planning puzzle instead of slot-machine timing; removes the top criticism of the genre.
- Ghost-race runner: Subway Surfers lanes on a shared-daily-seed track where you run against friends' ghosts (async-ghost-pvp) and the game auto-cuts your closest dodge into a post-clear-highlight-replay sized for an instantly-readable-clip.
- Mobile asymmetric brawl: Brawl Stars' compressed 2-minute arc applied to asymmetric-1-vs-many (one boss player versus four), with one-rule-per-monster telegraphs so the boss is readable on a small screen; few casual-competitive hits use a 1v4 format.
- Story-merge with consequences: Gossip Harbor's story-as-currency-sink, but each scene ends with a pick-one-of-few choice whose result is written either way (failure-is-content), answering the criticism that ads promise choices the linear story lacks.
- Honest genre reveal: Whiteout's genre-shift-reveal from cosy builder into a co-op layer, but the second layer is pooled-co-op-goal against a shared-fragile-base storm instead of whale-driven PvP, so the hook delivers depth without pay-to-win.
- Neighbourhood jackpot without GPS: a puzzle game where a server-wide random-golden-window or world-jackpot-event (boosted rare drops with show-the-odds) hits every player at once, recreating Community Day's social ritual for players who cannot walk to a park.

## 디렉터 체크리스트
- [ ] Does the player perform the core verb within 10 seconds of first launch, with no account or story screen in the way?
- [ ] Can a non-gamer learn the input in one try because it borrows a known shape language (Tetris-like blocks, match-3 swaps, three lanes)?
- [ ] Is a full match or run under 3 minutes (duels) or 5 minutes (runs), and is retry one tap and under 2 seconds?
- [ ] Does a chain or combo escalate its feedback (bigger praise words, rising pitch, power-up merges) so a lucky cascade still feels caused by the player (Candy Crush's 'Sweet!', Royal Match's propeller combos)?
- [ ] Is there one visible next goal on screen at all times (map node, arena, scene, landmark), and is it reachable this session?
- [ ] Is difficulty planned as a wave with spikes labelled in advance, and is any adaptive generation biased toward help only?
- [ ] Does a loss read as the player's own mistake and show how close they got, without a purchase prompt on the same screen?
- [ ] Do all live events feed from the normal core action, with no more than 2-4 concurrent timers?
- [ ] Does at least one social feature make another player functionally useful to you (donate, help, partner, raid), not only visible?
- [ ] In PvP, can a free player reach competitive standing through skill and matchmaking, with spending focused on cosmetics and passes?
- [ ] Are random reveals earned from play with odds shown, and are paid random items avoided or disclosed and age-gated?
- [ ] Does the store page's first frame show the real core verb exactly as played?

## 참고 게임
- [Clash Royale (클래시 로얄)](../games/clash-royale.md) — A full RTS/TCG duel in three minutes on a phone. A 4-card hand cycling from an 8-card deck plus a shared elixir clock make every placement a readable trade of cost and counter.
- [Royal Match (로얄 매치)](../games/royal-match.md) — Obsessive removal of friction instead of adding meta. Players can keep matching while cascades resolve, power-ups are oversized, and levels are tuned so most losses are one or two moves short.
- [Brawl Stars (브롤스타즈)](../games/brawl-stars.md) — Instant-action team shooter with no buying or farming phase. Fights start in about five seconds, while a dual-stick control with a tap-to-auto-aim fallback lets beginners and experts share the same match.
- [Block Blast! (블록 블라스트)](../games/block-blast.md) — Pure placement puzzle with zero time pressure and an adaptive piece generator, monetized almost entirely by ads. Its simplicity is so extreme that it became the most downloaded game of 2025.
- [Candy Crush Saga (캔디 크러쉬 사가)](../games/candy-crush-saga.md) — A content machine at unmatched scale. More than 20,000 hand-designed levels, each tuned by bots and live data, with the least fun levels continuously found and rewritten.
- [Subway Surfers (서브웨이 서퍼)](../games/subway-surfers.md) — A near-perfect swipe runner kept fresh for 14 years by a rotating "World Tour" setting, with around half of its ~4.9 billion downloads being reinstalls from people who return to it on every new phone.
- [Pokémon GO (포켓몬 GO)](../games/pokemon-go.md) — Physical movement through the real world is the core input, with points of interest crowdsourced from real landmarks, so exercise, local exploration and in-person social play are the game itself.
- [Gossip Harbor: Merge & Story (가십 하버)](../games/gossip-harbor.md) — A drama-first merge game. The protagonist Quinn, a divorced single mother and amateur detective, rebuilds her burned restaurant while investigating a scandal, and the single-purpose coin economy makes merging the way you turn the page.
- [MONOPOLY GO! (모노폴리 고)](../games/monopoly-go.md) — A slot-machine-like dice economy dressed as a beloved board game, plus co-op partner events and a tradeable sticker album that turn friends into necessary teammates.
- [Whiteout Survival (화이트아웃 서바이벌)](../games/whiteout-survival.md) — Bait-and-switch onboarding. A casual survival city-builder (furnace, temperature, sick survivors) hooks players who would never start a 4X game, then gradually reveals the alliance-war metagame.
