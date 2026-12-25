# Celeste (셀레스트)
2018 · Maddy Makes Games (Maddy Thorson, Noel Berry) · precision-platformer, action-platformer, narrative · [액션·메트로배니아·플랫포머](action-platformer.md)
**고유 훅:** Difficulty and kindness at once - the screens are extremely demanding, but dozens of hidden grace mechanics fudge every timing in the player's favor, death costs about a second, and an Assist Mode lets anyone reach the summit without judgment.
A brutally hard single-screen precision platformer that feels kind - a tiny moveset (jump, climb, one 8-way air dash), invisible input forgiveness, instant respawn and a story about anxiety make hundreds of deaths feel like progress.

**대상:** Players who like execution challenge and also players who never finish hard games; story-driven players drawn by its mental-health themes; speedrunners.

**첫 5~10분:** Within a minute you have every core verb - jump, wall-climb, and an air dash that refills on landing - and the hair color shows whether your dash is available. The first screens teach by doing with no text; death is instant and you reappear at the screen's start in about a second. A chase by a dark reflection of Madeline and a mountain-climbing goal set the emotional stakes by the end of chapter 1.

**코어 루프:** Read a single-screen room and plan a line through it → Attempt it with jump, climb (limited stamina) and one 8-direction air dash that refills on landing or green crystals → Die and respawn at the screen start in about a second, keeping the lesson → Clear the screen; the next screen introduces or twists one mechanic → Optionally detour for a strawberry or the hidden cassette tape → Finish the chapter's story beat; unlock B-side and later C-side remixes → Return for golden strawberries (whole chapter without dying), Farewell DLC and speedruns

**재미 요소**
- **[도전] Hidden forgiveness systems: coyote time (jump still allowed briefly after leaving a ledge), jump buffering (a press shortly before landing triggers on the landing frame), halved gravity at the jump peak, jump and dash corner correction, a wall-jump window 2 pixels from the wall (about 5 for the super wall-jump), and stamina refunds.**  
  Players attribute success to their own skill while the game silently widens every timing window, so near-misses become successes and failures feel like your fault rather than the controls'. Thorson describes this as fudging everything a tiny bit in the player's favor - a major reason the game feels kind despite its difficulty.  
  패턴: [너그러운 입력 판정](../patterns/forgiving-input.md)
- **[도전] Death restarts only the current screen, respawning the player in about one second with no lives, no lost collectibles on screen restart, and a death counter that loading screens frame as something to be proud of.**  
  Near-zero cost of failure turns death into an experiment; players attempt risky lines because trying costs nothing, and the reframed death count recasts failure as evidence of persistence.  
  패턴: [즉시 재시작](../patterns/instant-restart.md)
- **[표현] Layered optional difficulty: strawberries hidden behind harder detours (worth nothing but bragging rights), cassette tapes unlocking B-sides, C-sides after all B-sides, golden strawberries for deathless chapters, and Assist Mode (game speed down to 50%, infinite stamina, infinite dashes, invincibility).**  
  Each player self-selects their challenge level without a global difficulty menu, so the main path stays tuned while experts and newcomers both find their edge. Naming it Assist rather than Cheat removed the shame; Thorson says the team valued empowering players even though it breaks the intended design.  
  패턴: [선택형 고난도 층](../patterns/opt-in-challenge-layers.md), [눈치 주지 않는 도움 옵션](../patterns/visible-assist-options.md)
- **[감각] The dash has strong feedback - a freeze frame, screen shake, hair color change from red to blue when the dash is spent, particle trail - and an 8-way digital input that is crisp and predictable.**  
  Clear state readouts (hair color) let the player know their resources without UI, and the punchy dash makes the single most important verb feel powerful every time, which sustains hundreds of retries.  
  패턴: [세계 안에 녹인 최소 UI](../patterns/diegetic-minimal-ui.md), [손맛 나는 핵심 동작과 피드백](../patterns/juicy-core-verb.md)
- **[서사] The climb of Celeste Mountain is a metaphor for anxiety and depression; Madeline's dark reflection becomes a chase sequence, then a boss, then an ally, and the mechanics change with the story (e.g., a chapter where you must calm down to float).**  
  Mechanical struggle mirrors emotional struggle, so the player's own perseverance becomes part of the story; reaching the summit feels like a personal victory with meaning beyond skill.  
  패턴: [규칙으로 감정 전하기](../patterns/mechanics-as-metaphor.md)
- **[도전] Each chapter introduces one new environmental mechanic (moving blocks, wind, bubbles, feathers, core heat/cold) and develops it across its screens, escalating to a combined finale.**  
  Teach, test, twist, combine gives a steady learning curve where the player always has one new idea to master, keeping novelty high without expanding the core moveset.  
  패턴: [한 동작을 깊게](../patterns/one-verb-deep-system.md), [매 판 새 장난감](../patterns/new-toy-every-level.md)

**수익 모델:** Premium at about US$20; the Farewell chapter was a free update in 2019.

**성과**
- About 500,000 units in 2018, nearly 1 million by March 2020, 1.7 million by January 2025
- Nominated for The Game Awards 2018 Game of the Year; won Best Independent Game and Games for Impact there, plus D.I.C.E. Action Game of the Year; Metacritic 88-94
- Began as a PICO-8 prototype made in about three days; the forgiveness tweet thread (March 2020) became a widely cited game-feel reference

**따라 하면 안 되는 점**
- Late-game content (C-sides, Farewell) is extremely hard and can feel like a different game to casual players who came for the story.
- Some players find the celebrated death counter at odds with the game's otherwise gentle tone.
- Narrative beats can feel heavy-handed to some; the platforming-first audience sometimes skips dialogue.

**교훈**
- Fudge timing windows in the player's favor invisibly; players will credit their own skill.
- Make failure nearly free (one-second respawn) and players will attempt harder, more creative actions.
- Put challenge in optional layers (collectibles, remixed levels) so the main path can stay tuned for the median player.
- Offer accessibility options without shame by naming and framing them carefully.
- Show resource state on the character (hair color) instead of HUD so attention stays on the action.

<sub>근거 5건 확인됨 · status: draft · 원본: data/games/celeste.yaml</sub>
