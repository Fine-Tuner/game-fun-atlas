# 캐릭터마다 다른 규칙 (`character-as-ruleset`)
**Character as ruleset** — 기본기 · 재미: 표현, 판타지 · 제작 비용: 낮음  
패널 점수: 제작 3 · 심리 4 · 이식 3 · 시장 4 (5점 만점)
Each playable character imposes one hard rule twist (12 weapon slots but weak weapons, melee only, a new resource) that changes which items in the shared pool are good, so the same content replays as a new puzzle. At scale this becomes a collectible roster where each new character is a content beat, but the fun is the broken assumption, not the roster size.

**왜 다른 게임에도 통하나:** Multiplies replay value from the same content pool cheaply.

**적용법**
- List the assumptions your item pool relies on (one weapon, ranged attacks, healing exists, you choose your upgrades).
- For each character, write one sentence that breaks one assumption and flips the value of at least one existing item; if no item changes value, the character is just stats.
- Pair each rule with a readable identity: a distinct silhouette, voice and a one-line rule on the select screen.
- Ship about 3 characters at launch, then add one rule-breaker per update, testing each against the full item pool for dead or broken builds.
- Track wins per character and difficulty in a visible grid so mastering every character becomes a long-term goal.

**다른 장르에 옮기면:** In a daily logic-puzzle game, let the player pick a 'solver' whose rule changes the board (diagonal moves only, gravity flipped), so one puzzle has several solutions.

**함정**
- Rules that are too harsh make some characters unplayable or a chore to clear.
- New players may not understand why familiar items suddenly perform badly; show the rule's effect in tooltips and the shop.
- Roster growth through power creep (new characters simply stronger) erodes fairness in competitive modes.
- Ethics: monetise skins and access, not raw power; regulators and players punish pay-to-win heroes and opaque character gacha.

**잘 맞는 카테고리:** 로그라이트·런 기반, 액션·메트로배니아·플랫포머, 모바일 RPG·방치형·수집형, 모바일 캐주얼·경쟁

**실제 게임 사례**
- **[Ball x Pit (볼 x 핏)](../games/ball-x-pit.md)**: Recruitable characters each change the firing rule (e.g. the Flagellant's balls must bounce off his body before re-firing; the Cogitator auto-picks upgrades); later updates add more.
- **[Brawl Stars (브롤스타즈)](../games/brawl-stars.md)**: A large roster of distinct characters with personality skins, each with gadgets, star powers, gears and hypercharges (unlocked at power 11).
- **[Brotato (브로테이토)](../games/brotato.md)**: 40+ characters (later 50+) each with hard rules (e.g. one with 12 weapon slots but weaker per-weapon damage, engineering-focused turret builds, melee-only) that redefine which shop items are good.
- **[Don't Starve Together (돈 스타브 투게더)](../games/dont-starve-together.md)**: Over 20 characters with distinct perks and drawbacks, plus a cosmetic skin system and Workshop mods.
- **[Forsaken (포세이큰)](../games/forsaken.md)**: 8v1 asymmetric rounds with generators, stamina and per-character abilities; each character has built-in strengths and drawbacks (e.g. Jane Doe discourages duplicates in a lobby).
- **[Hotline Miami (핫라인 마이애미)](../games/hotline-miami.md)**: Before each chapter you pick an animal mask with a single perk (e.g., start with a knife, doors kill, faster executions, dogs ignore you); end-of-floor scoring rewards combos, variety and speed and labels your style (e.g., coward, sadist).

**같이 쓰면 좋은 패턴:** [3지선다 선택](../patterns/pick-one-of-few.md), [슬롯 예산 로드아웃](../patterns/slot-budget-loadout.md), [대가가 붙은 강력한 보상](../patterns/power-with-a-drawback.md), [선택형 고난도 층](../patterns/opt-in-challenge-layers.md), [런 사이 영구 해금](../patterns/meta-unlocks.md)

> 패널 토론: Market scored character-roster-as-product 5 as a revenue backbone and producer 1; merged here because the fun part is the rule-breaking main, and roster monetisation is handled as a pitfall.
