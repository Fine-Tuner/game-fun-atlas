# Hollow Knight (할로우 나이트)
2017 · Team Cherry · metroidvania, action-platformer, soulslike, exploration · [액션·메트로배니아·플랫포머](action-platformer.md)
**고유 훅:** Navigation is a resource you must earn inside the world (find Cornifer to buy an incomplete map, buy a quill to draw on it, and the map only updates when you rest at a bench), so orientation itself becomes a discovery reward.
A hand-drawn metroidvania that makes getting lost the content - you buy partial maps from a cartographer you must first find, heal by spending the same resource you earn by hitting, and drop your money where you die.

**대상:** Core players who enjoy Souls-style difficulty, slow-burn environmental storytelling and 30-60 hour exploration; completionists and boss-rush challenge seekers.

**첫 5~10분:** You drop into a nearly silent ruined town with no tutorial text beyond a few signposts, descend a well into the Forgotten Crossroads with no map, learn the nail pogo off spikes and the Focus heal under pressure, and within ~20 minutes hit the False Knight, a large telegraphed boss that teaches read-then-punish. The hook is the feeling that the world is vast, unexplained and not designed around you.

**코어 루프:** Fight small bugs with a short-range nail swing that also fills the Soul meter → Spend Soul to Focus-heal (hold, ~1 second, vulnerable) or cast spells - the same resource for offense and survival → Push into unmapped rooms, read chalk bench signs and Cornifer's humming to orient yourself → Rest at a bench to save, swap charms in limited notches and have new exploration drawn onto your map → Beat a boss or find a movement ability that reopens earlier dead ends → Die, lose all Geo to a Shade at the death spot, and run back to reclaim it → Over 30-60 hours, fill the map, unlock fast travel, and pursue optional bosses, multiple endings and the free DLC challenges

**재미 요소**
- **[발견] No map on entering a new area. Cornifer the cartographer sits somewhere in each region and sells a rough fog-of-war map; the quill (bought in Dirtmouth) lets you fill it in, and new exploration is only committed to the map when you sit at a bench. The compass charm, which shows your own position, costs a charm notch.**  
  Orientation becomes a scarce good, so the moment you find Cornifer (by following his humming or his paper trail) is a genuine relief spike. Because the map is partial and updated only at rest, players carry a mental model of the space, which makes the world feel real and makes every shortcut back to a known bench a small eureka.  
  패턴: [지도는 얻어야 한다](../patterns/earned-map.md)
- **[도전] Soul is earned only by landing nail hits and spent either to Focus-heal one mask (33 Soul, a stationary ~1 second channel) or to cast spells. Healing mid-fight must be squeezed into a boss's recovery window.**  
  Tying healing to aggression flips the usual defensive instinct; you must hit to survive, and every heal is a risk-reward bet against the boss's pattern. Fights become a rhythm of earn, find the gap, cash in, which feels like mastery when it works and clearly your fault when it fails.  
  패턴: [두 방향으로 당기는 자원](../patterns/offense-funds-healing.md)
- **[도전] On death you lose all Geo and a Shade of yourself appears where you died; beating it returns the Geo. Dying again before reclaiming it deletes that Geo forever.**  
  Loss aversion turns a run-back into a tense second attempt with something concrete at stake, and recovering the Shade is a mini-victory. Map progress and abilities are never lost, so the punishment stings without erasing hours.  
  패턴: [들고 돌아와야 내 것](../patterns/extract-or-lose-it.md)
- **[표현] Charms equip into a limited number of notches (starting at 3, expandable to 11); each charm costs 1-5 notches and can be overcharmed at the cost of taking double damage. Charms change heal speed, spell damage, nail range, summons, and more.**  
  A tight budget forces trade-offs, so a loadout reads as a personal answer to a specific boss or area. Returning to a wall with a new charm set gives a fresh angle on the same problem without grinding stats.  
  패턴: [슬롯 예산 로드아웃](../patterns/slot-budget-loadout.md), [대가가 붙은 강력한 보상](../patterns/power-with-a-drawback.md)
- **[서사] Lore is delivered through sparse NPC dialogue, ruined architecture, lore tablets and dream-nail whispers read from enemies; nothing is explained up front.**  
  The curiosity gap pulls players forward and spills into community theorising; piecing together Hallownest's fall feels like detective work rather than being told.  
  패턴: [사물과 장소에 담긴 이야기](../patterns/environmental-lore-fragments.md)
- **[도전] Over 40 bosses with clear wind-up animations and fixed movesets, plus optional harder variants and boss-rush pantheons added in free DLC (Godmaster).**  
  Readable patterns make each death a lesson, so the retry loop feels like learning a song; the optional tiers let experts keep climbing without blocking ordinary players.  
  패턴: [적 의도 공개](../patterns/telegraphed-intent.md), [선택형 고난도 층](../patterns/opt-in-challenge-layers.md)

**수익 모델:** Premium at about US$15 with four free content updates; the free DLC cadence kept word of mouth alive for years.

**성과**
- More than 15 million copies sold as of August 2025 (up from about 2.8 million in February 2019)
- Kickstarter in 2014 raised more than A$57,000 from 2,158 backers against an A$35,000 goal - a tiny start for a long-tail hit
- Metacritic 85-90 across platforms; 97% OpenCritic recommendation; PC Gamer Best Platformer 2017

**따라 하면 안 되는 점**
- Difficulty and run-backs to bosses frustrate some players; Eurogamer called it occasionally unfair.
- Early hours can feel aimless before the map and movement abilities click; some reviewers said it only clicked later.
- Currency loss on death is seen as derivative of Dark Souls.
- Late-game backtracking to complete the map and find the last items can drag.

**교훈**
- Make navigation a reward the player earns inside the world rather than a free UI service; finding the map vendor becomes an event.
- Tie healing to offense so aggression and survival share one resource; every heal becomes a decision.
- Punish death by taking something recoverable, never by deleting long-term progress.
- A tight loadout budget (notches) makes cheap content (small modifiers) feel strategic.
- Generous free updates to a low-priced premium game can sustain a decade-long tail.

<sub>근거 7건 확인됨 · status: draft · 원본: data/games/hollow-knight.yaml</sub>
