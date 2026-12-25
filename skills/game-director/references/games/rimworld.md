# RimWorld (림월드)
2013 · Ludeon Studios · colony-sim, management, survival, story-generator · [생존·샌드박스·자동화](survival-sandbox.md)
**고유 훅:** An AI Storyteller (Cassandra, Phoebe, Randy) paces incidents like a dramatist rather than a difficulty curve, and the game is designed backwards from the stories players will tell.
A colony sim built explicitly as a story generator - colonists with traits, moods and relationships are hit by events chosen by an AI Storyteller, so players remember dramas, not efficiency.

**대상:** PC players who enjoy management plus emergent drama; Dwarf Fortress-curious players wanting readable UI; heavy modders.

**첫 5~10분:** You pick a storyteller and difficulty, then a scenario (three crash-landed survivors). Colonist cards show randomised backstories and traits like Pyromaniac or Bloodlust that you cannot edit. Within minutes you designate a stockpile, zone a field, and draft a bedroom; the first raid or a wandering mad animal tests whether your colonists will cooperate, and the first mental break ("Sam is binge-eating") makes it clear these are people, not units.

**코어 루프:** Give indirect orders (zones, priorities, build designations); colonists act on their own schedules → Keep colonists fed, safe and happy enough to avoid mental breaks → Respond to Storyteller events - raids, sickness, eclipses, traders, wanderers joining → Research technology and expand the base, recruit prisoners, form relationships → Endure cascading disasters as colonists die, grieve, fight or fall in love → Leave the planet by ship (or not) - most games end in a memorable collapse

**재미 요소**
- **[서사] An AI Storyteller selects and paces incidents (raids, plagues, cold snaps, ship parts crashing) based on colony wealth and time since last event; Cassandra builds tension in rising waves, Phoebe gives long breaks, Randy is random.**  
  Events are tuned for dramatic arcs (build-up, crisis, recovery) rather than pure difficulty, so play feels like a story with rising action. Choosing a storyteller lets players choose their tone.  
  패턴: [AI 이야기꾼 감독](../patterns/ai-storyteller-director.md)
- **[서사] Colonists have fixed traits, backstories, skills, needs and a mood ledger of thoughts (e.g. "ate without table -3", "saw corpse -5"); low mood triggers mental breaks; relationships, rivalries and grief form automatically.**  
  Indirect control gives colonists autonomy, so their behaviour surprises you and feels like personality. Players attach meaning to small signals (apophenia), filling gaps with their own interpretation - which makes events feel personal and memorable.  
  패턴: [마음이 흔들리는 유닛](../patterns/mood-ledger-thoughts.md), [조종 말고 지휘](../patterns/command-not-control.md)
- **[서사] Systems overlap and chain - a raid injures the doctor, an infection spreads, a colonist breaks and sets fire to the freezer, starving everyone in winter.**  
  Interacting incidents produce unique cascades that players retell; failure becomes a story ("losing is fun") rather than just a loss, which lowers the sting and drives sharing on Reddit and YouTube.  
  패턴: [AI 이야기꾼 감독](../patterns/ai-storyteller-director.md)
- **[도전] Tactical drafted combat with cover and body-part damage (lost limbs, prosthetics, scars), plus base defence design (killboxes, walls, traps).**  
  Granular injury makes every fight consequential and creates persistent narrative marks on characters; designing defences is an optimisation puzzle.
- **[표현] Deep official mod support (Steam Workshop, Harmony) plus paid expansions (Royalty, Ideology, Biotech, Anomaly) that add ideologies and colony identities.**  
  Players shape what kind of story the game tells - a cannibal cult, a noble court - and mods let the community expand the story space indefinitely.

**수익 모델:** Premium (about 35 USD, never discounted heavily) plus several paid expansions that add story systems.

**성과**
- Overwhelmingly Positive on Steam with well over 100,000 reviews, sustained long-tail sales for a decade
- Kickstarter-funded in 2013 after a one-person prototype; became Ludeon's long-running hit

**따라 하면 안 되는 점**
- Tedious micromanagement of priorities and work tabs at larger colony sizes.
- Storyteller swings can feel unfair (a wipe after many hours).
- Simple graphics and UI put off some newcomers.
- Expensive total cost with all expansions.

**교훈**
- Design backwards from the stories players will retell, not just from difficulty.
- Indirect control plus visible inner states (a mood ledger) makes characters feel alive.
- Sparse presentation can invite players to project meaning (apophenia).
- Make systems interact so failures cascade into memorable stories.
- Let players pick a pacing director to choose their emotional tone.

<sub>근거 4건 확인됨 · status: draft · 원본: data/games/rimworld.yaml</sub>
