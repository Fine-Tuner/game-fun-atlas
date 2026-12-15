# Game Fun Atlas

**잘된 게임이 _왜_ 재밌는지를 구조화하고 근거를 붙여 공개하는 데이터. AI 에이전트와, 에이전트로 게임을 만드는 개발자를 위해 만들었습니다.**

요즘 게임 개발자는 에이전트에게 "내 게임에 뭘 넣어야 해?"라고 묻고, 에이전트는 매번 같은 히트작을 처음부터 다시 리서치합니다. 그러면서 토큰을 쓰고, 출처 없는 추측을 내놓습니다. Game Fun Atlas는 그 리서치를 **한 번, 공개적으로** 해 둡니다.

- **게임**: 코어 루프, 재미 요소(어떤 메커닉이 어떤 종류의 재미를 왜 주는지), 근거와 신뢰도, 확산 요인, 교훈
- **패턴**: 여러 게임에서 뽑아낸 재사용 가능한 디자인 패턴. 적용법, 함정, 예시 게임 포함
- **분류 체계 하나**: [LeBlanc의 8가지 재미](data/taxonomy.yaml)로 통일해 필터링과 비교가 일관됩니다

## 사용법

### 1. MCP 서버

```bash
claude mcp add game-fun-atlas -- npx -y game-fun-atlas
```

다른 클라이언트는 `mcpServers` 설정에 `{"command": "npx", "args": ["-y", "game-fun-atlas"]}`를 넣으면 됩니다. [공식 MCP Registry](https://registry.modelcontextprotocol.io)에는 `io.github.Fine-Tuner/game-fun-atlas`로 등록됩니다.

도구: `search_games`, `get_game`, `list_patterns`, `get_pattern`, `suggest_patterns`. `suggest_patterns`는 한국어 컨셉도 패턴 키워드로 매칭합니다.

### 2. Claude Skill (서버 없이)

`skills/game-fun-atlas/`를 `~/.claude/skills/`에 복사하세요. 약 5KB 인덱스를 먼저 읽고, 필요한 항목만 엽니다.

### 3. 파일 그대로

`llms.txt` / `dist/INDEX.md` (요약 인덱스), `dist/atlas.json` (전체 데이터와 역링크), `data/` 아래 YAML.

## 데이터 원칙

- **판정이 아니라 가설.** 모든 재미 요소에는 `confidence`와 `evidence`가 붙습니다. 확인하지 않은 출처는 `needs_verification: true`로 표시하고, 이런 항목이 남아 있으면 `reviewed` 상태가 될 수 없습니다.
- **복사하지 말고 요약과 링크.**
- **잡학보다 이식 가능성.** `lessons`는 다른 게임을 만드는 사람에게도 쓸모 있어야 합니다.

## 기여

[CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요. `templates/game.yaml`을 복사해 채우고(에이전트가 초안을 써도 되지만 출처 확인은 사람이 합니다) `npm run check`를 통과시킨 뒤 PR을 올리면 됩니다.
