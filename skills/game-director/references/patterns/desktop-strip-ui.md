# 바탕화면 띠 게임 (`desktop-strip-ui`)
**Desktop companion strip** — 시그니처 훅 · 재미: 몰입·휴식 · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 3 · 이식 4 · 시장 4 (5점 만점)
The game lives in a thin always-on-top strip on a screen edge, readable at a glance and progressing while the player works; it can even count ordinary keyboard and mouse activity as play. Variants are a peripheral farm bar (Rusty's Retirement) and ambient input counting (Bongo Cat).

**왜 다른 게임에도 통하나:** Captures hours of screen time in contexts where games normally cannot run.

**적용법**
- Design play as one row or column readable at about 60-100 px, with horizontal and vertical modes and zoom.
- Make progress mostly automatic and inputs rare, at most a check-in every few minutes.
- Grow along the strip (new biomes extend sideways) so long-term progress is visible at a glance.
- Optionally count global inputs as progress, recording counts only and never key content, and say so at first launch.
- Keep animation calm and offer a focus mode that dims or freezes motion.

**다른 장르에 옮기면:** In a language-learning app, a tiny town along the taskbar adds a building each time the player answers a one-tap vocabulary card between work tasks.

**함정**
- Busy animation in peripheral vision annoys people trying to work.
- Small laptop screens lack room for a strip (Rusty's Retirement reviews).
- With almost no decisions it reads as barely a game, and passive rewards attract bot farms (Bongo Cat).
- Ethics: global input hooks raise keylogging fears; state clearly that no keys are recorded.

**잘 맞는 카테고리:** 방치·증분·데스크톱

**실제 게임 사례**
- **[Bongo Cat (Steam) (봉고 캣)](../games/bongo-cat.md)**: Global key and click counting - the cat animates per input and the counter rises with zero dedicated play.
- **[Rusty's Retirement (러스티의 은퇴 생활)](../games/rustys-retirement.md)**: The game is a narrow horizontal bar at the bottom of the screen (or a vertical strip on the side), always visible over other apps, with zoom and a focus mode.

**같이 쓰면 좋은 패턴:** [자리 비운 사이 쌓이는 선물](../patterns/offline-progress-return-gift.md), [손으로 하다 자동화로](../patterns/earned-automation.md), [적은 조작, 큰 결과](../patterns/low-input-high-output.md), [모두가 보는 공간의 지위 표시](../patterns/visible-status-in-shared-spaces.md)

> 패널 토론: Merged ambient input as play here because they deliver the same mechanic and feeling.
