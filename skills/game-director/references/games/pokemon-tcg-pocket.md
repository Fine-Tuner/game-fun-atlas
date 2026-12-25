# Pokémon TCG Pocket (포켓몬 카드 게임 Pocket)
2024 · DeNA / Creatures (The Pokémon Company) · collectible-card-game, gacha, collection · [모바일 RPG·방치형·수집형](mobile-rpg-idle.md)
**고유 훅:** Wonder Pick — you see the exact five cards someone else just pulled, they get shuffled face-down, and you pick one, turning other people's luck into your chance and social FOMO.
Turned the ritual of opening Pokémon booster packs into a free daily habit — two timed packs a day, a tactile swipe-to-open reveal, and Wonder Pick for grabbing a card from strangers' packs — with a simplified 20-card battle game on the side.

**대상:** Lapsed Pokémon card collectors in their 30s (original 1998-era art), kids and casual fans; collectors far more than competitive players. Japan monetises best.

**첫 5~10분:** You open free packs immediately; you slice the pack with a swipe, cards fan out one by one, rare ones glow, and full-art or immersive cards play an animation that lets you dive into the illustration. Your binder fills with slots showing what is missing. Then a quick battle with 20-card decks and auto-generated energy.

**코어 루프:** Open a free pack every 12 hours (two pack timers with premium); hourglasses shave the wait → Swipe-open and reveal cards one by one; rare cards glow → Add to binder; see completion and set missions → Spend Wonder Stamina on Wonder Picks from friends' and random players' packs → Build 20-card decks and battle AI events or players (3 points to win) → Return when timers refill; new monthly sets reset the chase

**재미 요소**
- **[감각] Pack-opening ritual — choose among several packs, swipe to slice the foil, cards revealed one at a time, rarity shown with glow; immersive cards play a 3D animation of the illustration.**  
  Anticipation is stretched into a ceremony; the tactile swipe and slow reveal make each rare feel like a physical pull. Choosing which pack to open creates an illusion of control.  
  패턴: [의식처럼 여는 보상](../patterns/ritualized-reveal.md)
- **[교류] Wonder Pick — browse packs friends and random players opened, spend stamina to pick one random card from their five; opener gets a thanks reward.**  
  Other players' luck becomes your chance; seeing someone's rare pull triggers FOMO and a reason to check in often. Analysts call it the game's biggest innovation.  
  패턴: [서버 공용 상점](../patterns/shared-restock-shop.md)
- **[몰입·휴식] Free packs via a 12-hour timer rather than earned through play; daily missions.**  
  A 30-second daily ritual; the reward does not require skill, so it works as a habit for non-gamers.  
  패턴: [하루 단위 진행](../patterns/daily-cycle-pacing.md), [자리 비운 사이 쌓이는 선물](../patterns/offline-progress-return-gift.md)
- **[발견] Binder with visible empty slots, rarity tiers, themed subsets and set completion rewards; original 1998-era art and new illustrations.**  
  Visible blanks create a completion urge; nostalgia art hits collectors in their 30s.  
  패턴: [수집 체크리스트](../patterns/collection-checklist.md)
- **[도전] Simplified rules — 20-card decks (vs 60), energy auto-generated each turn instead of energy cards, win by 3 points instead of 6 prizes.**  
  Matches fit a few minutes on mobile and remove the main source of bad-luck losses (energy draws), at the cost of strategic depth.  
  패턴: [이미 아는 규칙 빌려 오기](../patterns/familiar-ruleset-as-onboarding.md)

**수익 모델:** Poké Gold for pack timer reduction and Wonder Stamina, Premium Pass for a second pack timer, cosmetics. A booster costs about US$1.20 in Gold. Spending buys more pulls of the chase that the free ritual makes desirable.

**성과**
- 60M downloads and about US$180M revenue in six weeks
- Over US$120M gross in its launch month; about US$4M per day
- Passed US$1B in just over 200 days

**따라 하면 안 되는 점**
- Trading launched late with heavy limits and costs; players still cannot trade wanted cards (Kotaku).
- Pull rates for top rarities perceived as poor and worsening; set-specific pack points too slow (an immersive card about 300 packs).
- Shallow battle game; collecting dominates; no in-match communication.
- Player numbers down about 41% year-over-year by 2026 (Kotaku).

**교훈**
- Stretch a reward reveal into a tactile ceremony; the reveal is the product.
- Let players benefit from others' luck to add social pull to solo gacha.
- Shrink a complex rule set aggressively for mobile sessions.
- Pity and trade systems must let collectors eventually get what they want or goodwill erodes.

<sub>근거 6건 확인됨 · status: draft · 원본: data/games/pokemon-tcg-pocket.yaml</sub>
