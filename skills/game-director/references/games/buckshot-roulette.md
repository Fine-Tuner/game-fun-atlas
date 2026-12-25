# Buckshot Roulette (벅샷 룰렛)
2023 · Mike Klubnika · tabletop, horror, strategy, push-your-luck · [협동·파티·소셜](coop-social.md)
**고유 훅:** Turns pure-luck Russian roulette into probability play by announcing the shell count (e.g. 2 live, 3 blank) and letting a blank fired at yourself grant another turn, so each trigger pull is a calculated, nerve-wracking bet.
Russian roulette with a shotgun against a sinister Dealer - you are told how many live and blank shells are loaded, then shoot yourself or the Dealer, using items like a magnifying glass or handcuffs to bend the odds.

**대상:** Fans of Inscryption-style tabletop horror, streamers and their viewers, players who enjoy short push-your-luck sessions; later friend groups via 4-player multiplayer.

**첫 5~10분:** You sign a waiver, sit across from the Dealer in a grimy nightclub backroom, and see a few red and grey shells loaded. You do the mental maths, point the shotgun at your own head because blanks outnumber lives, hear the click, and get to shoot again. The whole game is taught in one round.

**코어 루프:** Dealer shows the round's shell mix, then loads them in random order → On your turn, use items, then shoot the Dealer or yourself → A blank at yourself keeps your turn; a live shell costs a life (defibrillator charge) and passes the gun → When the shotgun empties, a new mix and new random items are dealt → Win three rounds of increasing lives and items; round 3 ends in sudden death → Optional Double or Nothing mode doubles the payout endlessly; multiplayer pits up to 4 players

**재미 요소**
- **[도전] The number of live and blank shells is revealed at load (order is hidden); shooting yourself with a blank grants another turn.**  
  Players can count shells and compute odds, so luck becomes a decision under risk; self-shooting is a tempting gamble that feels brave and smart when it works and horrifying when it does not.  
  패턴: [확률은 알고 순서는 모른다](../patterns/known-odds-hidden-order.md)
- **[도전] Random consumable items each reload (from round 2, capped at 8) - magnifying glass reveals the chambered shell, handcuffs skip the opponent's turn, hand saw doubles damage, beer ejects the current shell, cigarettes heal one charge; later items like an inverter or burner phone add more information tricks.**  
  Items turn probability into combo puzzles ("cuff, saw, check, shoot"), giving agency and memorable swing turns. Information items are the most satisfying because they convert doubt into certainty at the right moment.  
  패턴: [확률은 알고 순서는 모른다](../patterns/known-odds-hidden-order.md)
- **[감각] Grungy, low-poly nightclub backroom with industrial music, the Dealer's uncanny face, the defibrillator lives, and a physical shotgun pumping, sawing and firing.**  
  Lo-fi horror atmosphere makes a simple table game feel deadly; physical animations give each decision weight and ritual.  
  패턴: [점점 위험해지는 벌칙 룰렛](../patterns/escalating-consequence-roulette.md), [제약에서 나온 독특한 화풍](../patterns/distinctive-constrained-art-style.md)
- **[도전] Double or Nothing mode - after beating the Dealer you can keep playing to double winnings indefinitely, losing everything on death.**  
  Classic push-your-luck greed loop; the cash-out decision is a tense self-test that extends a 20-minute game into an endless one.  
  패턴: [욕심과 안전 사이](../patterns/greed-vs-tempo.md), [잃을 수 있는 연승 보너스](../patterns/streak-at-risk.md)
- **[교류] Watchable premise - a one-line hook (shotgun Russian roulette in a nightclub backroom), short rounds and visible stakes; viewers can do the shell maths along with the streamer.**  
  Spectators understand the stakes instantly and can shout advice, which made it spread on Twitch, TikTok and YouTube; the developer credits how engaging it is to watch.  
  패턴: [한눈에 읽히는 장면](../patterns/instantly-readable-clip.md), [세 단어로 말하는 규칙](../patterns/three-word-rules.md)

**수익 모델:** Very cheap premium (about US$3 on Steam, originally a tiny itch.io release); no microtransactions.

**성과**
- Steam version sold 1 million copies in two weeks and 4 million by December 2024; Metacritic 85
- Reported 6 million copies; built in about two months

**따라 하면 안 되는 점**
- Very short single-player content; mastered quickly.
- Dealer AI and item randomness can feel swingy or unfair in late rounds.
- Multiplayer arrived later and has limited depth.

**교훈**
- Reveal the odds but hide the order; that turns gambling into a decision game.
- Give players a risky self-targeting option that rewards tempo.
- Information-revealing items are the most satisfying power-ups in luck games.
- A one-sentence premise plus visible stakes makes a game streamable.

<sub>근거 5건 확인됨 · status: draft · 원본: data/games/buckshot-roulette.yaml</sub>
