// Renders the atlas into the game-director skill's reference files.
//   skills/game-director/references/INDEX.md
//   skills/game-director/references/playbooks/<category>.md
//   skills/game-director/references/CATALOG.md
//   skills/game-director/references/patterns/<id>.md
//   skills/game-director/references/games/<id>.md and games/<category>.md
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { ROOT, buildAtlas } from "../lib/load.mjs";

const atlas = buildAtlas();
const { taxonomy } = atlas;
const OUT = join(ROOT, "skills", "game-director", "references");
for (const d of ["playbooks", "patterns", "games"]) rmSync(join(OUT, d), { recursive: true, force: true });
rmSync(join(OUT, "CATALOG.md"), { force: true });
for (const d of ["playbooks", "patterns", "games"]) mkdirSync(join(OUT, d), { recursive: true });

const cats = taxonomy.categories;
const kinds = taxonomy.fun_kinds;
const patById = new Map(atlas.patterns.map((p) => [p.id, p]));
const gameById = new Map(atlas.games.map((g) => [g.id, g]));
const primaryKind = (p) => p.kinds[0];
const patLink = (id, from = "") => {
  const p = patById.get(id);
  return p ? `[${p.ko ?? p.name}](${from}patterns/${id}.md)` : `\`${id}\``;
};
const gameName = (id) => {
  const g = gameById.get(id);
  return g ? (g.ko_title && g.ko_title !== g.title ? `${g.title} (${g.ko_title})` : g.title) : id;
};
const list = (arr, f = (x) => x) => (arr ?? []).map((x) => `- ${f(x)}`).join("\n");
const write = (rel, text) => writeFileSync(join(OUT, rel), text.trim() + "\n");
const TIER_KO = { core: "기본기", signature: "시그니처 훅", situational: "장르 특화" };
const COST_KO = { low: "낮음", medium: "보통", high: "높음" };

// ---------- patterns/<id>.md ----------
for (const p of atlas.patterns) {
  const ex = [...new Map(p.examples.map((e) => [e.game, e])).values()].slice(0, 6).map((e) => `- **[${gameName(e.game)}](../games/${e.game}.md)**: ${e.mechanic}`).join("\n");
  const sc = p.scores ? `제작 ${p.scores.producer ?? "-"} · 심리 ${p.scores.psychology ?? "-"} · 이식 ${p.scores.transfer ?? "-"} · 시장 ${p.scores.market ?? "-"} (5점 만점)` : "";
  write(`patterns/${p.id}.md`, [
    `# ${p.ko ?? p.name} (\`${p.id}\`)`,
    `**${p.name}** — ${TIER_KO[p.tier] ?? "미분류"} · 재미: ${p.kinds.map((k) => kinds[k]?.ko ?? k).join(", ")} · 제작 비용: ${COST_KO[p.cost] ?? "-"}${sc ? `  \n패널 점수: ${sc}` : ""}`,
    "",
    p.description,
    p.why_transferable ? `\n**왜 다른 게임에도 통하나:** ${p.why_transferable}` : "",
    `\n**적용법**\n${list(p.how_to_apply)}`,
    p.twist_example ? `\n**다른 장르에 옮기면:** ${p.twist_example}` : "",
    `\n**함정**\n${list(p.pitfalls)}`,
    p.fits_categories?.length ? `\n**잘 맞는 카테고리:** ${p.fits_categories.map((c) => cats[c]?.ko ?? c).join(", ")}` : "",
    ex ? `\n**실제 게임 사례**\n${ex}` : "",
    p.related?.length ? `\n**같이 쓰면 좋은 패턴:** ${p.related.map((r) => patLink(r, "../")).join(", ")}` : "",
    p.debate_note ? `\n> 패널 토론: ${p.debate_note}` : "",
  ].filter(Boolean).join("\n"));
}

// ---------- games/<id>.md + games/<category>.md ----------
const byCat = new Map();
for (const g of atlas.games) {
  const c = g.category ?? "uncategorized";
  if (!byCat.has(c)) byCat.set(c, []);
  byCat.get(c).push(g);
}
for (const g of atlas.games) {
  const verified = g.fun_factors.flatMap((f) => f.evidence ?? []).filter((e) => e.url && e.needs_verification === false).length;
  const ff = g.fun_factors.map((f) => {
    const pats = (f.patterns ?? []).map((id) => patLink(id, "../")).join(", ");
    return `- **[${kinds[f.kind]?.ko ?? f.kind}] ${f.mechanic}**  \n  ${f.why_it_works}${f.confidence === "low" ? " _(가설)_" : ""}${pats ? `  \n  패턴: ${pats}` : ""}`;
  }).join("\n");
  write(`games/${g.id}.md`, [
    `# ${gameName(g.id)}`,
    `${g.year} · ${g.developer} · ${g.genres.join(", ")} · [${cats[g.category]?.ko ?? g.category}](${g.category}.md)`,
    "",
    g.unique_hook ? `**고유 훅:** ${g.unique_hook}` : "",
    g.summary,
    g.audience ? `\n**대상:** ${g.audience}` : "",
    g.first_minutes ? `\n**첫 5~10분:** ${g.first_minutes}` : "",
    `\n**코어 루프:** ${g.core_loop.join(" → ")}`,
    `\n**재미 요소**\n${ff}`,
    g.monetization ? `\n**수익 모델:** ${g.monetization}` : "",
    g.success_signals?.length ? `\n**성과**\n${list(g.success_signals, (x) => x.signal)}` : "",
    g.criticisms?.length ? `\n**따라 하면 안 되는 점**\n${list(g.criticisms)}` : "",
    g.lessons?.length ? `\n**교훈**\n${list(g.lessons)}` : "",
    `\n<sub>근거 ${verified}건 확인됨 · status: ${g.status} · 원본: data/games/${g.id}.yaml</sub>`,
  ].filter(Boolean).join("\n"));
}
for (const [c, games] of byCat) {
  games.sort((a, b) => a.title.localeCompare(b.title));
  write(`games/${c}.md`, `# ${cats[c]?.ko ?? c} 게임 (${games.length}개)\n\n${atlas.playbooks.some((p) => p.id === c) ? `플레이북: [${cats[c]?.ko}](../playbooks/${c}.md)\n\n` : ""}| 게임 | 고유 훅 |\n|---|---|\n${games.map((g) => `| [${gameName(g.id)}](${g.id}.md) | ${(g.unique_hook ?? g.summary).replace(/\|/g, "/")} |`).join("\n")}`);
}

// ---------- playbooks/<category>.md ----------
for (const pb of atlas.playbooks) {
  const arche = pb.core_loop_archetypes.map((a) => `### ${a.name}\n${a.when_to_use ? `${a.when_to_use}\n\n` : ""}${a.loop.join(" → ")}  \n예: ${a.examples.map(gameName).join(", ")}`).join("\n\n");
  const combos = (pb.combos ?? []).map((c) => `- ${c.patterns.map((id) => patLink(id, "../")).join(" + ")}: ${c.effect}`).join("\n");
  const sec = (title, arr, f) => (arr?.length ? `\n## ${title}\n${list(arr, f)}` : "");
  write(`playbooks/${pb.id}.md`, [
    `# ${pb.ko} 플레이북 (${pb.name})`,
    `\n## 플레이어가 이 장르에 오는 이유\n${pb.player_promise}`,
    `\n## 코어 루프 원형\n${arche}`,
    sec("필수 패턴 (기본기)", pb.must_have_patterns, (id) => patLink(id, "../")),
    sec("시그니처 패턴 (차별화 후보)", pb.signature_patterns, (id) => patLink(id, "../")),
    combos ? `\n## 잘 맞는 조합\n${combos}` : "",
    sec("첫 10분 설계", pb.first_10_minutes),
    sec("세션·리텐션", pb.session_and_retention),
    sec("수익화", pb.monetization),
    sec("입소문·바이럴", pb.virality),
    sec("흔한 실패", pb.common_failures),
    sec("아직 덜 파인 차별화 아이디어", pb.fresh_twists),
    sec("디렉터 체크리스트", pb.checklist, (x) => `[ ] ${x}`),
    sec("참고 게임", pb.reference_games, (id) => `[${gameName(id)}](../games/${id}.md) — ${gameById.get(id)?.unique_hook ?? ""}`),
  ].filter(Boolean).join("\n"));
}

// ---------- INDEX.md (small) + CATALOG.md (one line per pattern) ----------
const catRows = Object.entries(cats).map(([id, c]) => {
  const n = byCat.get(id)?.length ?? 0;
  const pb = atlas.playbooks.some((p) => p.id === id) ? `[플레이북](playbooks/${id}.md)` : "-";
  return `| ${c.ko} | \`${id}\` | ${pb} | [게임 ${n}개](games/${id}.md) |`;
}).join("\n");
const byKind = Object.keys(kinds).map((k) => {
  const ps = atlas.patterns.filter((p) => primaryKind(p) === k).sort((a, b) => a.id.localeCompare(b.id));
  return `**${kinds[k].ko}** (${ps.length}): ` + ps.map((p) => `[${p.ko ?? p.name}](patterns/${p.id}.md)${p.tier === "signature" ? "★" : ""}`).join(" · ");
}).join("\n\n");
write("INDEX.md", `# 게임 디렉터 레퍼런스 목차

게임 ${atlas.games.length}개 · 패턴 ${atlas.patterns.length}개 · 플레이북 ${atlas.playbooks.length}개. 재미 분류는 LeBlanc의 8가지 재미를 따른다.

## 카테고리

| 카테고리 | id | 플레이북 | 게임 목록 |
|---|---|---|---|
${catRows}

## 재미 종류

${Object.entries(kinds).map(([id, k]) => `- \`${id}\` ${k.ko}: ${k.description}`).join("\n")}

## 패턴 (주 재미 종류별, ★ = 시그니처 훅)

${byKind}

패턴 한 줄 설명 전체: [CATALOG.md](CATALOG.md). 개별 정의: \`patterns/<id>.md\`. 게임 카드: \`games/<id>.md\`.
`);
const tierOrder = ["core", "signature", "situational"];
write("CATALOG.md", `# 패턴 카탈로그 (${atlas.patterns.length}개)\n\n` + tierOrder.map((t) => {
  const ps = atlas.patterns.filter((p) => p.tier === t).sort((a, b) => a.id.localeCompare(b.id));
  return `## ${TIER_KO[t]} (${ps.length})\n` + ps.map((p) => `- [${p.ko ?? p.name}](patterns/${p.id}.md) \`${p.id}\` [${p.kinds.join(",")}] 비용 ${COST_KO[p.cost] ?? "-"} — ${p.description.split(/(?<=[.!?])\s/)[0]}`).join("\n");
}).join("\n\n"));

console.log(`✓ game-director skill: ${atlas.games.length} game cards, ${atlas.patterns.length} patterns, ${atlas.playbooks.length} playbooks`);

// ---------- link check ----------
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { dirname, normalize } from "node:path";
const SKILL = join(ROOT, "skills", "game-director");
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const broken = [];
for (const f of walk(SKILL).filter((f) => f.endsWith(".md"))) {
  for (const m of readFileSync(f, "utf8").matchAll(/\]\(([^)#\s]+\.md)/g)) {
    if (m[1].startsWith("http")) continue;
    if (!existsSync(normalize(join(dirname(f), m[1])))) broken.push(`${f.replace(SKILL + "/", "")} -> ${m[1]}`);
  }
}
if (broken.length) {
  console.error(`✗ ${broken.length} broken links in skill:\n  ` + broken.slice(0, 20).join("\n  "));
  process.exit(1);
}
