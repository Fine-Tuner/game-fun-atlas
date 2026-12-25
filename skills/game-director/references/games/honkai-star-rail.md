# Honkai: Star Rail (붕괴: 스타레일)
2023 · miHoYo (HoYoverse) · turn-based-rpg, gacha, roguelite · [모바일 RPG·방치형·수집형](mobile-rpg-idle.md)
**고유 훅:** Ultimates can be triggered at any moment without using a turn, so you interrupt the enemy timeline like a fighting-game super while still planning a turn-based fight.
A space-fantasy turn-based gacha RPG that moves at action-game speed — ultimates fire outside turn order, a shared skill-point pool forces trade-offs, and toughness bars reward hitting weaknesses — with auto/2x for farming.

**대상:** Players who want gacha character collecting with strategic combat but slow reflexes or mobile-friendly sessions; Genshin audience (66% of HSR streamers had streamed Genshin).

**첫 5~10분:** A cinematic attack on a space station, then two 5-star characters in your first fights; you learn to break a toughness shield by hitting its element icon, and when the ultimate charges, the portrait glows and you tap it mid-enemy-turn for a flashy cut-in. Relics and complex systems are deferred until level 14.

**코어 루프:** Explore compact hand-crafted maps; open technique attacks on enemies to start fights with an advantage → Turn-based battles: basic attack (+1 skill point) or skill (-1 point), shared pool; ultimates when energy is full → Break toughness bars with weakness elements to delay and stun enemies → Spend Trailblaze Power on material calyxes, bosses and relic caverns → Level characters, traces (skill trees), light cones and relics → Pull limited banners; push Memory of Chaos, Pure Fiction and Simulated Universe end-game

**재미 요소**
- **[도전] Ultimates usable at any time outside the turn order (once energy is full), including during enemy turns.**  
  The developers say this lets players use it immediately or save it for the right moment; it adds a real-time decision layer and punchy timing to turn-based play, keeping combat fast.  
  패턴: [상대 턴에도 쓰는 필살기](../patterns/out-of-turn-ultimate.md)
- **[도전] Team-wide shared skill point pool (max 5) — basics generate points, skills spend them — and toughness bars with displayed weakness elements that, when broken, delay enemies and trigger break effects.**  
  Every turn becomes a small economy decision (who gets the skill), and visible weaknesses make the optimal target readable, so strategy is easy to see but hard to optimise.  
  패턴: [특정 대응이 필요한 적 속성](../patterns/counter-property-enemies.md)
- **[몰입·휴식] Auto-battle and 2x speed for farming, short battles; turn-based format chosen to be friendly to players with slow hands.**  
  Lets players switch from strategic engagement to relaxed farming; the developers say the format serves both slow-handed players and strategy fans.  
  패턴: [적은 조작, 큰 결과](../patterns/low-input-high-output.md)
- **[표현] Simulated Universe — a roguelite mode where you pick blessings from Paths (pick 1 of 3) to build a run with your team.**  
  Gives the collection a replayable sandbox; random blessings create builds that standard content never allows.  
  패턴: [3지선다 선택](../patterns/pick-one-of-few.md), [테마가 있는 힘의 출처](../patterns/themed-power-sources.md)
- **[서사] Character-driven story with humour, and an in-game phone messaging system where you text characters you own.**  
  Messaging creates intimacy between missions; because only owned characters can be messaged, attachment is tied to collection.  
  패턴: [모으고 정드는 캐릭터](../patterns/owned-cast-attachment.md), [호감도 이벤트](../patterns/relationship-meter-events.md)

**수익 모델:** Character and light-cone gacha with the same pricing and 90-pull pity as Genshin but more generous novice (5-star guaranteed at 50) and standard banners; monthly card, battle pass. Limited banners averaged about US$22M each on China iOS early on.

**성과**
- About US$500M publicly reported in first three months; Naavik estimates over US$1B across platforms
- About 17M launch-day downloads, 10M pre-registrations
- The Game Awards 2023 Best Mobile Game and Apple iPhone Game of the Year 2023

**따라 하면 안 되는 점**
- Low long-term retention (iOS US D30 about 4%) and thin endgame on weekly resets.
- Fewer gameplay events than Genshin, limiting use of new characters.
- Cannibalised Genshin's audience rather than adding much portfolio revenue.
- Some players found turn-based too slow; heavy power creep in later versions.

**교훈**
- Add one real-time decision (an interrupt) to a turn-based system to keep it lively.
- Shared resource pools across a team turn every turn into a meaningful trade-off.
- Offer auto and speed-up for repeated content so strategy is reserved for new challenges.
- Messaging with characters is a cheap way to deepen attachment between missions.

<sub>근거 5건 확인됨 · status: draft · 원본: data/games/honkai-star-rail.yaml</sub>
