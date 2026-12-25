# 2~3분 압축 매치 (`compressed-match-arc`)
**Compressed match arc** — 장르 특화 · 재미: 도전, 감각, 교류 · 제작 비용: 낮음  
패널 점수: 제작 3 · 심리 4 · 이식 2 · 시장 5 (5점 만점)
A competitive match is compressed into a few minutes, with action in the first seconds, a visible timer, an escalating final phase and an instant rematch, so every match has a guaranteed climax and losing is cheap. Variants: the timed arena match with double resources and sudden death (Clash Royale, Brawl Stars), a show of short random rounds with mass elimination (Fall Guys), and first-to-5 duels with quick revenge (Rivals).

**왜 다른 게임에도 통하나:** Fits mobile sessions and guarantees a climax in every match.

**적용법**
- Cut every setup phase: players should be acting within about 5 seconds of spawning (no shop, farming or laning).
- Fix the length (e.g. 3:00) and show the timer, split into an opening and a final phase (the last 60 seconds).
- In the final phase change one rule that raises the stakes: double resource generation, a shrinking zone, or sudden-death overtime.
- Add a decisive instant-win condition (destroy the king tower, first to 5 rounds) so comebacks stay possible until the last second.
- Put the rematch or next-match button on the result screen with no loading, and keep the cost of a loss small.
- Get depth from pre-match choices (deck, character, loadout) rather than from match length.

**다른 장르에 옮기면:** In a co-op cooking game, a 3-minute rush-hour round whose last minute doubles the order rate gives a party mode with a guaranteed frantic finish.

**함정**
- Very short matches limit strategic depth unless paired with deck or loadout choices.
- Players who fall behind early may feel there is no time to recover.
- Stat-based progression (card levels) is felt more sharply in short matches and reads as pay-to-win.
- A small pool of round types becomes repetitive fast (a common Fall Guys complaint).

**잘 맞는 카테고리:** 모바일 캐주얼·경쟁, 협동·파티·소셜, 로블록스

**실제 게임 사례**
- **[Brawl Stars (브롤스타즈)](../games/brawl-stars.md)**: Combat begins within about five seconds of spawn with no shop, farming or laning phase; average match length about two minutes.
- **[Clash Royale (클래시 로얄)](../games/clash-royale.md)**: Three-minute matches with a visible timer, double elixir in the final minute and sudden-death overtime; destroying the king tower ends the match instantly.
- **[Fall Guys (폴 가이즈)](../games/fall-guys.md)**: Mass elimination with a cut-off count per round and team rounds (e.g. Wall Guys, team games) that create brief cooperation among strangers.
- **[RIVALS (라이벌즈)](../games/rivals.md)**: First-to-5 rounds, slower-than-usual Roblox shooter pacing that emphasizes aim, positioning and movement; ranked tiers Bronze to Archnemesis gated at level 50 with verification; two loadout swaps per duel.

**같이 쓰면 좋은 패턴:** [같은 속도로 차는 자원](../patterns/shared-resource-clock.md), [줄다리기식 체력](../patterns/tug-of-war-health.md), [한 판 더 (게임 오버 훅)](../patterns/one-more-run.md), [규칙은 그대로, 내용은 순환](../patterns/rotating-setting-same-rules.md)

> 패널 토론: Transfer scored it 2 against market's 5; kept as situational because it is strong in the genres it fits, even if narrow; merged random round elimination show, quick duels with instant rematch here because they deliver the same mechanic and feeling.
