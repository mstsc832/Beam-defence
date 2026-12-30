#!/usr/bin/env python3
"""아군 스프라이트(256x256 WebP 5종)를 index.html의 CHAR_B64에 base64로 내장한다.
사용: python3 tools/embed_chars.py index.html <webp폴더>
파일명: char_0_*.webp ~ char_4_*.webp (charIndex 0~4). char_sockets JSON의 sprite 이름과 동일."""
import sys,re,glob,base64,os
html,d=sys.argv[1],sys.argv[2]
s=open(html,encoding='utf-8').read()
arr=[]
for i in range(5):
    f=sorted(glob.glob(os.path.join(d,'char_%d_*.webp'%i)))
    arr.append('"data:image/webp;base64,'+base64.b64encode(open(f[0],'rb').read()).decode()+'"' if f else 'null')
new='var CHAR_B64=['+','.join(arr)+'],CHAR_IMG='
m=re.search(r'var CHAR_B64=\[.*?\],CHAR_IMG=',s,re.S);assert m
s=s[:m.start()]+new+s[m.end():]
open(html,'w',encoding='utf-8').write(s)
print('embedded',sum(1 for a in arr if a!='null'),'of 5')
