# Melvor Idle (멜버 아이들)
2019 · Games by Malcs (Brendan Malcolm) · idle, rpg, incremental · [방치·증분·데스크톱](idle-incremental.md)
**고유 훅:** Takes the most grind-heavy parts of an MMO (20+ skills, item crafting chains, monster drops) and makes them idle and offline, preserving the MMO's long-term goals and interlocking economy without the clicking.
RuneScape's skilling and combat distilled into an idle web/mobile game. Pick one action, let it run (even offline), watch XP bars, mastery levels and the bank fill, and slowly complete a huge checklist of skills, items, monsters and dungeons.

**대상:** RuneScape/OSRS players and lapsed MMO fans with little time, completionists, mobile and second-monitor players.

**첫 5~10분:** You pick Woodcutting, click a tree and XP ticks up with a progress bar. Logs go to the bank; Firemaking burns them, Cooking needs that fire, and Fishing provides food for Combat. Within minutes the interlocking skill web is visible, and a level-up toast lands every minute or two early on.

**코어 루프:** Choose one active skill action (e.g. cut oak logs) and let it run, including offline → Gain skill XP, item mastery XP and resources in the bank → Feed outputs into other skills (logs to firemaking/fletching, ore to smithing, food to combat) → Fight monsters, slayer tasks and dungeons with gear crafted or looted; auto-eat keeps you alive → Unlock higher-tier items, pets, mastery pool bonuses and completion log percentages → Long-term, pursue 99s, 100% completion, expansions, and challenge modes (e.g. Hardcore, Ancient Relics)

**재미 요소**
- **[도전] 20+ skills (8 combat, 15 non-combat) with interlocking supply chains - one skill's output is another's input.**  
  Planning the chain (which skill to train while away) gives meaningful decisions despite automatic actions. It recreates the MMO pleasure of self-sufficiency and long goals in a low-commitment form.  
  패턴: [모으고 바꾸는 두 단계](../patterns/gather-then-convert.md)
- **[판타지] RuneScape-style setting, skills and item tiers (bronze to dragon-like progressions) made idle; in 2026 the sequel became an official RuneScape spinoff.**  
  Nostalgia for a beloved MMO plus "I can play it at work" lowers the barrier for lapsed players; familiar systems mean no tutorial is needed for the core audience.  
  패턴: [이미 아는 규칙 빌려 오기](../patterns/familiar-ruleset-as-onboarding.md)
- **[몰입·휴식] Offline progression for the selected action; cloud saves across web, Steam and mobile.**  
  Players start a long task before bed or work and return to full banks and level-ups; progress in absence feels like a gift and makes the game a permanent companion.  
  패턴: [자리 비운 사이 쌓이는 선물](../patterns/offline-progress-return-gift.md)
- **[발견] Completion log tracking skills, items, monsters, pets and mastery percentages; rare pets drop from skilling.**  
  A giant visible checklist with rare surprises turns long-term grind into steady completion; rare pets give variable-reward spikes inside predictable skilling.  
  패턴: [수집 체크리스트](../patterns/collection-checklist.md)
- **[도전] No prestige - progress is permanent; difficulty comes from optional modes like Hardcore (permadeath) and restricted modes, plus paid expansions adding new tiers.**  
  Players who dislike losing progress get a pure accumulation game, while challenge modes give veterans a reason to restart by choice.  
  패턴: [선택형 고난도 층](../patterns/opt-in-challenge-layers.md)

**수익 모델:** Premium (about $10 on Steam; free-to-try on mobile with a one-time unlock) plus paid expansions (Throne of the Herald, Atlas of Discovery, Into the Abyss). No microtransactions in the core loop.

**성과**
- 600,000+ downloads and over 1 million unique players across platforms by October 2021; later reported 1M+ units sold
- Very Positive on Steam (92% of about 8,700 English reviews); Jagex Partners publishing deal; sequel Melvor Idle 2 published by Jagex as an official RuneScape adventure (2026)

**따라 하면 안 되는 점**
- Only one action at a time can feel restrictive and slow.
- Late game becomes long waits; expansions add grind tiers rather than new ideas.
- Recent reviews dipped (Mostly Positive) around later expansion content.

**교훈**
- Idle-ify the grindiest parts of a beloved genre and keep its long-term goals intact.
- Interlocking production chains give decisions even when actions are automatic.
- Offer optional hard modes instead of mandatory resets for players who hate losing progress.

<sub>근거 5건 확인됨 · status: draft · 원본: data/games/melvor-idle.yaml</sub>
