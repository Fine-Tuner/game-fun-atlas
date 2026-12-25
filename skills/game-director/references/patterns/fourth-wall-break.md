# 게임 밖으로 넘어오는 게임 (`fourth-wall-break`)
**Fourth-wall break into the player's machine** — 시그니처 훅 · 재미: 발견, 서사 · 제작 비용: 낮음  
패널 점수: 제작 3 · 심리 4 · 이식 4 · 시장 3 (5점 만점)
The game reaches outside its own window: characters address the player directly, remember reloads and resets, or require the player to touch real files on their computer. Breaking the safe contract players assume feels uncanny and makes them complicit. Variants are persistent memory across saves (Undertale) and file-system intrusion (Doki Doki Literature Club).

**왜 다른 게임에도 통하나:** Transgressing the screen boundary makes the player complicit and is memorable in any meta-narrative.

**적용법**
- Choose one contract players take for granted (reloading undoes things, the game stays in its window, characters do not know you) and plan to break it only once or twice.
- Store a small persistent flag file separate from save slots so the game can remember resets and earlier routes.
- Play it straight first, then break the contract at one key story beat: a character comments on a reload, uses the player's username or corrupts its own text.
- If the beat needs a real-world action (deleting a character file), use an in-game virtual desktop on consoles and platforms that forbid file access.
- Add clear content warnings when the break carries mental-health or distressing themes.

**다른 장르에 옮기면:** In a racing game, let the rival driver remember how many times you restarted the race and taunt you for retrying the same corner.

**함정**
- Platform restrictions and player distrust; never actually harm or modify anything outside the game's own folder.
- Fourth-wall tricks lose impact on replay or when spoiled, so they cannot carry the whole game.
- Long ordinary stretches that exist only to set up the twist feel tedious (a DDLC criticism).
- Ethics: using real mental-health crises as a shock device needs care and disclaimers.

**잘 맞는 카테고리:** 서사·미스터리·퍼즐

**실제 게임 사례**
- **[Doki Doki Literature Club! (두근두근 문예부!)](../games/doki-doki-literature-club.md)**: Fourth-wall breaks; the game deletes characters, corrupts its own text and UI, a character addresses the player by their computer username, and the player must delete a character file in the game directory to continue.
- **[Getting Over It with Bennett Foddy (항아리 게임)](../games/getting-over-it.md)**: Foddy narrates the climb himself - about game design, disposable culture and the game's inspiration (Jazzuo's Sexy Hiking) - and plays quotes on failure and perseverance after big falls. He rewrote a more sarcastic first draft to be mostly encouraging with a slight wink of goading.
- **[Hotline Miami (핫라인 마이애미)](../games/hotline-miami.md)**: A surreal, unreliable story - masked figures ask whether you like hurting other people, scenes repeat with changes, and a second playable perspective reframes events.
- **[Undertale (언더테일)](../games/undertale.md)**: Persistent memory across resets; some characters (Flowey, Sans, bosses) comment on actions from earlier runs or reloads.

**같이 쓰면 좋은 패턴:** [서서히 스며드는 불안](../patterns/slow-burn-unease.md), [장르가 바뀌는 반전](../patterns/genre-shift-reveal.md), [규칙으로 감정 전하기](../patterns/mechanics-as-metaphor.md), [귀여움과 어둠의 대비](../patterns/soft-presentation-of-dark-themes.md)

> 패널 토론: Merged the game remembers reloads here as the reviewers suggested.
