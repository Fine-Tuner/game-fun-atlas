# 콤보가 한 단계씩 터지는 연출 (`watch-the-machine-run`)
**Watch the machine run** — 시그니처 훅 · 재미: 감각, 표현, 도전 · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 4 · 시장 4 (5점 만점)
After the player commits a build, the result resolves step by step: each contributor visibly adds its value with rising audio, and the outcome is not previewed, so the payoff is watched rather than read. Variants are a single scoring hand (Balatro), an autobattle of a prepared lineup (Backpack Battles) and a long build-up resolved as a commentated event (Umamusume races).

**왜 다른 게임에도 통하나:** Any system where the player builds an engine benefits from making the engine's operation visible and dramatic.

**적용법**
- Front-load decisions: build, place or pick everything before resolution starts.
- Resolve contributors in a deterministic order (cards, then modifiers by slot) so players can debug their build.
- Animate each addition with a pop, rising pitch and colour code by type, and escalate effects (fire, shake) at thresholds.
- Show enough to estimate the result but never the calculated total.
- Accelerate the ticks as they go and cap one resolution at about 2 s, with a skip or fast-forward.

**다른 장르에 옮기면:** In a cooking game, the player assembles a dish and then watches the judges taste each ingredient in order, the score ticking up with every flavour combo.

**함정**
- Long animations slow experts down; offer fast-forward.
- Without readable colour coding the sequence becomes noise.
- Hidden previews frustrate optimisers, who resort to spreadsheets (Balatro).
- If players cannot see why a build failed, watching loses its debugging value.

**잘 맞는 카테고리:** 로그라이트·런 기반, 방치·증분·데스크톱, 전략·전술·디펜스, 모바일 RPG·방치형·수집형

**실제 게임 사례**
- **[AFK Journey (AFK: 새로운 여정)](../games/afk-journey.md)**: Pre-battle placement on the field with faction and class synergies; auto-resolved combat (streamlined auto-chess).
- **[Backpack Battles (백팩 배틀)](../games/backpack-battles.md)**: Auto-combat resolves item cooldowns, stamina (weapons cost stamina per hit; too many weapons drain it) and status effects like poison, regeneration and luck.
- **[Balatro (발라트로)](../games/balatro.md)**: Scoring is resolved as a visible, sequential animation. Each card pops blue chip values, each Joker triggers in slot order with red +Mult or xMult, the counter ticks up with escalating pitch, and big totals set the score display on fire. The score is not previewed before you commit the hand.
- **[Umamusume: Pretty Derby (우마무스메 프리티 더비)](../games/umamusume-pretty-derby.md)**: Races fully simulated in 3D with live commentary; winners perform a "Winning Live" concert, replayable in the Live Theater.

**같이 쓰면 좋은 패턴:** [곱셈 점수 엔진](../patterns/multiplicative-scoring-engine.md), [웨이브 사이 상점](../patterns/shop-between-waves.md), [가방 배치가 곧 빌드](../patterns/spatial-inventory-as-build.md), [하이라이트 다시 보기](../patterns/post-clear-highlight-replay.md)

> 패널 토론: Merged hidden outcome reveal, build, then watch it resolve here because they deliver the same mechanic and feeling.
