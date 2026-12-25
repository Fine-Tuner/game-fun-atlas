# 손으로 만지는 책상 UI (`tactile-desk-ui`)
**Tactile desk UI** — 시그니처 훅 · 재미: 감각, 도전 · 제작 비용: 보통  
패널 점수: 제작 4 · 심리 4 · 이식 4 · 시장 3 (5점 만점)
Documents, items and tools are physical objects on a limited desk or board that the player drags, overlaps, stacks and stamps instead of clicking through menus. Handling them is satisfying in itself, and a formal inspect mode (click two fields to flag a mismatch, as in Papers, Please) turns each check into a tiny detective win repeated dozens of times a day.

**왜 다른 게임에도 통하나:** Physical manipulation makes paperwork-style tasks satisfying in any investigation or management game.

**적용법**
- Represent each document or item as a draggable object with a visible size, and give the desk limited space so arranging matters.
- Let objects overlap and be placed side by side so comparison happens physically.
- Add a formal action to commit a judgement (an inspect mode that links two mismatched fields, a stamp, a slot to drop the item into).
- Give every pick-up, drop and stamp a crisp sound and a small motion.
- Add shortcuts for experienced players (auto-arrange, hotkeys) once the manual version has been learned.

**다른 장르에 옮기면:** In a fantasy RPG, the quest board is a physical cork board where the player pins, overlaps and stamps contracts, spotting forged guild seals by comparing them side by side.

**함정**
- Small screens and controllers struggle with crowded desks.
- Drag-heavy interfaces slow experienced players down.
- Physical clutter can hide information; keep key fields legible when overlapped.

**잘 맞는 카테고리:** 서사·미스터리·퍼즐, 전략·전술·디펜스

**실제 게임 사례**
- **[Backpack Battles (백팩 배틀)](../games/backpack-battles.md)**: Tactile objects you pick up and drag with Hearthstone-inspired visuals and sound; anime-influenced art.
- **[Papers, Please (페이퍼스, 플리즈)](../games/papers-please.md)**: Physical desk interface; drag documents, place side by side, enter inspect mode to click two matching fields and highlight a discrepancy, then interrogate.

**같이 쓰면 좋은 패턴:** [세계 안에 녹인 최소 UI](../patterns/diegetic-minimal-ui.md), [가방 배치가 곧 빌드](../patterns/spatial-inventory-as-build.md), [매일 하나씩 추가되는 규칙](../patterns/daily-rule-bulletin.md), [증거로 후보 지우기](../patterns/evidence-elimination.md), [손맛 나는 핵심 동작과 피드백](../patterns/juicy-core-verb.md)
