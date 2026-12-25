# 욕심과 안전 사이 (`greed-vs-tempo`)
**Greed vs safety** — 기본기 · 재미: 도전, 발견 · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 4 · 시장 3 (5점 만점)
Repeatedly offer optional reward that costs safety or time, so players keep weighing 'a bit more' against 'get out now', and disasters feel earned because the player chose the risk. Variants: risk-tiered exploration pockets (Against the Storm's glades), a self-set risk dial (Darkest Dungeon's torchlight), time as difficulty (Risk of Rain 2), a draining shared resource (Dead Rails fuel, Phasmophobia sanity), and the invest-versus-defend opening (Plants vs. Zombies).

**왜 다른 게임에도 통하나:** Push-your-luck decisions are universally engaging and cheap to create.

**적용법**
- Pick the currency of risk: elapsed time that scales enemies, health, a fuel or light meter, or a rising danger level.
- Place optional rewards off the critical path and label their danger tier visibly (small, dangerous, forbidden), so the gamble is informed.
- Scale reward clearly with risk (e.g. a dangerous pocket pays about 2x, a forbidden one about 4x) and let a successful greedy run snowball.
- Show the safety cost rising in real time (fuel draining, a difficulty bar climbing, light dropping) so players feel the moment to leave.
- Offer an early invest-versus-protect choice where cheap economy pays later but leaves you exposed now; making the economy unit cheap teaches the lesson.
- Make sure a cautious route can still win at lower reward, so greed stays a choice rather than a requirement.

**다른 장르에 옮기면:** In a cozy fishing game, the rarest fish bite after dusk as lantern oil runs low, so one more cast trades a rare catch against paddling home in the dark.

**함정**
- If one side is always correct (always greed or always safe), the choice disappears.
- Snowballing makes early bad luck unrecoverable.
- Constant time pressure makes players skip content.
- Hidden risk levels make disasters feel unfair rather than earned.

**잘 맞는 카테고리:** 로그라이트·런 기반, 로블록스, 전략·전술·디펜스, 협동·파티·소셜

**실제 게임 사례**
- **[Against the Storm (어게인스트 더 스톰)](../games/against-the-storm.md)**: Glades in the forest hide resources, ruins and events; dangerous and forbidden glades give bigger rewards but raise Hostility and spawn threats.
- **[Buckshot Roulette (벅샷 룰렛)](../games/buckshot-roulette.md)**: Double or Nothing mode - after beating the Dealer you can keep playing to double winnings indefinitely, losing everything on death.
- **[Darkest Dungeon (다키스트 던전)](../games/darkest-dungeon.md)**: Torch light meter (100 to 0) - lower light raises stress and enemy surprise but increases loot and crit; provisions bought before each expedition.
- **[Dead Rails (데드 레일즈)](../games/dead-rails.md)**: Train fuel burns constantly; leaving the train to loot risks it running dry or zombies boarding while you are away.
- **[Lethal Company (리썰 컴퍼니)](../games/lethal-company.md)**: Profit quota due every 3 days that rises each cycle; selling price and moon choice are the levers; failing means game over for the whole crew.
- **[Megabonk (메가봉크)](../games/megabonk.md)**: 3D procedurally generated maps scattered with chests, totems, shrines, shopkeepers, optional bosses and secrets; the player must also locate the boss within ten minutes.

**같이 쓰면 좋은 패턴:** [행동마다 다가오는 파멸](../patterns/advancing-doom-front.md), [들고 돌아와야 내 것](../patterns/extract-or-lose-it.md), [저축 이자](../patterns/interest-on-savings.md), [함께 지키는 연약한 기지](../patterns/shared-fragile-base.md), [경로 선택 지도](../patterns/route-choice-map.md)

> 패널 토론: Market merged risk tiers here; the torchlight risk dial and invest-vs-defend opening joined as the same greed-versus-safety trade.
