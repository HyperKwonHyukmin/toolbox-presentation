# Hi-TESS ToolBox(가칭) 시범 운영 제안 발표자료

`index.html`을 크롬이나 Edge로 연다. 서버도 인터넷도 필요 없다. 폴더째 옮기면 그대로 열린다.
본문 10장(약 9분)과 질의응답 4장이다.

## 회사 PC에서 할 일
1. `settings.js`를 메모장으로 열어 누적 가입자 수와 기준일, 현장 부서 가입자 수와 기준일을 넣는다. 비워 두면 화면에 호박색 "입력" 표시가 남는다.
2. 발표할 PC에서 한 번 끝까지 넘겨 본다. 표지 영상, 2장과 4장의 3D, 5장의 녹화가 부드러운지 본다.
3. 3D를 못 쓰는 PC에서는 2장과 4장이 저장해 둔 그림으로 바뀐다. 느리면 주소 끝에 `?flat`을 붙여 그림으로 고정한다(`index.html?flat`).

## 누르는 키
| 키 | 하는 일 |
|---|---|
| → Space PageDown | 다음 단계, 다음 장 |
| ← PageUp | 이전 |
| F | 전체 화면(안 되면 F11) |
| N | 발표자 창(할 말, 예상 질문, 시간) |
| D | 5장에서 시제품 직접 열기. 닫기는 오른쪽 위 [발표로 돌아가기] |
| Q | 질의응답 장으로 갔다가 되돌아오기 |
| Home End | 첫 장, 본문 마지막 장 |

여러 번 누르는 장: 1장(영상) 2번, 2장 3번, 3장 2번, 4장 2번, 5장 4번. 나머지는 1번.
주소 끝에 `#5`를 붙이면 5장부터 열린다. 인쇄(Ctrl+P)하면 장마다 한 쪽인 PDF가 된다.

## 고칠 때
| 무엇 | 어디 |
|---|---|
| 문구 | `index.html` |
| 할 말 | `notes.js` |
| 색과 배치 | `deck.css` 맨 위 색 변수 |
| 넘기기와 움직임 | `deck.js`의 `MOVE` |
| 2장과 4장의 3D | `src/stage.js`를 고치고 `node tools/build.mjs`(three, esbuild가 있는 `../hitess-field-samples/node_modules`를 쓴다) |
| 시제품 | `demo/`에 `hitess-field-samples/dist`의 library, index, tack-weld를 덮어쓴다 |

## 다시 만들 때
- 표지 영상: `blender -b ../shipyard-openworld/blender/shipyard.blend --python blender/yard.py -- film <폴더>/ dawn 0-204 1600 18` 로 205장을 뽑고, 아래 명령으로 묶는다(장당 10초쯤).
  `ffmpeg -framerate 24 -i <폴더>/%04d.jpg -vf scale=1920:1080:flags=lanczos -c:v libx264 -crf 18 -pix_fmt yuv420p -movflags +faststart media/film.mp4`
- 마지막 장 그림: 같은 스크립트로 `-- still <앞부분> morning 2 1920 64`
- 앱 녹화와 캡처: `tools/cap.mjs`(헤드리스 크롬. 녹화는 ffmpeg 필요)
- 3D 대체 그림: 2장과 4장의 단계마다 글을 숨기고 찍어 `img/gl2-0~2.webp`, `img/gl4-0~1.webp`로 둔다. 3D를 고치면 이것도 다시 찍는다.

## 자료 근거
- 조선소 영상과 그림은 Blender로 만든 가상 조선소다. 실제 현장이나 호선이 아니다.
- 색은 HD현대중공업 CI 페이지의 Trust Blue #002554, Heritage Green #00AD1D, Prosperity Green #008233, Eco Green #00E600이다.
- 사내 자료라 바깥에 올리지 않는다. 원문 PDF와 사번이 든 사용량 표는 이 폴더에 넣지 않았다.
