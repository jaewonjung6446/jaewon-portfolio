# 흐름 도식 (mermaid)

`*.mmd` 가 원본이고, `_classes.txt` 의 색 정의를 붙여 mermaid@11(jsdelivr ESM)로 그린 SVG 를 `index.html` 에 그대로 넣습니다. 페이지는 JS 없이도 도식이 보입니다.

- `이름.mmd` 넓은 화면용, `이름_n.mmd` 폭 760px 이하용(세로 방향)
- 다시 그리기: `node mm.mjs .` (헤드리스 크롬 필요) → `python embed.py` (v5/index.html 의 `<!--mmd:이름-->` 자리에 넣음)
- 루트 index.html 은 v5 를 복사해 `../img/` → `img/` 로 바꾼 것이라, 도식을 바꾸면 루트에도 다시 복사합니다.
