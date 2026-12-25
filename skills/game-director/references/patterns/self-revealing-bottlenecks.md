# 스스로 드러나는 병목 (`self-revealing-bottlenecks`)
**Self-revealing bottlenecks** — 장르 특화 · 재미: 도전 · 제작 비용: 보통  
패널 점수: 제작 3 · 심리 5 · 이식 3 · 시장 3 (5점 만점)
Production systems with hard throughput limits visibly back up, so fixing one bottleneck reveals the next and the player always knows the next problem. It is a one-more-fix engine with the engineer's satisfaction of understanding a system you built.

**왜 다른 게임에도 통하나:** A perpetual and self-generating goal stream is valuable in any management game.

**적용법**
- Make flows visible: items on belts, queues, idle or starved machines.
- Use fixed recipe ratios and hard caps per connection (e.g. belts at 15/30/45 items per second) so scale forces redesign.
- Provide a stats panel with per-minute rates for diagnosis.
- Gate new machines behind milestones so each tier brings a new kind of bottleneck, not just more of the same.

**다른 장르에 옮기면:** In a restaurant sim, every dish passes through visible kitchen stations whose queues pile up, so adding a menu item shows which station to upgrade next.

**함정**
- Opaque numbers turn puzzles into spreadsheet work.
- Endless bottleneck chasing feels like work without milestones.
- Late-game chains grow long and repetitive (Satisfactory and Factorio scaling criticism).

**잘 맞는 카테고리:** 생존·샌드박스·자동화

**실제 게임 사례**
- **[Factorio (팩토리오)](../games/factorio.md)**: Every product requires a chain of intermediate products with fixed recipe ratios and crafting times; belts have hard throughput caps (15/30/45 items per second), so growth exposes bottlenecks that must be diagnosed and redesigned.
- **[Satisfactory (새티스팩토리)](../games/satisfactory.md)**: Production chains with per-minute rates, overclocking with power shards, and fluids/power networks; milestones gate new machines.

**같이 쓰면 좋은 패턴:** [쉬운 겉, 깊은 최적화](../patterns/easy-surface-deep-optimisation.md), [공유할 수 있는 창작물](../patterns/shareable-creations.md), [성장이 위협을 부른다](../patterns/growth-generates-threat.md), [콤보가 한 단계씩 터지는 연출](../patterns/watch-the-machine-run.md)
