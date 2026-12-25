# 동료 구조가 핵심 (`rescue-is-a-mechanic`)
**Rescue is a mechanic** — 장르 특화 · 재미: 교류, 감각 · 제작 비용: 낮음  
패널 점수: 제작 3 · 심리 4 · 이식 4 · 시장 4 (5점 만점)
Core traversal or survival depends on teammates physically helping each other (grab a falling hand, boost, revive), so altruism is mechanically necessary and last-second saves become the peak co-op moment. Variant: when a key role falls, anyone can pick up their dropped item and become the hero (Murder Mystery 2's sheriff gun).

**왜 다른 게임에도 통하나:** Last-second saves are among the strongest co-op emotions and cost little to implement.

**적용법**
- Add 1-3 helping verbs that only work on another player (grab a hand, boost, share a consumable, revive).
- Create failure states (exhausted, downed, ghost) that only a teammate can reverse within a short window (about 10-30 s) or at a checkpoint.
- Reuse a core skill for the rescue (parry the partner's ghost, carry their head back) so saving feels like play, not a menu.
- Make running ahead risky (a threat appears when one player strays far) so waiting and helping is optimal.
- When a key role falls, drop its key item visibly so any survivor can grab it and take over.
- Keep the fallen engaged (spectating, ghost actions, being carried) and bring them back after the fight at low health.

**다른 장르에 옮기면:** In a co-op cooking game, a cook who slips on a spill is stuck until a teammate helps them up, and whoever grabs the fallen head chef's knife takes over the signature dish.

**함정**
- Solo play becomes miserable; scale requirements or provide alternatives.
- Repeated rescues of the same player can create resentment.
- Long downed or ghost time is boring for the person waiting.
- Griefers can refuse to revive or grab the hero item and hide.

**잘 맞는 카테고리:** 로그라이트·런 기반, 협동·파티·소셜, 생존·샌드박스·자동화, 액션·메트로배니아·플랫포머, 로블록스

**실제 게임 사례**
- **[Cuphead (컵헤드)](../games/cuphead.md)**: Two-player local co-op (Cuphead and Mugman), where a downed partner can be revived by parrying their ghost.
- **[Don't Starve Together (돈 스타브 투게더)](../games/dont-starve-together.md)**: Co-op for up to 6 with character roles (Wickerbottom crafts books, Wigfrid fights, Warly cooks), ghost players who must be revived, and shared base resources.
- **[Forsaken (포세이큰)](../games/forsaken.md)**: Being the killer is a rare, high-agency turn; survivors coordinate rescues and stuns.
- **[PEAK (피크)](../games/peak.md)**: Players can grab a falling friend's hand, boost each other, share consumables and revive unconscious teammates with items or at end-of-level altars; a monster (the Scoutmaster) appears if a player strays about 200 m above the group.
- **[R.E.P.O. (레포)](../games/repo.md)**: Physics also applies to players and monsters - bodies ragdoll, monsters can be hit with objects, and dead players leave a head that teammates can carry back to revive them.

**같이 쓰면 좋은 패턴:** [함께 들어 나르기](../patterns/co-carry-physics.md), [거리 기반 음성 채팅](../patterns/proximity-voice-as-mechanic.md), [친구끼리 나누는 역할](../patterns/friend-squad-roles.md), [함께 지키는 연약한 기지](../patterns/shared-fragile-base.md), [1대 다수 비대칭](../patterns/asymmetric-1-vs-many.md)

> 패널 토론: Merged hero hand-off here because they deliver the same mechanic and feeling.
