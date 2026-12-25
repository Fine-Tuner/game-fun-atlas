export const meta = {
  name: 'game-director-eval',
  description: 'Blind A/B: game-director skill vs no-skill baseline on three real briefs, judged by an independent reviewer',
  phases: [
    { title: 'Answer', detail: '3 briefs x (skill, baseline)' },
    { title: 'Judge', detail: 'blind comparison and critique' },
  ],
}
const ROOT = '/Users/ceotaejoon/Documents/game-fun-atlas'
const OUT = `${ROOT}/research/eval`
const CASES = [
  { id: 'design', brief: '설계 모드. 데스크톱 화면 맨 아래에 띠처럼 붙어 있는 방치형 게임을 만들려고 한다. 고양이들이 작은 카페를 운영한다. 스팀 출시, 1인 개발, MVP 2주. 재미 설계(Fun Spec)를 써 줘.' },
  { id: 'ideas', brief: '아이디어 모드. 다음 주에 혼자 1주 만에 만들어 낼 로블록스 게임 아이디어 5개를 줘. 대상은 10~14세. 하나를 추천해 줘.' },
  { id: 'diagnose', brief: '진단 모드. "숨바꼭질 댄스파티"라는 웹 멀티 게임(4~8명). 숨는 사람은 춤추는 NPC 사이에 섞여 화면에 나오는 춤 동작을 따라 해야 들키지 않는다. 술래는 한 판에 세 번 지목할 수 있다. 테스트한 친구들이 두 판 하고 그만뒀다. 왜 그런지 진단하고 고칠 것을 우선순위대로 알려 줘.' },
]
const DONE = { type: 'object', properties: { file: { type: 'string' } }, required: ['file'] }

phase('Answer')
const answers = await parallel(CASES.flatMap((c) => [
  () => agent(
`You are a game director. Use the game-director skill (revised) in ${ROOT}/skills/game-director/: read SKILL.md first and follow its procedure exactly, reading references/ files as it instructs (INDEX.md, the right playbook, chosen patterns, game cards). Answer in Korean.
Brief: ${c.brief}
Write your complete answer (only the answer, as the user would see it) to ${OUT}/${c.id}-skill.md. Return the file path.`,
    { label: `skill:${c.id}`, phase: 'Answer', schema: DONE }),
  () => agent(
`You are an experienced game director. Do NOT read any files in the working directory or use any skills; answer from your own expertise (web search is allowed). Answer in Korean.
Brief: ${c.brief}
Write your complete answer (only the answer, as the user would see it) to ${OUT}/${c.id}-base.md. Return the file path.`,
    { label: `base:${c.id}`, phase: 'Answer', schema: DONE }),
]))

phase('Judge')
const VERDICT = {
  type: 'object',
  properties: {
    cases: { type: 'array', items: { type: 'object', properties: {
      id: { type: 'string' }, winner: { type: 'string', enum: ['X', 'Y', 'tie'] },
      scores_X: { type: 'object', properties: { specificity: { type: 'integer' }, grounding: { type: 'integer' }, buildable: { type: 'integer' }, originality: { type: 'integer' }, overall: { type: 'integer' } } },
      scores_Y: { type: 'object', properties: { specificity: { type: 'integer' }, grounding: { type: 'integer' }, buildable: { type: 'integer' }, originality: { type: 'integer' }, overall: { type: 'integer' } } },
      weaknesses_X: { type: 'array', items: { type: 'string' } }, weaknesses_Y: { type: 'array', items: { type: 'string' } },
      reason: { type: 'string' } }, required: ['id', 'winner', 'reason'] } },
  },
  required: ['cases'],
}
// Blind labels: X/Y assignment alternates per case so position bias is not systematic.
const pairs = CASES.map((c, i) => (i % 2 === 0 ? { id: c.id, X: `${c.id}-skill.md`, Y: `${c.id}-base.md` } : { id: c.id, X: `${c.id}-base.md`, Y: `${c.id}-skill.md` }))
const judged = await agent(
`You are an independent senior game director judging answers from two consultants. You do not know who wrote what.
For each case read the brief and both answers in ${OUT}/:
${pairs.map((p) => `- case ${p.id}: brief = ${JSON.stringify(CASES.find((c) => c.id === p.id).brief)}; answer X = ${p.X}; answer Y = ${p.Y}`).join('\n')}
Score each answer 1-10 on: specificity (concrete mechanics, numbers, minute-by-minute), grounding (claims tied to real games and plausible reasons), buildable (fits the stated team/time), originality (fresh combinations, not a clone of an existing game), overall usefulness to the person who asked. Pick a winner per case and list each answer's weaknesses concretely. Be strict and fair; longer is not better.`,
  { label: 'judge', phase: 'Judge', schema: VERDICT },
)
return { pairs, judged }
