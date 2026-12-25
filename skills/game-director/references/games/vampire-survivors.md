# Vampire Survivors (뱀파이어 서바이버즈)
2021 · poncle · roguelite, auto-shooter, bullet-heaven · [로그라이트·런 기반](roguelite.md)
**고유 훅:** The player only steers; everything else (aiming, firing) is automatic, and the depth lives in rapid pick-1-of-3/4 level-up choices and hidden weapon evolutions, which founded the 'bullet heaven' genre.
Move-only controls turned into a 30-minute power fantasy where every level-up choice snowballs into screen-filling chaos, wrapped in slot-machine chest reveals and a giant checklist of secrets.

**대상:** Extremely broad — lapsed and casual players, Steam Deck/mobile players, streamers; anyone with 30 minutes and no patience for complex controls.

**첫 5~10분:** You walk; whips fire automatically. Within 30 seconds the first XP gems level you up and you pick a new weapon from a short list. Enemies thicken, and around minute five a boss drops a treasure chest whose opening plays a slot-machine style animation with music and coins raining. By minute ten you are a small storm; you will likely die before 30 minutes, but gold earned buys permanent upgrades and a new character unlock pops, so the restart is instant.

**코어 루프:** Move to dodge; weapons fire automatically → Collect XP gems dropped by enemies, pulled in by magnet range → Level up and pick 1 of 3-4 offered weapons/passives (with reroll, skip and banish once unlocked) → Max a weapon, own its paired passive and open a boss chest after minute 10 to evolve it → Survive until the 30-minute mark when the Reaper appears → Spend gold on permanent PowerUps; unlock characters, stages, Arcanas and secrets from the collection grid

**재미 요소**
- **[판타지] Enemy waves and your firepower both escalate over a 30-minute run until you are a walking screen-clearing storm; the run alternates easy dominance with spikes of dense swarms.**  
  The early run feels fragile, so the late-run power spike is felt as a personal earned transformation; alternating easy and hard phases maintains flow.  
  패턴: [파워 판타지 상승 곡선](../patterns/power-fantasy-escalation.md), [톱니형 난이도와 행운 배치](../patterns/sawtooth-difficulty-pacing.md)
- **[표현] Each level-up offers 3-4 random weapons/passives from a limit of six weapon slots and six passive slots; reroll, skip and banish tools are unlocked later.**  
  Dozens of tiny, quick decisions per run let players shape a build without stopping the action; slot limits make each pick a commitment.  
  패턴: [3지선다 선택](../patterns/pick-one-of-few.md), [슬롯 예산 로드아웃](../patterns/slot-budget-loadout.md)
- **[발견] Hidden weapon evolutions (max-level weapon + specific passive + chest after minute 10), secret characters, stages and relics; a collection grid shows blanks to fill.**  
  Recipes are not explained at first, so finding one feels personal and fuels community sharing; the grid of blanks is a constant curiosity gap.  
  패턴: [숨은 조합 발견](../patterns/hidden-combo-discovery.md), [수집 체크리스트](../patterns/collection-checklist.md)
- **[감각] Treasure chests open with a long, flashy slot-machine style animation, coin shower and jingle that reveals 1, 3 or 5 items; gems, coins and damage numbers pour across the screen.**  
  Variable-size reveals with anticipation-building animation make reward moments feel like jackpots. Galante, who previously built mobile slot games, says this background shaped the chest openings specifically.  
  패턴: [의식처럼 여는 보상](../patterns/ritualized-reveal.md)
- **[도전] Runs that end before 30 minutes still earn gold for permanent PowerUps and progress toward unlock achievements.**  
  Near-miss and multilayered rewards: every failed run feels close to the next chest, level or unlock, and no run feels wasted.  
  패턴: [런 사이 영구 해금](../patterns/meta-unlocks.md), [한 판 더 (게임 오버 훅)](../patterns/one-more-run.md)
- **[몰입·휴식] Only movement is controlled; aiming and firing are automatic.**  
  Extremely low input load makes it relaxing and playable while tired, while positioning still leaves room for skill.  
  패턴: [적은 조작, 큰 결과](../patterns/low-input-high-output.md)

**수익 모델:** Very low-priced premium game on PC/console (priced 'fairly' for its asset-store origins), cheap DLCs; mobile is free-to-play with optional ads for rewards.

**성과**
- Won Best Game and Game Design at the BAFTA Games Awards 2023, plus Golden Joystick Breakthrough and D.I.C.E. Action Game of the Year
- Passed 70,000 concurrent Steam players in February 2022 during early access; spawned the 'bullet heaven' genre

**따라 하면 안 되는 점**
- Late runs become visually unreadable chaos; the player is often just watching.
- Meta-progression and evolution recipes push many players to wikis.
- Simple asset-store art and presentation drew early criticism.
- Gambling-like reward presentation is debated by some critics.

**교훈**
- Cut controls to the minimum and move all depth into choices between moments of action.
- Let power escalation outpace enemy escalation in the last third of a session — the payoff is the memory players share.
- Leave combos undocumented at first; discovery is content you don't have to build.
- Present rewards with anticipation (variable-size reveals) to amplify their value.
- A low price plus very short sessions lowers the barrier enough for viral streaming spread.

<sub>근거 4건 확인됨 · status: draft · 원본: data/games/vampire-survivors.yaml</sub>
