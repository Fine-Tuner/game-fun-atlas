# 기한이 있는 약속 (`deadline-promises`)
**Promises with deadlines** — 장르 특화 · 재미: 도전, 서사 · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 4 · 시장 3 (5점 만점)
The people you manage make demands that the player can accept as promises with a deadline (build shelters in two days). Keeping a promise raises morale; breaking it costs more than ignoring the demand would have. Abstract morale becomes concrete short-term goals that create small tension-release arcs inside a long scenario (Frostpunk's promises).

**왜 다른 게임에도 통하나:** Any management or survival game with a mood or satisfaction stat can turn it into chosen commitments the player must schedule.

**적용법**
- Generate demands from the current state (cold, hunger, injuries) so they feel earned.
- Let the player accept or refuse each demand as a promise with a visible countdown.
- Reward keeping it with a clear morale gain and punish breaking it harder than refusing.
- Allow only a few open promises at once, so choosing which fire to fight is the decision.

**다른 장르에 옮기면:** In a restaurant sim, regulars ask the chef to add their favourite dish by Friday; promise it and they bring friends, break it and they post a bad review.

**함정**
- Demands that arrive too often turn into chores.
- If accepting is always correct, there is no choice; make deadlines tight.
- Punishment for refusing makes the system feel like a trap.

**잘 맞는 카테고리:** 전략·전술·디펜스, 생존·샌드박스·자동화, 코지·생활·직업 시뮬

**실제 게임 사례**
- **[Frostpunk (프로스트펑크)](../games/frostpunk.md)**: Citizen demands arrive as promises with deadlines (e.g. build shelters in 2 days); keeping them raises hope, breaking them costs discontent.

**같이 쓰면 좋은 패턴:** [짧은 마감의 오르는 할당량](../patterns/rising-quota-pressure.md), [마음이 흔들리는 유닛](../patterns/mood-ledger-thoughts.md), [도덕적 대가가 있는 법과 선택](../patterns/irreversible-moral-tradeoffs.md), [안전한 집과 위험한 바깥](../patterns/tension-calm-alternation.md)

> 패널 토론: Added after retag review: Frostpunk's promises were untagged; chosen deadline commitments differ from rising-quota-pressure's imposed quota.
