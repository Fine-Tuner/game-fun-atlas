# The Binding of Isaac: Rebirth (아이작의 번제 리버스)
2014 · Nicalis / Edmund McMillen · roguelite, twin-stick-shooter, dungeon-crawler · [로그라이트·런 기반](roguelite.md)
**고유 훅:** Over 700 items whose effects stack and interact (often undocumented) and visibly change your character's sprite and projectiles, creating absurd emergent combinations, wrapped in a layered unlock tree of secret characters, floors and endings.
A Zelda-style dungeon crawler turned roguelike where hundreds of stacking passive items visibly mutate Isaac and his tears, and a deep web of secrets, characters and endings keeps unlocking for hundreds of hours.

**대상:** Action-roguelike veterans and completionists who enjoy dark humour and grotesque imagery; very long-tail players (hundreds of hours).

**첫 5~10분:** You start in a basement room with tears as a twin-stick shot and Zelda-like rooms and doors. Within the first floor you find a treasure room item that changes your look and your tears (e.g. bigger, homing, or splitting), and a boss room. The first unlock pops up quickly after a death or a boss, signalling that the game will keep giving you new things. Runs of 20-40 minutes keep restarts cheap.

**코어 루프:** Clear rooms of enemies with tears while managing hearts, keys, bombs and coins → Find the treasure room, shop, secret rooms and boss on each procedurally generated floor → Pick up items (usually without description) and discover what they do and how they stack with others → Gamble via devil and angel deals, arcades, curse rooms and sacrifice rooms → Beat the floor boss and descend through chapters toward different endings → Die or win, unlock items, characters, challenges and new floors; repeat

**재미 요소**
- **[발견] Items stack without restriction and interact (e.g. tear modifiers combining homing, piercing, lasers and size), each visibly altering Isaac's sprite and projectiles. Original item text was deliberately vague to force experimentation.**  
  Every pickup is a surprise with an immediately visible result, a variable reward; emergent combos create stories players retell and share, recreating the original Zelda feeling of figuring things out with friends.  
  패턴: [숨은 조합 발견](../patterns/hidden-combo-discovery.md), [파워 판타지 상승 곡선](../patterns/power-fantasy-escalation.md)
- **[발견] A layered unlock tree. Beating Mom reveals a new chapter; beating chapters with each character unlocks items, characters, challenges and endings; Rebirth and its expansions push the total past 700 items and dozens of endings.**  
  Each victory reveals that the game is bigger than you thought, a repeated curiosity gap that sustains hundreds of hours.  
  패턴: [엔딩 뒤에도 커지는 게임](../patterns/the-game-keeps-getting-bigger.md), [런 사이 영구 해금](../patterns/meta-unlocks.md), [도전 과제로 해금](../patterns/achievement-gated-unlocks.md)
- **[도전] Devil deals trade max heart containers for powerful items; angel rooms appear if you avoid devil deals; sacrifice rooms, curse rooms and arcades let you spend health or coins on gambles.**  
  Push-your-luck choices with your own life as currency create memorable high-stakes moments and moral-flavoured temptation.  
  패턴: [대가가 붙은 강력한 보상](../patterns/power-with-a-drawback.md)
- **[도전] Zelda dungeon skeleton (rooms, doors, keys, bombs, coins, hearts) gives instantly readable structure; the original used adaptive difficulty instead of settings; twin-stick tears with tight room-clearing combat.**  
  Familiar structure lowers cognitive load so the randomness reads as variety, not chaos; resource management (bomb a secret wall or save it) adds constant small decisions.  
  패턴: [이미 아는 규칙 빌려 오기](../patterns/familiar-ruleset-as-onboarding.md)
- **[서사] Dark satirical fairy-tale of a child fleeing his religious mother, told in cutscenes and endings unlocked over many runs, with grotesque humour in every item.**  
  A distinctive tone makes the game memorable and shareable; piecing together the story across endings is a long-term mystery.  
  패턴: [귀여움과 어둠의 대비](../patterns/soft-presentation-of-dark-themes.md)
- **[교류] Shareable seeds, Afterbirth+ mod support, a fan expansion (Antibirth) absorbed into the official Repentance, and Repentance+ online co-op.**  
  Community creation extends content and keeps the player base invested; seeds let friends compare runs on identical layouts.  
  패턴: [공유할 수 있는 창작물](../patterns/shareable-creations.md)

**수익 모델:** Low-priced premium base game with several paid expansions that each add large amounts of content.

**성과**
- Rebirth and the original had sold over 5 million copies combined by July 2015; the original passed 1 million in its first year on Steam
- Metacritic 86 (PC) / 88 (PS4); a decade of paid expansions (Afterbirth, Afterbirth+, Repentance, Repentance+)

**따라 하면 안 되는 점**
- Undocumented items push most players to external wikis, which McMillen himself disliked.
- Expansions raised difficulty and complexity sharply; some unlocks are grindy or obscure.
- Grotesque and religious imagery limits audience and caused rating issues.
- Some runs are decided by item luck (no good treasure room items).

**교훈**
- Make every item visibly change the player's character or attacks so new power is felt instantly.
- Let effects stack freely; emergent absurd combos are content the designer didn't have to author.
- Reveal that the game is bigger than it looks after the first 'ending'.
- Borrow a familiar structure (Zelda rooms) to make random generation readable.

<sub>근거 8건 확인됨 · status: draft · 원본: data/games/the-binding-of-isaac.yaml</sub>
