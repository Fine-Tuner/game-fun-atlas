# AI 이야기꾼 감독 (`ai-storyteller-director`)
**AI storyteller director** — 시그니처 훅 · 재미: 서사 · 제작 비용: 보통  
패널 점수: 제작 3 · 심리 4 · 이식 5 · 시장 4 (5점 만점)
An invisible director picks which incidents happen and when, pacing them into dramatic arcs of build-up, crisis and recovery instead of a flat difficulty curve. Because incidents chain through interlocking systems, a collapse plays out as a retellable sequence of small, legible disasters, so losing feels like a story rather than a fail screen.

**왜 다른 게임에도 통하나:** Pacing for drama rather than difficulty improves any systemic game.

**적용법**
- Track two inputs every tick, player strength (wealth, crew, defences) and time since the last major event.
- Pick incidents from a weighted deck scaled to strength, and enforce a recovery window after each crisis (for example 1-3 in-game days with no major threat).
- Build incidents to chain through shared systems (a fire disables the medbay, the injured doctor cannot treat the plague) so one hit becomes a sequence with visible causes.
- Telegraph each escalation a beat ahead (a warning, a scouting party, a weather forecast) so players can react before the crisis lands.
- Offer 2-3 named director personalities (steady build, long breaks, pure random) so players choose their tone and blame the storyteller, not the code.

**다른 장르에 옮기면:** In a restaurant management sim, a director paces rushes, health inspections and staff walkouts into arcs, with a calm prep phase after each dinner crisis.

**함정**
- A wipe after many hours feels unfair when the director ignores how well the player is doing; scale with strength and leave a way to recover.
- Pure random spikes read as cheating; even a chaotic director needs telegraphs.
- Players who want pure building will resent forced drama; offer a low-threat director.
- Cascades that cannot be read (no log, no visible cause) produce confusion instead of stories.

**잘 맞는 카테고리:** 생존·샌드박스·자동화, 전략·전술·디펜스

**실제 게임 사례**
- **[FTL: Faster Than Light (FTL)](../games/ftl-faster-than-light.md)**: Cascading ship damage - hits cause fires that spread, hull breaches that vent oxygen, injured crew, disabled systems; boarders move room to room.
- **[RimWorld (림월드)](../games/rimworld.md)**: Systems overlap and chain - a raid injures the doctor, an infection spreads, a colonist breaks and sets fire to the freezer, starving everyone in winter.

**같이 쓰면 좋은 패턴:** [안전한 집과 위험한 바깥](../patterns/tension-calm-alternation.md), [실패도 콘텐츠](../patterns/failure-is-content.md), [성장이 위협을 부른다](../patterns/growth-generates-threat.md), [적 의도 공개](../patterns/telegraphed-intent.md), [마음이 흔들리는 유닛](../patterns/mood-ledger-thoughts.md)

> 패널 토론: Merged failure as story here because they deliver the same mechanic and feeling.
