export const meta = {
  name: 'category-playbooks',
  description: 'Write one design playbook per game category from the analysed games and the final pattern library, then a cross-category critic pass',
  phases: [
    { title: 'Write', detail: 'one agent per category writes data/playbooks/<category>.yaml' },
    { title: 'Critique', detail: 'cross-category critic removes duplication and fills gaps' },
  ],
}

const ROOT = '/Users/ceotaejoon/Documents/game-fun-atlas'
const CATS = ['roguelite', 'coop-social', 'survival-sandbox', 'cozy-sim', 'action-platformer', 'narrative-puzzle', 'strategy-tactics', 'mobile-rpg-idle', 'mobile-casual-competitive', 'idle-incremental', 'roblox']
const DONE = { type: 'object', properties: { ok: { type: 'boolean' }, notes: { type: 'string' } }, required: ['ok'] }

phase('Write')
const written = await parallel(CATS.map((c) => () => agent(
`You are a veteran game director writing the design playbook for the \`${c}\` category. Working directory: ${ROOT}.
Read: schema/playbook.schema.json; skills/game-director/references/INDEX.md (the final pattern library, one line each); every data/games/*.yaml whose \`category: ${c}\` (use grep -l "category: ${c}$" data/games/*.yaml); and the full pattern files data/patterns/<id>.yaml for patterns those games use. Skim other categories' games only if a cross-genre pattern clearly applies.

Write data/playbooks/${c}.yaml, valid against the schema. Guidance per field:
- player_promise: what players of this category actually come for (the felt experience), grounded in the games.
- core_loop_archetypes: 2-4 distinct loop shapes seen in the hits, each with loop steps (30-second → session → long-term), example game ids and when_to_use.
- must_have_patterns: 4-8 FINAL pattern ids without which the category feels broken. signature_patterns: 5-10 ids that can make a game in this category memorable/different.
- combos: 3-6 pattern pairings/triples that amplify each other, with the effect.
- first_10_minutes: concrete minute-by-minute principles drawn from how the hits open.
- session_and_retention, monetization (ethical; include what backfired), virality (clips, streamers, friends, store page), common_failures (from game criticisms and genre graveyards), checklist (8-12 yes/no checks a director runs on a new design).
- fresh_twists: 4-8 under-explored combinations a small team could ship to stand out (cross-genre grafts are welcome; ground each in patterns that exist).
- reference_games: the category's game ids, best first.
Use ONLY pattern ids that exist in data/patterns and game ids that exist in data/games. Be concrete and specific; no generic advice like "make it polished". English text, with ko as the Korean category name.
Run node scripts/validate.mjs and fix every error in your file. Do not edit other files. Return ok and a one-line note.`,
  { label: `playbook:${c}`, phase: 'Write', schema: DONE },
)))
log(`playbooks written: ${written.filter((w) => w && w.ok).length}/${CATS.length}`)

phase('Critique')
const critique = await agent(
`You are the editor-in-chief of a game-director knowledge base. Working directory: ${ROOT}.
Read all data/playbooks/*.yaml, skills/game-director/SKILL.md and skills/game-director/references/INDEX.md.
Fix problems directly in the playbook files:
1. Duplication: the same advice repeated across playbooks in near-identical words. Keep it where it matters most and make the others category-specific.
2. Generic filler: replace vague lines with concrete, game-grounded ones (cite game ids in the text where useful).
3. Gaps: a category missing an obviously important pattern or failure mode that its games show.
4. Wrong ids: every pattern and game id must exist.
Then run node scripts/validate.mjs and fix all errors. Return ok and notes listing what you changed and any problems you saw in SKILL.md (do not edit SKILL.md).`,
  { label: 'editor-in-chief', phase: 'Critique', schema: DONE },
)
return { written: written.map((w, i) => ({ category: CATS[i], ...(w || { ok: false }) })), critique }
