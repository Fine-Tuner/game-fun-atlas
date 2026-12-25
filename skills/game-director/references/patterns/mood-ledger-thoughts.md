# 마음이 흔들리는 유닛 (`mood-ledger-thoughts`)
**Units with fragile minds** — 시그니처 훅 · 재미: 서사, 도전 · 제작 비용: 보통  
패널 점수: 제작 3 · 심리 4 · 이식 4 · 시장 3 (5점 만점)
Each character's inner state is visible as a list of short named thoughts with values ("ate without table -3"), and when the total falls past a threshold the character acts on their own, breaking down or, rarely, rising to the moment. Units stop being tools and start feeling like people whose behaviour surprises you; the stress-meter variant (Darkest Dungeon) adds a breaking-point roll that usually yields an affliction and occasionally a heroic virtue.

**왜 다른 게임에도 통하나:** Legible inner life makes simulated characters feel like people in any sim.

**적용법**
- Log game events as short thoughts with a plus or minus value and a duration, worded in the character's voice.
- Sum them into one mood or stress number, show its sources on hover, and let traits change which thoughts appear or how strongly.
- Set thresholds where behaviour changes without the player's command (refusing orders, wandering off, barking at allies).
- At the extreme threshold roll for a named breakdown, and keep a small chance (for example 1 in 4 or rarer) of a positive virtue so the moment can become legendary.
- Give the player indirect tools to manage mood (rest, food, décor, relationships) rather than a direct fix button.

**다른 장르에 옮기면:** In a racing management game, each driver shows thoughts like "teammate got the new engine -8", and a driver who crosses the threshold may ignore team orders on the final lap.

**함정**
- Long thought lists become micromanagement at large colony sizes; surface only the top few.
- Generated stories blur together without enough distinct thoughts and traits.
- Losing control of a unit at a key moment can feel unfair rather than dramatic (a Darkest Dungeon criticism); telegraph rising stress.

**잘 맞는 카테고리:** 생존·샌드박스·자동화, 코지·생활·직업 시뮬, 전략·전술·디펜스

**실제 게임 사례**
- **[Cult of the Lamb (컬트 오브 더 램)](../games/cult-of-the-lamb.md)**: Each follower has a name, look, traits (for example Faithful, Lazy, Cannibal) and ages, gets sick and dies; followers marry, dissent, and make demands; you can name them after friends or chat.
- **[Darkest Dungeon (다키스트 던전)](../games/darkest-dungeon.md)**: Stress meter (visible numbers like +20 Stress) rises from crits, darkness, curios and allies dying; at 100 an Affliction check usually yields an affliction (Selfish, Abusive, Hopeless, Paranoid, Fearful, Masochistic, Irrational) and occasionally a Virtue (Stalwart, Courageous, Focused, Powerful, Vigorous).
- **[RimWorld (림월드)](../games/rimworld.md)**: Colonists have fixed traits, backstories, skills, needs and a mood ledger of thoughts (e.g. "ate without table -3", "saw corpse -5"); low mood triggers mental breaks; relationships, rivalries and grief form automatically.

**같이 쓰면 좋은 패턴:** [소모되는 용병 명단](../patterns/expendable-roster.md), [조종 말고 지휘](../patterns/command-not-control.md), [AI 이야기꾼 감독](../patterns/ai-storyteller-director.md), [욕구는 벌이 아니라 버프](../patterns/needs-as-buffs.md), [정신력 자원](../patterns/sanity-as-resource.md)

> 패널 토론: Stress-and-breaking-point scored 3453 but expresses the same "units as fragile people" feeling; merged as the threshold variant.
