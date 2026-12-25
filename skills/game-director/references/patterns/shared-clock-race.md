# 1등이 재촉하는 공용 타이머 경주 (`shared-clock-race`)
**Shared clock race (winner accelerates timer)** — 시그니처 훅 · 재미: 교류, 도전 · 제작 비용: 낮음  
패널 점수: 제작 3 · 심리 3 · 이식 4 · 시장 3 (5점 만점)
Everyone plays the same course on one shared timer, and when someone finishes, the timer speeds up for everyone still playing. A solo challenge becomes a live race: you see rivals above you, and the speed-up adds a late-round panic spike.

**왜 다른 게임에도 통하나:** Turns solo challenges into social races with built-in late-round panic.

**적용법**
- Put all players on the same course at the same time with one visible round timer (e.g. 8 minutes).
- Show other players' progress live (their avatars on the course, a height or distance bar).
- When someone finishes, speed the clock up for everyone else (e.g. 2x, doubling again for each finisher).
- Reset the course and start a new round automatically, with no lobby in between.
- Reward finishing at all, not only first place, so newcomers still have a goal.

**다른 장르에 옮기면:** In a co-op cooking game, let the first kitchen on the server to finish its orders halve the remaining service time for every other team.

**함정**
- Experts end rounds too fast for newcomers to see the upper sections.
- Losing because of someone else's speed can feel unfair; keep the speed-up a pressure, not an instant end.
- Paid speed or jump gear lets players buy their way past the challenge.

**잘 맞는 카테고리:** 로블록스

**실제 게임 사례**
- **[Tower of Hell (타워 오브 헬)](../games/tower-of-hell.md)**: All players share one tower and one 8-minute timer; when someone wins, the timer multiplier doubles for everyone still climbing.

**같이 쓰면 좋은 패턴:** [손으로 만든 조각 무작위 조립](../patterns/random-section-assembly.md), [깨야 할 숫자 하나](../patterns/single-number-to-beat.md), [한 판 더 (게임 오버 훅)](../patterns/one-more-run.md), [한눈에 읽히는 장면](../patterns/instantly-readable-clip.md), [모두가 보는 공간의 지위 표시](../patterns/visible-status-in-shared-spaces.md)
