# diagrams/*.svg 를 index.html 의 <!--mmd:이름-->…<!--/mmd--> 자리에 넣는다.
# 사용: python embed.py [index.html 경로]   (SVG 는 node mm.mjs <이 폴더> 로 만든다)
import re, sys, os
here = os.path.dirname(os.path.abspath(__file__))
f = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, '..', 'index.html')
s = open(f, encoding='utf-8').read()
def fill(m):
    name = m.group(1)
    svg = open(os.path.join(here, name + '.svg'), encoding='utf-8').read()
    return f'<!--mmd:{name}-->{svg}<!--/mmd-->'
s, n = re.subn(r'<!--mmd:([\w]+)-->.*?<!--/mmd-->', fill, s, flags=re.S)
open(f, 'w', encoding='utf-8').write(s)
print('embedded', n)
