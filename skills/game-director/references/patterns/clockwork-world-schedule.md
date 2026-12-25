# 시계처럼 도는 세계 (`clockwork-world-schedule`)
**Clockwork world schedule** — 시그니처 훅 · 재미: 발견 · 제작 비용: 높음  
패널 점수: 제작 1 · 심리 4 · 이식 5 · 시장 2 (5점 만점)
The world runs on a fixed, repeating timetable that ignores the player, so learning when and where things happen becomes the puzzle. The place feels indifferent and real rather than staged, and watching a known event from a new vantage point turns repetition into discovery. Outer Wilds' 22-minute loop, where planets crumble and sand flows whether you watch or not, is the reference.

**왜 다른 게임에도 통하나:** Predictability creates mastery and makes repetition feel like investigation rather than grind.

**적용법**
- Pick a loop length players can repeat without fatigue (about 5 minutes for a jam game, about 20 for a full game) and reset everything at its end.
- Author a timeline of 4-6 deterministic events at fixed times, each of which changes access or reveals information (a passage opens, a building collapses, an NPC says one line only then).
- Make major events visible or audible from far away so players notice them and plan to be there next loop.
- Gate some places or clues to specific windows, so the solution is "be at X at minute N" rather than a key item.
- Give the player a readable clock (music cue, sun position, in-world timer) and a way to skip waiting (sleep until, end the loop early).
- Log discovered events by place and time, so the timetable itself becomes the player's notebook.

**다른 장르에 옮기면:** In a heist game, guards, deliveries and the vault's time lock follow the same 10-minute schedule every attempt, so the plan is built from observed times rather than gadgets.

**함정**
- Waiting for an event is boring without a skip.
- Physics-driven events carry heavy authoring and testing cost.
- Players who need an assigned objective feel lost in an indifferent world.
- Dying to timing frustrates players who came to read and think, and the whole structure is spoiler-fragile with little replay value.

**잘 맞는 카테고리:** 서사·미스터리·퍼즐

**실제 게임 사례**
- **[Animal Crossing: New Horizons (모여봐요 동물의 숲)](../games/animal-crossing-new-horizons.md)**: The museum and Critterpedia track about 80 fish, 80 bugs, 40 sea creatures, fossils and art; species appear only in certain months and hours by hemisphere, and Blathers comments on each donation.
- **[Outer Wilds (아우터 와일즈)](../games/outer-wilds.md)**: The world runs on its own physics clock every loop (Ash Twin sand flows, Brittle Hollow crumbles into a black hole, Giant's Deep islands get flung by cyclones) whether the player is there or not.

**같이 쓰면 좋은 패턴:** [아는 것이 유일한 진행](../patterns/knowledge-as-progression.md), [이상한 점이 호기심을 끈다](../patterns/anomaly-as-hook.md), [사물과 장소에 담긴 이야기](../patterns/environmental-lore-fragments.md), [즉시 재시작](../patterns/instant-restart.md)

> 패널 토론: Producer (1) and market (2) priced the Outer Wilds scale; kept as a signature hook because a 5-minute loop with four scheduled NPCs is jam-sized and nothing else covers deterministic world timing.
