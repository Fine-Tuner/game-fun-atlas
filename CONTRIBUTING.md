# Contributing

## Add a game

1. `cp templates/game.yaml data/games/<id>.yaml`
2. Fill it in. Using an agent to draft is welcome — but **you** are responsible for checking every source you mark as verified.
3. Reference existing patterns in `fun_factors[].patterns`. If none fits, add `data/patterns/<id>.yaml` (see existing files).
4. `npm run check` (validates schemas + cross-references and regenerates `dist/`, `llms.txt`, skill references). Commit the generated files too.
5. Open a PR. New entries stay `status: draft` until a reviewer verifies sources.

### Agent prompt for drafting

> Using the schema in `schema/game.schema.json` and the example `data/games/slay-the-spire.yaml`, draft `data/games/<id>.yaml` for <GAME>. Use only sources you can link. Mark every source `needs_verification: true`. Use `confidence: low` for anything that is your own inference. Do not quote review or article text.

## Review checklist

- [ ] Each `why_it_works` explains player experience, not just restates the mechanic
- [ ] Every evidence link opens and supports the claim → remove `needs_verification`
- [ ] Confidence matches the evidence
- [ ] `lessons` are transferable to other genres
- [ ] No copied text or images
