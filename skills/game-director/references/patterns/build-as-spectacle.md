# 내가 만든 것을 구경하는 재미 (`build-as-spectacle`)
**Your build as spectacle** — 장르 특화 · 재미: 감각, 표현 · 제작 비용: 높음  
패널 점수: 제작 3 · 심리 4 · 이식 3 · 시장 3 (5점 만점)
The thing the player built is presented as something to look at or walk through: thousands of items streaming along belts, or factories explored on foot at full scale. The bigger the throughput, the more mesmerising the view, and pride comes from seeing your numbers turned into architecture and motion (Satisfactory's first-person factories, shapez 2's belt flow).

**왜 다른 게임에도 통하나:** Any building or automation game can turn its economy into a reward by investing in how the running system looks, especially at large scale.

**적용법**
- Make every unit of production visible as an object moving through the system, not just a counter.
- Give the player a way to experience scale: walking inside, flying over, or zooming smoothly from one item to the whole map.
- Keep presentation clean and readable at large scale (consistent colours, layers, lighting) so busy systems stay beautiful.
- Add small satisfactions at the end of the line (items landing, a counter ticking, a launch) to cap the flow.
- Support photo or replay tools so players share their builds.

**다른 장르에 옮기면:** In a cozy bakery sim, the player can shrink down and ride the conveyor through their own oven line, watching every loaf they designed roll past.

**함정**
- Rendering thousands of items is expensive; plan level-of-detail early.
- Visual clutter at scale turns spectacle into noise.
- If the spectacle is the only reward, players with small builds feel left out.

**잘 맞는 카테고리:** 생존·샌드박스·자동화, 방치·증분·데스크톱, 코지·생활·직업 시뮬

**실제 게임 사례**
- **[Satisfactory (새티스팩토리)](../games/satisfactory.md)**: First-person perspective with full 3D construction (foundations, multi-floor factories, conveyor lifts) and personal traversal tools (jetpack, hypertubes, zipline).
- **[shapez 2 (셰이프즈 2)](../games/shapez-2.md)**: Watching thousands of shapes stream along belts across layers and to space platforms; clean, readable 3D presentation.

**같이 쓰면 좋은 패턴:** [바로 보이는 정리·변화의 쾌감](../patterns/satisfying-visible-cleanup.md), [손으로 하다 자동화로](../patterns/earned-automation.md), [공유할 수 있는 창작물](../patterns/shareable-creations.md), [점점 황당해지는 규모](../patterns/escalating-scale-reveal.md)

> 패널 토론: Added after retag review: Satisfactory's first-person scale and shapez 2's belt flow were untagged; watch-the-machine-run covers resolving a build once, not living with it.
