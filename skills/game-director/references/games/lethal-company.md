# Lethal Company (리썰 컴퍼니)
2023 · Zeekerss · co-op, horror, extraction, roguelite · [협동·파티·소셜](coop-social.md)
**고유 훅:** A horror game designed to be laughed at - Zeekerss calls it a game about laughing at death - where proximity voice chat makes friends vanish mid-sentence and the dead stay in the call to commentate.
Four employees loot scrap from procedurally generated facilities on hostile moons to hit a rising profit quota, while proximity voice and slapstick monsters turn death into comedy.

**대상:** Groups of 2-4 friends on voice chat, streamers and clip makers, players who like horror more as a shared joke than as a solo ordeal.

**첫 5~10분:** You spawn in the ship orbiting a moon, read a few terminal commands, land, and walk into a dark facility with a flashlight. Someone gets separated, their voice fades, a scream echoes down a corridor, and the survivors carry a cash register back to the ship before midnight. The first quota deadline is visible from minute one.

**코어 루프:** Route the ship to a moon via the terminal (riskier moons pay better and may cost credits) → Enter the procedurally generated facility in a group; split up to cover ground → Find scrap (4 hand slots plus weight), avoid traps and creatures, keep in voice range or use walkie-talkies → One player stays on the ship terminal to watch the radar, open doors and disable turrets → Return before the ship auto-departs at midnight; if nobody alive is aboard, the scrap is lost → Sell scrap at the Company moon to meet the 3-day quota; quotas rise every cycle → Spend credits on tools and ship furniture; fail a quota and the crew is ejected into space

**재미 요소**
- **[교류] Proximity voice chat with room echo; you hear teammates only when close or via walkie-talkies; dead players' voices are cut off for the living but keep talking with each other.**  
  Communication itself becomes a resource you can lose. The moment a friend's voice cuts out mid-scream is scarier than any monster, and the dead commentating together converts fear into laughter, so the session alternates between terror and comedy.  
  패턴: [거리 기반 음성 채팅](../patterns/proximity-voice-as-mechanic.md), [죽은 사람들의 관전 수다](../patterns/dead-chat-commentary.md)
- **[도전] Profit quota due every 3 days that rises each cycle; selling price and moon choice are the levers; failing means game over for the whole crew.**  
  A clear shared number gives the chaos a purpose and a ticking clock. Greed vs safety ("one more trip inside?") is decided as a group, so arguments about risk are part of the fun and the run builds toward a dramatic last day.  
  패턴: [짧은 마감의 오르는 할당량](../patterns/rising-quota-pressure.md), [욕심과 안전 사이](../patterns/greed-vs-tempo.md)
- **[도전] Ship autopilot leaves at midnight; heavy two-handed scrap blocks ladders and slows you; scrap is lost if the whole crew dies.**  
  Hauling loot is a physical commitment that makes you vulnerable, so every big item is a tense escort mission. The midnight timer forces a "leave now or risk it all" decision every day.  
  패턴: [들고 돌아와야 내 것](../patterns/extract-or-lose-it.md)
- **[발견] Creatures with single readable rules - the Bracken flees when looked at, the Coil-head moves only when unobserved, the Thumper is fast but turns poorly, the Jester winds up then hunts everyone - learned by dying.**  
  Each monster is a puzzle with one rule, so the first encounter is a scary mystery and later ones become mastery ("everyone look at it!"). Learning happens socially - the group shares discoveries and tells each other stories of how they died.  
  패턴: [괴물마다 규칙 하나](../patterns/one-rule-per-monster.md)
- **[교류] Asymmetric ship operator role - the player at the terminal sees teammates on a radar, can open blast doors and disable turrets and landmines by typing codes.**  
  Gives a less brave or dead-weight player a vital job and creates a radio-operator fantasy; information asymmetry between the operator and the people inside creates frantic, funny coordination.  
  패턴: [친구끼리 나누는 역할](../patterns/friend-squad-roles.md)
- **[감각] Lo-fi, grainy visuals with minimal UI that appears only when needed (e.g. climb prompt at the ladder), strong sound design and ragdoll deaths.**  
  Low-fidelity hides detail so the imagination fills the dark, and an unobtrusive UI keeps the horror tension. Ragdoll deaths make the end of a life a punchline instead of a punishment.  
  패턴: [허우적대는 몸 개그](../patterns/clumsy-body-comedy.md), [세계 안에 녹인 최소 UI](../patterns/diegetic-minimal-ui.md), [제약에서 나온 독특한 화풍](../patterns/distinctive-constrained-art-style.md)

**수익 모델:** Premium, about US$10, no microtransactions; low price makes a whole friend group buy in together.

**성과**
- Concurrent players grew from about 611 shortly after the October 2023 launch to over 43,000 three weeks later, then about 100,000 in November; estimated over 10 million copies sold by January 2024
- Won Steam Award Better With Friends 2023, Golden Joystick Best Early Access Game 2024 and Streamer Awards Stream Game of the Year

**따라 하면 안 되는 점**
- Limited content and missing systems at launch; long-term groups exhaust moons and monsters quickly.
- Solo play is weak; the game relies on friends to supply the fun.
- Rough visuals and occasional bugs/desync; heavy reliance on mods for variety.
- Updates were slow and sparse for a solo developer.

**교훈**
- Make communication a resource that can be cut; losing a friend's voice is a stronger scare than a monster.
- Let the dead keep talking - it turns failure into a comedy show and keeps eliminated players engaged.
- A single rising number plus a hard daily deadline gives emergent chaos a clear spine.
- Design monsters around one learnable rule so groups can discover and teach them.
- Horror and slapstick reinforce each other in co-op; tension makes the release of laughter bigger.

<sub>근거 7건 확인됨 · status: draft · 원본: data/games/lethal-company.yaml</sub>
