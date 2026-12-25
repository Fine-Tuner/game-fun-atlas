# Frostpunk (프로스트펑크)
2018 · 11 bit studios · city-builder, survival, society-sim, narrative · [전략·전술·디펜스](strategy-tactics.md)
**고유 훅:** Laws in a Book of Laws are irreversible moral trade-offs (child labour, sawdust in food, militias) presented as practical fixes, so players slide step by step into authoritarianism and only notice afterwards.
A survival city-builder in a frozen 1886 where keeping a coal generator lit is only half the game - the other half is signing laws that trade people's dignity for survival, while hope and discontent meters judge you on the way to a final Great Storm.

**대상:** City-builder and strategy players who want a finite, story-driven scenario with emotional stakes, and players drawn to moral-choice games like This War of Mine.

**첫 5~10분:** You arrive at a crater with a dead generator and freezing people. Within minutes you gather coal, light the generator, and assign workers; then the first law prompt and the first sick citizens arrive, and the game makes clear that efficiency and decency will pull in opposite directions.

**코어 루프:** Gather coal, wood, steel and food and place buildings in rings around the generator's heat radius → Balance heat - generator level and overdrive versus coal supply and explosion risk - as temperature drops → Respond to citizen demands and promises with deadlines, keeping hope up and discontent down → Sign a law from the Book of Laws to solve a pressure (shifts, food, sick, dead), accepting its moral cost → Research technology and send scouts to find survivors and resources → Survive scripted cold snaps and commit to Order or Faith paths as crises deepen → Endure the final Great Storm; see an epilogue that replays and judges your choices

**재미 요소**
- **[서사] Book of Laws - permanent laws on a cooldown that solve practical problems (e.g. emergency shifts, child labour, extended shifts, food additives, corpse disposal) at a moral and hope cost; later Order or Faith branches lead to totalitarian rule if pushed far.**  
  Each law is reasonable in context, so the player rationalises one small step at a time - the developers call it a boiled-frog effect. The horror arrives when the player realises what kind of leader they became, which is a narrative created entirely by their own choices.  
  패턴: [도덕적 대가가 있는 법과 선택](../patterns/irreversible-moral-tradeoffs.md)
- **[도전] Hope and Discontent meters; if hope falls too low or discontent rises too high, the people exile you (game over).**  
  A second fail state that is social rather than material means you cannot simply optimise production; you must also manage morale, which makes cruel efficiency self-defeating and keeps decisions torn.  
  패턴: [도덕적 대가가 있는 법과 선택](../patterns/irreversible-moral-tradeoffs.md)
- **[도전] Central generator heat radius on a circular grid; overdriving raises stress and risks explosion; scripted temperature drops escalate across the scenario.**  
  One shared heat source makes the city a single organism whose geometry matters, and temperature drops on a known schedule create dread and planning windows - the player braces for the next cold step.  
  패턴: [안전한 집과 위험한 바깥](../patterns/tension-calm-alternation.md)
- **[도전] Citizen demands arrive as promises with deadlines (e.g. build shelters in 2 days); keeping them raises hope, breaking them costs discontent.**  
  Promises turn abstract morale into concrete short-term goals, creating mini tension-release arcs inside the long scenario and letting the player choose which fires to fight.  
  패턴: [기한이 있는 약속](../patterns/deadline-promises.md)
- **[서사] Finite scenario (about 40+ in-game days in A New Home) climaxing in the Great Storm; the team chose not to allow building after the storm.**  
  A known climax gives the whole city a purpose and a story arc; ending at the peak preserves the catharsis instead of diluting it with an endless sandbox.  
  패턴: [끝이 있는 방치형](../patterns/finite-idle-with-ending.md)
- **[감각] Oppressive art and audio - frost creeping across the screen edges as temperature drops, citizen chatter, the generator's roar, a dramatic score.**  
  The interface itself feels cold; sensory pressure makes numbers emotional and amplifies the relief of a warm, lit city. _(가설)_  
  패턴: [세계 안에 녹인 최소 UI](../patterns/diegetic-minimal-ui.md)

**수익 모델:** Premium with paid expansions (The Last Autumn, On The Edge) plus free scenarios and endless mode updates.

**성과**
- 250,000 copies in three days, 1.4 million in the first year, over 5 million within six years
- Nominated for The Game Awards 2018 Best Strategy Game and a BAFTA Narrative award

**따라 하면 안 되는 점**
- Limited replayability of the main scenario once its scripted events are known.
- Moral choices can be gamed once players learn the numbers, turning dilemmas into optimisation.
- Laws are irreversible in the original, which some found punishing (the sequel let players undo laws).

**교훈**
- Present morally costly options as practical problem-solvers and let players slide into them; the realisation is the story.
- Add a social fail state next to the resource one so pure efficiency is not optimal.
- A known final catastrophe gives a builder game a dramatic arc and a natural ending.
- Turn morale into concrete deadline promises the player can keep or break.

<sub>근거 5건 확인됨 · status: draft · 원본: data/games/frostpunk.yaml</sub>
