#!/usr/bin/env python3
"""[용도] 게임 파일(index.html)의 코드 지도를 자동 생성하는 스크립트. 읽는 대상: 개발 담당(Claude)·사람.
[언제] index.html을 수정한 뒤 매번 실행. 결과: 파일 앞쪽 HTML 주석(@MAP)과 같은 폴더의 MAP.md가 갱신됨.
[의존] python3만 필요 (외부 패키지 없음).
index.html 코드 지도 자동 생성: 파일 앞쪽 HTML 주석(@MAP)과 MAP.md를 갱신. 사용: python3 tools/mkmap.py [index.html]
줄번호는 파일 전체 기준(grep -n 과 동일). 수정 후 실행하면 항상 최신 상태가 된다."""
import re,sys
P=sys.argv[1] if len(sys.argv)>1 else 'index.html'
S,E='<!--@MAP','@MAP-->'
SEC=re.compile(r'^/\*\s*(?:-{3,}|={3,})\s*(.+?)\s*(?:-{3,}|={3,})?\s*\*/\s*$')
def strip(t):
    a=t.find(S)
    if a<0:return t
    b=t.index(E,a)+len(E)
    return t[:a]+t[b:].lstrip('\n')
def build(t,off):
    L=t.split('\n');secs=[['(top)',1,[],[]]]
    for i,l in enumerate(L,1):
        m=SEC.match(l)
        if m and '<' not in l:secs.append([m.group(1)[:40],i,[],[]]);continue
        m=re.match(r'^function (\w+)',l)
        if m:secs[-1][2].append((m.group(1),i));continue
        m=re.match(r'^var (\w+)',l)
        if m:secs[-1][3].append((m.group(1),i))
    return secs
def render(secs,total):
    o=[S,'이 주석의 용도: 게임 코드 검색을 빠르게 하는 목차(자동 생성, 게임 동작과 무관). 파일 설명은 tools/README.md 참고.','CODE MAP (자동 생성: python3 tools/mkmap.py) · 줄번호=이 파일 기준 · 총 %d줄'%total,
       '검색 팁: grep -n "^function 이름" / 섹션 이동은 아래 [L시작] 사용. 수정 후 반드시 mkmap 재실행.']
    for n,st,fn,vr in secs:
        if not fn and not vr:continue
        o.append('[L%d] %s'%(st,n))
        if fn:o.append('  fn: '+' '.join('%s:%d'%x for x in fn))
        if vr:o.append('  var: '+' '.join('%s:%d'%x for x in vr))
    o.append(E);return '\n'.join(o)+'\n'
t=strip(open(P,encoding='utf-8').read())
at=t.index('<script>')
cur=''
for _ in range(5):
    cand=t[:at]+cur+t[at:]
    new=render(build(cand,0),cand.count('\n')+1)
    if new==cur:break
    cur=new
out=t[:at]+cur+t[at:]
open(P,'w',encoding='utf-8').write(out)
open(P.rsplit('/',1)[0]+'/MAP.md' if '/' in P else 'MAP.md','w',encoding='utf-8').write('# 코드 지도 (MAP.md)\n> 용도: index.html의 섹션·함수·변수 줄번호 목차. 자동 생성 파일이므로 직접 수정하지 말고 `python3 tools/mkmap.py index.html` 로 갱신.\n\n'+cur.replace(S,'').replace(E,''))
print('map lines',cur.count('\n'),'bytes',len(cur))
