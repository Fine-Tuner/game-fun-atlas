# Bongo Cat (Steam) (봉고 캣)
2025 · Irox Games · idle, desktop-companion, clicker · [방치·증분·데스크톱](idle-incremental.md)
**고유 훅:** Your real computer use is the input. Typing an email or playing another game feeds the meter, so the game generates progress without ever asking for attention, while a visible, reactive mascot keeps it emotionally present.
A free desktop pet built on a 2018 meme. The cat drums on your taskbar for every key press and mouse click, those inputs become points, and periodic drops of tradable cosmetic hats turn ordinary work into a slow loot game.

**대상:** Steam users of all kinds, streamers, office workers and gamers who want a cute companion running in the corner; collectors and item traders.

**첫 5~10분:** Install for free, a familiar meme cat appears above the taskbar and immediately slaps in sync with whatever you type. The counter climbs from the first keystroke; within a short session the first item drop arrives and you can put a hat on the cat. Zero tutorial is needed.

**코어 루프:** Use the computer normally; each key press or click makes the cat drum and adds a point → Points accumulate toward unlocks and shop items while play time triggers periodic item drops → Open drops of cosmetic hats/skins with tiered rarity (Common 90% ... Legendary 1 in 500,000) → Equip, show off, or sell/trade items on the Steam Community Market → Return for events, achievements, collabs and multiplayer where other players' cats share your screen

**재미 요소**
- **[몰입·휴식] Global key and click counting - the cat animates per input and the counter rises with zero dedicated play.**  
  Reframes mundane activity as progress; players forget it is running and later feel pleasantly surprised by a big number. There is no failure, no attention cost and no guilt, which makes it the most frictionless "game" possible to keep open.  
  패턴: [적은 조작, 큰 결과](../patterns/low-input-high-output.md), [바탕화면 띠 게임](../patterns/desktop-strip-ui.md)
- **[감각] A beloved meme character reacts instantly to every keystroke with a paw slap and sound, and can be resized and customized.**  
  Immediate, personal feedback on something the player was going to do anyway; it turns typing into a tiny drum performance. Familiar meme recognition lowers the barrier to install.  
  패턴: [손맛 나는 핵심 동작과 피드백](../patterns/juicy-core-verb.md), [이미 아는 규칙 빌려 오기](../patterns/familiar-ruleset-as-onboarding.md)
- **[발견] Item drops use explicit rarity odds (Common 90%, Uncommon 9.5%, Rare 0.49%, Epic 0.01%, Legendary 1 in 500,000) and items are tradable on the Steam market.**  
  A slot-like variable reward on a slow drip, plus real resale value, gives a reason to keep the cat open for weeks. Market prices act as social proof that your hat is special.  
  패턴: [확률 공개와 행운 자랑](../patterns/show-the-odds.md), [플레이어 간 거래 경제](../patterns/player-trading-economy.md)
- **[교류] Multiplayer update lets many players' cats appear on one screen; hats are visible to friends and streams; seasonal events and crossover collabs.**  
  Turns a solitary background toy into shared presence - a low-effort way to be "together" while working. Visible cosmetics give status. _(가설)_  
  패턴: [모두가 보는 공간의 지위 표시](../patterns/visible-status-in-shared-spaces.md)

**수익 모델:** Free to play; cosmetic DLC packs, a seasonal pass and Steam market fees. Explicitly a loss-making marketing funnel - wishlisting the studio's next game OKU grants exclusive items.

**성과**
- Reached about 150,000 concurrent players and 4th on Steam's most-played list in April 2025; later all-time peak reported at 210,857
- Overwhelmingly Positive, 96% of about 33,000 English reviews
- Developer estimated about half of concurrent users were bots farming tradable items; net revenue only about $3,000/month, but it drove 50,000+ wishlists for the studio's next game OKU

**따라 하면 안 되는 점**
- Bot farms inflate player counts and suppress item prices; trading restrictions to fight bots also hurt real players.
- Barely a game - critics question whether it has any decisions at all.
- Tradable loot on a slot-style rarity table raises gambling-adjacent concerns; meme creators' involvement was unclear at launch.

**교훈**
- Count activity the player already does as play; ambient input lowers the cost of staying installed to zero.
- A free, tiny, viral toy can be a marketing channel for a bigger game; wire the funnel in (wishlist rewards).
- Tradable rewards on Steam attract bots; design anti-bot limits before launch, not after.

<sub>근거 3건 확인됨 · status: draft · 원본: data/games/bongo-cat.yaml</sub>
