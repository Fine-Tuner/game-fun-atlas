# 함께 들어 나르기 (`co-carry-physics`)
**Co-carry physics** — 시그니처 훅 · 재미: 교류, 감각, 도전 · 제작 비용: 보통  
패널 점수: 제작 3 · 심리 4 · 이식 4 · 시장 4 (5점 만점)
Valuable objects are physics props too heavy or awkward for one player, so teammates must lift and steer them together, and every bump visibly costs money. The shared lift forces shouted coordination ("left, LEFT!") and turns mistakes into slapstick; the variant is fragile loot whose floating price tag ticks down on each collision.

**왜 다른 게임에도 통하나:** Shared physical tasks are the simplest way to force talk and create slapstick in co-op.

**적용법**
- Give each object a weight class, light items one person can carry, heavy items (a piano, a statue) that need 2-3 players to move at walking speed.
- Let each player's grab point add torque, so uneven lifting rotates the object and partners have to talk.
- Show the item's value as a floating tag and drop it by a visible amount with a crunch sound on every hard hit, so damage is instant and shared.
- Route the extraction path through awkward geometry (narrow doors, stairs, a tight turn) and add pressure such as a monster or timer that makes careful carrying a real trade-off.
- Pay out on delivery so the final value is a group score everyone saw being earned or lost.

**다른 장르에 옮기면:** In a cosy moving-day puzzle game, two roommates carry a wobbly glass aquarium down a spiral staircase while the fish's mood drops with every slosh.

**함정**
- Network desync that makes the object jitter feels unfair; the host must own the physics and smooth the clients.
- Items that break through no fault of the player (clipping, physics jank) were a top complaint about REPO.
- Without matchmaking or a solo option, players without a friend group cannot play (REPO launched without public lobbies).
- Variety runs out quickly if every level is the same carry; rotate item shapes and hazards.

**잘 맞는 카테고리:** 협동·파티·소셜, 로블록스

**실제 게임 사례**
- **[R.E.P.O. (레포)](../games/repo.md)**: All valuables are physics objects with a visible price tag that drops every time they collide with something; large items like pianos need several players lifting together with grab beams.

**같이 쓰면 좋은 패턴:** [거리 기반 음성 채팅](../patterns/proximity-voice-as-mechanic.md), [허우적대는 몸 개그](../patterns/clumsy-body-comedy.md), [목표물 분해해서 납품](../patterns/deliver-the-target.md), [목소리를 듣는 게임](../patterns/noise-attracts-threat.md), [함께 채우는 공동 목표](../patterns/pooled-co-op-goal.md)

> 패널 토론: Merged fragile loot with visible value decay here as the reviewers suggested.
