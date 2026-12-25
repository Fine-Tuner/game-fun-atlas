# 손으로 만든 조각 무작위 조립 (`random-section-assembly`)
**Random section assembly** — 기본기 · 재미: 발견, 감각, 도전 · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 3 · 시장 3 (5점 만점)
Each level is stitched from a pool of hand-made chunks drawn at random, giving replay variety without true procedural generation, and hand-crafted set pieces (chases, escapes, boss rooms) sit at fixed beats as the run's peaks. Variants are pure section shuffles (Tower of Hell's 8 of about 330 sections) and procedural runs punctuated by scripted climaxes (Doors' Seek chase, Ori's escape sequences).

**왜 다른 게임에도 통하나:** Replayability without procedural generation tech.

**적용법**
- Define a chunk size and standard connectors (matching entry and exit heights, door positions).
- Build a pool larger than one run needs (for example 20-30 chunks for a run that draws 8) and tag each with difficulty and required abilities.
- Assemble runs with simple rules (difficulty rises along the run, no two hard chunks in a row, only abilities taught so far).
- Place 1-3 hand-crafted set pieces at fixed beats (for example rooms 50 and 100) as the memorable peaks.
- Grow the pool over time, including reviewed community chunks, so regulars keep meeting new sections.

**다른 장르에 옮기면:** In a detective game, each case is assembled from hand-written suspect, location and clue cards, with a fixed confrontation scene at the end.

**함정**
- Bad combinations create difficulty spikes or unwinnable layouts; tag chunks and test pairings.
- Set pieces with no checkpoints become frustrating spikes (reviewers flagged Ori's escapes for this).
- Community chunks vary in quality; review before adding.
- Too small a pool and players memorise everything within a week.

**잘 맞는 카테고리:** 로그라이트·런 기반, 로블록스, 액션·메트로배니아·플랫포머

**실제 게임 사례**
- **[Dead Cells (데드 셀)](../games/dead-cells.md)**: Level generation is about 50/50 random and hand-curated, stitching hand-designed room chunks; enemy placement was reworked to avoid unwinnable combinations. Boss Cells (0-5) add stacking difficulty and new content.
- **[Dead Rails (데드 레일즈)](../games/dead-rails.md)**: Procedural landmarks along the line (towns, forts, a castle, a lab) with unique loot and bosses.
- **[DOORS (도어즈)](../games/doors.md)**: Scripted chase set pieces (Seek runs through hallways with obstacles; Figure in the Library and Electrical Room) between procedural rooms.
- **[Fall Guys (폴 가이즈)](../games/fall-guys.md)**: Each show draws rounds at random from several types (Course, Survival, Points, Team, Logic, Final), so no two shows are the same and rounds vary in skill demand.
- **[Tower of Hell (타워 오브 헬)](../games/tower-of-hell.md)**: Each round assembles 8 sections at random from a pool of about 330 active (474 ever made, many by community builders).

**같이 쓰면 좋은 패턴:** [안전한 집과 위험한 바깥](../patterns/tension-calm-alternation.md), [즉시 재시작](../patterns/instant-restart.md), [한눈에 읽히는 장면](../patterns/instantly-readable-clip.md), [톱니형 난이도와 행운 배치](../patterns/sawtooth-difficulty-pacing.md)

> 패널 토론: Merged escape sequence climax, scripted peaks in procedural runs here because they deliver the same mechanic and feeling.
