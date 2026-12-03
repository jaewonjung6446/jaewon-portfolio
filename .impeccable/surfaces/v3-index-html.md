---
version: 1
slug: "v3-index-html"
primary_target: "v3/index.html"
related_targets: []
---

# v3 surface brief

Scope: /v3/ 미리보기, 한 페이지. Visitor mode: Experience (포트폴리오, 결과물이 앞).
Audience: 게임사 AI 제작 공정팀 채용 담당·현업 리드. Job: 30초 안에 결과물, 숫자 근거, 본인 판단 지점 확인.
Proof: 파이프라인 렌더 GIF 12종, 로그에서 센 숫자, 불합격·중단 기록. 지어낸 주장 없음.
Constraints: 글·숫자·그림 유지, 정적 HTML/CSS/JS, 1440·390 깨짐 없음.

## Direction contract

THESIS: 포트폴리오를 한 게임 팀의 제작 공정 "업데이트 노트"로 쓴다. 바뀐 값은 옛 값에 줄을 긋고 새 값을 적고, 알려진 문제(한계)와 기각 판정을 같은 무게로 둔다. 거부하는 기본형: 큰 제목 + 지표 카드 3장 + 프로젝트 카드 2장.
OWN-WORLD: 코발트(#183f96) 머리 띠와 판정 표시, 흰 본문지(#fbfbfc), 결과물 GIF와 같은 회색 판(#d0ced1)을 깐 결과물 아틀라스, 잉크 #14171c, 벽돌색 #a8361e 은 기각·불합격 판정에만. 모서리 2px, 카드 없음, 왼쪽 분류 칸 + 오른쪽 본문의 노트 문법. 글꼴은 원티드 산스 한 벌, 숫자는 고정폭 숫자.
STORY: 첫 화면에서 원화가 애니가 되는 GIF와 줄 그은 옛 값 → 새 값 세 줄을 보고, 결과물 12종 아틀라스로 내려가 실물을 확인하고, 각 항목의 분류 칸(문제·결과·시도·검증·판단·한계)을 따라 근거를 펼친다.
FIRST VIEWPORT: 코발트 띠 전체. 왼쪽 위 제목 두 줄과 소개, 오른쪽 위 두 항목 바로가기. 아래 왼쪽 7칸에 s_hero.gif(원본 800px), 오른쪽 5칸에 변경 세 줄(옛 값 줄 긋기 → 새 값, 단위, 근거 펼치기). 주 행동은 "결과물 12종 보기".
FORM: 후보 7개 중 6번(게임 업데이트 노트). seed: seed:8fe645a4397f9ffa (degraded roll, 도전자 없음).
SIGNATURE: 처음 열 때 옛 값 위로 줄이 한 번 그어진다(움직임 줄이기 설정이면 처음부터 그어진 상태). 근거는 그 자리에서 펼친다.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
