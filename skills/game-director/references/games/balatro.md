# Balatro (발라트로)
2024 · LocalThunk · roguelite, deckbuilder, card-game, score-attack · [로그라이트·런 기반](roguelite.md)
**고유 훅:** Uses poker hands everyone already knows as the input, then hands the player a multiplicative scoring formula (chips x mult) plus 150 rule-bending Jokers, so the real game is building a score machine that eventually breaks the numbers.
A solo-made poker roguelike where you play familiar poker hands to beat escalating score targets, and Jokers turn the chips x mult formula into exponential, game-breaking combo engines.

**대상:** Broad PC/console/mobile audience including non-deckbuilder players; poker literacy is enough to start, while number-crunchers chase high antes, stakes and endless mode.

**첫 5~10분:** Within seconds you are dealt 8 cards and asked to play a poker hand against a visible chip target (Small Blind 300). The rules are already in your head because they are poker. After the first blind a shop offers Jokers; buying one and watching it add red +Mult numbers with rising clinks on the next hand is the 'aha'. By the first Boss Blind (a rule twist such as 'all Hearts are debuffed') the player already understands the whole loop and wants to see what the next Joker does.

**코어 루프:** Draw 8 cards; choose up to 5 to play as a poker hand or discard (limited hands and discards per blind) → Watch the scoring sequence add chips and mult card by card, Joker by Joker, against the blind's target → Beat Small Blind, Big Blind (or skip them for a Tag) and the rule-changing Boss Blind of each ante → Spend money (with interest on savings) in the shop on Jokers, Planet, Tarot and Spectral cards, booster packs and vouchers → Reshape the deck (destroy, copy, enhance cards) and level up the hand type you are committed to → Clear ante 8 to win, then push endless antes or replay on higher Stakes with other decks; unlock Jokers and decks

**재미 요소**
- **[감각] Scoring is resolved as a visible, sequential animation. Each card pops blue chip values, each Joker triggers in slot order with red +Mult or xMult, the counter ticks up with escalating pitch, and big totals set the score display on fire. The score is not previewed before you commit the hand.**  
  The hidden preview turns every played hand into a small suspense reveal. The player has built a 'Rube Goldberg machine' and now gets to watch it run, with rising audio and fire as tension-release. The developer explicitly chose this suspense over a calculator-like preview.  
  패턴: [콤보가 한 단계씩 터지는 연출](../patterns/watch-the-machine-run.md)
- **[표현] Score = chips x mult. Jokers (5 slots by default) add flat chips, add +Mult, or multiply xMult, and many react to conditions (suit, hand type, discards, money, card position). Slot order matters because xMult applied after +Mult is far stronger.**  
  Additive bonuses are forgettable; multiplicative stacking creates 'what if' spikes where one new Joker doubles or squares the output. Players feel like inventors finding an engine, and each run's engine (flush build, high-card build, Steel King build) becomes a personal identity.  
  패턴: [곱셈 점수 엔진](../patterns/multiplicative-scoring-engine.md), [슬롯 예산 로드아웃](../patterns/slot-budget-loadout.md), [숨은 조합 발견](../patterns/hidden-combo-discovery.md)
- **[도전] Poker hand vocabulary (blinds, antes, chips, discards) is reused as onboarding, even though rules differ (based on the Asian game Big Two). A run is 8 antes of three blinds each, with targets that climb steeply and a Boss Blind that disables a strategy.**  
  Familiarity removes the learning wall that most deckbuilders have (no new keywords or HP/mana to learn), so the first decision is instant. Exponential targets then force players to grow their engine faster than the targets, a clear and constant pressure.  
  패턴: [이미 아는 규칙 빌려 오기](../patterns/familiar-ruleset-as-onboarding.md), [짧은 마감의 오르는 할당량](../patterns/rising-quota-pressure.md)
- **[도전] Economy layer. Money earned per blind plus $1 interest per $5 held (capped), unused hands pay out, rerolls cost increasing money, and skipping a blind trades a fight's money for a Tag (free pack, double next Tag, etc.).**  
  Saving vs. spending is a constant, legible temptation (classic auto-battler economy), so even the shop is a decision with tension. Skipping blinds is a push-your-luck bet that experts love.  
  패턴: [저축 이자](../patterns/interest-on-savings.md), [웨이브 사이 상점](../patterns/shop-between-waves.md)
- **[발견] Around 150 Jokers, plus Tarot/Planet/Spectral consumables, card enhancements, editions and seals, unlocked over time and recorded in a collection; rare Legendary Jokers only come from a Spectral card.**  
  A huge, partly hidden pool means early runs keep revealing new rules; the collection grid shows blanks to fill, feeding a long tail of 'one more run' to see a combo or unlock a deck.  
  패턴: [수집 체크리스트](../patterns/collection-checklist.md), [런 사이 영구 해금](../patterns/meta-unlocks.md)
- **[몰입·휴식] Turn-based, untimed play with a lo-fi CRT look and a looping chill soundtrack; a run takes roughly 30-60 minutes and can be paused at any decision.**  
  Low pressure and no reflex demands make it a 'solitaire with modern bells and whistles' that fits commutes and second screens, which helped the mobile release sell about half of the 5 million copies.  
  패턴: [언제든 멈출 수 있는 판](../patterns/pause-anywhere-sessions.md)

**수익 모델:** Premium one-time purchase (~$15) with free content updates and crossover Joker packs; mobile is premium or Apple Arcade, no microtransactions.

**성과**
- Over 1 million copies in the first month and more than 5 million by January 2025, roughly half after the mobile release
- Won Best Independent Game, Best Debut Indie Game and Best Mobile Game at The Game Awards 2024; GDC Awards Game of the Year; BAFTA Debut Game

**따라 하면 안 되는 점**
- Score is hidden but calculable, so strategy-minded players resort to spreadsheets and calculators; the suspense design frustrates optimizers.
- Gambling imagery led PEGI to briefly rate it 18+ and delist it in some regions before it was reclassified 12+.
- Late-game and higher Stakes lean heavily on finding specific xMult Jokers; runs can feel decided by shop luck.
- Endless mode eventually overflows into NaN scores, showing that the economy of numbers has no long-term ceiling.

**교훈**
- Borrow a ruleset players already know as onboarding and spend novelty on what you layer on top of it.
- Multiplicative stacking (x on top of +) creates memorable spikes; additive bonuses alone rarely do.
- Sequence the payoff visibly, one contributor at a time, with rising audio; let players watch their machine work.
- Hiding exact outcomes buys suspense but costs optimizers; decide consciously who you design for.
- A tiny team can win with deep systems and minimal art if feedback is crisp and readable.

<sub>근거 4건 확인됨 · status: draft · 원본: data/games/balatro.yaml</sub>
