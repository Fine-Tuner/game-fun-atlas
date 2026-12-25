# MapleStory: Idle RPG (메이플 키우기)
2025 · Able Games (published by Nexon) · idle-rpg, mmorpg-lite, gacha · [모바일 RPG·방치형·수집형](mobile-rpg-idle.md)
**고유 훅:** The idle loop is dressed as a faithful MMORPG replay (Maple Island → Henesys → Ellinia → Perion → Kerning, Mushmom and Balrog), plus guilds, party quests, town visits and live chat, so an idle game feels like a social MMO you used to play.
Rebuilt 20-year-old MapleStory as an auto-hunting idle RPG that walks the original map route and bosses, so lapsed 30-something fans get the nostalgia of "playing Maple" while the phone grinds for them offline.

**대상:** Korean 30-40s who played MapleStory in the 2000s and no longer have time for an MMORPG; secondarily light idle-RPG players. Revenue-heavy whales via high-tier offers.

**첫 5~10분:** You start on Maple Island with the original pixel art and BGM, auto-hunt snails and mushrooms, and within minutes get summon tickets and cheap "hot deal" pop-ups (1,500-3,000 KRW) that hand you top-grade weapons. Level-ups, gear pops and the familiar town names arrive every few seconds, so the first session is a dense nostalgia montage with constant power gain.

**코어 루프:** Character auto-hunts the current field; kills give EXP and drops even while offline (energy-saving mode on device, AFK rewards off device) → Spend summon tickets and red diamonds on gear, weapon and companion gacha; equip better, dismantle the rest → Dismantle → summon level-up → better summon odds → stronger hunting (the "hunt, dismantle, summon level" cycle) → Push the stage/boss gate (Mushmom, Zakum-style bosses); when stuck, use the in-game spec-up guide to pick which of 6+ growth tracks to raise → Clear daily dungeons, world boss, arena and guild content on key/ticket limits → Join a guild for raids, guild wars and party quests; show off cosmetics in towns → Seasonal leaderboards and new events reset short-term goals

**재미 요소**
- **[판타지] The campaign follows the original MapleStory route and towns, reuses classic sprites, sounds and bosses (Mushmom, Balrog), and the avatar uses Maple-style hair and outfit customization visible in shared towns.**  
  Nostalgia does the onboarding. Players already know what each place and boss means, so progress reads as reliving a personal memory, not grinding an unknown number. Reviewers report that after an hour it feels like playing the original.  
  패턴: [이미 아는 규칙 빌려 오기](../patterns/familiar-ruleset-as-onboarding.md)
- **[몰입·휴식] Auto-combat plus offline growth plus a semi-auto mode (manual skills, jump button) for those who want to touch it; sessions are claim-and-upgrade check-ins rather than play sessions.**  
  Removes the time cost that made lapsed fans quit the MMO while keeping the identity of their character. The guilt-free "it grows while I work" loop suits office workers' snack-time play and lowers payment stress compared to the original.  
  패턴: [적은 조작, 큰 결과](../patterns/low-input-high-output.md), [자리 비운 사이 쌓이는 선물](../patterns/offline-progress-return-gift.md)
- **[도전] Many parallel growth tracks (level, gear, weapon, companions, "hero power", enhancement, ability rerolls) with a built-in spec-up guide that tells you which one to raise when a stage wall appears.**  
  A stage wall turns into a small optimisation puzzle with an obvious next step; there is always one cheap upgrade that pushes the number past the wall, giving a steady drip of "solved it" moments without real difficulty.  
  패턴: [기하급수 가격 곡선](../patterns/geometric-cost-curve.md)
- **[교류] Guilds unlock extra progression, raids and boss fights; seasonal leaderboards inside and between guilds; party stages, town visits and real-time chat; premium cosmetics are visible to everyone in shared spaces.**  
  An idle game normally has no audience. Here other players see your outfit and your guild rank, so power and style become status, and guild obligations add a light social reason to log in daily.  
  패턴: [모두가 보는 공간의 지위 표시](../patterns/visible-status-in-shared-spaces.md)
- **[감각] Early "hot deal" packs at 1,500-3,000 KRW that drop top-grade weapons and armor, plus progress-triggered limited offers at level milestones.**  
  A tiny first purchase produces a huge, immediately visible jump in kill speed. The offer is framed as a reward for progress, so the first payment feels like a smart bargain rather than a cost, which converts players early.

**수익 모델:** F2P idle gacha. Cheap early hot deals hook first payment; summon tickets, monthly membership (~US$8.69) and passes for retention; cosmetics sold for status; offers above US$99 make up roughly 40% of revenue (AppMagic). The power you buy is shown off in guild and town spaces, which is what gives it value.

**성과**
- Passed US$100M cumulative revenue about 45 days after the 6 Nov 2025 launch (Sensor Tower); highest-grossing idle RPG launched in 2025
- #1 grossing on both Google Play and App Store Korea for 3+ weeks after launch, ahead of Aion 2
- AppMagic reports US$164M IAP and 7.6M installs in the first months; monthly revenue peaked at about US$44M in month four while downloads fell
- Google Play Korea "Best Game of 2026"

**따라 하면 안 되는 점**
- Ability system probability failure: max option values did not appear as advertised from 6 Nov to 2 Dec 2025 and were silently patched; Nexon's CEOs apologised and refunded all payments made up to 29 Jan 2026 (accounts of refunded players restricted). Lesson: displayed odds must be exactly the odds.
- Content is consumed very fast, as in most idle games, so players demanded new content within weeks.
- Heavy device heat during long sessions; the game wants to stay open, which fights the idle promise.
- Revenue concentrated in very high-priced packs (US$100-220), making competitive ranks pay-heavy.

**교훈**
- A beloved IP can be converted into an idle game by keeping its route, sounds and bosses intact; nostalgia replaces tutorial text.
- Give idle players an audience (towns, guild ranks, visible cosmetics) so progress has social meaning.
- When a stage wall appears, point to the one cheapest upgrade that clears it; walls should feel like small puzzles, not dead ends.
- Any reroll or gacha system must match its published odds exactly; a single silent fix can cost all revenue.

<sub>근거 7건 확인됨 · status: draft · 원본: data/games/maplestory-idle.yaml</sub>
