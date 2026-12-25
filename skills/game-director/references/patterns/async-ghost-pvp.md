# 비동기 대전과 습격 (`async-ghost-pvp`)
**Asynchronous PvP and raids** — 시그니처 훅 · 재미: 교류 · 제작 비용: 보통  
패널 점수: 제작 4 · 심리 4 · 이식 4 · 시장 4 (5점 만점)
Players fight recorded snapshots of other real players' builds taken at the same progress point, so PvP stays human and surprising without live matchmaking, time pressure or toxic contact. A lighter variant is the asynchronous raid (Monopoly Go), where you hit a friend's base while they are offline and they can take revenge later.

**왜 다른 게임에도 통하나:** PvP freshness without matchmaking cost, toxicity or time pressure; cheap for small teams.

**적용법**
- At each checkpoint (round, stage or trophy band), upload the player's build snapshot to a simple store keyed by that checkpoint.
- Match each fight against a stored snapshot from the same checkpoint and a similar record (same round and win count) so power levels are fair.
- Resolve the fight automatically from both builds; the defending player never needs to be online.
- Show the opponent's name and full build after the fight so losses teach and players can borrow ideas.
- Seed the pool with designer-made builds for launch and empty brackets, and replace them with real snapshots as they arrive.
- For the raid variant, cap what one attack can take and give the victim a shield and a revenge button.

**다른 장르에 옮기면:** In a tower-defense game, let players attack recorded copies of other players' mazes at the same level, so every map is human-designed without anyone waiting online.

**함정**
- No live adaptation: the meta can calcify around a few builds unless items are rebalanced regularly.
- Bot-filled brackets or artificial-looking opponents make players suspect they are not facing real people.
- Snapshots from before a balance patch create unfair fights; version or wipe the pool on each patch.
- Raids without caps or protection feel like theft and drive away younger and casual players.

**잘 맞는 카테고리:** 전략·전술·디펜스, 모바일 캐주얼·경쟁

**실제 게임 사례**
- **[Backpack Battles (백팩 배틀)](../games/backpack-battles.md)**: Asynchronous PvP - you fight recorded builds of real players at the same round, so you plan at your own pace and never interact directly.
- **[MONOPOLY GO! (모노폴리 고)](../games/monopoly-go.md)**: Railroad spaces send the player to friends' or strangers' cities to shut down landmarks or play a bank heist tile-reveal (match three of coins, bills or rings); a shield system blocks attacks.

**같이 쓰면 좋은 패턴:** [웨이브 사이 상점](../patterns/shop-between-waves.md), [가방 배치가 곧 빌드](../patterns/spatial-inventory-as-build.md), [콤보가 한 단계씩 터지는 연출](../patterns/watch-the-machine-run.md), [훔쳐 갈 수 있는 수입원](../patterns/stealable-income-engine.md)
