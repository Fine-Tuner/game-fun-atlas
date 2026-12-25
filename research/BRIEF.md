# Research brief: game fun analysis

You are analysing commercially successful games to find **precisely what makes each one fun**, so a game director can reuse those elements in new games. The output feeds the Game Fun Atlas (`data/games/*.yaml`) and a "game director" skill.

## What to produce per game

Write one file `data/games/<id>.yaml` (kebab-case id, e.g. `hollow-knight-silksong`). Follow `schema/game.schema.json` exactly. Copy the style of `data/games/slay-the-spire.yaml`, but go much deeper. Required depth:

- `category`: the category you were given.
- `ko_title`: Korean title if one is commonly used.
- `summary` (≤300 chars), `unique_hook` (the ONE thing this game does that almost nobody else does), `audience`, `first_minutes` (how the first 5–10 minutes hook a player).
- `core_loop`: 3–8 ordered steps (moment-to-moment → session → long-term).
- `fun_factors`: **4–7 items**. Each one:
  - `kind`: one of sensation, fantasy, narrative, challenge, fellowship, discovery, expression, submission.
  - `mechanic`: the concrete rule/system/presentation the player touches. Be specific (numbers, timings, UI) — "3 card choices after each fight, skippable" not "card rewards".
  - `why_it_works`: the player-psychology reason (tension/release, variable reward, agency, mastery curve, social proof, loss aversion, curiosity gap, etc.). Explain the felt experience, not just the rule.
  - `pattern_candidates`: 1–3 short kebab-case slugs naming the reusable pattern (e.g. `telegraphed-intent`, `sell-the-fantasy-in-first-minute`). Reuse existing ids from `data/patterns/` when they fit.
  - `confidence` + `evidence` (see sourcing rules).
- `hooks`: from `data/taxonomy.yaml` only (low_price, short_session, streamer_friendly, early_access_iteration, word_of_mouth, genre_revival, free_updates, co_op).
- `success_signals`: sales/players/awards/chart positions with a source.
- `monetization`: model and how it ties into the fun (essential for mobile; one line for premium games).
- `criticisms`: 2–4 things players/critics disliked — so others don't copy the weak parts.
- `lessons`: 3–5 transferable, genre-agnostic takeaways.
- `status: draft`, `contributors: [atlas-research-agent]`.

## Sourcing rules (important)

- Actively look for **people who analysed the game**: GDC talks/postmortems, Game Developer (gamedeveloper.com) articles, developer interviews, Deconstructor of Fun, Mobile Free to Play, GameRefinery/Naavik deconstructions, Pocketgamer.biz, design YouTube essays (e.g. Game Maker's Toolkit) and Korean coverage (인벤, 디스이즈게임, 게임메카, 루리웹 분석글) for Korean games. Steam store pages and review summaries are fine for player sentiment.
- Use WebSearch and WebFetch (load them with ToolSearch if deferred). Spend most effort on reading 2–4 good analyses per game, not on many shallow searches.
- `needs_verification: false` ONLY if you actually opened the URL and it supports the claim. Otherwise `true`. Never invent URLs; omit `url` if you don't have one.
- `confidence: high` = developer-stated or hard data; `medium` = multiple independent analyses agree; `low` = your own inference.
- **Copyright**: summarise in your own words. No quotes longer than 15 words, no copied review text.

## Also produce: candidate patterns for your category

Write `research/candidates/<category>.yaml`: a list of the reusable fun elements you found that would be worth putting into OTHER games. Format:

```yaml
- slug: telegraphed-intent
  name: Telegraphed intent
  kinds: [challenge]
  description: One or two sentences.
  how_to_apply: [concrete steps]
  pitfalls: [what goes wrong]
  fits_genres: [roguelite, tactics, boss-fights]
  source_games: [slay-the-spire, into-the-breach]
  why_transferable: Why this works outside the original game.
  implementation_cost: low | medium | high   # for a small team making games fast
```

Aim for 15–30 candidates per category. Prefer specific, actionable elements over generic advice ("make it fun"). Include the signature "unique hook" ideas too.

## Finish

1. Run `node scripts/validate.mjs data/games/<file>.yaml ...` for your files and fix every error. (Unknown `patterns` ids fail validation — put proposals in `pattern_candidates`, not `patterns`.)
2. Make sure `research/candidates/<category>.yaml` parses as YAML: `node -e "require('yaml').parse(require('fs').readFileSync('research/candidates/<category>.yaml','utf8'))"`.
3. Do not edit any other files. Do not commit.
