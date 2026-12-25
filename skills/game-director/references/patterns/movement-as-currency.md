# 움직임이 곧 보상 (`movement-as-currency`)
**Movement as currency** — 장르 특화 · 재미: 감각, 도전, 몰입·휴식 · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 3 · 이식 3 · 시장 4 (5점 만점)
The reward directly changes how the avatar moves (speed, jump, size, a new mount), and that same stat is the key to the next area, so progress is felt in the hands and opens the map at once. Variant: traversal milestones such as a first flying mount (Palworld).

**왜 다른 게임에도 통하나:** Embodied progression feels better than numbers in any action game.

**적용법**
- Pick one movement stat (speed, jump height, size or mount type) as the main reward.
- Grant it in small, visible increments for the core action (e.g. +1 speed per step) so the avatar permanently accelerates.
- Gate areas by that stat and print the threshold on the gate, so the next goal is always in view.
- On failure, send the player back to the start of the stretch but never take the stat away.
- Add rebirth multipliers only after the first set of gates is exhausted, and clamp physics at extreme values.

**다른 장르에 옮기면:** In a racing RPG, every race won adds top speed, and shortcuts on the world map open only above a posted km/h.

**함정**
- Physics breaks at extreme values (clipping, overshooting gaps).
- Shallow long-term; once the novelty of speed wears off there is little left.
- Paid multipliers can dominate progression, which is pay-to-win aimed at young players.
- The format is trivially cloned, so the window to stand out is short.

**잘 맞는 카테고리:** 생존·샌드박스·자동화, 로블록스

**실제 게임 사례**
- **[Genshin Impact (원신)](../games/genshin-impact.md)**: Dense open world where anything you can see you can climb; chests, puzzles, seelies and oculi (which raise stamina) are scattered so a new point of interest is almost always in view; exploration also yields primogems.
- **[Palworld (팰월드)](../games/palworld.md)**: Mounts (ground, flying, swimming) and Pal partner skills (e.g. a Pal that becomes a gun, a Pal that attacks on command); capture-sphere wobble with percentage readout.
- **[+1 Speed Keyboard Escape](../games/plus-1-speed-keyboard-escape.md)**: Gaps and stages gated by current speed; falling returns you to the start of the stretch.
- **[Steal An Egg (스틸 언 에그)](../games/steal-an-egg.md)**: Each steal is a short chase; the biome monster pursues you and sends you back with nothing if it catches you; speed gates which biomes you can enter (Forest needs none, Cosmic needs 700 million).

**같이 쓰면 좋은 패턴:** [적은 조작, 큰 결과](../patterns/low-input-high-output.md), [선물 같은 환생 리셋](../patterns/prestige-reset.md), [파워 판타지 상승 곡선](../patterns/power-fantasy-escalation.md), [깊이가 곧 진행](../patterns/depth-as-progression.md)

> 패널 토론: Merged upgrade is the key here because they deliver the same mechanic and feeling.
