# Game Fun Atlas

**잘된 게임이 _왜_ 재밌는지를 구조화하고 근거를 붙여 공개하는 데이터. AI 에이전트와, 에이전트로 게임을 만드는 개발자를 위해 만들었습니다.**

요즘 게임 개발자는 에이전트에게 "내 게임에 뭘 넣어야 해?"라고 묻고, 에이전트는 매번 같은 히트작을 처음부터 다시 리서치합니다. 그러면서 토큰을 쓰고, 출처 없는 추측을 내놓습니다. Game Fun Atlas는 그 리서치를 **한 번, 공개적으로** 해 둡니다.

- **게임 121개**: 11개 카테고리. 스팀 히트작, 유명 인디, 모바일 매출·다운로드 상위작(메이플 키우기, 버섯커 키우기, Royal Match 등), 로블록스 인기 체험(2016~2026). 게임마다 고유 훅, 첫 10분, 코어 루프, 재미 요소 4~7개(구체적 메커닉, 재미 종류, 그 뒤의 플레이어 심리), 수익 모델, 비판점, 교훈을 담았습니다. 재미 요소는 모두 651개이고, 인용한 출처의 약 76%는 조사자가 직접 열어 확인했습니다.
- **패턴 190개**: 그 게임들에서 뽑은 재사용 가능한 재미 요소입니다. 관점이 다른 리뷰 패널 넷(빠른 인디 제작자, 플레이어 심리, 장르 이식, 시장)이 중복을 걸러 채점했고, 반론 담당이 이의를 제기한 뒤 최종 디렉터가 확정했습니다. 패턴마다 적용법, 다른 장르로 옮긴 예, 함정(윤리 경고 포함), 사용한 게임이 있습니다.
- **카테고리 플레이북 11개**: 플레이어가 그 장르에 오는 이유, 코어 루프 원형, 필수·시그니처 패턴, 조합, 첫 10분, 리텐션, 수익화, 입소문, 흔한 실패, 차별화 아이디어, 디렉터 체크리스트.
- **분류 체계 하나**: [LeBlanc의 8가지 재미](data/taxonomy.yaml)로 통일해 필터링과 비교가 일관됩니다.

## 사용법

### 1. MCP 서버

```bash
claude mcp add game-fun-atlas -- npx -y game-fun-atlas
```

Claude Desktop은 [최신 릴리스](https://github.com/Fine-Tuner/game-fun-atlas/releases/latest)에서 `game-fun-atlas.mcpb`를 받아 열면 바로 설치됩니다.

다른 클라이언트는 `mcpServers` 설정에 `{"command": "npx", "args": ["-y", "game-fun-atlas"]}`를 넣으면 됩니다. [공식 MCP Registry](https://registry.modelcontextprotocol.io)에는 `io.github.Fine-Tuner/game-fun-atlas`로 등록됩니다.

도구: `search_games`, `get_game`, `list_patterns`, `get_pattern`, `list_categories`, `get_playbook`, `suggest_patterns`. `suggest_patterns`는 한국어 컨셉도 패턴 키워드로 매칭합니다.

### 2. `game-director` Claude 스킬 (서버 없이)

`skills/game-director/`를 `~/.claude/skills/`에 복사하거나 링크하세요. Claude가 게임 디렉터처럼 일합니다.
- **설계 모드**: 한 장짜리 Fun Spec을 씁니다. 플레이어 약속, 4단 루프, 근거 게임이 붙은 기본기·시그니처·교배 패턴, 첫 10분, 리스크, 1~2주 MVP 범위.
- **아이디어 모드**: 카테고리 루프 × 시그니처 패턴 × 다른 장르 패턴 × 소재를 조합합니다.
- **진단 모드**: 이미 만든 게임에서 빈 루프 단, 빠진 장르 기본기, 걸린 함정을 찾습니다.

작은 목차를 먼저 읽고, 필요한 패턴과 게임 파일만 엽니다.

### 3. 파일 그대로

`llms.txt` / `dist/INDEX.md` (요약 인덱스), `dist/atlas.json` (전체 데이터와 역링크), `data/` 아래 YAML.

## 데이터 원칙

- **판정이 아니라 가설.** 모든 재미 요소에는 `confidence`와 `evidence`가 붙습니다. 확인하지 않은 출처는 `needs_verification: true`로 표시하고, 이런 항목이 남아 있으면 `reviewed` 상태가 될 수 없습니다.
- **복사하지 말고 요약과 링크.**
- **잡학보다 이식 가능성.** `lessons`는 다른 게임을 만드는 사람에게도 쓸모 있어야 합니다.

## 기여

[CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요. `templates/game.yaml`을 복사해 채우고(에이전트가 초안을 써도 되지만 출처 확인은 사람이 합니다) `npm run check`를 통과시킨 뒤 PR을 올리면 됩니다.
