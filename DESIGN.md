---
name: AI 제작 공정 포트폴리오 (v3)
description: 제작 공정 업데이트 노트. 옛 값에 줄을 긋고 새 값을 적고, 기각과 한계를 같은 무게로 둔다.
colors:
  cobalt: "#183f96"
  cobalt-ink: "#1b47a8"
  cobalt-tint: "#edf2fc"
  cobalt-line: "#c3d1ef"
  on-cobalt: "#ffffff"
  on-cobalt-2: "#d3ddf4"
  on-cobalt-3: "#aebfe8"
  ink: "#14171c"
  ink-2: "#363c45"
  muted: "#565d68"
  paper: "#fbfbfc"
  line: "#dde1e7"
  line-2: "#eceef2"
  atlas: "#d0ced1"
  atlas-line: "#b6b4b9"
  atlas-muted: "#3f444c"
  brick: "#a3341c"
  brick-tint: "#fbeeea"
typography:
  display:
    fontFamily: "Wanted Sans Variable, Wanted Sans, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "clamp(32px, 3.3vw, 48px)"
    fontWeight: 720
    lineHeight: 1.24
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Wanted Sans Variable, sans-serif"
    fontSize: "clamp(28px, 2.7vw, 40px)"
    fontWeight: 700
    lineHeight: 1.22
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Wanted Sans Variable, sans-serif"
    fontSize: "clamp(22px, 2vw, 27px)"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.025em"
  figure:
    fontFamily: "Wanted Sans Variable, sans-serif"
    fontSize: "31px"
    fontWeight: 750
    lineHeight: 1.15
    letterSpacing: "-0.03em"
    fontFeature: "\"tnum\" 1"
  body:
    fontFamily: "Wanted Sans Variable, sans-serif"
    fontSize: "16.5px"
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: "-0.005em"
    fontFeature: "\"tnum\" 1"
  label:
    fontFamily: "Wanted Sans Variable, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1
rounded:
  sm: "2px"
spacing:
  gutter: "32px"
  wrap: "1200px"
  step: "56px"
  section: "104px"
components:
  button-primary:
    backgroundColor: "{colors.on-cobalt}"
    textColor: "{colors.cobalt}"
    rounded: "{rounded.sm}"
    padding: "13px 20px"
  tag-result:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.on-cobalt}"
    rounded: "{rounded.sm}"
    padding: "7px 9px 6px"
  tag-neutral:
    backgroundColor: "{colors.line-2}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.sm}"
    padding: "7px 9px 6px"
  verdict-reject:
    backgroundColor: "{colors.brick}"
    textColor: "{colors.on-cobalt}"
    rounded: "{rounded.sm}"
    padding: "7px 8px 6px"
  verdict-adopt:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.on-cobalt}"
    rounded: "{rounded.sm}"
    padding: "7px 8px 6px"
  verdict-hold:
    backgroundColor: "{colors.line-2}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.sm}"
    padding: "7px 8px 6px"
---

# Design System: AI 제작 공정 포트폴리오 (v3)

적용 범위: `/v3/` 한 페이지(소스 `v3/index.html`, `v3/style.css`, `v3/main.js`). 루트(`/`)와 `/v2/`·`/v1/`은 옛 디자인이며 이 문서를 따르지 않는다.

## Overview

**Creative North Star: "제작 공정 업데이트 노트"**

게임 패치 노트처럼 읽히는 지원 포트폴리오다. 바뀐 값은 옛 값에 줄을 긋고 새 값을 적는다. 기각·불합격·한계는 채택과 같은 무게로 적는다. 결과물(파이프라인 렌더 GIF)이 먼저 나오고, 숫자 바로 옆에서 근거를 펼친다.

처음 열 때 볼 것: 코발트 띠, 원화가 애니가 되는 GIF, 줄 그은 옛 값과 새 값 세 줄. 아래로 내려가면 회색 판 위에 결과물 12종이 깔린다. 그 아래 각 항목은 왼쪽 분류 칸(문제·결과·시도·검증·판단·한계)과 오른쪽 본문으로 이어진다. 밀도는 높지만 장식은 없다.

기각한 기본형: 큰 제목 + 지표 카드 3장 + 프로젝트 카드 2장. v2(크림 바탕, 둥근 카드)도 반례로 둔다.

**Key Characteristics:**
- 색은 코발트 한 가지와 잉크. 벽돌색은 기각·불합격 판정에만 쓴다.
- 모서리는 2px, 카드 없음, 그림자 없음.
- 글꼴은 원티드 산스 한 벌. 숫자는 고정폭 숫자(`tnum`)로 쓴다.
- 서명 연출은 하나다. 처음 열 때 옛 값 위로 줄이 한 번 그어진다.

## Colors

- **코발트 `#183f96`**: 머리 띠, 첫 화면 바탕, 절 머리 4px 윗줄, 합격·채택 표시에 쓴다.
- **코발트 잉크 `#1b47a8`**: 흰 바탕 위의 링크, 큰 숫자, 분류 제목에 쓴다.
- **잉크 `#14171c` / `#363c45`**: 본문과 표 머리줄에 쓴다. 표 윗선은 2px 잉크다.
- **흐린 글 `#565d68`**: 캡션과 출처 칸에 쓴다(흰 바탕 대비 4.5:1 이상).
- **종이 `#fbfbfc`**: 본문 바탕.
- **결과물 회색 판 `#d0ced1`**: GIF 렌더 바탕과 같은 회색. 결과물 아틀라스에만 깐다.
- **벽돌 `#a3341c`**: 기각·불합격·연결 안 함·접음 판정과 표의 `fail` 칸에만 쓴다. '문제'·'한계' 같은 중립 분류에는 쓰지 않는다.
- 코발트 위 보조 글은 회색이 아닌 코발트 계열 `#d3ddf4`·`#aebfe8`로 쓴다.

## Typography

- 원티드 산스 가변 글꼴 한 벌을 jsDelivr에서 받는다. 대체 글꼴은 Apple SD Gothic Neo, Malgun Gothic이다.
- 단계: 첫 화면 제목 32~48px/720, 절 제목 28~40px/700, 항목 제목 22~27px, 소제목 22.5px, 본문 16.5px(폰 16px), 캡션 14px, 분류표 13px/700.
- 큰 숫자는 31px/750 흰색(첫 화면) 또는 24px 코발트 잉크(본문)로 쓴다. 단위와 근거는 바로 아래 13.5~14.5px로 붙인다.
- 한국어 줄바꿈은 `word-break: keep-all`, 제목은 `text-wrap: balance`. 본문 폭은 70ch 안팎.

## Layout

- 12칸 격자, 칸 사이 32px, 내용 폭 1200px.
- 첫 화면: 왼쪽 1~7칸에 제목·소개·주 행동, 오른쪽 9~12칸에 두 항목 바로가기. 아래 왼쪽 1~7칸에 대표 GIF, 오른쪽 8~12칸에 변경 세 줄.
- 항목(`.step`): 왼쪽 1~3칸이 분류 칸(넓은 화면에서 따라 붙음), 오른쪽 4~12칸이 본문.
- 결과물 아틀라스: 4열(1080px 이하 3열, 900px 이하 2열, 폰도 2열). 첫 칸(대표)은 두 칸을 쓴다. 칸 사이는 1px 줄이다.
- 900px 이하: 분류 칸은 본문 위의 한 줄 표시로 바뀐다. 머리 띠는 메뉴 한 줄만 남기고 따라 붙는다.
- 600px 이하: 표는 줄마다 '머리: 값'으로 다시 쌓인다(`main.js`가 칸 이름을 넣음). 가로 넘침은 0이어야 한다.

## Elevation & Depth

평면이다. 그림자는 없다. 깊이는 바탕색 세 겹(코발트 띠, 종이, 결과물 회색 판)과 선 굵기(4px 절 머리, 2px 표 윗선, 1px 구분선)로만 만든다.

## Shapes

모든 모서리는 2px로 둔다. 알약 모양, 둥근 카드, 한쪽에만 붙은 굵은 띠는 쓰지 않는다. 목록 머리표는 8×2px 짧은 막대다. 단계 번호는 34px 정사각형이고, 사람이 판단하는 단계만 코발트로 채운다.

## Components

- **주 행동 버튼**: 코발트 띠 위의 흰 사각형과 코발트 글자. 아래 꺾쇠 하나를 단다. 누르면 1px 내려간다.
- **변경 줄(`.changes`)**: 무엇 / 옛 값(줄 긋기) → 새 값 / 단위·근거 / '근거' 펼치기 순서다. 옛 값이 체감·전언이면 줄 그은 값 옆에 '체감' 표시를 붙인다. 단위가 다른 전후 값은 배수로 바꾸지 않는다.
- **분류 표시(`.tag`)**: 결과는 코발트 채움, 시도는 잉크 테두리, 배운 점은 코발트 연한 바탕, 문제·한계·판단은 회색.
- **판정 표시(`.v`)**: 기각류는 벽돌 채움에 흰 글자, 채택은 코발트 채움, 보류는 회색. 색과 함께 반드시 낱말을 쓴다.
- **결과물 칸(`.gcard`)**: 회색 판 위의 GIF, 이름, 출처 표시, 애니 수(글자), 설명, '정지 컷 보기'. 출처 표시는 두 가지다. '저장소에서 확인'은 검정 채움, '결과 폴더 확인'은 잉크 테두리다. 빠짐 합격만 코발트로 표시한다.
- **근거 펼치기(`details.ev`)**: 숫자 바로 아래에 둔다. 폰에서 누르는 높이는 44px 이상이다.
- **부록 펼치기(`details.more`)**: 위아래 1px 선, 오른쪽에 '펼치기/접기'. 요약 글에 안에 든 것을 적는다(예: '8단계 자세히 보기 (단계별 그림 7장)').
- **크게 보기(`#lb`)**: 그림을 누르면 열린다. Esc, 바깥 누르기, 오른쪽 위 '닫기' 버튼으로 닫는다.

## Do's and Don'ts

- Do: 결과물 GIF·렌더를 숫자보다 먼저 보이게 둔다.
- Do: 숫자마다 단위, 표본 수, 측정인지 체감인지를 바로 옆에 적는다.
- Do: 기각·불합격 기록을 채택과 같은 줄 형식으로 남긴다.
- Don't: 보라 그라데이션, 이모지, 카드 나열, 알약 버튼, 크림 종이 바탕에 이탤릭 한 단어를 쓰지 않는다.
- Don't: AI로 그린 장식 일러스트를 넣지 않는다(v3에서 Grok 그림 3장을 뺐다).
- Don't: 제목 위에 눈썹 글(kicker)이나 01/02 절 번호를 달지 않는다.
- Don't: 벽돌색을 중립 분류나 강조에 쓰지 않는다.
- Don't: 팀원 실명, 3인칭 호칭, 키·개인 경로를 페이지에 넣지 않는다.
