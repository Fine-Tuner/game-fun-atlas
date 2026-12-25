# 한 판 더 (게임 오버 훅) (`one-more-run`)
**One more run (game-over hook)** — 기본기 · 재미: 몰입·휴식, 도전 · 제작 비용: 낮음  
패널 점수: 제작 5 · 심리 3 · 이식 2 · 시장 5 (5점 만점)
Keep sessions short and make the game-over screen itself the hook: show how close the player got (an honest progress line toward the goal or boss), what just unlocked or is about to, and a restart that puts them back in play within two seconds. The pull to try again comes from a visible, nearly-reached next step, not from a vague promise.

**왜 다른 게임에도 통하나:** Short sessions that end on a hook fit any genre with repeatable runs or matches, especially mobile.

**적용법**
- Keep a full run or match short (under 30 minutes, ideally under 10) so another attempt always fits.
- Make restart instant: one button on the game-over screen, back in play within two seconds, no menus.
- Put one concrete pull on the game-over screen: an honest progress line toward the boss or goal, the next unlock and how close it is, or a new personal best.
- Make every failed run pay something (currency, unlock progress, a new story line) so no run feels wasted.
- Rotate what the hook shows (unlock, near-best, new challenge, a build idea) so it is not always just a bigger number.
- Resume cleanly after interruptions so a phone session can end at any moment without loss.

**다른 장르에 옮기면:** In a detective game, end each failed accusation with a board showing how many clues were linked correctly and an instant retry from the interrogation.

**함정**
- Long load or restart times break the loop.
- A hook that is always the same (just a bigger number) stops pulling after a few sessions.
- Long runs (an hour or more) make late losses feel like a wasted evening (a Slay the Spire criticism).
- Ethics: near-miss tuning and continue offers timed at peak frustration to sell boosters are a dark pattern under EU consumer guidance.

**잘 맞는 카테고리:** 로그라이트·런 기반, 생존·샌드박스·자동화, 코지·생활·직업 시뮬, 전략·전술·디펜스, 모바일 RPG·방치형·수집형, 모바일 캐주얼·경쟁, 방치·증분·데스크톱, 로블록스, 액션·메트로배니아·플랫포머

**실제 게임 사례**
- **[Block Blast! (블록 블라스트)](../games/block-blast.md)**: On a loss the game shows how close the player was to their best and offers a rewarded-video continue (extra piece set or clear).
- **[Cuphead (컵헤드)](../games/cuphead.md)**: No boss health bar. On death a progress line with phase markers shows how far you got; the developers said health bars felt wrong for the cartoon look and would push players to watch a DPS meter instead of attack cues.
- **[Royal Match (로얄 매치)](../games/royal-match.md)**: Near-miss level tuning. Most failed levels end needing one or two more moves; levels are labelled Hard and Super Hard so the player knows a spike is coming. An end-of-round offer sells +5 moves for coins (about $2 for the first continue, then sharply rising).
- **[Vampire Survivors (뱀파이어 서바이버즈)](../games/vampire-survivors.md)**: Runs that end before 30 minutes still earn gold for permanent PowerUps and progress toward unlock achievements.

**같이 쓰면 좋은 패턴:** [즉시 재시작](../patterns/instant-restart.md), [런 사이 영구 해금](../patterns/meta-unlocks.md), [실패도 콘텐츠](../patterns/failure-is-content.md), [깨야 할 숫자 하나](../patterns/single-number-to-beat.md), [3지선다 선택](../patterns/pick-one-of-few.md)

> 패널 토론: The rebuttal wanted it dropped as an outcome rather than a mechanic; it stays because 23 games reference it, but it is rewritten as the concrete game-over-screen hook and absorbs the honest half of near-miss display, while engineered near-miss tuning is listed as a pitfall.
