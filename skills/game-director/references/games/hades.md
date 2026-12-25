# Hades (하데스)
2018 · Supergiant Games · roguelite, action, hack-and-slash, narrative · [로그라이트·런 기반](roguelite.md)
**고유 훅:** Death is the story's delivery mechanism. Thousands of reactive, voiced lines are served by context (who killed you, what you carried, how far you got), so dying is something players look forward to instead of dread.
A narrative roguelite where every death sends Zagreus home to a hub full of voiced characters who react to that exact run, so failure advances the story while god-themed Boons make each escape attempt a new build.

**대상:** Action players and story fans, including people who normally avoid roguelikes; God Mode and the Mirror make it accessible while the Pact of Punishment serves experts.

**첫 5~10분:** The opening run drops you straight into fast, readable combat with a sword; within a few rooms a god appears in a flash of colour and voice, offering a choice of 3 Boons that visibly change your attacks. You will probably die in Tartarus, and instead of a game-over screen you walk back into the House of Hades where your father mocks you, Hypnos comments on how you died, and new NPCs offer conversations and upgrades. The first death already feels like a reward.

**코어 루프:** Fight through a room of enemies with attack, special, cast and dash → Pick the next door by the reward symbol shown on it (Boon, Darkness, gems, coin, Daedalus Hammer, Centaur Heart) → Choose 1 of 3 Boons from an Olympian, combining with earlier picks (and Duo Boons from two gods) → Beat the biome boss and push deeper through Tartarus, Asphodel, Elysium and the Temple of Styx → Die (or escape) and return to the House of Hades; talk, give Nectar, advance subplots → Spend Darkness, Keys, Gems and Nectar on the Mirror of Night, weapons, keepsakes and house renovations → After first escape, raise Heat via the Pact of Punishment for harder runs and bounty rewards

**재미 요소**
- **[서사] On every death the player returns to the hub, where characters deliver new lines selected by priority and conditions (cause of death, boss reached, weapon used, story flags). About ten hours of voiced dialogue across many event chains; Nectar and Ambrosia gifts unlock relationship scenes.**  
  It reframes loss: the player's time is never wasted because each failure pays out story. Feeling 'seen' by the game (specific, reactive lines) creates attachment and curiosity about the next conversation, a narrative variable reward.  
  패턴: [죽음이 이야기를 진행시킨다](../patterns/death-advances-story.md), [상황에 반응하는 대사와 표정](../patterns/reactive-dialogue-priority-queue.md), [호감도 이벤트](../patterns/relationship-meter-events.md)
- **[표현] Each Olympian god has a themed Boon set (Zeus chain lightning, Poseidon knockback, Aphrodite Weak) that slots into attack, special, cast, dash or call; Duo Boons require prerequisites from two gods; the door shows which god is next so builds can be steered.**  
  Gods are characters, so a build is also a cast of personalities; prerequisite Duo Boons create goals mid-run ('I need one more Ares pick'), and visible door rewards give agency over randomness.  
  패턴: [테마가 있는 힘의 출처](../patterns/themed-power-sources.md), [3지선다 선택](../patterns/pick-one-of-few.md), [경로 선택 지도](../patterns/route-choice-map.md)
- **[감각] Fast isometric combat with an always-available dash, short hit-stop, bold telegraphs, a cast that lodges in enemies and must be picked back up, and six Infernal Arms each with four Aspects.**  
  Responsive, readable action makes the moment-to-moment loop satisfying on its own; dying feels like your fault, not the camera's. Weapon aspects give mastery depth without new content.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/juicy-core-verb.md)
- **[도전] Accessibility and expert tracks run in parallel. God Mode gives stacking damage resistance on each death (starting around 20%, rising toward a cap); the Pact of Punishment lets players add Heat modifiers one by one for weapon-specific bounties.**  
  Story-curious players can always reach the ending, so the narrative hook is never gated by skill, while experts self-select their difficulty à la carte, which keeps the same content fresh for hundreds of hours.  
  패턴: [눈치 주지 않는 도움 옵션](../patterns/visible-assist-options.md), [단계형 난이도 사다리](../patterns/incremental-difficulty-ladder.md), [선택형 고난도 층](../patterns/opt-in-challenge-layers.md)
- **[발견] Persistent progression with several currencies: Darkness for Mirror of Night talents (each swappable with an alternate), Chthonic Keys for weapons, Gems for house renovations, Nectar for keepsakes that also guarantee a god's Boon.**  
  Every run yields something to spend, so losing still moves several meters; keepsakes double as build tools and as tokens of relationships.  
  패턴: [런 사이 영구 해금](../patterns/meta-unlocks.md)
- **[판타지] You play the son of Hades trying to escape home, with Olympian relatives cheering you on; myth retold as a warm family drama with lavish portraits and full voice acting.**  
  The escape fantasy justifies repetition in-fiction (you are literally trying again), and a likeable, flawed family turns persistence into an emotional goal.  
  패턴: [죽음이 이야기를 진행시킨다](../patterns/death-advances-story.md)

**수익 모델:** Premium one-time purchase (~$25); no post-launch content or microtransactions, and Supergiant deliberately avoided daily-login style engagement systems.

**성과**
- Sold 700,000 copies in early access and passed 1 million within three days of the September 2020 full release
- Game of the Year at BAFTA, D.I.C.E. and GDC Awards; first video game to win a Hugo Award; Metacritic 93

**따라 하면 안 되는 점**
- Once the main story beats are exhausted, late-game runs at high Heat can feel like grinding the same four biomes.
- The hub economy has many currencies whose purposes are hard to track for new players.
- Bosses repeat with only light variation (Extreme Measures), so the fixed biome order becomes predictable.

**교훈**
- Make failure pay out something the player values (story, relationships), not only stats.
- React specifically to what just happened; context-aware lines make players feel seen and want to see more.
- Pair an accessibility track with an opt-in expert track so one content set serves both.
- Tie power sources to characters so build choices also carry emotional meaning.
- Use fiction to justify repetition rather than hiding it.

<sub>근거 6건 확인됨 · status: draft · 원본: data/games/hades.yaml</sub>
