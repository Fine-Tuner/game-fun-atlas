# game-director blind evaluation

Three real briefs (desktop idle cat café design, Roblox ideas for ages 10–14, diagnosing a web hide-and-seek dance party game). For each, one agent answered using the `game-director` skill and one answered without any files or skills. An independent judge scored both blind (X/Y labels alternate per case) on specificity, grounding, buildability, originality and overall usefulness. Script: `research/eval.workflow.js`.

| Round | Design | Ideas | Diagnose |
|---|---|---|---|
| 1 (first skill version) | skill 8 : 7 base | skill 8 : 7 base | skill 7 : 8 base |
| 2 (after fixing round-1 weaknesses) | skill 8 : 7 base | skill 8 : 6 base | skill 8 : 7 base |

Round-1 weaknesses that led to SKILL.md changes: internal jargon (pattern ids, panel scores) in user-facing answers, no day-by-day schedule or tech-risk-first ordering, precedents limited to the atlas, vague technical fixes and no per-role goal check in diagnosis.

One judge, three cases: this is a sanity check, not a benchmark.
