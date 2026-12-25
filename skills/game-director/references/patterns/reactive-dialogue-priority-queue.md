# 상황에 반응하는 대사와 표정 (`reactive-dialogue-priority-queue`)
**Reactive commentary** — 기본기 · 재미: 서사, 감각, 판타지 · 제작 비용: 보통  
패널 점수: 제작 3 · 심리 4 · 이식 4 · 시장 3 (5점 만점)
A system picks the most relevant pre-written line or facial reaction from the current game state, so narrators, companions and mascots seem to notice exactly what the player just did. A failure gets encouragement or a tease, a big hit gets rare praise, a near-loss gets panic, and the player feels seen; variants are the voiced narrator (Darkest Dungeon, Getting Over It) and the wordless reacting face above the board (Royal Match).

**왜 다른 게임에도 통하나:** Being noticed by the game is a universal motivator; the technique works with text-only budgets too.

**적용법**
- Track a small set of state flags (cause of last death, boss reached, weapon used, moves left, story progress, relationship levels).
- Write lines or expressions tagged with required conditions, a priority and a seen-once flag; start with about 30 lines covering the 5 most common events.
- At each trigger (returning to the hub, a big fall, a crit, few moves left), play the highest-priority unseen line whose conditions match, falling back to generic lines so the character is never silent.
- Keep praise scarce and failure lines warm with a slight wink, so reactions feel earned and losses become entertaining rather than insulting.
- Time speech for moments when the player is not concentrating (after solving, between rooms), and put a reacting face near the resource the player watches.

**다른 장르에 옮기면:** In a cosy city builder, the town's old mayor comments on your latest road ("A roundabout? In my day we just honked"), choosing lines from what you built in the last minute.

**함정**
- Over-specific conditions mean most written content is never seen; check coverage in playtests.
- Lines meant as comfort can read as mocking after a painful loss (some Getting Over It players felt this).
- Repeated lines quickly break the illusion; rotate and retire them.
- Talking while the player is thinking is ignored or annoying (a lesson Valve drew for Portal 2).

**잘 맞는 카테고리:** 로그라이트·런 기반, 서사·미스터리·퍼즐, 액션·메트로배니아·플랫포머, 전략·전술·디펜스, 모바일 캐주얼·경쟁, 방치·증분·데스크톱

**실제 게임 사례**
- **[Candy Crush Saga (캔디 크러쉬 사가)](../games/candy-crush-saga.md)**: Exaggerated feedback on cascades, a deep male voice calling out "Sweet!", "Tasty!", "Divine!", and screen-filling special-candy combinations.
- **[Darkest Dungeon (다키스트 던전)](../games/darkest-dungeon.md)**: A sardonic Narrator (Wayne June) comments on crits, deaths and victories; he gets excited only for big hits and mass kills.
- **[Disco Elysium (디스코 엘리시움)](../games/disco-elysium.md)**: Kim Kitsuragi, a calm partner who reacts to everything you do, keeps a notebook and quietly judges or supports you.
- **[Getting Over It with Bennett Foddy (항아리 게임)](../games/getting-over-it.md)**: Foddy narrates the climb himself - about game design, disposable culture and the game's inspiration (Jazzuo's Sexy Hiking) - and plays quotes on failure and perseverance after big falls. He rewrote a more sarcastic first draft to be mostly encouraging with a slight wink of goading.
- **[Hades II (하데스 2)](../games/hades-ii.md)**: As in Hades, every return to the Crossroads triggers reactive voiced dialogue keyed to the last run; relationships with Hecate, Odysseus, gods and enemies progress through gifts and conversations.
- **[Hades (하데스)](../games/hades.md)**: On every death the player returns to the hub, where characters deliver new lines selected by priority and conditions (cause of death, boss reached, weapon used, story flags). About ten hours of voiced dialogue across many event chains; Nectar and Ambrosia gifts unlock relationship scenes.

**같이 쓰면 좋은 패턴:** [죽음이 이야기를 진행시킨다](../patterns/death-advances-story.md), [실패도 콘텐츠](../patterns/failure-is-content.md), [말을 거는 시스템](../patterns/skills-as-inner-voices.md), [AI 이야기꾼 감독](../patterns/ai-storyteller-director.md)

> 패널 토론: Merged narrator reacts to play, reactive mascot face here because they deliver the same mechanic and feeling.
