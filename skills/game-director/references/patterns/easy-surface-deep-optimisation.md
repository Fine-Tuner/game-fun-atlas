# 쉬운 겉, 깊은 최적화 (`easy-surface-deep-optimisation`)
**Easy surface, deep optimisation** — 기본기 · 재미: 표현, 도전, 감각 · 제작 비용: 보통  
패널 점수: 제작 4 · 심리 5 · 이식 2 · 시장 5 (5점 만점)
Any naive approach succeeds, but there is no single correct solution and dedicated players can optimise for as long as they like, so casual players and min-maxers share one game. Variants are open-ended layouts (Factorio), stat optimisation behind a zero-skill surface (Grow a Garden) and the input version, tap auto-aim with manual drag aim for experts (Brawl Stars).

**왜 다른 게임에도 통하나:** A low floor and high ceiling widens the audience of any systemic game.

**적용법**
- Make the basic approach always workable: default auto-aim, a starter layout, boosters that retarget instead of being wasted.
- Offer 2-4 viable strategies with different trade-offs (compact vs scalable, burst vs sustain).
- Expose the numbers optimisers need (rates per minute, income per hour, hit markers) in an optional panel.
- Put the mastery layer on the same controls (drag-to-aim on the tap button) so beginners can grow into it.
- Make the expert payoff visible (more output, cleaner clears) without making it mandatory for progress.

**다른 장르에 옮기면:** In a cooking narrative game, any edible dish advances the story, but dedicated chefs can chase flavour-pairing multipliers for perfect-plate scores.

**함정**
- A discovered dominant strategy collapses variety.
- Hidden numbers frustrate optimisers and push them to wikis.
- If the deep layer becomes mandatory late, casual players hit a wall.
- Depth that lives only in luck and numbers reads as shallow to critics (Grow a Garden).

**잘 맞는 카테고리:** 생존·샌드박스·자동화, 로블록스, 모바일 캐주얼·경쟁

**실제 게임 사례**
- **[Blue Archive (블루 아카이브)](../games/blue-archive.md)**: Attack and armor type affinities readable from character appearance and color; strategy maps that need multiple parties; Total Assault ranked raid as end-content.
- **[Brawl Stars (브롤스타즈)](../games/brawl-stars.md)**: Non-targeted skill shots with a simple layout (attack plus two ultimates/gadgets); a tap auto-aims, but long-range hits need manual leading of moving targets.
- **[Factorio (팩토리오)](../games/factorio.md)**: No single correct layout; main bus, city blocks, spaghetti and train networks are all viable; blueprints can be shared as strings; circuit network allows programmable logic.
- **[Grow a Garden (그로우 어 가든)](../games/grow-a-garden.md)**: Pets hatched from eggs give passive boosts (growth speed, mutation chance), and players optimise plant mix, sprinklers and pet loadouts to maximise income per hour.
- **[MECCHA CHAMELEON](../games/meccha-chameleon.md)**: Hiders start as white characters and use a brush, eyedropper and metallic/roughness sliders to paint themselves to match the stage, then choose a pose to complete the illusion.
- **[Neon White (네온 화이트)](../games/neon-white.md)**: Level design rules: the player always knows where to go next, always has the right tool, and every level has at least one non-trivial, non-hidden shortcut using only main-path cards; the obvious path is intentionally not the fastest.

**같이 쓰면 좋은 패턴:** [스스로 드러나는 병목](../patterns/self-revealing-bottlenecks.md), [선택형 고난도 층](../patterns/opt-in-challenge-layers.md), [너그러운 입력 판정](../patterns/forgiving-input.md), [공유할 수 있는 창작물](../patterns/shareable-creations.md)

> 패널 토론: Transfer scored it 2 against psychology's 5; kept as core because it is a broadly reusable foundation; merged auto-aim with a manual ceiling here because they deliver the same mechanic and feeling.
