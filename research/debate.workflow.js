export const meta = {
  name: 'fun-pattern-debate',
  description: 'Cluster candidate fun elements, score them with a 4-lens panel, rebut, and let a chief director finalize a deduplicated pattern library',
  phases: [
    { title: 'Cluster', detail: 'merge ~350 candidates into distinct clusters' },
    { title: 'Panel', detail: '4 lenses score every cluster independently' },
    { title: 'Rebuttal', detail: 'devil\'s advocate challenges keeps and drops' },
    { title: 'Decide', detail: 'chief director writes final data/patterns and mapping' },
  ],
}

const ROOT = '/Users/ceotaejoon/Documents/game-fun-atlas'
const DONE = {
  type: 'object',
  properties: { count: { type: 'integer' }, notes: { type: 'string' } },
  required: ['count'],
}

phase('Cluster')
const clusters = await agent(
`You are the research lead for a game-design pattern library. Working directory: ${ROOT}.
Inputs: every file in research/candidates/*.yaml (candidate reusable fun elements proposed by category researchers), the existing seed patterns in data/patterns/*.yaml, and research/all-slugs.txt (every pattern_candidates slug used inside data/games, with counts).

Task: merge duplicates and near-duplicates into DISTINCT clusters. Two candidates belong together when a designer would implement them the same way and they create the same player feeling; keep them apart when the mechanic or the feeling differs (e.g. "pick 1 of 3 upgrades" vs "draft from a shared pool" are different). Keep genuinely unique signature hooks as their own clusters even if only one game uses them. Drop pure platitudes ("polish matters") unless they carry a concrete, actionable mechanic.

Write research/clusters.yaml as a YAML list. Each cluster:
  id (kebab-case, short, descriptive), name, ko (Korean name), kinds (LeBlanc 8: sensation fantasy narrative challenge fellowship discovery expression submission), description (2-3 sentences, concrete), how_to_apply (3-5 steps, merged best), pitfalls (2-4), fits_categories (from: roguelite coop-social survival-sandbox cozy-sim action-platformer narrative-puzzle strategy-tactics mobile-rpg-idle mobile-casual-competitive idle-incremental roblox), source_games (game ids), merged_slugs (EVERY candidate slug and game pattern_candidates slug folded into this cluster), cost (low|medium|high for a small team), why_transferable.
Every slug from the candidate files and from research/all-slugs.txt must appear in exactly one cluster's merged_slugs, or in a final list you write at research/clusters-dropped.yaml with a reason.
Validate that both files parse: node -e "require('yaml').parse(require('fs').readFileSync('research/clusters.yaml','utf8'))".
Return count = number of clusters.`,
  { label: 'cluster', phase: 'Cluster', schema: DONE },
)
log(`clusters: ${clusters?.count}`)

const LENSES = [
  { key: 'producer', who: 'a rapid indie producer who ships a new small game every 1-2 weeks', ask: 'Fun per dev-hour: can a 1-3 person team build a satisfying version quickly? Does it scale down to an MVP without losing the feeling? Penalise patterns that only work with huge content budgets.' },
  { key: 'psychology', who: 'a player-psychology and UX researcher', ask: 'Does the mechanic reliably create the claimed feeling (flow, curiosity, mastery, agency, anticipation, belonging)? How strong is the evidence across the source games? Penalise vague or unproven claims and manipulative mechanics that create regret rather than fun.' },
  { key: 'transfer', who: 'a creative director who mixes genres to make original games', ask: 'Does it work outside its original genre? Is it distinct from other clusters (flag duplicates with merge_into)? Could it be the memorable hook of a new game? Penalise patterns that are just genre conventions with no transfer value.' },
  { key: 'market', who: 'a market and live-ops analyst covering Steam, mobile and Roblox', ask: 'Does it drive discovery, retention, word of mouth, streaming/clips or ethical monetization? Is it proven in commercial hits of the last few years? Note ethical or regulatory risks (gacha, gambling-like loops, minors).' },
]
const REVIEW = {
  type: 'object',
  properties: { reviewed: { type: 'integer' }, top10: { type: 'array', items: { type: 'string' } }, bottom10: { type: 'array', items: { type: 'string' } } },
  required: ['reviewed'],
}

phase('Panel')
const panel = await parallel(LENSES.map((l) => () => agent(
`You are ${l.who}, sitting on a review panel for a game-design pattern library. Working directory: ${ROOT}.
Read research/clusters.yaml completely. When you need detail on a source game, open data/games/<id>.yaml.
Your lens: ${l.ask}
Score EVERY cluster independently (do not coordinate with other reviewers). Write research/reviews/${l.key}.yaml as a YAML list, one entry per cluster:
  id, score (1-5 integer), verdict (keep | merge_into:<other-id> | drop | split), reason (one or two sentences, specific to your lens), improve (optional: a sharper how-to-apply step or pitfall from your lens).
Be discriminating: use the full 1-5 range; no more than about a third of clusters should get 5.
Validate the YAML parses. Return reviewed count and your top10/bottom10 ids.`,
  { label: `panel:${l.key}`, phase: 'Panel', schema: REVIEW },
)))
log(`panel done: ${panel.filter(Boolean).length}/4`)

phase('Rebuttal')
await agent(
`You are the devil's advocate on a game-design review panel. Working directory: ${ROOT}.
Read research/clusters.yaml and the four reviews in research/reviews/{producer,psychology,transfer,market}.yaml.
1. Find CONTESTED clusters: score spread >= 2 between reviewers, or conflicting verdicts (keep vs drop/merge).
2. Find likely mistakes: clusters the panel would KEEP that are really duplicates, platitudes or genre conventions; and clusters the panel would DROP that are actually strong, unusual signature hooks a new game could be built around (the library must keep memorable hooks, not just safe basics).
3. For each, argue the opposite case concretely, citing source games (open data/games/<id>.yaml when needed).
Write research/reviews/rebuttal.yaml: a list of {id, panel_lean (keep|drop|merge), argument, recommended (keep|drop|merge_into:<id>|split:<new ids>)}.
Validate the YAML parses. Return count = number of entries.`,
  { label: 'rebuttal', phase: 'Rebuttal', schema: DONE },
)

phase('Decide')
const final = await agent(
`You are the chief game director with final say over the pattern library. Working directory: ${ROOT}.
Read research/clusters.yaml, research/reviews/{producer,psychology,transfer,market}.yaml and research/reviews/rebuttal.yaml. Read schema/pattern.schema.json.

Decide for every cluster: keep, merge, split or drop. Principles: no duplicates (one pattern per distinct mechanic+feeling); keep memorable signature hooks even if niche; drop platitudes and pure genre conventions; prefer what a small team shipping fast can use. A useful library is probably 100-170 patterns; do not pad, do not over-prune.

Then write the FINAL library:
1. Delete every file in data/patterns/ and write one data/patterns/<id>.yaml per kept pattern, valid against schema/pattern.schema.json: id, name, ko, kinds, tier (core = broadly useful foundation, signature = memorable hook that can define a game, situational = strong in specific genres), description, why_transferable, how_to_apply (3-6 concrete steps, fold in the reviewers' best "improve" notes), pitfalls (2-5, include ethical warnings where the market reviewer raised them), keywords (English and Korean search words), related (ids of other FINAL patterns that combine well; must exist), fits_categories, cost, scores (producer/psychology/transfer/market = the reviewers' scores, adjusted if you merged), debate_note (one sentence on the disagreement and how you resolved it, only where there was one).
2. Write research/mapping.yaml: a mapping from EVERY slug in research/all-slugs.txt and every cluster id and every old seed pattern id to a final pattern id, or to null if dropped. Format: "slug: final-id".
3. Run node scripts/validate.mjs. Game files may fail only because their old \`patterns\` ids no longer exist; that is expected and will be fixed by a script that applies mapping.yaml. Every data/patterns file must be valid and every related id must exist.
Return count = number of final patterns, notes = a short summary of the biggest merges and drops.`,
  { label: 'chief-director', phase: 'Decide', schema: DONE },
)
return { clusters: clusters?.count, panel: panel.map((p, i) => ({ lens: LENSES[i].key, ...(p || {}) })), final }
