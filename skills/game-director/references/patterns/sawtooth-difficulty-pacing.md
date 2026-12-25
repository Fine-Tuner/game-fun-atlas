# 톱니형 난이도와 행운 배치 (`sawtooth-difficulty-pacing`)
**Sawtooth difficulty and scheduled luck** — 기본기 · 재미: 도전, 몰입·휴식 · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 2 · 시장 4 (5점 만점)
Difficulty rises in waves rather than a straight line, so a hard level is usually followed by an easier one and spikes are labelled in advance, giving a steady rhythm of tension and relief. Variants schedule luck beats inside a run (Archero's angel and healing chest) and generators that silently read recent play to tighten or loosen pacing (Block Blast's piece rules, Cult of the Lamb's mercy hearts).

**왜 다른 게임에도 통하나:** Tension needs release; sawtooth pacing sustains long campaigns in any level-based game.

**적용법**
- Plot target difficulty per level or room as a wave whose average rises slowly (for example a spike every 5-10 levels, each followed by 1-2 relief levels).
- Label spikes before the attempt (Hard, Super Hard) so failure feels expected and fair.
- Schedule luck or recovery beats right after or right before spikes (a healing chest before the boss, a bonus level after it).
- If the content is generated, bias the generator toward the target curve and toward rescue when the player is near failure.
- Use live data (win rate and attempts per level) to move levels back onto the intended wave.

**다른 장르에 옮기면:** In a narrative visual novel, tense investigation chapters alternate with a light slice-of-life chapter, and the hardest deduction scenes are flagged in the chapter list.

**함정**
- Predictable patterns get gamed (saving boosters for known hard levels), which is mostly fine.
- Relief levels that are too easy feel like filler.
- Ethics: Avoid tuning hard spikes purely to sell boosters or continues; that reads as predatory.
- Ethics: Bias hidden adjustment toward help, never toward engineered loss, never correlate it with spending, and disclose it if asked.

**잘 맞는 카테고리:** 모바일 RPG·방치형·수집형, 모바일 캐주얼·경쟁, 코지·생활·직업 시뮬

**실제 게임 사례**
- **[Archero (궁수의 전설)](../games/archero.md)**: Chapter structure of about 50 rooms with scripted luck moments — angel after normal rooms, healing chest before the boss, devil offer for taking no boss damage, a wheel if you were hit (about 5 skill moments and 4 luck moments per chapter).
- **[Block Blast! (블록 블라스트)](../games/block-blast.md)**: The piece generator is governed by rules that adjust pacing and difficulty according to recent actions and board state, tested with an in-house AI player and thousands of A/B experiments.
- **[Candy Crush Saga (캔디 크러쉬 사가)](../games/candy-crush-saga.md)**: A "complexity staircase" introduces blockers in order of difficulty; new levels mix one recent blocker with long-established ones, and a hard level is usually followed by an easier one.
- **[Cult of the Lamb (컬트 오브 더 램)](../games/cult-of-the-lamb.md)**: Run randomness is intentionally not tightly balanced; hidden help gives struggling players more hearts at low health.
- **[Plants vs. Zombies (식물 대 좀비)](../games/plants-vs-zombies.md)**: Each lane has a one-use lawnmower that clears it when a zombie reaches the end; flag waves are announced with a warning.
- **[Royal Match (로얄 매치)](../games/royal-match.md)**: Near-miss level tuning. Most failed levels end needing one or two more moves; levels are labelled Hard and Super Hard so the player knows a spike is coming. An end-of-round offer sells +5 moves for coins (about $2 for the first continue, then sharply rising).

**같이 쓰면 좋은 패턴:** [안전한 집과 위험한 바깥](../patterns/tension-calm-alternation.md), [단계형 난이도 사다리](../patterns/incremental-difficulty-ladder.md), [잃을 수 있는 연승 보너스](../patterns/streak-at-risk.md), [손으로 만든 조각 무작위 조립](../patterns/random-section-assembly.md)

> 패널 토론: All four reviewers merged labelled spikes here; invisible dynamic difficulty joined too, with the market warning about rescue tied to spending.
