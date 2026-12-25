# 들고 돌아와야 내 것 (`extract-or-lose-it`)
**Extract or lose it** — 시그니처 훅 · 재미: 도전 · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 5 · 이식 4 · 시장 4 (5점 만점)
Loot only becomes yours when you carry it back to safety; staying longer finds more but risks everything you hold. Variants include the co-op extraction run with a hard departure time (Lethal Company), banking at a level exit (Dead Cells), the corpse run where dropped currency can be reclaimed once (Hollow Knight) and cash-out-or-double (Buckshot Roulette).

**왜 다른 게임에도 통하나:** Push-your-luck with a physical cash-out works in any loot game and creates group debates.

**적용법**
- Separate carried value from banked value and show both on screen.
- Make carried loot vulnerable (lost on death or group wipe) but never permanent progress such as map, abilities or unlocks.
- Make the trip back the scariest part: heavy items slow you, take both hands or make noise.
- Add a hard push to leave (the ship departs at midnight, oxygen runs out) so the bank-or-continue choice comes up at least twice per run.
- For single-player, drop the currency where the player died and let them reclaim it once; dying again on the way deletes it.
- Scale the loss to the audience: partial loss (e.g. 50%) for casual or young players, full loss for hardcore ones.

**다른 장르에 옮기면:** In a city-builder, send caravans to distant markets whose profit counts only when they return, with raiders growing bolder the longer they stay.

**함정**
- Without real loss on failure there is no tension.
- Losses that are too large, or caused by physics bugs rather than player error, cause rage quits.
- Long run-backs to recover dropped currency become tedious (a Hollow Knight criticism).
- Extraction built on stealing from other players frustrates younger audiences.

**잘 맞는 카테고리:** 로그라이트·런 기반, 협동·파티·소셜, 로블록스, 액션·메트로배니아·플랫포머

**실제 게임 사례**
- **[Dead Cells (데드 셀)](../games/dead-cells.md)**: Cells dropped by enemies can only be banked at the end of a biome; dying first loses them. Blueprints must also be carried out of the level.
- **[Hollow Knight (할로우 나이트)](../games/hollow-knight.md)**: On death you lose all Geo and a Shade of yourself appears where you died; beating it returns the Geo. Dying again before reclaiming it deletes that Geo forever.
- **[Lethal Company (리썰 컴퍼니)](../games/lethal-company.md)**: Ship autopilot leaves at midnight; heavy two-handed scrap blocks ladders and slows you; scrap is lost if the whole crew dies.
- **[R.E.P.O. (레포)](../games/repo.md)**: Extraction quotas per point; taking more valuables pays more but raises risk of losing them or meeting monsters.
- **[Steal An Egg (스틸 언 에그)](../games/steal-an-egg.md)**: Each steal is a short chase; the biome monster pursues you and sends you back with nothing if it catches you; speed gates which biomes you can enter (Forest needs none, Cosmic needs 700 million).

**같이 쓰면 좋은 패턴:** [짧은 마감의 오르는 할당량](../patterns/rising-quota-pressure.md), [욕심과 안전 사이](../patterns/greed-vs-tempo.md), [목소리를 듣는 게임](../patterns/noise-attracts-threat.md), [함께 들어 나르기](../patterns/co-carry-physics.md), [잃을 수 있는 위치 진행](../patterns/losable-physical-progress.md)

> 패널 토론: Merged corpse-run recovery here because they deliver the same mechanic and feeling.
