# 목소리를 듣는 게임 (`noise-attracts-threat`)
**The game hears your voice** — 시그니처 훅 · 재미: 도전, 감각, 판타지 · 제작 비용: 보통  
패널 점수: 제작 2 · 심리 4 · 이식 4 · 시장 4 (5점 만점)
Monsters react to the players' real voices through the microphone: loudness and in-game noise draw them, and in a speech-recognition variant spoken words (a ghost's name, a question) trigger responses. Panic and chatter become part of play, so players whisper, hush each other and scream at the worst moment.

**왜 다른 게임에도 통하나:** Coupling real behaviour to game danger makes any horror or stealth game more embodied.

**적용법**
- Feed microphone volume and in-game sounds (doors, dropped items, running) into one noise value that enemies perceive by distance.
- Show loudness on the avatar (a flapping jaw, sound rings) so players learn the rule within the first minute.
- Make the creature's reaction immediate and visible: it turns, then hunts toward the loudest source.
- Optionally recognise a small set of keywords offline (asking the ghost 'where are you?') and have the threat answer.
- Offer push-to-talk, sensitivity sliders and a text or button fallback.

**다른 장르에 옮기면:** In a cosy pet-care game, let a shy animal approach only when the room is quiet and flee when the player's microphone picks up loud voices.

**함정**
- Players in noisy homes are punished unfairly without sensitivity settings.
- Speech recognition is unreliable for some accents and languages (a Phasmophobia criticism); keep the keyword set small.
- If silence is always optimal it kills the social chatter that makes the game fun; make talking risky, not banned.

**잘 맞는 카테고리:** 협동·파티·소셜

**실제 게임 사례**
- **[Phasmophobia (파스모포비아)](../games/phasmophobia.md)**: Speech recognition - certain equipment, cursed possessions and the ghost respond to spoken keywords and phrases (Spirit Box questions, saying the ghost's name), and talking near the ghost during a hunt can draw it to you.
- **[R.E.P.O. (레포)](../games/repo.md)**: Proximity voice chat where the robot's mouth/jaw opens with mic volume; monsters hunt by sound, so shouting, dropping items and opening doors lure them.

**같이 쓰면 좋은 패턴:** [거리 기반 음성 채팅](../patterns/proximity-voice-as-mechanic.md), [정신력 자원](../patterns/sanity-as-resource.md), [들고 돌아와야 내 것](../patterns/extract-or-lose-it.md), [허우적대는 몸 개그](../patterns/clumsy-body-comedy.md), [괴물마다 규칙 하나](../patterns/one-rule-per-monster.md)

> 패널 토론: The rebuttal kept voice-as-input separate (meaning, not loudness) while market merged it and producer dropped it; merged because both use the microphone to make the player's real voice matter, with keyword recognition as a step.
