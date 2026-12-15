# Game Fun Atlas — index

3 games · 14 patterns. Fun kinds follow LeBlanc's 8 Kinds of Fun.

## Fun kinds

- `sensation` (감각): Game as sense-pleasure — juice, audio-visual feedback, screen shake, satisfying hits.
- `fantasy` (판타지): Game as make-believe — being someone/somewhere else, power fantasy, idyllic life.
- `narrative` (서사): Game as drama — story, characters, emergent stories players retell.
- `challenge` (도전): Game as obstacle course — mastery, optimization, overcoming difficulty.
- `fellowship` (교류): Game as social framework — co-op, competition, community, sharing.
- `discovery` (발견): Game as uncharted territory — secrets, hidden combos, exploration, unlocks.
- `expression` (표현): Game as self-discovery — builds, customization, creating your own way to play.
- `submission` (몰입·휴식): Game as pastime — relaxing loops, low-stakes routine, "turn your brain off".

## Patterns

- **collection-checklist** (수집 체크리스트) [discovery, submission] — A visible grid or list of things to find/complete, with blanks showing what is left. _e.g. stardew-valley, vampire-survivors_
- **daily-cycle-pacing** (하루 단위 진행) [submission] — Time is chunked into in-game days with limited energy/hours, each ending with a summary. _e.g. stardew-valley_
- **hidden-combo-discovery** (숨은 조합 발견) [discovery, expression] — Specific combinations of items/cards produce special results that are not fully explained up front. _e.g. slay-the-spire, vampire-survivors_
- **incremental-difficulty-ladder** (단계형 난이도 사다리) [challenge] — After a win, unlock the next difficulty level that adds exactly one new modifier. _e.g. slay-the-spire_
- **juicy-reward-feedback** (손맛 있는 보상 연출) [sensation] — Exaggerated audio-visual feedback on pickups and rewards (sounds, particles, counters, slot-style reveals). _e.g. vampire-survivors_
- **low-input-high-output** (적은 조작, 큰 결과) [submission, sensation] — Automate most actions (attacking, aiming) so a minimal input (moving, one button) drives a lot of on-screen action. _e.g. vampire-survivors_
- **low-stakes-cozy** (부담 없는 힐링) [submission, fantasy] — Failure is mild or absent; the game rewards care and routine rather than punishing mistakes. _e.g. stardew-valley_
- **meta-unlocks** (런 사이 영구 해금) [discovery, challenge] — Even failed runs grant progress that unlocks new content or permanent upgrades. _e.g. slay-the-spire_
- **one-more-run** (한 판만 더) [submission, challenge] — Short, self-contained sessions that end with a hook (near miss, new unlock, next goal) inviting another one. _e.g. slay-the-spire, stardew-valley_
- **pick-one-of-few** (3지선다 선택) [expression, challenge] — Offer a small random set (usually 3) of upgrades and let the player take one — or skip. _e.g. slay-the-spire, vampire-survivors_
- **power-fantasy-escalation** (파워 판타지 상승 곡선) [fantasy, sensation] — Start the session weak and end it overwhelmingly strong, with player power outgrowing the threat in the final stretch. _e.g. vampire-survivors_
- **relationship-meter-events** (호감도 이벤트) [narrative, fantasy] — Each character has a relationship meter; thresholds unlock personal scenes. _e.g. stardew-valley_
- **route-choice-map** (경로 선택 지도) [challenge, expression] — A branching map where node types are visible so players plan risk vs. reward routes. _e.g. slay-the-spire_
- **telegraphed-intent** (적 의도 공개) [challenge] — Show what enemies (or the system) will do next so players can plan instead of guess. _e.g. slay-the-spire_

## Games

- **slay-the-spire** (2017, roguelite/deckbuilder/turn-based) — Fused roguelike runs with deckbuilding and made every fight a fully-informed puzzle by showing what each enemy will do next.  
  patterns: telegraphed-intent, pick-one-of-few, hidden-combo-discovery, route-choice-map, incremental-difficulty-ladder, meta-unlocks, one-more-run · hooks: early_access_iteration, word_of_mouth, streamer_friendly, genre_revival · status: draft
- **stardew-valley** (2016, farming-sim/life-sim/cozy) — A modern Harvest Moon-style farm life where a daily clock, seasons and a giant checklist of gentle goals make "just one more day" irresistible.  
  patterns: daily-cycle-pacing, one-more-run, collection-checklist, low-stakes-cozy, relationship-meter-events · hooks: genre_revival, word_of_mouth, free_updates, co_op · status: draft
- **vampire-survivors** (2021, roguelite/auto-shooter/bullet-heaven) — One-button-simple controls (move only) turned into a 30-minute power fantasy where every level-up choice snowballs into screen-filling chaos.  
  patterns: power-fantasy-escalation, pick-one-of-few, hidden-combo-discovery, collection-checklist, juicy-reward-feedback, low-input-high-output · hooks: low_price, short_session, streamer_friendly, early_access_iteration, word_of_mouth · status: draft

Full entries: `data/games/<id>.yaml`, `data/patterns/<id>.yaml`.
