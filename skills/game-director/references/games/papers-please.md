# Papers, Please (페이퍼스, 플리즈)
2013 · Lucas Pope (3909 LLC) · simulation, puzzle, narrative, dystopian · [서사·미스터리·퍼즐](narrative-puzzle.md)
**고유 훅:** Bureaucracy as gameplay. The tedious act of comparing documents is the fun, and the piece-rate wage turns every moral choice (let the desperate couple through?) into a concrete cost to your own family.
A border-checkpoint inspector cross-checks documents against rules that grow every day, paid per traveler processed, while his family's rent, food and heat depend on speed and moral compromises.

**대상:** Players who enjoy attention-to-detail puzzles and morally loaded choices; people open to bleak, satirical stories told through systems.

**첫 5~10분:** Day 1 has one rule (only Arstotzkans) and a tiny desk. You learn to drag a passport, stamp, and hand it back. Each new day adds a rule via bulletin, a new document or a tool, and by the end of day 1 the end-of-day budget screen shows rent and heat you can barely pay.

**코어 루프:** Read the morning bulletin for today's new rules or documents → Call the next traveler and drag their papers onto the desk → Cross-check fields (name, photo, dates, issuing city, seals) against the rulebook and other documents → Interrogate discrepancies, fingerprint or scan, then stamp approve or deny → Receive citations for mistakes; earn per traveler processed → End of day; pay rent, food, heat and medicine for family members → Make story choices (EZIC, bribes, people pleading) that lead to one of 20 endings

**재미 요소**
- **[도전] Physical desk interface; drag documents, place side by side, enter inspect mode to click two matching fields and highlight a discrepancy, then interrogate.**  
  Spotting a mismatch is a tiny detective win repeated dozens of times a day. Pope found that simply moving papers around was fun, and the tactile manipulation makes paperwork feel like a craft.  
  패턴: [손으로 만지는 책상 UI](../patterns/tactile-desk-ui.md)
- **[도전] New rules arrive through a daily bulletin (new documents, banned countries, required permits), scripted encounters mixed with random travelers.**  
  Each day adds one layer to a now-automatic skill, keeping the player at the edge of competence. Mastery and throughput pressure grow together, so the routine never fully settles.  
  패턴: [매일 하나씩 추가되는 규칙](../patterns/daily-rule-bulletin.md)
- **[서사] Piece-rate wage; income depends on how many travelers you process, and family upkeep (rent, food, heat, medicine) is paid from it on an end-of-day screen.**  
  Turns morality into a resource trade. Showing mercy costs time and citations, which costs heat for your son. The player feels complicity in their own body, which is far stronger than a dialogue-wheel morality meter.  
  패턴: [도덕적 대가가 있는 법과 선택](../patterns/irreversible-moral-tradeoffs.md), [규칙으로 감정 전하기](../patterns/mechanics-as-metaphor.md)
- **[서사] Scripted pleas embedded in the queue (a couple with mismatched papers, a bribe while your child is sick, EZIC agents asking favours); the family is kept vague, dialogue minimal; 20 endings.**  
  Ambiguity lets players project their own family and values, so choices feel personal. Stories arrive inside the work loop, interrupting routine at the exact moment you are trying to be efficient, which maximises the moral sting.  
  패턴: [도덕적 대가가 있는 법과 선택](../patterns/irreversible-moral-tradeoffs.md)
- **[판타지] Stark Soviet-bloc pixel aesthetic, the "Glory to Arstotzka" framing and deadpan humour amid bleakness.**  
  A strong, coherent role (the small cog in a regime) gives every boring action thematic weight. Pope intended moments to be funny and touching, which keeps the bleakness bearable.  
  패턴: [제약에서 나온 독특한 화풍](../patterns/distinctive-constrained-art-style.md)

**수익 모델:** Low-priced premium purchase; no microtransactions.

**성과**
- About 500,000 copies by March 2014, 1.8 million by August 2016, 5 million by its tenth anniversary
- IGF 2014 Seumas McNally Grand Prize, Excellence in Narrative and Design; GDCA Innovation Award; BAFTA; 2021 Peabody Award

**따라 하면 안 되는 점**
- Late-game rule stacking becomes busywork for some players, especially with small-screen ports.
- Tight interdependence of scripted days made content hard to change; even Pope found adding one encounter could disrupt the schedule.
- Repeat playthroughs to see 20 endings require replaying long stretches of routine.

**교훈**
- A mundane task becomes compelling if each day adds exactly one new rule to a habit the player has already mastered.
- Tie morality to a resource the player needs; let systems, not dialogue, make choices hurt.
- Put story beats inside the core loop where they interrupt the player's flow.
- Leave characters vague enough for players to project onto.

<sub>근거 5건 확인됨 · status: draft · 원본: data/games/papers-please.yaml</sub>
