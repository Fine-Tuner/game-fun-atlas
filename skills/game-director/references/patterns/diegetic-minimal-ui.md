# 세계 안에 녹인 최소 UI (`diegetic-minimal-ui`)
**Diegetic and minimal UI** — 장르 특화 · 재미: 감각, 도전 · 제작 비용: 낮음  
패널 점수: 제작 4 · 심리 4 · 이식 3 · 시장 3 (5점 만점)
Show critical state on the character or in the world (Celeste's hair colour for the dash, a handheld EMF needle, frost creeping over the screen) instead of HUD numbers, so players keep their eyes on the action and the interface itself carries mood. Variant: hiding the boss health bar so players watch tells, then showing progress only after death (Cuphead).

**왜 다른 게임에도 통하나:** Keeps eyes on the action in any fast game.

**적용법**
- List the HUD elements and pick the 1-3 the player must read mid-action (dash charge, boss health, temperature).
- Map each to a highly visible part of the character or world: a colour change for a binary resource, cracks or phase changes for boss health, creeping frost for cold, a held device for detection.
- Give every diegetic cue a second channel (sound, shape or particles) so it survives colour blindness and busy scenes.
- Show the remaining interface only in context (a climb prompt at the ladder) and fade it after use.
- If you hide a number during play, return it at a calm moment, such as a post-death progress line with phase markers.

**다른 장르에 옮기면:** In a city-builder, show unhappiness through graffiti, shuttered shops and emptier streets instead of a happiness percentage.

**함정**
- Colour-only cues fail colour-blind players.
- Important information can be missed if it is only diegetic; GameSpot felt Cuphead failed to show progress.
- Low-fidelity or dark visuals can make world cues hard to read.
- In number-heavy genres, hiding values frustrates optimisers who then rely on wikis or mods.

**잘 맞는 카테고리:** 협동·파티·소셜, 액션·메트로배니아·플랫포머, 전략·전술·디펜스

**실제 게임 사례**
- **[Celeste (셀레스트)](../games/celeste.md)**: The dash has strong feedback - a freeze frame, screen shake, hair color change from red to blue when the dash is spent, particle trail - and an 8-way digital input that is crisp and predictable.
- **[Cuphead (컵헤드)](../games/cuphead.md)**: No boss health bar. On death a progress line with phase markers shows how far you got; the developers said health bars felt wrong for the cartoon look and would push players to watch a DPS meter instead of attack cues.
- **[Frostpunk (프로스트펑크)](../games/frostpunk.md)**: Oppressive art and audio - frost creeping across the screen edges as temperature drops, citizen chatter, the generator's roar, a dramatic score.
- **[Lethal Company (리썰 컴퍼니)](../games/lethal-company.md)**: Lo-fi, grainy visuals with minimal UI that appears only when needed (e.g. climb prompt at the ladder), strong sound design and ragdoll deaths.
- **[Phasmophobia (파스모포비아)](../games/phasmophobia.md)**: Diegetic, physical tools (EMF reader, thermometer, UV light, video camera, parabolic mic) held in hand, plus VR support and strong positional audio.

**같이 쓰면 좋은 패턴:** [적 의도 공개](../patterns/telegraphed-intent.md), [손맛 나는 핵심 동작과 피드백](../patterns/juicy-core-verb.md), [서서히 스며드는 불안](../patterns/slow-burn-unease.md), [보이지 않는 튜토리얼](../patterns/invisible-tutorial.md)

> 패널 토론: Merged hide boss hp to keep eyes on tells here because they deliver the same mechanic and feeling.
