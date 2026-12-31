#!/usr/bin/env python3
"""리깅 팩(몸통 + 팔 WebP + rig-pack JSON)을 index.html에 내장한다.
사용: python3 tools/embed_rig.py index.html <폴더(JSON + webp들)>
- 몸통(torso)은 CHAR_B64[idx]를 교체, 팔 이미지는 RIG_B64[파일명]에 base64, JSON은 RIG_PACK로 /*RIG_BEGIN*/~/*RIG_END*/ 블록에 넣는다."""
import sys,re,glob,base64,os,json
html,d=sys.argv[1],sys.argv[2]
s=open(html,encoding='utf-8').read()
pk=json.load(open(glob.glob(os.path.join(d,'*rig-pack*.json'))[0],encoding='utf-8'))
b64=lambda f:'data:image/webp;base64,'+base64.b64encode(open(os.path.join(d,f),'rb').read()).decode()
m=re.search(r'var CHAR_B64=\[(.*?)\],CHAR_IMG=',s,re.S);assert m
items=re.findall(r'"[^"]*"|null',m.group(1));assert len(items)==5,len(items)
rig={}
for k,j in pk.items():
    mm=re.match(r'char_(\d+)_',k)
    if not mm:continue
    idx=int(mm.group(1));items[idx]='"'+b64(j['torso'])+'"'
    for a in j.get('arms',{}).values():rig[a['file'][:-5]]=b64(a['file'])
for w in pk.get('weapons',{}).values():rig[w['file'][:-5]]=b64(w['file'])
s=s[:m.start()]+'var CHAR_B64=['+','.join(items)+'],CHAR_IMG='+s[m.end():]
blk='/*RIG_BEGIN*/\nvar RIG_PACK='+json.dumps(pk,ensure_ascii=False,separators=(',',':'))+';\nloadRigPack(RIG_PACK,'+json.dumps(rig,separators=(',',':'))+');\n/*RIG_END*/'
if '/*RIG_BEGIN*/' in s:
    s=re.sub(r'/\*RIG_BEGIN\*/.*?/\*RIG_END\*/',lambda _:blk,s,flags=re.S)
else:
    t='loadCharSockPack(CHAR_PACK);';assert s.count(t)==1
    s=s.replace(t,t+'\n'+blk)
open(html,'w',encoding='utf-8').write(s)
print('rig embedded',len(rig),'arms')
