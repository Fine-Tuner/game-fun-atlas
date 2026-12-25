# Getting Over It with Bennett Foddy (항아리 게임)
2017 · Bennett Foddy · rage-game, physics-climber, foddian · [액션·메트로배니아·플랫포머](action-platformer.md)
**고유 훅:** Progress is physical altitude that can be lost in seconds - no saves, no checkpoints, one continuous mountain - and the designer himself talks you through the despair, turning loss into the subject of the game.
A man in a cauldron climbs a mountain using only a sledgehammer moved by the mouse, with no checkpoints - one slip can drop you back to the start - while the designer narrates philosophy about failure and perseverance.

**대상:** Players who enjoy mastering an awkward control scheme and extreme persistence; streamers and their audiences, who enjoy watching falls; players interested in games as personal expression.

**첫 5~10분:** You are given a hammer controlled by mouse position with physics-driven leverage and nothing else; it takes minutes just to climb the first rock. Foddy's calm voice begins musing about the game's origin. The first notable fall - often from the tree or the paddle - drops you back near the start, and the narrator responds with a quote about disappointment. You either quit or become obsessed.

**코어 루프:** Push, hook and vault with a mouse-driven hammer using physics leverage → Gain altitude through a hand-built obstacle course of junk (furniture, pipes, a slide, a snake) → Fall, sometimes losing minutes or hours of progress in a single slip → Hear the narrator respond with a quote or reflection on failure → Climb back faster because your skill has improved, reaching the next obstacle → Summit after hours (first time) or minutes (once mastered); speedrun for the community

**재미 요소**
- **[도전] No checkpoints in a single continuous mountain; falling sends you down whatever ground you have covered and you resume from where you land. Foddy says this is emotionally different from a restart.**  
  Accumulated altitude feels like a possession, so loss aversion makes every move high-stakes; Foddy argues the possibility of loss raises stakes and changes how people play. Climbing back faster after a fall gives undeniable proof of personal improvement.  
  패턴: [잃을 수 있는 위치 진행](../patterns/losable-physical-progress.md)
- **[도전] The only control is a hammer whose head follows the mouse cursor relative to the cauldron, with physics leverage; controllers are supported but harder.**  
  An unfamiliar input with a steep but fair learning curve makes early competence feel earned; the skill is fully deterministic, so mastery is visible (speedruns in under two minutes) and failure is unambiguously the player's.  
  패턴: [잃을 수 있는 위치 진행](../patterns/losable-physical-progress.md)
- **[서사] Foddy narrates the climb himself - about game design, disposable culture and the game's inspiration (Jazzuo's Sexy Hiking) - and plays quotes on failure and perseverance after big falls. He rewrote a more sarcastic first draft to be mostly encouraging with a slight wink of goading.**  
  A human voice turns solitary frustration into a shared, almost therapeutic experience; the encouraging tone keeps players going while a hint of teasing keeps it from feeling patronising.  
  패턴: [상황에 반응하는 대사와 표정](../patterns/reactive-dialogue-priority-queue.md), [게임 밖으로 넘어오는 게임](../patterns/fourth-wall-break.md)
- **[교류] Falls are spectacular and legible to viewers; the summit grants access to a chat room of other finishers (offered only if not recording).**  
  Watching someone lose an hour in two seconds is shared drama for audiences; the finishers' chat room is an exclusive social reward that confers real status.  
  패턴: [한눈에 읽히는 장면](../patterns/instantly-readable-clip.md)

**수익 모델:** Premium at about US$8; growth driven by streamers and viral clips rather than marketing.

**성과**
- Over 2.7 million players via Humble Monthly; won the IGF 2018 Nuovo Award
- Founded a recognised subgenre - Foddian or rage games such as Jump King, Only Up! and A Difficult Game About Climbing

**따라 하면 안 되는 점**
- Intentionally hostile design means many players quit after the first big fall; it is not for most audiences.
- Some players read certain narration lines (e.g., after a long fall) as mocking rather than consoling.
- Short content for players who master it; value depends on enjoying the struggle.
- Imitators often copy the punishment without the hand-crafted obstacles and narration, producing hollow rage bait.

**교훈**
- Progress that can be physically lost creates extreme stakes and unforgettable moments; it only works when the controls are deterministic.
- Give frustration a voice - a human narrator or companion can make failure feel meaningful.
- Design for spectators - spectacular, legible failure makes your game a content generator.
- A status reward only finishers can access (secret room, chat, title) is powerful when the climb is hard.

<sub>근거 4건 확인됨 · status: draft · 원본: data/games/getting-over-it.yaml</sub>
