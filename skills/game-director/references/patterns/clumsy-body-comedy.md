# 허우적대는 몸 개그 (`clumsy-body-comedy`)
**Clumsy body comedy** — 시그니처 훅 · 재미: 감각, 교류 · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 3 · 시장 5 (5점 만점)
Bodies are deliberately wobbly (ragdolls, floppy limbs, momentum you cannot fully control), so failure turns into slapstick instead of humiliation and the skill gap between players narrows. Variants keep lo-fi jank such as clipping and odd poses as a feature, or design a "friendslop" hangout where the game supplies funny situations and the friend group supplies the comedy.

**왜 다른 게임에도 통하나:** Slapstick failure keeps group play light-hearted in any physical game.

**적용법**
- Put core movement on physics (ragdoll on hits and falls, dive and grab actions) and accept some imprecision as the cost.
- Make falling look and sound funny (flailing limbs, silly sounds, pile-ups) rather than punishing.
- Keep the cost of a fall low with instant restarts or quick revives so laughter beats frustration.
- Prototype by asking whether a situation would be funny with friends watching, and cut ones that are only hard.
- Playtest with groups, note the glitches they love sharing (odd poses, launched bodies) and keep those as features.

**다른 장르에 옮기면:** In a cooking game, chefs with floppy arms must carry wobbling plates through a crowded kitchen, so dropped dishes become the highlight reel.

**함정**
- Imprecise controls frustrate competitive players; keep ranked or precision modes out of the wobbly core.
- Comedy wears off when a fall costs real progress.
- Jank that breaks objectives or saves is a bug, not charm.
- Without friends the hangout design can feel empty; solo players need a reason to play too.

**잘 맞는 카테고리:** 협동·파티·소셜, 서사·미스터리·퍼즐, 로그라이트·런 기반, 생존·샌드박스·자동화, 로블록스

**실제 게임 사례**
- **[Fall Guys (폴 가이즈)](../games/fall-guys.md)**: Wobbly ragdoll physics, dives and grabs; falling over is intentional because the team believed falling is funny.
- **[Lethal Company (리썰 컴퍼니)](../games/lethal-company.md)**: Lo-fi, grainy visuals with minimal UI that appears only when needed (e.g. climb prompt at the ladder), strong sound design and ragdoll deaths.
- **[Outer Wilds (아우터 와일즈)](../games/outer-wilds.md)**: Newtonian ship flight with momentum, gravity wells, a fragile ship and a match-velocity autopilot; landings are hard and crashes are funny.
- **[PEAK (피크)](../games/peak.md)**: Floppy, physics-based bodies and limbs, proximity voice, and comedic items (e.g. the talking Bing Bong toy, mystery foods with random effects).
- **[R.E.P.O. (레포)](../games/repo.md)**: Physics also applies to players and monsters - bodies ragdoll, monsters can be hit with objects, and dead players leave a head that teammates can carry back to revive them.

**같이 쓰면 좋은 패턴:** [함께 들어 나르기](../patterns/co-carry-physics.md), [즉시 재시작](../patterns/instant-restart.md), [거리 기반 음성 채팅](../patterns/proximity-voice-as-mechanic.md), [한눈에 읽히는 장면](../patterns/instantly-readable-clip.md), [실패도 콘텐츠](../patterns/failure-is-content.md)

> 패널 토론: Merged lo-fi and jank as a feature, friends are the content (friendslop) here because they deliver the same mechanic and feeling.
