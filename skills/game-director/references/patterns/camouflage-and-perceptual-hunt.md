# 직접 칠하는 위장과 찾기 (`camouflage-and-perceptual-hunt`)
**Paint-yourself camouflage and perceptual hunt** — 시그니처 훅 · 재미: 표현, 도전 · 제작 비용: 보통  
패널 점수: 제작 2 · 심리 3 · 이식 5 · 시장 4 (5점 만점)
Hiders start as blank figures and paint themselves with an eyedropper and brush to blend into the stage, while seekers scan for pattern breaks, mismatched shading and odd silhouettes before a timer runs out. Hiding becomes a craft with pride of authorship, and seeking becomes a timed spot-the-difference puzzle with screams on both sides.

**왜 다른 게임에도 통하나:** Turning a defence into a creative act raises investment; applicable to disguise, stealth or drawing games.

**적용법**
- Start hiders as plain white bodies with an eyedropper, a brush and 1-2 material sliders (roughness, metallic); a one-colour fill must work, but light-aware shading should beat it.
- Build stages with varied textures and a clear light source so shading and shadows matter.
- Give a short paint phase (about 60-90 s), then a pose menu to break the human silhouette.
- Give seekers a timed hunt (e.g. 3-4 minutes) with a cost for wrong guesses so careful scanning beats spam-clicking.
- End the round with a reveal of each hider's paint job so good work gets an audience.

**다른 장르에 옮기면:** In a stealth heist game, the infiltrator recolours a borrowed uniform to match a gala's lighting and dress code, and guards must spot the one guest who does not quite fit.

**함정**
- Client-side shader tricks let cheaters turn nearly invisible; validate appearance on the server.
- If hiding becomes too strong, seekers give up; tune with time, scanning tools or a late-round hint.
- Depth beyond the core loop is thin and copycats appear fast; plan map rotation or workshop support.
- Unstable public servers that close mid-round wipe out the players' paint investment.

**잘 맞는 카테고리:** 협동·파티·소셜

**실제 게임 사례**
- **[MECCHA CHAMELEON](../games/meccha-chameleon.md)**: Seekers must find every Hider before the timer runs out by scanning for pattern breaks, silhouettes, tonal shifts and shadows that do not match the light source.

**같이 쓰면 좋은 패턴:** [방장이 조절하는 규칙](../patterns/host-tunable-ruleset.md), [1대 다수 비대칭](../patterns/asymmetric-1-vs-many.md), [공유할 수 있는 창작물](../patterns/shareable-creations.md), [한눈에 읽히는 장면](../patterns/instantly-readable-clip.md)

> 패널 토론: Producer scored it 2 against transfer's 5; kept as signature because it is a memorable hook a small team can build at small scale.
