# Baba Is You (바바 이즈 유)
2019 · Hempuli (Arvi Teikari) · puzzle, sokoban, logic · [서사·미스터리·퍼즐](narrative-puzzle.md)
**고유 훅:** The rules of each level are physical objects inside the level. Breaking a sentence breaks the law it describes, so every puzzle asks "which rule can I change?" instead of "which move can I make?".
A Sokoban where the rules themselves are pushable word blocks; line up BABA IS YOU or WALL IS STOP and the rule takes effect instantly, so solving means rewriting what the level is.

**대상:** Puzzle enthusiasts and programmers who enjoy lateral thinking, rule-lawyering and exploiting systems; streamers whose chat loves shouting solutions.

**첫 5~10분:** The first level shows BABA IS YOU, FLAG IS WIN, WALL IS STOP, ROCK IS PUSH as tiles on the board. Within two or three levels you push WALL out of WALL IS STOP and walk through walls, then make ROCK IS WIN. The moment you realise the text is not decoration but law is the whole pitch.

**코어 루프:** Read the level's rule sentences laid out as word tiles → Push words to break, extend or form new sentences (noun IS property, noun IS noun) → Watch the rules update instantly and test the consequences → Undo freely or restart to try a different interpretation → Find the trick, reach an object that is both YOU and WIN → Unlock new areas on the world map where new words are introduced and recombined

**재미 요소**
- **[발견] Words are blocks; three in a row (noun, operator, property) form a rule that takes effect immediately, and pushing a word out of line removes the rule. The rule table is rebuilt only when words move.**  
  Makes abstract rules tangible and directly manipulable, so the player feels like they are hacking the game itself. The instant cause-and-effect loop invites play, and the "I'm allowed to do that?" moment is pure transgressive delight.  
  패턴: [규칙을 물건처럼 다루기](../patterns/rules-as-objects.md)
- **[도전] Levels are built backward from a surprising interaction between words, with the intended solution enforced; levels are cut if the trick cannot be enforced or needs too many supporting rules.**  
  Each level has one core insight, so the solve is a crisp aha rather than fiddly execution. Players feel smart because the solution is short once seen; difficulty lives entirely in perception.  
  패턴: [퍼즐 하나에 깨달음 하나](../patterns/one-insight-per-puzzle.md)
- **[발견] Tester-found unintended solutions became "variant" levels that disable the previous trick, often with almost identical layouts.**  
  The player's cheese becomes the next puzzle's premise, acknowledging cleverness while forcing deeper understanding. Near-identical twins make the player re-examine assumptions they thought were settled.  
  패턴: [퍼즐 하나에 깨달음 하나](../patterns/one-insight-per-puzzle.md)
- **[도전] World map organised by the word each area introduces; harder levels marked "Extra" so players can skip ahead and return later; unlimited undo.**  
  Being stuck is the main risk in pure puzzle games. Parallel options and soft-gated extras let players swap problems instead of quitting, and undo removes execution punishment so all frustration is about thinking.  
  패턴: [여러 퍼즐 동시 개방](../patterns/parallel-puzzle-gating.md), [부담 없는 고치기](../patterns/free-revision.md)
- **[발견] Meta words introduced late (TEXT, LEVEL) let players apply rules to words themselves or to the level as an object, plus hidden meta-structure in the world map.**  
  Just as the system feels fully understood, the game reveals a new layer of the same grammar, renewing wonder without new mechanics and rewarding the deep investment of experts.  
  패턴: [규칙을 물건처럼 다루기](../patterns/rules-as-objects.md), [엔딩 뒤에도 커지는 게임](../patterns/the-game-keeps-getting-bigger.md)

**수익 모델:** Premium one-time purchase; large free content update plus level editor and community levels.

**성과**
- 2017 Nordic Game Jam winner; IGF 2018 Best Student Game and Excellence in Design; D.I.C.E. Outstanding Achievement in Game Design; GDCA Best Design
- 481 levels total after the free November 2021 "New Adventures" update and community level editor

**따라 하면 안 되는 점**
- Very high late-game difficulty; Game Informer called later stages exhausting.
- Some word meanings and interactions are vague, making certain puzzles feel obscure (GameSpot).
- Incremental level numbering implied a linear order and pushed players into walls; partially fixed with Extra levels.

**교훈**
- Turn a system's rules into objects the player can touch, and the system itself becomes the puzzle.
- Design each puzzle backward from one surprising interaction and cut anything that needs too much scaffolding.
- Recycle players' unintended solutions as the premise for follow-up challenges.
- Give stuck players somewhere else to go; soft-gate the hardest content.
- Prototype at a game jam to test whether a core twist has legs before committing.

<sub>근거 5건 확인됨 · status: draft · 원본: data/games/baba-is-you.yaml</sub>
