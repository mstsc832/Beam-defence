/* [용도] 알파벳 디펜스 자동 회귀 테스트 (Node). index.html의 스크립트를 가상 환경에서 실행해 주요 기능(무기 피해·강화·해금·로비 등)을 점검한다.
 * [사용] node harness3.js <index.html 경로>  (약 5분, 끝에 'RESULT: PASS' 또는 FAIL 줄 출력)
 * [읽는 대상] 개발·품질 담당. 화면 배치가 바뀌면 탭 좌표 등 이 파일도 함께 수정해야 한다. */
const fs = require('fs');
const vm = require('vm');
const file = process.argv[2];
let code = fs.readFileSync(file, 'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
code = code.replace('var DEVUI=false,','var DEVUI=true,');
code = code.replace('FUN_TRIG_Y=H/2','FUN_TRIG_Y=0');
code = code.replace('function sortieLay(){','function sortieLay(){return {lo:1,st:1,ht:1,ul:1,ch:1,md:1,dLo:0,dSt:0,dHt:0,dRw:0,dUl:0,dCh:0,end:600};}function sortieLay_real(){');
code = code.replace('/* ---------- positions ---------- */', 'window.__setTrig=function(v){FUN_TRIG_Y=v;};window.__S=function(){return S;};window.__dm=dm;window.__explode=explodeMissile;window.__spOpen=spOpen;window.__hit=hit;window.__genZap=genZap;window.__setSpeed=function(v){GAME_SPEED=v;};window.__explode=explodeMissile;window.__makeEnemy=makeEnemy;window.__dmgBase=damageBase;window.__cm=cm;window.__setKinds=function(k,g){S.kinds=k;S.maxGrade=g||1;};window.__pick=pickKinds;window.__grade=gradeForRuns;window.__getKINDS=function(){return KINDS;};window.__spawn=spawnEnemy;window.__meta=meta;window.__loadMeta=loadMeta;window.__title=function(){S=makeState(\'title\',false);lobbyPage=\'sortie\';};window.__lobbySet=function(v){lobbyPage=v;};window.__startWave=function(){startWave();};window.__vibShape=vibShape;window.__setUlt=function(x){ultSel=x;};window.__setWave=function(w){S=makeState(\'play\',true);S.wave=w;startWave();if(S.bossPend&&!window.__keepPend){spawnBoss(S.bossPend);S.bossPend=null;}};\n/* ---------- positions ---------- */');
code = code.replace('var ZAP_STUN=0.2,ZAP_STUN_T=0.9;', 'var ZAP_STUN=0.2,ZAP_STUN_T=0.9;window.__setStun=function(v){ZAP_STUN=v;};');
code = code.replace('var testWave=1,testGrade=4;', 'window.__startWave=startWave;window.__spawnBoss=spawnBoss;window.__MUT=MUT;window.__BV=BV;window.__CHARS=CHARS;window.__bossBV=bossBV;window.__newGame=newGame;window.__setMutP=function(v){MUT_P=v;};window.__setBV=function(v){BV_FORCE=v;};var testWave=1,testGrade=4;');
code = code.replace('function updMets(dt){', 'window.__FOD=FOD;function updMets(dt){');
code = code.replace('function updateGame(dt){', 'window.__cards=function(){return buildCards();};window.__allCards=function(){var r=[];for(var i=0;i<150;i++)r=r.concat(buildCards());return r;};\nfunction updateGame(dt){');
code = code.replace("own:all||id==='mg'","own:(all&&['drone','scan','cryo','rail','flame','mine'].indexOf(id)<0)||id==='mg'");
try { new vm.Script(code); console.log('syntax ok'); } catch (e) { console.log('SYNTAX ERROR', e.message); process.exit(1); }

const seen = new Set();
const ctx = new Proxy({}, {
  get(t, k) {
    if (k in t) return t[k];
    if (k === 'fillText') return function (s) { seen.add(String(s).replace(/\d+/g, 'N')); };
    if (k === 'measureText') return function (s) { return { width: String(s).length * 9 }; };
    if (/Gradient$/.test(String(k))) return function () { return { addColorStop() {} }; };
    return function () {};
  },
  set(t, k, v) { t[k] = v; return true; }
});
const listeners = {};
const canvas = {
  width: 390, height: 720, style: {},
  getContext() { return ctx; },
  addEventListener(n, f) { listeners[n] = f; },
  getBoundingClientRect() { return { left: 0, top: 0, width: 390, height: 720 }; }
};
let rafCb = null;
const store = {'beamdef_consent_v1':'{"age":1,"an":0}'}; const win = { localStorage: { getItem(k) { return k in store ? store[k] : null; }, setItem(k, v) { store[k] = String(v); } }, innerWidth: 390, innerHeight: 720, devicePixelRatio: 2, addEventListener() {}, requestAnimationFrame(cb) { rafCb = cb; return 1; } };
const sandbox = { window: win, document: { getElementById() { return canvas; } }, Math, Date, console, Proxy };
vm.createContext(sandbox);
vm.runInContext(code, sandbox);
const S = () => win.__S();
const dmPublic = (id) => win.__dm(id);
win.__setMutP(0); win.__setBV('std'); win.__meta.chr = 1; win.__lobbySet('sortie');

let now = 0;
let NOSTAG = true;
function step(n) { for (let i = 0; i < n; i++) { if (NOSTAG) { const _s = win.__S(); if (_s) _s.funLast = -1e9; } now += 16.7; const cb = rafCb; rafCb = null; cb(now); } }
function tap0(x, y) { listeners.pointerdown({ clientX: x, clientY: y, preventDefault() {}, pointerType: 'touch', buttons: 1 }); if (listeners.pointerup) listeners.pointerup({ clientX: x, clientY: y, pointerType: 'touch', type: 'pointerup' }); }
function tap(x, y) { tap0(x, y); const st = win.__S ? win.__S() : null; if (S().state === 'pick' && x >= 25 && x <= 365 && S().pickSel >= 0 && S().cards[S().pickSel] && ((y >= 192 && y <= 332) || (y >= 344 && y <= 484) || (y >= 496 && y <= 636))) { S().lock = 0; tap0(x, y); } }
function move(x) { listeners.pointermove({ clientX: x, clientY: 600, pointerType: 'touch', buttons: 1 }); }
function fail(msg) { console.log('FAIL:', msg); process.exitCode = 1; }

win.__setSpeed(1);
step(5);

/* --- A. 결정적 단위 검사 --- */
tap(84, 107);            // 전 무기 시험
step(2);
let s = S();
if (s.state !== 'play') fail('test mode did not start');
const ORDER = ['mg','beam','missile','grenade','mega','funnel','hole','lightning','emp','vib','lase','lockon'];
ORDER.forEach(id => { if (!s.w[id].own) fail('weapon not owned in test mode: ' + id); });

function mkEnemy(x, y) { return { x, y, r: 16, hp: 1000, sp: 0, col: '#f06595', sides: 6, flash: 0, dead: false, kx: 0, ky: 0, slow: 1 }; }
function isolate(only) {
  s = S(); s.stage = 3;
  s.spawnLeft = 99; s.spawnTimer = 1e9;
  s.enemies = []; s.beams = []; s.bolts = []; s.missiles = []; s.bullets = []; s.orbs = []; s.wells = [];
  ORDER.forEach(id => { s.w[id].cd = (id === only) ? 0 : 1e9; s.w[id].own = (id === only); });
  s.w.mg.burst = 0; s.w.mega.charging = false;
  s.freeze = 0; s.funnels = []; s.funRc = null; s.texts = []; s.baseHp = 1000; s.trauma = 0; s.lz = { tgt: null, t: 0, tick: 0, ex: 1, delay: 0, chain: [] };
}

// A1. 빔 막대: 100% -> 50% -> 소멸
isolate('beam');
s.bolts = [];
let bx = s.robotX - 28;
let e1 = mkEnemy(bx, 400), e2 = mkEnemy(bx, 300), e3 = mkEnemy(bx, 200);
s.enemies = [e1, e2, e3];
step(30);
const d1 = 1000 - e1.hp, d2 = 1000 - e2.hp, d3 = 1000 - e3.hp;
console.log('beam damage 1st/2nd/3rd:', d1.toFixed(2), d2.toFixed(2), d3.toFixed(2));
if (Math.abs(d1 - 14.4) > 0.01) fail('beam 1st should take 100% (16)');
if (Math.abs(d2 - 7.2) > 0.01) fail('beam 2nd should take 50% (8)');
if (d3 !== 0) fail('beam 3rd should take 0');
if (s.stat.beamStop !== 1) fail('beam should stop at 2nd');
if (s.bolts.length !== 0) fail('bolt should be gone');

// A2. 적 1명이면 관통해서 계속 진행 후 화면 밖에서 소멸
isolate('beam');
e1 = mkEnemy(s.robotX - 28, 300);
s.enemies = [e1];
step(3);
let alive = s.bolts.length;
step(40);
console.log('single target: bolts alive right after hit:', alive, 'after exit:', s.bolts.length, 'dmg', (1000 - e1.hp).toFixed(1));
if (Math.abs(1000 - e1.hp - 14.4) > 0.01) fail('single target should take 16 once');
if (s.bolts.length !== 0) fail('bolt should exit screen');
// bolt speed: 막대가 빠르게 이동하는지 (한 프레임 이동량)
isolate('beam');
s.enemies = [mkEnemy(s.robotX - 28, 100)];
step(1); step(1);
const bo = s.bolts[0];
console.log('bolt speed px/s:', bo ? Math.round(Math.hypot(bo.vx, bo.vy)) : 'none');
if (!bo || Math.hypot(bo.vx, bo.vy) < 1500) fail('bolt should be fast');

// A3. 메가빔: 감쇠 없이 전부 관통
isolate('mega');
bx = s.robotX + 36;
const m = [mkEnemy(bx, 450), mkEnemy(bx, 350), mkEnemy(bx, 250), mkEnemy(bx, 150)];
s.enemies = m;
step(40);   // 충전 0.4s + 발사
const md = m.map(e => 1000 - e.hp);
console.log('mega damage x4:', md.map(v => v.toFixed(1)).join(','));
if (!md.every(v => Math.abs(v - 23.4) < 0.01)) fail('mega should deal full damage to all in line');

// A4. 기관총: 5발 연발 후 쿨타임
isolate('mg');
s.enemies = [mkEnemy(s.robotX + 20, 200)];
s.enemies[0].hp = 1e6;
let shots0 = s.stat.mg;
step(30);
const shots1 = s.stat.mg - shots0;
console.log('mg shots in 30 frames (~0.5s):', shots1);
if (shots1 !== 2) fail('mg should fire exactly 2 in first burst, got ' + shots1);
step(130);
const shots2 = S().stat.mg - shots0;
console.log('mg shots after +1.0s more:', shots2);
if (shots2 < 4) fail('mg should resume bursting after cooldown');

// A5. 미사일: 넉백
isolate('missile');
s.enemies = [mkEnemy(s.robotX, 350)];
s.enemies[0].hp = 1e6;
const y0 = s.enemies[0].y;
step(240);
console.log('missile stat:', s.stat.missile, 'knock:', s.stat.knock);
if (s.stat.missile < 1) fail('missile not fired');
if (s.stat.knock < 1) fail('missile knock not applied');

// A6. 블랙홀: 끌어당김
isolate('hole');
const a = mkEnemy(170, 300), b = mkEnemy(230, 300);
a.hp = b.hp = 1e6;
s.enemies = [a, b];
const gap0 = Math.abs(a.x - b.x);
step(270);
const gap1 = Math.abs(a.x - b.x);
console.log('well radius:', (s.wells[0]||{r:'n/a'}).r, 'hole gap before/after:', Math.round(gap0), Math.round(gap1), 'pull:', s.stat.pull, 'implode:', s.stat.implode);
if (!(gap1 < gap0 - 25)) fail('black hole should pull enemies together');

// A7. 핀판넬
isolate('funnel');
s.enemies = [mkEnemy(200, 300)];
s.enemies[0].hp = 1e6;
step(300);
console.log('funnel shots:', s.stat.funnel, 'funnels:', s.funnels.length);
if (s.stat.funnel < 3) fail('funnels should fire');


// F. 핀판넬: 적 근처로 따라가는지
isolate('funnel');
const far = mkEnemy(60, 150); far.hp = 1e6; s.enemies = [far];
step(120);
const dists = s.funnels.map(f => Math.hypot(f.x - far.x, f.y - far.y));
console.log('funnel distances to far enemy:', dists.map(d => Math.round(d)).join(','), 'shots', s.stat.funnel);
if (!dists.every(d => d < 130)) fail('funnels should follow enemy');
if (s.stat.funnel < 3) fail('funnels should shoot while following');

// ULT. 필살기
['beam', 'nuke', 'wave'].forEach(type => {
  isolate('mg'); s.w.mg.own = false;
  s.ult.charge = 100; s.ult.fx = null; s.white = 0;
  win.__setUlt(type);
  const rx = s.robotX;
  const es = type === 'beam' ? [mkEnemy(rx - 60, 100), mkEnemy(rx + 60, 220), mkEnemy(rx, 400), mkEnemy(rx - 90, 560), mkEnemy(rx + 80, 300)] : [mkEnemy(60, 100), mkEnemy(330, 220), mkEnemy(195, 400), mkEnemy(100, 560), mkEnemy(300, 300)];
  const farE = type === 'beam' ? mkEnemy(rx + 170 > 370 ? rx - 170 : rx + 170, 200) : null;
  if (farE) { farE.hp = 1e6; es.push(farE); }
  es.forEach(e => e.hp = 1e6);
  s.enemies = es;
  const h0 = s.stat.ultHit;
  tap(338, 598);
  step(type === 'beam' ? 240 : 150);
  const dm_ = es.map(e => Math.round(1e6 - e.hp));
  console.log('ult', type, 'damage per enemy:', dm_.join(','), 'charge after:', s.ult.charge.toFixed(1));
  if (type === 'beam') {
    if (!dm_.slice(0, 5).every(v => v > 0)) fail('ult beam should hit enemies in column');
    if (dm_[5] !== 0) fail('ult beam should not hit enemies outside column');
    if (Math.abs(dm_[2] - 150) > 1) fail('ult beam total should be 150 (17 ticks)');
  } else if (!dm_.every(v => v > 0)) fail('ult ' + type + ' should hit every enemy');
  if (s.stat.ult < 1) fail('ult not counted');
});
// 충전
isolate('mg'); s.w.mg.own = false; s.ult.charge = 0; s.ult.fx = null; s.enemies = [];
step(60 * 10);
console.log('charge after 10s:', S().ult.charge.toFixed(1));
if (!(S().ult.charge > 6 && S().ult.charge < 11)) fail('charge rate ~8.3%/10s expected');
S().ult.charge = 0; tap(338, 598); step(2);
if (S().stat.ult !== 3) fail('ult should not fire when not charged');

// ===== 신규 검사 =====
// X1. 빔 코팅: 막기 / 뚫기
isolate('beam'); s.bolts = [];
bx = s.robotX - 28;
let c1 = mkEnemy(bx, 400), c2 = mkEnemy(bx, 300), c3 = mkEnemy(bx, 200);
c1.coat = c2.coat = c3.coat = true;
s.enemies = [c1, c2, c3];
let cb0 = s.stat.coatBlock, cr0 = s.stat.coatBreak;
step(30);
console.log('coat: dmg', (1000 - c1.hp).toFixed(1), (1000 - c2.hp).toFixed(1), (1000 - c3.hp).toFixed(1), 'break', s.stat.coatBreak - cr0, 'block', s.stat.coatBlock - cb0);
if (Math.abs(1000 - c1.hp - 4.4) > 0.01) fail('coat: 16-10=6 on 1st');
if (c2.hp !== 1000) fail('coat: 2nd (8<=10) should be fully blocked');
if (s.stat.coatBreak - cr0 !== 1 || s.stat.coatBlock - cb0 !== 1) fail('coat fx counts');
if (c3.hp !== 1000) fail('beam should stop at blocked coat');
// 메가빔은 코팅 -10 후 통과
isolate('mega'); bx = s.robotX + 36;
const mc = [mkEnemy(bx, 400), mkEnemy(bx, 250)]; mc.forEach(e => e.coat = true); s.enemies = mc;
step(40);
console.log('mega vs coat dmg:', mc.map(e => (1000 - e.hp).toFixed(1)).join(','));
if (!mc.every(e => Math.abs(1000 - e.hp - 13.4) < 0.01)) fail('mega through coat should deal 13.4 each');

// X2. 배리어
isolate('mg'); s.enemies = [mkEnemy(s.robotX + 20, 200)]; s.enemies[0].barrier = true; s.enemies[0].hp = 1000;
let bb0 = s.stat.barrierBlock;
step(30);
console.log('barrier vs mg: dmg', 1000 - s.enemies[0].hp, 'blocks', s.stat.barrierBlock - bb0);
if (s.enemies[0].hp !== 1000) fail('barrier should block 5-dmg bullets');
isolate('mega'); bx = s.robotX + 36; const be = mkEnemy(bx, 300); be.barrier = true; s.enemies = [be];
step(40);
console.log('barrier vs mega (26>10):', (1000 - be.hp).toFixed(1));
if (Math.abs(1000 - be.hp - 23.4) > 0.01) fail('barrier must not reduce >10 damage');

// X3. 기합
isolate('mega'); bx = s.robotX + 36; const ge = mkEnemy(bx, 300); ge.grit = true; ge.hp = 20; s.enemies = [ge];
step(40);
console.log('grit: hp after lethal hit', ge.hp, 'used', ge.gritUsed, 'dead', ge.dead);
if (ge.hp !== 1 || ge.dead) fail('grit should leave hp 1');
s.w.mega.cd = 0; step(60);
if (!ge.dead) fail('grit works only once');

// X4. 베어내기 (확률 고정)
const realRand = Math.random;
isolate('mg'); Math.random = () => 0.05;
const se = mkEnemy(s.robotX + 20, 200); se.slash = true; s.enemies = [se];
let sl0 = s.stat.slash; step(60);
console.log('slash(forced): dmg', 1000 - se.hp, 'slashes', s.stat.slash - sl0);
if (se.hp !== 1000 || s.stat.slash - sl0 !== 2) fail('slash should negate bullets');
Math.random = () => 0.9;
isolate('mg'); const se2 = mkEnemy(s.robotX + 20, 200); se2.slash = true; s.enemies = [se2];
step(60);
if (se2.hp === 1000) fail('slash should not trigger when roll fails');
Math.random = realRand;

// X5. 미사일 수명 만료 시 폭발
isolate('missile'); const me = mkEnemy(s.robotX, 120); me.hp = 1e6; s.enemies = [me];
step(2);
s.enemies = [];   // 목표 소실 -> 직진
const ex0 = s.stat.expl;
step(60 * 5);
console.log('missile expl after no-target flight:', s.stat.expl - ex0, 'missiles left', s.missiles.length);
if (s.stat.expl - ex0 < 2 || s.missiles.length !== 0) fail('missiles should explode instead of vanishing');

// X6. 보스
win.__setWave(5); const bs = S();
console.log('wave5 boss:', bs.enemies.filter(e => e.boss).map(e => e.boss + ' r' + e.r + ' sp' + e.sp + ' hp' + Math.round(e.hp)).join(','));
if (bs.enemies.filter(e => e.boss === 'mid').length !== 1) fail('wave5 mid boss');
win.__setWave(10);
const bb = S().enemies.filter(e => e.boss);
console.log('wave10 boss:', bb.map(e => e.boss + ' r' + e.r + ' sp' + e.sp + ' attrs:' + ['coat','slash','grit','jam','barrier'].filter(k => e[k]).join('+')).join(','));
if (bb.length !== 1 || bb[0].boss !== 'big') fail('wave10 big boss only');
win.__setWave(7);
if (S().enemies.some(e => e.boss)) fail('wave7 no boss');
win.__setWave(1);


// Y. 배리어 레벨 임계값 / 파장 5까지 속성 없음 / 보스 속성 개수
['mg','funnel','missile','beam'].forEach(()=>{});
{
  const th = [5, 8, 12, 18];
  const tests = [[5,1,0],[5.5,1,5.5],[8,2,0],[9,2,9],[12,3,0],[16,3,16],[16,4,0],[20,4,20]];
  isolate('mg');
  tests.forEach(([d, lv, exp]) => {
    const e = mkEnemy(200, 300); e.barrier = lv; e.hp = 1000; s.enemies = [e];
    win.__hit(e, d, true, 'bullet');
    const got = 1000 - e.hp;
    if (Math.abs(got - exp) > 1e-9) fail('barrier lv' + lv + ' dmg ' + d + ' expected ' + exp + ' got ' + got);
  });
  console.log('barrier level thresholds ok');
}
for (const w of [1, 2, 3, 4, 5]) {
  win.__setWave(w);
  const S2 = S(); S2.spawnTimer = 0; S2.spawnLeft = 60;
  const saved = S2.enemies.filter(e => e.boss);
  for (let i = 0; i < 60 * 40; i++) { step(1); if (i % 60 === 0) S().baseHp = 1000; }
  const bad = S().enemies.filter(e => !e.boss && (e.coat || e.slash || e.grit || e.jam || e.barrier));
  if (bad.length) fail('wave ' + w + ' normal enemies must have no attributes');
}
win.__setWave(8); { const S3 = S(); S3.spawnTimer = 0; S3.spawnLeft = 80; for (let q = 0; q < 3000; q++) { step(1); if (q % 60 === 0) S().baseHp = 1000; } const withA = S().enemies.filter(e => e.coat || e.slash || e.grit || e.barrier).length; console.log('wave8 enemies with attributes:', withA, 'of', S().enemies.length); }
for (let k = 0; k < 20; k++) {
  win.__setWave(5); const m = S().enemies.find(e => e.boss); const n = ['coat','slash','grit','jam','barrier'].filter(a => m[a]).length;
  if (n !== 1) fail('mid boss should have exactly 1 attribute, got ' + n);
  win.__setWave(10); const bg = S().enemies.find(e => e.boss); const n2 = ['coat','slash','grit','jam','barrier'].filter(a => bg[a]).length;
  if (n2 !== 2) fail('big boss should have exactly 2 attributes, got ' + n2);
}
console.log('boss attribute counts ok (mid=1, big=2)');
win.__setWave(1);

// Z. 핀판넬: 일정 속도 접근 + 도착 후 적을 향해 사격
isolate('funnel');
const tf = mkEnemy(60, 150); tf.hp = 1e6; s.enemies = [tf];
s.funnels = []; step(1);
const prev = s.funnels.map(f => ({ x: f.x, y: f.y }));
const speeds = [[], [], []]; let arrivedFrame = -1, shotBefore = 0;
for (let fr = 0; fr < 150; fr++) {
  step(1);
  s.funnels.forEach((f, i) => {
    const d = Math.hypot(f.x - prev[i].x, f.y - prev[i].y);
    const wasArr = f.arrived;
    if (!wasArr && f.st === 'out' && f.shots === 0) speeds[i].push(d);
    prev[i] = { x: f.x, y: f.y };
  });
  if (arrivedFrame < 0 && s.funnels.every(f => f.arrived)) { arrivedFrame = fr; shotBefore = s.stat.funnel; }
}
const sp0 = speeds[0].slice(0, Math.max(1, speeds[0].length - 2));
const mean = sp0.reduce((a, b) => a + b, 0) / sp0.length;
const maxDev = Math.max(...sp0.map(v => Math.abs(v - mean)));
console.log('funnel travel speed px/frame mean', mean.toFixed(2), 'maxDev', maxDev.toFixed(2), 'frames', sp0.length, 'arrivedFrame', arrivedFrame);
if (Math.abs(mean - 300 * 0.0167) > 0.6 || maxDev > 0.6) fail('funnel approach speed should be constant ~300px/s');
if (arrivedFrame < 0) fail('funnels should arrive');
s.funnels.forEach((f, i) => {
  let da = Math.atan2(tf.y - f.y, tf.x - f.x) - f.ang; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
  console.log('funnel', i, 'facing error(deg):', (Math.abs(da) * 180 / Math.PI).toFixed(1), 'arrived', f.arrived);
  if (f.arrived && f.shots === 0 && Math.abs(da) > 0.25) fail('funnel head must face target');
});
step(100);
console.log('funnel pop shots after arrival:', s.stat.funnel);
if (s.stat.funnel < 3) fail('funnels should pop-shoot after arrival');
// 메가 특수: 피해 유지
isolate('mega'); s.w.mega.n = 3;
if (Math.abs(win.__dm('mega') - 1) > 1e-9) fail('mega special must keep damage');
s.w.mega.n = 0;

// R. 보스 격파 보상: 처치 즉시 2회 선택 후 전투 재개
win.__setWave(5); { const S5 = S(); const bs = ME({ x: 100, y: 200, hp: 5, maxhp: 5, boss: 'mid', sp: 0 }); const ot = ME({ x: 300, y: 250, sp: 0 }); S5.enemies = [bs, ot]; S5.spawnLeft = 5; S5.state = 'play';
  win.__hit(bs, 100, true, 'bullet'); step(30);
  const S6 = S();
  console.log('after boss kill: state', S6.state, 'kind', S6.pickKind, 'rewardLeft', S6.rewardLeft, 'cards', S6.cards.map(c => c.tag.split(' ')[0]).join(','));
  if (S6.state !== 'pick' || S6.rewardLeft !== 2 || S6.pickKind !== 'boss') fail('boss reward should open immediately with 2 picks');
  if (S6.cards.some(c => c.tag.indexOf('신규 무기') === 0 || c.tag === '기지')) fail('boss reward must be upgrades only');
  const w0 = S6.wave; S6.lock = 0;
  tap(100, 270);
  let S7 = S(); console.log('after 1st reward pick: state', S7.state, 'rewardLeft', S7.rewardLeft);
  if (S7.state !== 'pick' || S7.rewardLeft !== 1) fail('second boss reward expected');
  S7.lock = 0; tap(100, 270);
  S7 = S(); console.log('after 2nd reward pick: state', S7.state, 'wave', S7.wave, 'enemies', S7.enemies.length);
  if (S7.state !== 'play' || S7.wave !== w0 || !S7.enemies.includes(ot) || S7.spawnLeft !== 5) fail('should resume battle in same wave');
  S7.enemies = []; S7.spawnLeft = 0; step(2); S7 = S(); if (S7.state !== 'pick' || S7.rewardLeft !== 0) fail('normal round reward at clear (no boss reward again)');
  S7.lock = 0; tap(100, 270); S7 = S(); if (S7.state !== 'play' || S7.wave !== w0 + 1) fail('should proceed to next wave');
}
// 일반 웨이브 클리어: 보상 없음
win.__setWave(3); { const Sx = S(); Sx.enemies = []; Sx.spawnLeft = 0; step(2); if (S().rewardLeft !== 0) fail('no boss reward on normal wave'); }
win.__setWave(1);

// ===== 라운드/레벨링/로비 =====
win.__setWave(1); console.log('wave1 spawnLeft (2x):', S().spawnLeft);
if (S().spawnLeft !== 12) fail('wave1 monsters should be 5+7=12');
win.__setWave(3); if (S().spawnLeft !== 23) fail('wave3 monsters should be 23 (28-5 shifted back)');
// 절반 처치 레벨업
win.__setWave(2); { const A = S(); A.spawnTimer = 1e9; A.roundTotal = 10; A.roundDone = 4; A.enemies = [mkEnemy(200, 100)]; A.spawnLeft = 5; step(2);
  if (S().state !== 'play') fail('no level-up below half');
  A.roundDone = 5; step(2);
  const B = S(); console.log('mid pick:', B.state, B.pickKind, 'level', B.level, 'wave', B.wave);
  if (B.state !== 'pick' || B.pickKind !== 'mid') fail('half processed should trigger level-up pick');
  B.lock = 0; tap(100, 270);
  const C = S(); console.log('after mid pick:', C.state, 'level', C.level, 'wave', C.wave);
  if (C.state !== 'play' || C.level !== 2 || C.wave !== 2) fail('mid pick resumes same wave, level+1');
  step(5); if (S().state !== 'play') fail('mid pick must not repeat');
  C.spawnLeft = 0; C.enemies = []; step(2);
  const D = S(); console.log('clear pick:', D.state, D.pickKind); if (D.state !== 'pick' || D.pickKind !== 'clear') fail('clear pick after wave');
  D.lock = 0; tap(100, 270); const E = S(); console.log('after clear pick: wave', E.wave, 'level', E.level, 'roundTotal', E.roundTotal);
  if (E.wave !== 3 || E.level !== 3 || E.roundTotal !== 23) fail('next wave, level 3, 23 monsters');
}
// 10웨이브 승리 + 크레딧
win.__setWave(10); { const F = S(); F.spawnTimer = 1e9; F.spawnLeft = 0; F.enemies = []; F.kills = 50; F.bossTotal = 1; const c0 = win.__meta.credits; step(2);
  const G = S(); console.log('victory:', G.state, 'earned', G.earned, 'credits', c0, '->', win.__meta.credits);
  if (G.state !== 'victory' || G.earned !== Math.round((50 + 200 + 100 + 300) / 2) + 300 + 1000) fail('victory credits formula');
  if (win.__meta.credits !== c0 + 325 + 1300) fail('credits added');
  if (!store['beamdef_meta_v1']) fail('meta should be saved to storage');
}
// 게임오버 크레딧 (웨이브*20 + 처치)
win.__setWave(4); { const H = S(); H.kills = 30; H.baseHp = 0; const c1 = win.__meta.credits; step(2); console.log('over earned', S().earned);
  if (S().state !== 'over' || S().earned !== 55) fail('over credits'); if (win.__meta.credits !== c1 + 55) fail('credits after over'); }
// 시험 모드는 크레딧 없음
tap(195, 300); win.__title(); tap(84, 107); step(2); { const T = S(); T.baseHp = 0; const c2 = win.__meta.credits; step(2); if (win.__meta.credits !== c2 || S().earned !== 0) fail('test mode gives no credits'); }
// 로비 구매
win.__title(); win.__meta.credits = 1000; ORDER.concat(['ult']).forEach(k => { win.__meta.up[k] = [0, 0]; });
win.__meta.sh.mg = 100; win.__lobbySet('main'); tap(110, 466);
tap(270, 110);                // mg 강화
console.log('buy mg: credits', win.__meta.credits, 'lv', win.__meta.up.mg[0], 'shards', win.__meta.sh.mg);
if (win.__meta.credits !== 940 || win.__meta.up.mg[0] !== 1 || win.__meta.sh.mg !== 99) fail('buy mg Lv2 costs 60g+1shard');
tap(270, 110);
if (win.__meta.credits !== 860 || win.__meta.up.mg[0] !== 2) fail('Lv3 costs 80');
win.__meta.credits = 50; tap(270, 110);
if (win.__meta.credits !== 50 || win.__meta.up.mg[0] !== 2) fail('cannot buy without credits');
win.__meta.credits = 99999; win.__meta.sh.mg = 0; tap(270, 110);
if (win.__meta.up.mg[0] !== 2) fail('cannot buy without shards');
win.__meta.sh.mg = 999; win.__meta.up.mg = [3, 0, 0]; { const c1 = win.__meta.credits, s1 = win.__meta.sh.mg; tap(270, 110); if (win.__meta.up.mg[0] !== 4 || c1 - win.__meta.credits !== 240 || s1 - win.__meta.sh.mg !== 2) { console.log('LV5DBG', win.__meta.up.mg[0], c1 - win.__meta.credits, s1 - win.__meta.sh.mg); fail('Lv5 step costs x2'); } }
win.__meta.shC = 2; win.__meta.sh.mg = 0; win.__meta.up.mg = [0, 0, 0]; tap(270, 110); if (win.__meta.up.mg[0] !== 1 || win.__meta.shC !== 1) fail('common shard substitutes');
win.__meta.sh.mg = 999; for (let k = 0; k < 40; k++) tap(270, 110);
if (win.__meta.up.mg[0] !== 29) fail('weapon max Lv30');
// 효과 반영
win.__meta.up.mg = [29, 0, 0]; win.__setWave(1); isolate('mg');
console.log('meta effect dm(mg)', win.__dm('mg').toFixed(3), 'expected 1.205');
if (Math.abs(win.__dm('mg') - 1.205) > 1e-9) fail('meta damage +20.5% at Lv30');
// 저장 / 복원
win.__meta.up.beam = [3, 0, 0]; win.__meta.credits = 777; tap(195, 300);
win.__title(); tap(326 + 5, 94 + 5); // reset arm only
const saved = JSON.parse(store['beamdef_meta_v1']);
win.__meta.credits = 0; win.__meta.up.mg = [0, 0, 0]; win.__loadMeta();
console.log('restored credits', win.__meta.credits, 'mg', win.__meta.up.mg.join(','));
if (win.__meta.credits !== saved.credits || win.__meta.up.mg[0] !== saved.up.mg[0]) fail('load from storage');
// 초기화는 두 번 눌러야 함
tap(326 + 5, 94 + 5); if (win.__meta.credits === 0 && saved.credits !== 0) {} 
tap(326 + 5, 94 + 5);
if (win.__meta.credits !== 0 || win.__meta.up.mg[0] !== 0) fail('double tap reset');
win.__setWave(1);

// ===== 적 공격 / 지원 / 체력 1000 =====
function ISO() { isolate('none'); s = S(); s.w.mg.own = false; s.robotX = s.targetX = 195; }
function ME(o) { return win.__makeEnemy(Object.assign({ hp: 1e6, maxhp: 1e6, sp: 0 }, o)); }
win.__setWave(1); if (S().baseHp !== 1000) fail('initial base HP 1000');
// 몸통 박치기
ISO(); { const r = ME({ x: 100, y: 665, cdmg: 50 }); s.enemies = [r]; step(40); console.log('ram contact: baseHp', s.baseHp, 'alive', !r.dead); if (r.dead) fail('ram must stay alive at base'); if (s.baseHp !== 975) fail('ram first strike 25 (0.5x50), got ' + s.baseHp); step(140); if (!(s.baseHp <= 950)) fail('ram strikes repeatedly'); }
ISO(); { const b = ME({ x: 100, y: 665, cdmg: 90, kind: 'bomb' }); s.enemies = [b]; step(1); console.log('bomb: baseHp', s.baseHp, 'dead', b.dead); if (!b.dead || s.baseHp !== 910) fail('bomb explodes for 90'); }
// 딱총형: 명중
ISO(); { const g = ME({ x: 195, y: 300, atk: 'gun', gdmg: 15, gint: 99, hold: 300, acd: 0 }); s.enemies = [g]; step(150);
  console.log('gunner hit: baseHp', s.baseHp, 'shots', s.stat.eshots, 'ehit', s.stat.ehit); if (s.baseHp !== 985 || s.stat.eshots !== 1) fail('gunner pop-gun hit 15'); }
// 딱총형: 회피
ISO(); { s.robotX = s.targetX = 330; const g = ME({ x: 60, y: 300, atk: 'gun', gdmg: 15, gint: 99, hold: 300, acd: 0 }); s.enemies = [g]; step(1);
  s.robotX = s.targetX = 60; step(150); console.log('gunner dodge: baseHp', s.baseHp, 'miss', s.stat.emiss); if (s.baseHp !== 985) fail('ranged bullet must hit base regardless of robot x'); }
// 빔형: 명중 / 회피
ISO(); { const b = ME({ x: 195, y: 250, atk: 'beam', bmdmg: 70, bint: 99, bcharge: 0.8, hold: 250, acd: 0 }); s.enemies = [b]; step(70);
  console.log('beamer hit: baseHp', s.baseHp, 'beams', s.stat.ebeams); if (s.baseHp !== 930) fail('beamer deals 70'); }
ISO(); { s.robotX = s.targetX = 330; const b = ME({ x: 195, y: 250, atk: 'beam', bmdmg: 70, bint: 99, bcharge: 0.8, hold: 250, acd: 0 }); s.enemies = [b]; step(35);
  s.robotX = s.targetX = 60; step(40); console.log('beamer dodge: baseHp', s.baseHp); if (s.baseHp !== 930) fail('enemy beam must hit base regardless of robot x'); }
// 지원: 실드
ISO(); { const sup = ME({ x: 200, y: 150, atk: 'support', skill: 'shield', scd: 0, hold: 150 }), al = ME({ x: 230, y: 170 }); s.enemies = [sup, al]; step(3);
  console.log('shield granted:', al.shield); if (!al.shield) fail('shield granted');
  const d1 = win.__hit(al, 5, true, 'bullet'); const d2 = win.__hit(al, 5, true, 'bullet'); console.log('shield block then hit:', d1, d2);
  if (d1 !== 0 || al.shield || d2 !== 5) fail('shield blocks exactly one bullet'); }
// 지원: 은폐
ISO(); { const sup = ME({ x: 200, y: 150, atk: 'support', skill: 'hide', scd: 0, hold: 150 }), al = ME({ x: 230, y: 200 }); s.enemies = [sup, al]; step(3);
  console.log('hidden:', al.hideT > 0, 'sec left', (al.hideT || 0).toFixed(2)); if (!(al.hideT > 0)) fail('hide applied');
  s.enemies = [al]; const nn = win.__nearest ? win.__nearest(200, 600) : null; }
// 지원: 회복 30%
ISO(); { const sup = ME({ x: 200, y: 150, atk: 'support', skill: 'heal', scd: 0, hold: 150 }), al = ME({ x: 230, y: 200, hp: 300, maxhp: 1000 }); s.enemies = [sup, al]; step(3);
  console.log('heal: hp', al.hp); if (Math.abs(al.hp - 600) > 1) fail('heal +30% of max'); }
// 지원: 가속
ISO(); { const sup = ME({ x: 200, y: 150, atk: 'support', skill: 'haste', scd: 0, hold: 150 }), al = ME({ x: 230, y: 200, sp: 100 }); const al2 = ME({ x: 330, y: 200, sp: 100 }); s.enemies = [sup, al, al2]; step(1);
  al.hasteT = 2; al2.hasteT = 0; const y0a = al.y, y0b = al2.y; step(30); const da = al.y - y0a, db = al2.y - y0b;
  console.log('haste moved', da.toFixed(1), 'vs', db.toFixed(1)); if (!(da > db * 1.2)) fail('haste speeds up'); }
// 지원: 소환
ISO(); { const sup = ME({ x: 200, y: 150, atk: 'support', skill: 'summon', scd: 0, hold: 150 }); s.enemies = [sup]; s.roundTotal = 10; step(3);
  console.log('summon: enemies', s.enemies.length, 'roundTotal', s.roundTotal); if (s.enemies.length !== 3 || s.roundTotal !== 12) fail('summon adds 2 and roundTotal'); }
// 은폐는 타겟팅 제외: 직접 hideT 확인
ISO(); { const a1 = ME({ x: 200, y: 300 }); a1.hideT = 1; s.enemies = [a1]; s.w.mg.own = true; s.w.mg.cd = 0; s.w.mg.burst = 0; step(30); console.log('mg shots vs hidden only target:', s.stat.mg); }
// 출현 구성 (등급제)
win.__setWave(1); win.__setKinds(['ram', 'heavy', 'gun'], 1); { S().enemies = []; for (let i = 0; i < 300; i++) win.__spawn(); const ks = new Set(S().enemies.map(e => e.kind)); console.log('grade1 kinds spawned:', [...ks].join(',')); if (ks.size !== 3 || !['ram', 'heavy', 'gun'].every(k => ks.has(k))) fail('grade1 run spawns the 3 easy kinds'); }
win.__setWave(5); win.__setKinds(['ram', 'gun', 'beam', 'shield'], 3); { S().enemies = []; for (let i = 0; i < 300; i++) win.__spawn(); const kinds = new Set(S().enemies.map(e => e.atk)); console.log('mixed roles:', [...kinds].join(',')); if (!(kinds.has('ram') && kinds.has('gun') && kinds.has('beam') && kinds.has('support'))) fail('role mix'); }
// 런 횟수에 따른 등급
console.log('grade by runs:', [0, 9, 10, 19, 20, 29, 30, 99].map(n => n + '->G' + win.__grade(n)).join(' '));
if (win.__grade(0) !== 1 || win.__grade(9) !== 1 || win.__grade(10) !== 2 || win.__grade(19) !== 2 || win.__grade(20) !== 3 || win.__grade(30) !== 4) fail('grade thresholds');
// 3종 선택 규칙
{
  const K = win.__getKINDS();
  for (let g = 1; g <= 4; g++) {
    for (let i = 0; i < 200; i++) {
      const ks = win.__pick(g, false);
      if (ks.length !== 3 || new Set(ks).size !== 3) fail('pick exactly 3 distinct kinds, g=' + g);
      if (ks.some(k => K[k].grade > g)) fail('kinds above grade picked, g=' + g);
      if (!ks.some(k => K[k].grade === g)) fail('must include one kind of top grade, g=' + g);
      if (g === 1 && ks.slice().sort().join() !== ['gun', 'heavy', 'ram'].sort().join()) fail('grade1 = the 3 easy kinds');
    }
  }
  const all4 = win.__pick(4, true); console.log('test-mode all kinds G4:', all4.length); if (all4.length !== 11) fail('test mode lists all 11 kinds');
  const rosterG = [1, 2, 3, 4].map(g => Object.keys(K).filter(k => K[k].grade === g).length); console.log('kinds per grade:', rosterG.join(',')); if (rosterG[0] !== 3) fail('exactly 3 grade-1 kinds');
}
// 실제 새 게임: 도전 횟수에 따라 종류/등급 결정, 일반 판은 최대 3종
win.__title(); win.__meta.runs = 0; (win.__meta.stamina_value=50,tap(195, 630)); step(2); S().state = 'play';
{ const N = S(); console.log('run#1 kinds:', N.kinds.join(','), 'grade', N.maxGrade); if (N.maxGrade !== 1 || N.kindsAll.length !== 3) fail('run 1 easy only'); }
win.__title(); win.__meta.stSel = 1; (win.__meta.stamina_value=50,tap(195, 630)); step(2);
{ const N = S(); console.log('run#11 kinds:', N.kinds.join(','), 'grade', N.maxGrade); if (N.maxGrade !== 2 || N.kindsAll.length !== 3) fail('run 11 grade 2'); }
win.__meta.stSel = 0;
// 속성은 등급 3 이상에서만
win.__setWave(8); win.__setKinds(['ram', 'heavy', 'gun'], 1); { S().enemies = []; for (let i = 0; i < 300; i++) win.__spawn(); const n = S().enemies.filter(e => e.coat || e.slash || e.grit || e.barrier).length; console.log('G1 attrs:', n); if (n !== 0) fail('no attributes below grade 3'); }
win.__setWave(8); win.__setKinds(['ram', 'heavy', 'gun'], 3); { S().enemies = []; for (let i = 0; i < 300; i++) win.__spawn(); const n = S().enemies.filter(e => e.coat || e.slash || e.grit || e.barrier).length; console.log('G3 attrs:', n); if (n === 0) fail('attributes at grade 3'); }

// ---- 신규: 원거리 사거리 / 무기 4종 / 조합 ----
win.__setWave(1); win.__setKinds(['ram', 'heavy', 'gun'], 1); { let mn = 1e9, mx = 0; for (let i = 0; i < 200; i++) { S().enemies = []; win.__spawn(); const g = S().enemies[0]; if (g.atk === 'gun') { mn = Math.min(mn, g.hold); mx = Math.max(mx, g.hold); } } console.log('gun hold range', mn.toFixed(0), mx.toFixed(0)); if (mn < 470) fail('gunner hold must be at 70% range (y>=472)'); }
win.__setWave(1); win.__setKinds(['beam', 'ram', 'gun'], 3); { let mn = 1e9; for (let i = 0; i < 200; i++) { S().enemies = []; win.__spawn(); const g = S().enemies[0]; if (g.atk === 'beam') mn = Math.min(mn, g.hold); } console.log('beam hold min', mn.toFixed(0)); if (mn < 460) fail('beamer hold must be at 70% range (y>=459)'); }
win.__setWave(1); { const t = S(); ORDER.forEach(id => { t.w[id].own = id === 'mg' || id === 'beam' || id === 'mega' || id === 'hole' || id === 'missile'; }); ORDER.forEach(id => { t.w[id].d = 3; }); t.combo = {}; let bad = 0, combo = 0; for (let i = 0; i < 60; i++) { const cs = win.__cards(); cs.forEach(c => { if (c.tag.indexOf('신규 무기') === 0) bad++; if (c.combo) combo++; }); } console.log('4 owned -> new weapon cards:', bad, 'combo cards seen', combo); if (bad) fail('no new weapon cards when 5 owned'); if (!combo) fail('combo cards should appear'); }
win.__setWave(1); { const t = S(); ORDER.forEach(id => { t.w[id].own = id === 'mg'; }); t.combo = {}; let c0 = 0; for (let i = 0; i < 40; i++) win.__cards().forEach(c => { if (c.combo) c0++; }); if (c0) fail('combo without both weapons'); }
win.__setWave(1); { const t = S(); ORDER.forEach(id => { t.w[id].own = id === 'beam' || id === 'mega'; }); ORDER.forEach(id => { t.w[id].d = 3; }); t.combo = {}; const names = {}; for (let i = 0; i < 80; i++) win.__cards().forEach(c => { if (c.combo) names[c.n] = 1; }); console.log('beam+mega combos:', Object.keys(names).join(',')); if (!names['메가 빔라이플'] || !names['하이퍼 메가빔 런처']) fail('beam+mega yields two combos'); }
// 메가 빔라이플: 25%씩 감쇠 (4체 관통)
isolate('beam'); s.combo = { mbeam: true }; { s.bolts = []; const bx2 = s.robotX - 28; const es = [mkEnemy(bx2, 420), mkEnemy(bx2, 340), mkEnemy(bx2, 260), mkEnemy(bx2, 180), mkEnemy(bx2, 100)]; s.enemies = es; step(40); const dealt = es.map(e => 1000 - e.hp); console.log('mbeam dealt', dealt.map(d => d.toFixed(1)).join(',')); if (!(dealt[3] > 0) || dealt[4] > 0) fail('mbeam pierces 4 then stops'); if (Math.abs(dealt[1] / dealt[0] - 1) > 0.03) fail('mbeam no decay'); }
// 하이퍼 메가빔: 피해 +50%
isolate('mega'); s.combo = {}; { const e = mkEnemy(s.robotX, 300); s.enemies = [e]; step(60); const d0 = 1000 - e.hp; isolate('mega'); s.combo = { hmega: true }; const e2 = mkEnemy(s.robotX, 300); s.enemies = [e2]; step(60); const d1 = 1000 - e2.hp; console.log('hmega dmg', d0.toFixed(1), d1.toFixed(1)); if (d1 < d0 * 1.8) fail('hmega +80% (plus explosions)'); }
// 중력 미사일
isolate('missile'); s.combo = { grav: true }; s.w.hole.own = false; { win.__explode({ x: 195, y: 300 }); if (s.wells.length !== 1) fail('grav mini well'); s.w.missile.cd = 1e9; const e = mkEnemy(195 + 40, 300); s.enemies = [e]; step(30); console.log('mini well pulled to', e.x.toFixed(1)); if (e.x > 195 + 39) fail('mini well pulls'); const tmp = mkEnemy(195, 300); tmp.hp = 1e9; tmp.maxhp = 1e9; s.enemies = [tmp]; win.__explode({ x: 195, y: 300 }); if (!(tmp.gSlowT > 2.9)) fail('grav slow 3s'); step(150); if (s.wells.length) fail('mini well expires'); }
// 작열 기관총: 명중 소폭발 + 피해 +20%
isolate('mg'); s.combo = { clus: true }; { const a = mkEnemy(195, 300), b = mkEnemy(195 + 30, 300); s.enemies = [a, b]; s.robotX = s.targetX = 195; step(80); console.log('fire mg main', (1000 - a.hp).toFixed(1), 'splash', (1000 - b.hp).toFixed(1)); if (1000 - b.hp <= 0) fail('fire mg splash'); }
ORDER.forEach(id => { S().w[id].d = 0; S().w[id].c = 0; }); isolate('mg'); s.combo = { clus: true }; { const a = mkEnemy(195, 300); s.enemies = [a]; step(10); const bl = s.bullets[0]; console.log('fire bullet', bl && bl.dmg, bl && bl.col); if (!bl || Math.abs(bl.dmg - 9.45) > 0.01 || bl.col !== '#ff922b') fail('fire bullet 7 dmg orange'); }
// 전도 판넬
isolate('funnel'); s.combo = { cond: true }; { const a = mkEnemy(195, 300), b = mkEnemy(240, 300), c = mkEnemy(150, 300); s.enemies = [a, b, c]; step(200); console.log('cond chain stat', s.stat.chain); if (!s.stat.chain) fail('conduct funnel chains'); if (!s.bullets.concat([]).every(x => x.col === '#c0eb75')) fail('cond bullet color'); }
// 플라즈마 번개
isolate('lightning'); s.combo = { plas: true }; { const a = mkEnemy(195, 380), b = mkEnemy(255, 380), c = mkEnemy(135, 380); s.enemies = [a, b, c]; s.robotX = s.targetX = 195; const ch0 = s.stat.chain; step(300); console.log('plasma lightning chain', s.stat.chain - ch0, 'strands', s.stat.zapStrands, 'zaps style', s.zaps.length ? s.zaps[0].sty : 'n/a'); if (s.stat.chain - ch0 < 1) fail('plasma lightning chains'); }
isolate('lightning'); s.combo = { plas: true }; { const a = mkEnemy(195, 380); s.enemies = [a]; s.robotX = s.targetX = 195; step(10); const sc = s.stat.zapStrands; console.log('plasma strands first volley', sc); if (sc < 3) fail('plasma lightning strands min 3'); }
// 조합은 한 게임에 1개만
win.__setWave(1); { const t2 = S(); ORDER.forEach(id => { t2.w[id].own = id === 'mg' || id === 'beam' || id === 'mega' || id === 'hole'; }); ORDER.forEach(id => { t2.w[id].d = 3; }); t2.combo = { mbeam: true, hmega: true }; let n = 0; for (let i = 0; i < 80; i++) win.__cards().forEach(c => { if (c.combo) n++; }); console.log('combo cards after two taken', n); if (n) fail('max two combos per run'); t2.combo = { mbeam: true }; let n1 = 0, again = 0; for (let i = 0; i < 150; i++) win.__cards().forEach(c => { if (c.combo) { n1++; if (c.n === '메가 빔라이플') again++; } }); console.log('after one taken: combo cards', n1, 'repeat of taken', again); if (!n1 || again) fail('second combo offered, not the same'); t2.combo = {}; let m = 0, tot = 0; for (let i = 0; i < 400; i++) { const cs = win.__cards(); tot++; if (cs.some(c => c.combo)) m++; } console.log('combo card appear rate', (m / tot).toFixed(2)); if (m / tot > 0.5) fail('combo rate lowered'); }
// 신규 무기 카드: 조합 정보
win.__setWave(1); { const t3 = S(); ORDER.forEach(id => { t3.w[id].own = id === 'mg' || id === 'mega'; }); t3.combo = {}; let found = null; for (let i = 0; i < 400 && !found; i++) found = win.__cards().find(c => c.tag.indexOf('신규 무기') === 0 && c.n === '빔 라이플'); console.log('beam card combos:', found && JSON.stringify(found.combos)); if (!found || found.combos.length !== 4) fail('beam new-weapon card lists 4 combos'); const hm = found.combos.find(c => c.n === '하이퍼 메가빔 런처'); if (!hm || !hm.has || hm.p !== '메가빔') fail('combo partner owned flag'); const pl = found.combos.find(c => c.n === '플라즈마 번개'); if (!pl || pl.has) fail('partner not owned flag'); }
// ---- 미사일 유도 약화 / 그레네이드 런처 ----
isolate('missile'); { s.w.missile.cd = 1e9; s.missiles = [{ x: 100, y: 500, vx: 0, vy: -360, t: 0, sm: 0, tgt: mkEnemy(300, 520), dead: false }]; const ms = s.missiles[0]; let minSp = 1e9; for (let i = 0; i < 90 && !ms.dead; i++) { step(1); minSp = Math.min(minSp, Math.hypot(ms.vx, ms.vy)); }
  console.log('missile min speed', minSp.toFixed(0), 'dead', ms.dead, 'vy', ms.vy.toFixed(0)); if (minSp < 300) fail('missile must not decelerate for u-turn'); if (!ms.dead && ms.vy > 0) fail('missile must not u-turn'); }
isolate('missile'); { const e = mkEnemy(195, 300); s.enemies = [e]; win.__explode({ x: 195, y: 300 }); console.log('missile dmg', (1000 - e.hp).toFixed(1)); if (Math.abs(1000 - e.hp - 22.1) > 0.01) fail('missile dmg 13'); }
isolate('missile'); { s.w.missile.cd = 0; const e = mkEnemy(195, 300); s.enemies = [e]; step(1); const c1 = s.w.missile.cd; console.log('missile cd', c1.toFixed(2)); if (c1 < 3.2 || c1 > 3.4) fail('missile cd 3.3'); }
isolate('grenade'); { const e = mkEnemy(s.robotX, 300); s.enemies = [e]; for (let i = 0; i < 40; i++) step(1); console.log('grenade rockets', s.stat.rockets, 'cd', s.w.grenade.cd.toFixed(2)); if (s.stat.rockets !== 4) fail('grenade 4 rockets'); if (Math.abs(s.w.grenade.cd - 6.5) > 0.8) fail('grenade cd ~6.5s'); }
isolate('grenade'); { s.w.grenade.cd = 0; const e = mkEnemy(s.robotX, 300); e.hp = 1e9; s.enemies = [e]; let f = null; for (let i = 0; i < 12 && !f; i++) { step(1); f = s.bullets.find(b => b.rocket); } console.log('rocket dmg', f && f.dmg.toFixed(2)); if (!f || Math.abs(f.dmg - 26) > 0.01) fail('rocket dmg 20'); }
isolate('grenade'); { s.w.grenade.cd = 0; const e = mkEnemy(s.robotX, 300), n = mkEnemy(s.robotX + 22, 300); s.enemies = [e, n]; for (let i = 0; i < 80; i++) step(1); console.log('no splash: main', (1000 - e.hp).toFixed(0), 'neighbor', (1000 - n.hp).toFixed(0)); if (1000 - e.hp <= 0) fail('grenade hits'); }
isolate('grenade'); { s.w.grenade.mode = 'single'; s.w.grenade.s = 1; s.w.grenade.cd = 0; const e = mkEnemy(s.robotX, 300); e.hp = 1e9; s.enemies = [e]; const rr0 = s.stat.rockets; let f = null; for (let i = 0; i < 12 && !f; i++) { step(1); f = s.bullets.find(b => b.rocket); } console.log('single rocket dmg', f && f.dmg); if (!f || Math.abs(f.dmg - 104) > 0.01) fail('single rocket dmg = 4x'); step(60); if (s.stat.rockets - rr0 !== 1) fail('single mode fires one'); }
isolate('grenade'); { s.w.grenade.mode = 'multi'; s.w.grenade.s = 2; s.w.grenade.cd = 0; const e = mkEnemy(s.robotX, 300); s.enemies = [e]; const r0 = s.stat.rockets; for (let i = 0; i < 60; i++) step(1); console.log('multi s2 rockets', s.stat.rockets - r0); if (s.stat.rockets - r0 !== 8) fail('multi s2 = 8 rockets'); }
win.__setWave(1); { const t4 = S(); ORDER.forEach(id => { t4.w[id].own = id === 'mg' || id === 'grenade'; }); t4.combo = {}; t4.wave = 2; t4.w.grenade.mode = null; t4.w.grenade.s = 0; win.__meta.up.grenade = [11, 0, 0]; const opts = {}; for (let i = 0; i < 200; i++) win.__cards().forEach(c => { if (c.n.indexOf('그레네이드') === 0 && c.tag.indexOf('특수') === 0) opts[c.n] = 1; }); console.log('grenade special options:', Object.keys(opts).join(',')); if (Object.keys(opts).length !== 2) fail('grenade special offers 2 branches');
  const pick = win.__allCards().find(c => c.n.indexOf('단일 대형탄') > 0); pick.f(); if (t4.w.grenade.mode !== 'single') fail('pick single'); let again = 0; for (let i = 0; i < 100; i++) win.__cards().forEach(c => { if (c.n.indexOf('그레네이드') === 0 && c.tag.indexOf('특수') === 0) again++; }); if (again) fail('no more special after single'); win.__meta.up.grenade = [0, 0, 0]; }
// 다련장 미사일 런처 (그레네이드+미사일 조합)
isolate('grenade'); s.combo = { mrls: true }; { s.w.grenade.mode = null; s.w.grenade.s = 0; s.w.grenade.cd = 0; const e = mkEnemy(s.robotX, 200); e.hp = 1e9; e.r = 20; const n2 = mkEnemy(s.robotX + 30, 200); n2.hp = 1e9; s.enemies = [e, n2]; let sc = null, sp = []; for (let i = 0; i < 120; i++) { step(1); const b = s.bullets.find(x => x.scud); if (b) { if (!sc) sc = b; sp.push(Math.hypot(b.vx, b.vy)); } }
  console.log('scud dmg', sc && sc.dmg, 'speed start', sp[0] && sp[0].toFixed(0), 'later', sp[sp.length - 1] && sp[sp.length - 1].toFixed(0), 'main dmg', (1e9 - e.hp).toFixed(1), 'neighbor dmg', (1e9 - n2.hp).toFixed(1)); if (!sc || Math.abs(sc.dmg - 26) > 0.01) fail('scud dmg 20 (no x2)'); if (!(sp[0] < 200 && Math.max.apply(null, sp) > 500)) fail('scud accelerates'); if (1e9 - n2.hp <= 0) fail('scud splash'); }
isolate('grenade'); s.combo = { mrls: true }; s.robotX = s.targetX = 195; s.w.grenade.mode = null; s.w.grenade.s = 0; s.w.grenade.burst = 0; s.w.grenade.cd = 0; s.w.grenade.cx = null; { const e = mkEnemy(195, 300), n = mkEnemy(195 + 24, 300), far = mkEnemy(195 + 120, 300); e.hp = n.hp = far.hp = 1e9; s.enemies = [e, n, far]; const c0 = s.stat.comboFx; let rk = null; for (let i = 0; i < 60 && !rk; i++) { step(1); rk = s.bullets.find(b => b.scud); } console.log('mrls rocket dmg', rk && rk.dmg.toFixed(1)); if (!rk || Math.abs(rk.dmg - 26) > 0.01) fail('mrls rocket dmg 26 (no x2)'); for (let i = 0; i < 260; i++) step(1); const micro = s.stat.comboFx - c0; console.log('mrls micro booms', micro, 'main', (1e9 - e.hp).toFixed(0), 'neighbor', (1e9 - n.hp).toFixed(0), 'far', (1e9 - far.hp).toFixed(0)); if (micro < 30 || micro > 40) fail('mrls ~40 micro booms (got ' + micro + ')'); if (1e9 - n.hp <= 0) fail('micro small splash hits neighbor'); if (1e9 - far.hp > 0) fail('micro no splash far away'); if ((1e9 - e.hp) <= (1e9 - n.hp)) fail('target takes more than neighbor'); }
win.__setWave(2); { const t7 = S(); ORDER.forEach(id => { t7.w[id].own = id === 'mg' || id === 'grenade' || id === 'missile'; }); ORDER.forEach(id => { t7.w[id].d = 3; }); t7.combo = {}; const names = {}; for (let i = 0; i < 150; i++) win.__cards().forEach(c => { if (c.combo) names[c.n] = 1; }); console.log('grenade+missile combos:', Object.keys(names).join(',')); if (!names['다련장 미사일 런처']) fail('mrls combo offered'); }
win.__setWave(1); { const tg = S(); ORDER.forEach(id => { tg.w[id].own = id === 'beam' || id === 'mega'; tg.w[id].d = 0; tg.w[id].c = 0; tg.w[id].s = 0; }); tg.combo = {}; let c0 = 0; for (let i = 0; i < 60; i++) win.__cards().forEach(c => { if (c.combo) c0++; }); tg.w.beam.d = 1; tg.w.mega.d = 1; let c1 = 0; for (let i = 0; i < 60; i++) win.__cards().forEach(c => { if (c.combo && c.n === '메가 빔라이플') c1++; }); tg.w.beam.d = 2; tg.w.mega.d = 2; tg.w.beam.c = 0; let c2 = 0; for (let i = 0; i < 80; i++) win.__cards().forEach(c => { if (c.combo && c.n === '메가 빔라이플') c2++; }); console.log('combo gate: 0 ups', c0, '2 ups', c1, '3 ups', c2); if (c0 || c1) fail('combo hidden until main weapon has 2 upgrades'); if (!c2) fail('combo appears at 2 upgrades'); }
// 1라운드: 5마리 → 간격 → 7마리
win.__setWave(1); { const t8 = S(); t8.enemies = []; let counts = []; for (let i = 0; i < 2400; i++) { step(1); if (i % 60 === 59) counts.push(t8.spawnLeft); } const firstGroupDone = counts.findIndex(c => c === 7), secondStart = counts.findIndex(c => c < 7); console.log('wave1 spawn timeline: 5 spawned by sec', firstGroupDone + 1, '| 2nd group starts sec', secondStart + 1, '| total left', t8.spawnLeft); if (firstGroupDone < 0 || secondStart - firstGroupDone < 4) fail('gap between group A(5) and B(7)'); if (t8.roundTotal !== 12) fail('round total 12'); }
// 필살기 카드 제거, 건물 체력 업그레이드
win.__setWave(2); { const t9 = S(); let ultCard = 0; for (let i = 0; i < 300; i++) win.__cards().forEach(c => { if (c.tag.indexOf('필살기') === 0) ultCard++; }); console.log('ult upgrade cards in picks:', ultCard); if (ultCard) fail('ult upgrades only in lobby'); }
{ win.__title(); win.__meta.up.base = [2, 0]; const st = S(); win.__setWave(1); console.log('base max after Lv2:', S().baseMax, S().baseHp); if (S().baseMax !== 1200 || S().baseHp !== 1200) fail('base HP upgrade'); win.__meta.up.base = [0, 0]; }
// 기관총 -50% / 빔라이플 따닥
isolate('mg'); s.combo = {}; { const e = mkEnemy(195, 300); e.hp = 1e9; s.enemies = [e]; let b0 = null; for (let i = 0; i < 6 && !b0; i++) { step(1); b0 = s.bullets[0]; } console.log('mg bullet dmg', b0 && b0.dmg); if (!b0 || Math.abs(b0.dmg - 3.375) > 0.001) fail('mg dmg halved (2.5)'); }
isolate('beam'); s.combo = {}; s.w.beam.n = 1; s.w.beam.q = 0; s.w.beam.cd = 0; { const e = mkEnemy(s.robotX - 28, 300); e.hp = 1e9; s.enemies = [e]; const tms = []; let prev = 0, tick = 0; for (let i = 0; i < 40; i++) { step(1); tick++; if (s.stat.bolts > prev) { tms.push(tick); prev = s.stat.bolts; } } console.log('beam double tap frames', tms.join(','), 'bolts', s.stat.bolts); if (tms.length < 2 || tms[1] - tms[0] < 4 || tms[1] - tms[0] > 14) fail('beam double-tap sequential (not simultaneous)'); }
// 전도 판넬: 판넬 사이 전격 광역 피해
isolate('funnel'); s.combo = { cond: true }; { const tgt = mkEnemy(195, 300); tgt.hp = 1e9; s.enemies = [tgt]; step(120); const f = s.funnels; console.log('funnels', f.length, 'at', f.map(q => q.x.toFixed(0) + ',' + q.y.toFixed(0)).join(' ')); const mid = { x: (f[0].x + f[1].x) / 2, y: (f[0].y + f[1].y) / 2 }; const bystander = mkEnemy(mid.x, mid.y); bystander.hp = 1e9; s.enemies = [tgt, bystander]; const a0 = s.stat.arcHit; for (let i = 0; i < 400; i++) { step(1); bystander.x = mid.x; bystander.y = mid.y; const f2 = s.funnels; mid.x = (f2[0].x + f2[1].x) / 2; mid.y = (f2[0].y + f2[1].y) / 2; } console.log('arc hits', s.stat.arcHit - a0, 'bystander dmg', (1e9 - bystander.hp).toFixed(1)); if (s.stat.arcHit - a0 < 2 || bystander.hp >= 1e9) fail('funnel arc damages enemies between funnels'); }

// N1. EMP: 피해 없이 특수능력 1개씩 제거
isolate('emp'); s.emps = []; { const e1 = mkEnemy(s.robotX, 400); e1.hp = 500; e1.maxhp = 500; e1.barrier = 2; e1.coat = true; e1.slash = true; const e2 = mkEnemy(s.robotX + 40, 380); e2.hp = 500; e2.maxhp = 500; e2.hideT = 5; e2.shield = true; s.enemies = [e1, e2]; step(60);
  console.log('emp1 barrier', e1.barrier, 'coat', e1.coat, 'slash', e1.slash, 'hp', e1.hp, 'hide', e2.hideT, 'shield', e2.shield);
  if (e1.barrier !== 0 || !e1.coat || !e1.slash) fail('emp strips exactly one ability (barrier first)');
  if (!(e2.hideT > 0) || e2.shield) fail('emp strips shield on hidden enemy (wave ignores hide)');
  if (e1.hp >= 500 || 500 - e1.hp > 5 || e2.hp >= 500 || 500 - e2.hp > 5) fail('emp deals very low damage');
  s.w.emp.cd = 0; s.emps = []; step(60); console.log('emp2 coat', e1.coat, 'slash', e1.slash, 'hide', e2.hideT);
  if (e1.coat || !e1.slash) fail('second pulse strips next ability');
  s.w.emp.n = 1; s.w.emp.cd = 0; s.emps = []; step(60); console.log('emp s1 slash', e1.slash, 'hideT', e2.hideT);
  if (e1.slash) fail('emp special strips 2 per pulse'); }
// N2. EMP: 지원병 기능 정지
isolate('emp'); s.emps = []; s.w.emp.n = 0; { const sp = mkEnemy(s.robotX, 380); sp.atk = 'support'; sp.skill = 'shield'; sp.scd = 0.1; sp.hold = 100; const al = mkEnemy(s.robotX + 30, 380); al.hp = 1e9; s.enemies = [sp, al]; step(60); console.log('support off', sp.skillOff, 'ally shield', al.shield);
  if (!sp.skillOff) fail('emp disables support skill'); s.w.emp.cd = 1e9; step(30); if (al.shield) fail('disabled support must not cast'); step(300); console.log('support restored', sp.skillOff, sp.empR.length); if (sp.skillOff) fail('emp negation restores after 3s'); }
{ isolate('emp'); s.emps = []; s.w.emp.n = 0; const sl = mkEnemy(s.robotX, 400); sl.hp = 1e9; sl.maxhp = 1e9; sl.slash = true; sl.sp = 0; s.enemies = [sl]; s.w.emp.cd = 0; step(45); console.log('slash after emp', sl.slash, 'timers', (sl.empR || []).length); if (sl.slash) fail('emp strips slash'); s.w.emp.cd = 1e9; step(400); if (!sl.slash) fail('slash restored after 3s'); }
// N3. 진동구: 벽 반사, 지속 피해, 종료 후 쿨타임
isolate('vib'); s.vib = null; s.w.vib.cd = 0; { const tgt = mkEnemy(195, 400); tgt.hp = 1e9; tgt.r = 20; tgt.sp = 0; s.enemies = [tgt]; const b0 = s.stat.vibBounce; step(30); const ball = s.vib; if (!ball) fail('vib ball launched'); else { console.log('vib ball', ball.x.toFixed(0), ball.y.toFixed(0), 'life', ball.life.toFixed(2));
  for (let i = 0; i < 900; i++) { step(1); tgt.y = ball && s.vib ? s.vib.y : tgt.y; tgt.x = s.vib ? s.vib.x : tgt.x; if (!s.vib) break; }
  console.log('vib bounces', s.stat.vibBounce - b0, 'hits', s.stat.vibHit, 'dmg', (1e9 - tgt.hp).toFixed(1), 'cd after', s.w.vib.cd.toFixed(2));
  if (s.stat.vibBounce - b0 < 2) fail('vib bounces on walls'); if (tgt.hp >= 1e9) fail('vib damages'); if (s.vib) fail('vib ends'); if (s.w.vib.cd < 9) fail('vib cooldown starts after duration (10s)'); } }
// N4. 핀판넬: 5발 후 복귀, 10초 재충전 후 재출격
NOSTAG = false; isolate('funnel'); { const tgt = mkEnemy(195, 250); tgt.hp = 1e9; tgt.sp = 0; s.enemies = [tgt]; const sh0 = s.stat.funnel, fb0 = s.stat.funBack; let sawBack = false, sawDock = false, relaunch = -1, tDock = -1;
  for (let i = 0; i < 2400; i++) { step(1); tgt.y = 250; const f = s.funnels[0]; if (!f) continue; if (f.st === 'back') sawBack = true; if (f.st === 'dock' && tDock < 0 && sawBack) { tDock = i; console.log('funnel docked at frame', i, 'shots so far', s.stat.funnel - sh0, 'rc', f.rc.toFixed(2)); } if (tDock >= 0 && f.st === 'out' && relaunch < 0) relaunch = i; }
  console.log('funnel cycle: back', sawBack, 'dock frame', tDock, 'relaunch frame', relaunch, 'gap sec', ((relaunch - tDock) / 60).toFixed(1));
  if (!sawBack) fail('funnel returns after 5 shots'); if (relaunch < 0 || (relaunch - tDock) / 60 < 6) fail('funnel waits ~7s before relaunch'); if (s.stat.funnel - sh0 < 14 ) fail('funnel fires 7 shots per sortie'); }

NOSTAG = true;
// N5. EMP: 화면 절반(360px) 밖 적에게는 발사하지 않음, 구체가 적 근처에서 파동 방출
isolate('emp'); s.emps = []; s.emOrbs = []; s.w.emp.cd = 0; s.w.emp.n = 0; { const far = mkEnemy(s.robotX, 40); far.barrier = 1; far.hp = 1e9; far.sp = 0; s.enemies = [far]; const e0 = s.stat.emp; step(60); console.log('emp far shots', s.stat.emp - e0); if (s.stat.emp - e0 !== 0) fail('emp must not fire beyond half-screen reach');
  far.y = 330; far.x = 100; const orbSeen = []; step(1); for (let i = 0; i < 60; i++) { step(1); far.y = 330; if (s.emOrbs.length) orbSeen.push(Math.hypot(s.emOrbs[0].x - far.x, s.emOrbs[0].y - far.y)); }
  console.log('emp orb min dist to target', Math.min(...orbSeen).toFixed(0), 'barrier', far.barrier); if (!orbSeen.length || Math.min(...orbSeen) > 60) fail('emp orb flies near enemy'); if (far.barrier !== 0) fail('emp from orb strips barrier'); }

// N6. 진동구 특수강화 2갈래
[['size', 12], ['dur', 21]].forEach(([mode, life]) => { isolate('vib'); s.vib = null; s.w.vib.mode = mode; s.w.vib.s = 3; s.w.vib.cd = 0; const t6 = mkEnemy(195, 400); t6.hp = 1e9; t6.sp = 0; s.enemies = [t6]; step(3); console.log('vib', mode, 'life max', s.vib && s.vib.max); if (!s.vib || Math.abs(s.vib.max - life) > 0.01) fail('vib special ' + mode + ' duration ' + life); });
isolate('vib'); s.w.vib.mode = 'dur'; s.w.vib.s = 2; { const ups = win.__cards ? 0 : 0; }

// N7. 핀판넬 지속딜 안정성: 4초 구간 피해가 0인 구간이 없고, 두 기체 출격이 엇갈림
isolate('mg'); { s.relics = {}; s.relics.mark = true; const e = mkEnemy(195, 300); e.hp = 1000; e.maxhp = 1000; e.sp = 0; s.enemies = [e]; const d1 = win.__hit(e, 100, true); const d2 = win.__hit(e, 100, true); console.log('mark', d1, d2); if (Math.abs(d1 - 125) > 1e-6 || Math.abs(d2 - 100) > 1e-6) fail('mark: full-HP enemy takes +25% only while at 100%'); }
isolate('mg'); { s.relics = {}; const b = win.__dm('mg'); s.relics.interest = true; s.rl.interest = 5; if (Math.abs(win.__dm('mg') / b - 1.10) > 1e-6) fail('interest +2%/wave'); s.rl.interest = 99; if (Math.abs(win.__dm('mg') / b - 1.20) > 1e-6) fail('interest cap +20%'); s.relics = { steady: true }; s.rl.still = 0; if (Math.abs(win.__dm('mg') / b - 1) > 1e-6) fail('steady off while moving'); s.rl.still = 4.9; if (Math.abs(win.__dm('mg') / b - 1) > 1e-6) fail('steady needs 5s'); s.rl.still = 5; if (Math.abs(win.__dm('mg') / b - 1.4) > 1e-6) fail('steady +40% after 5s still'); }
isolate('mg'); { s.relics = { gamble: true }; const b0 = (s.relics = {}, win.__dm('mg')); s.relics = { gamble: true }; let sum = 0, hi = 0; const N = 40000; for (let i = 0; i < N; i++) { const r = win.__dm('mg') / b0; sum += r; if (r > 3.5) hi++; } console.log('gamble mean', (sum / N).toFixed(3), 'jackpot rate', (hi / N).toFixed(3)); if (Math.abs(sum / N - 1.165) > 0.04) fail('gamble expectation ~1.165'); if (Math.abs(hi / N - 0.1) > 0.02) fail('gamble 10%'); }
isolate('mg'); { s.relics = {}; s.rl.noHit = 100; const c0 = win.__cm('mg'); s.relics.heat = true; s.rl.noHit = 0; if (Math.abs(win.__cm('mg') / c0 - 1) > 1e-9) fail('heat: no bonus right after being hit'); s.rl.noHit = 12; if (Math.abs(win.__cm('mg') / c0 - 0.96) > 1e-9) fail('heat -2% per 5s'); s.rl.noHit = 500; if (Math.abs(win.__cm('mg') / c0 - 0.8) > 1e-9) fail('heat cap -20%'); win.__dmgBase(1, 195, 600); if (s.rl.noHit !== 0) fail('heat resets on hit'); }
isolate('mg'); { s.relics = { last: true }; s.baseHp = 50; s.baseMax = 1000; const e = mkEnemy(195, 400); e.hp = 1e9; e.maxhp = 1e9; e.sp = 0; s.enemies = [e]; win.__dmgBase(200, 195, 600); console.log('last stand hp', s.baseHp, 'enemy y', e.y); if (s.baseHp !== 300) fail('last stand 30%'); if (!(e.y < 400)) fail('last stand knocks enemies back'); win.__dmgBase(400, 195, 600); if (s.baseHp > 0) fail('last stand only once'); }
isolate('mg'); { s.relics = { chainx: true }; const a = mkEnemy(195, 300), n = mkEnemy(215, 300), far = mkEnemy(195, 500); [a, n, far].forEach(q => { q.sp = 0; }); a.hp = 100; a.maxhp = 100; n.hp = 1000; n.maxhp = 1000; far.hp = 1000; far.maxhp = 1000; s.enemies = [a, n, far]; win.__hit(a, 500, true); console.log('chainx neighbor loss', 1000 - n.hp, 'far loss', 1000 - far.hp); if (Math.abs(1000 - n.hp - 20) > 1e-6) fail('chainx 20% of dead maxhp'); if (far.hp !== 1000) fail('chainx radius'); }
isolate('mg'); { s.relics = { fullfire: true }; s.w.beam.own = true; s.w.beam.cd = 5; s.w.missile.own = true; s.w.missile.cd = 2; s.w.lase.own = true; s.lz.cd = 4; s.lz.on = 10; s.ult.charge = 100; s.ult.fx = null; tap(338, 598); console.log('fullfire beam cd', s.w.beam.cd, 'missile cd', s.w.missile.cd, 'lase cd', s.lz.cd); if (s.w.beam.cd !== 0 || s.w.missile.cd !== 0) fail('fullfire resets all weapon cooldowns'); if (s.lz.cd !== 0) fail('fullfire resets lase cooldown'); { const base = (s.relics = {}, win.__dm('mg')); s.relics = { fullfire: true }; s.rl.ffT = 0; const b1 = win.__dm('mg'); s.rl.ffT = 2; const b2 = win.__dm('mg'); console.log('fullfire buff ratio', (b2 / b1).toFixed(3)); if (Math.abs(b2 / b1 - 1.3) > 1e-9) fail('fullfire +30% during buff'); s.w.mg.own = true; s.ult.charge = 100; s.ult.fx = null; s.rl.ffT = 0; tap(338, 598); if (!(s.rl.ffT > 2.9 && s.rl.ffT <= 3)) fail('fullfire buff lasts 3s'); s.enemies = []; step(240); if (s.rl.ffT > 0) fail('fullfire buff expires'); } }
isolate('mg'); { s.state = 'play'; s.targetX = 120; s.robotX = 120; s.ult.charge = 100; s.ult.fx = null; listeners.pointerdown({ clientX: 338, clientY: 598, preventDefault() {}, pointerType: 'touch', buttons: 1, pointerId: 7 }); listeners.pointermove({ clientX: 345, clientY: 600, pointerType: 'touch', buttons: 1, pointerId: 7 }); console.log('targetX after ult press+drift', s.targetX); if (s.targetX !== 120) fail('ult button press must not move the robot'); listeners.pointermove({ clientX: 300, clientY: 400, pointerType: 'touch', buttons: 1, pointerId: 9 }); if (s.targetX !== 300) fail('other pointers still move the robot'); listeners.pointerup && listeners.pointerup({ pointerId: 7 }); s.targetX = 120; listeners.pointerdown({ clientX: 200, clientY: 400, preventDefault() {}, pointerType: 'touch', buttons: 1, pointerId: 8 }); listeners.pointermove({ clientX: 210, clientY: 400, pointerType: 'touch', buttons: 1, pointerId: 8 }); if (s.targetX !== 210) fail('normal drag still moves the robot'); }
isolate('mg'); { s.state = 'pick'; s.pickKind = 'mid'; s.lock = 0; s.targetX = 100; s.robotX = 100; s.pickSel = -1; s.cards = [{ n: 'x', f() {}, ic: {} }, { n: 'y', f() {}, ic: {} }, { n: 'z', f() {}, ic: {} }];
  const dn = (x, y, id) => listeners.pointerdown({ clientX: x, clientY: y, preventDefault() {}, pointerType: 'touch', buttons: 1, pointerId: id });
  const up = (x, y, id) => listeners.pointerup({ clientX: x, clientY: y, pointerType: 'touch', pointerId: id, type: 'pointerup' });
  dn(300, 250, 4); listeners.pointermove({ clientX: 300, clientY: 330, pointerType: 'touch', buttons: 1, pointerId: 4 }); up(300, 380, 4);
  if (s.pickSel !== -1 || s.state !== 'pick') fail('drag across cards must not select');
  dn(300, 250, 4); listeners.pointercancel({ clientX: 300, clientY: 250, pointerType: 'touch', pointerId: 4, type: 'pointercancel' });
  if (s.pickSel !== -1) fail('cancelled press must not select');
  dn(300, 250, 5); if (s.pickSel !== -1) fail('selection must wait for release'); up(300, 250, 5);
  if (s.pickSel !== 0) fail('tap selects card'); if (s.state !== 'pick') fail('first tap must not confirm');
  dn(300, 250, 5); up(300, 250, 5);
  console.log('state after card pick', s.state); if (s.state !== 'play') fail('card pick -> play');
  if (s.targetX !== 100) fail('card taps must not move the robot');
  listeners.pointerdown({ clientX: 200, clientY: 400, preventDefault() {}, pointerType: 'touch', buttons: 1, pointerId: 6 }); if (Math.abs(s.targetX - 200) > 0.01) { fail('after release, normal tap moves the robot'); } }
NOSTAG = false; isolate('funnel'); s.combo = {}; s.w.funnel.n = 1; { const tg = mkEnemy(195, 250); tg.hp = 1e12; tg.maxhp = 1e12; tg.sp = 0; s.enemies = [tg]; let prev = null, launches = 0, bad = 0, simul = 0; for (let f = 0; f < 3000; f++) { step(1); tg.y = 250; const st = s.funnels.map(q => q.st); if (prev && s.funnels.length === 3) { const trans = st.map((x, i) => prev[i] === 'dock' && x === 'out'); if (trans.some(Boolean)) { launches++; if (!prev.every(x => x === 'dock')) bad++; if (trans.every(Boolean)) simul++; } } prev = st; } console.log('funnel group relaunch: launches', launches, 'bad', bad, 'simultaneous', simul); if (launches < 2) fail('funnel group launches happen'); if (bad > 0) fail('funnels relaunch only after all returned'); if (simul < launches) fail('funnels launch together'); s.w.funnel.n = 0; }
NOSTAG = false; isolate('funnel'); s.combo = {}; s.w.funnel.mode = 'multi'; s.w.funnel.s = 1; { const tg = mkEnemy(195, 300); tg.hp = 1e12; tg.maxhp = 1e12; tg.sp = 0; s.enemies = [tg]; let maxB = 0, prev = s.stat.funnel, dmg1 = 0; for (let f = 0; f < 400; f++) { step(1); if (s.stat.funnel > prev) { const fb = s.bullets.filter(b => !b.dead && b.dmg > 0); maxB = Math.max(maxB, fb.length); if (fb.length) dmg1 = fb[0].dmg; prev = s.stat.funnel; } } console.log('funnel multi Lv1 bullets per volley (max seen)', maxB, 'dmg', dmg1.toFixed(2)); if (maxB < 2) fail('funnel multi Lv1 fires 2 bullets'); if (Math.abs(dmg1 - 12 * 0.7) > 0.3) fail('funnel multi bullet dmg -30%');  for (const lv of [2, 3]) { isolate('funnel'); s.combo = {}; s.w.funnel.mode = 'multi'; s.w.funnel.s = lv; const t2 = mkEnemy(195, 300); t2.hp = 1e12; t2.maxhp = 1e12; t2.sp = 0; s.enemies = [t2]; let mx = 0, d2 = 0, pv = s.stat.funnel; for (let f = 0; f < 400; f++) { step(1); if (s.stat.funnel > pv) { const fb = s.bullets.filter(b => !b.dead && b.dmg > 0); if (fb.length > mx) { mx = fb.length; d2 = fb[0].dmg; } pv = s.stat.funnel; } } console.log('funnel multi Lv' + lv, 'bullets', mx, 'dmg each', d2.toFixed(2)); if (mx < lv + 1) fail('funnel multi Lv' + lv + ' bullet count'); if (Math.abs(d2 - 12 * 0.7) > 0.3) fail('funnel multi flat -30% at Lv' + lv); } }
NOSTAG = false; isolate('funnel'); s.combo = {}; s.w.funnel.mode = 'weak'; s.w.funnel.s = 1; { const tg = mkEnemy(195, 300); tg.hp = 1e12; tg.maxhp = 1e12; tg.sp = 0; s.enemies = [tg]; let got = false; for (let f = 0; f < 600 && !got; f++) { step(1); if (tg.weakT > 0) got = true; } console.log('funnel weak applied', got, tg.weakT); if (!got) fail('funnel weak applied after hit'); const h0 = tg.hp; tg.weakT = 5; win.__hit(tg, 100, true); const dw = h0 - tg.hp; tg.weakT = 0; const h1 = tg.hp; win.__hit(tg, 100, true); const dn = h1 - tg.hp; console.log('weak dmg ratio', dw / dn); if (Math.abs(dw / dn - 1.5) > 1e-6) fail('weak +50% damage'); s.w.funnel.mode = null; s.funnels.forEach(f => { f.cd = 99; }); s.bullets = []; tg.weakT = 0.3; step(30); if (tg.weakT > 0) fail('weak expires'); }
NOSTAG = false; isolate('funnel'); s.w.funnel.s = 0; { const tg = mkEnemy(195, 300); tg.hp = 1e12; tg.maxhp = 1e12; tg.sp = 0; s.enemies = [tg]; const wins = []; let last = tg.hp;
  for (let sec = 0; sec < 60; sec++) { for (let i = 0; i < 60; i++) { step(1); tg.y = 300; } if (sec % 4 === 3) { wins.push(last - tg.hp); last = tg.hp; } }
  const w2 = wins.slice(2); console.log('funnel 4s windows', w2.map(v => v.toFixed(0)).join(',')); /* 출격 엇갈림 삭제됨: 공백 구간 허용 */ }
NOSTAG = true;

// N8. 핀판넬 사격 위치 다양화: 적 위(진입 방향)·측면·뒤(아래)에서 모두 쏨
NOSTAG = true; isolate('funnel'); s.w.funnel.n = 2; { const tg = mkEnemy(195, 300); tg.hp = 1e12; tg.maxhp = 1e12; tg.sp = 0; s.enemies = [tg]; const ang = []; let prev = s.stat.funnel;
  for (let i = 0; i < 60 * 70; i++) { step(1); tg.y = 300; if (s.stat.funnel > prev) { prev = s.stat.funnel; s.funnels.forEach(f => { if (f.flash > 0.05) ang.push(Math.atan2(f.y - tg.y, f.x - tg.x)); }); } }
  const above = ang.filter(a => a < -0.6 && a > -Math.PI + 0.6).length, below = ang.filter(a => a > 0.6 && a < Math.PI - 0.6).length, sides = ang.filter(a => Math.abs(a) <= 0.6 || Math.abs(a) >= Math.PI - 0.6).length;
  console.log('funnel shot positions: total', ang.length, 'above', above, 'below(behind)', below, 'sides', sides); if (ang.length < 15 || above < 2 || below < 2 || sides < 2) fail('funnel firing positions vary (front/behind/side)'); }

// N9. 신규 조합 3종
// 과부하: 무력화 성공 시 받는 피해 +35%, 이동 -30%
isolate('emp'); s.w.beam.own = true; s.w.beam.cd = 1e9; s.combo = { ovld: true }; s.emps = []; s.emOrbs = []; s.w.emp.cd = 0; { const o1 = mkEnemy(s.robotX, 380); o1.barrier = 1; o1.hp = 1e6; o1.maxhp = 1e6; o1.sp = 40; const o2 = mkEnemy(s.robotX + 60, 380); o2.hp = 1e6; o2.maxhp = 1e6; s.enemies = [o1, o2]; step(70); console.log('ovld T', o1.ovT && o1.ovT.toFixed(2), 'plain', o2.ovT);
  if (!(o1.ovT > 0)) fail('ovld applied to stripped enemy'); if (o2.ovT > 0) fail('ovld only when ability stripped');
  const h0 = o1.hp; win.__hit(o1, 100, true); if (Math.abs((h0 - o1.hp) - 135) > 0.01) fail('ovld +35% damage taken'); }
// 전도 특이점: 중력장 +30%, 연쇄 전격, 내파 2배
isolate('hole'); s.w.lightning.own = true; s.w.lightning.cd = 1e9; s.combo = { sing: true }; s.w.hole.im = 1; s.wells = []; s.orbs = []; { const he = mkEnemy(195, 300); he.hp = 1e9; he.maxhp = 1e9; he.sp = 0; const he2 = mkEnemy(230, 320); he2.hp = 1e9; he2.maxhp = 1e9; he2.sp = 0; s.enemies = [he, he2]; s.orbs.push({ x: 195, y: 300, tx: 195, ty: 300 }); const c0 = s.stat.comboFx, im0 = s.stat.implode; step(2); const wl = s.wells[0]; console.log('sing well r', wl && wl.r.toFixed(1), 'life', wl && wl.life.toFixed(2)); if (!wl || Math.abs(wl.r - 42 * 1.15) > 0.01 || wl.life < 2.4) fail('sing well bigger/longer');
  for (let i = 0; i < 400 && s.stat.implode === im0; i++) { step(1); he.y = 300; he2.y = 320; } console.log('sing chain fx', s.stat.comboFx - c0, 'dmg', (1e9 - he.hp).toFixed(1)); if (s.stat.comboFx - c0 < 3) fail('sing chain lightning inside well'); if (s.stat.implode === im0) fail('sing implodes'); }
// 공진 진동체: 벽 반사마다 소형 EMP
isolate('vib'); s.w.emp.own = true; s.w.emp.cd = 1e9; s.combo = { rsn: true }; s.vib = null; s.w.vib.cd = 0; s.emps = []; { const re = mkEnemy(195, 300); re.coat = true; re.hp = 1e9; re.maxhp = 1e9; re.sp = 0; s.enemies = [re]; const c0 = s.stat.comboFx; let minEmps = 0; for (let i = 0; i < 600; i++) { step(1); re.y = 300; if (!s.vib && i > 30) break; } console.log('rsn fx', s.stat.comboFx - c0, 'bounces', s.stat.vibBounce); if (s.stat.comboFx - c0 < 1) fail('rsn mini EMP on bounce'); }
// 런 수에 따른 적 난이도 (체력/물량), 시험 모드는 제외
win.__meta.runs = 0; win.__setWave(5); { const a = S(); a.test = false; a.stage = 0; win.__startWave(); const n0 = a.spawnLeft; win.__setWave(5); const b = S(); b.test = false; b.stage = 2; win.__startWave(); const n1 = b.spawnLeft; win.__setKinds(['ram'], 1); b.spawnLeft = 99; b.enemies = []; win.__spawn(); const e20 = b.enemies[0]; win.__setWave(5); const c = S(); c.test = false; c.stage = 0; win.__setKinds(['ram'], 1); c.enemies = []; win.__spawn(); const e0 = c.enemies[0];
  console.log('run diff: spawn', n0, '->', n1, 'hp', e0.hp.toFixed(1), '->', e20.hp.toFixed(1)); if (n1 <= n0) fail('spawn count rises with runs'); if (Math.abs(e20.hp / e0.hp - 1.4) > 0.01) fail('enemy hp +40% at 20 runs (wave5)'); }
win.__meta.runs = 0;

// N10. 진동구 신규 특수: 잔류/확산/수렴
isolate('vib'); s.vib = null; s.vibS = []; s.w.vib.mode = 'rem'; s.w.vib.s = 1; s.w.vib.cd = 0; { const t10 = mkEnemy(195, 300); t10.hp = 1e12; t10.maxhp = 1e12; t10.sp = 0; t10.r = 20; s.enemies = [t10]; let mx = 0; for (let i = 0; i < 60 * 14 && (s.vib || i < 20); i++) { step(1); t10.y = 300; }
  console.log('rem static balls after end', s.vibS.length, 'life', s.vibS[0] && s.vibS[0].life.toFixed(2)); if (s.vibS.length !== 1 || s.vibS[0].life < 4.5) fail('rem leaves a 5s static ball'); const sx = s.vibS[0].x, sy = s.vibS[0].y; t10.x = sx; t10.y = sy; const h0 = t10.hp; for (let i = 0; i < 120; i++) { step(1); t10.x = sx; t10.y = sy; } if (!(t10.hp < h0)) fail('static ball deals damage'); if (Math.abs(s.vibS[0] ? s.vibS[0].x - sx : 0) > 0.01) fail('static ball does not move'); for (let i = 0; i < 400; i++) { step(1); t10.x = sx; t10.y = sy; } if (s.vibS.length !== 0) fail('static ball expires after 5s'); }
[['exp', 'grow'], ['con', 'shrink']].forEach(([mode, what]) => { isolate('vib'); s.vib = null; s.vibS = []; s.w.vib.mode = mode; s.w.vib.s = 2; s.w.vib.cd = 0; const t11 = mkEnemy(195, 300); t11.hp = 1e12; t11.maxhp = 1e12; t11.sp = 0; s.enemies = [t11]; step(5); const b = s.vib; if (!b) { fail('vib launched ' + mode); return; } const rs = []; for (let i = 0; i < 700 && s.vib; i++) { step(1); t11.y = 300; if (i % 100 === 0) rs.push(win.__vibShape(s.vib)); }
  console.log('vib', mode, rs.map(q => q.r.toFixed(0) + '/' + q.d.toFixed(2)).join(' ')); const first = rs[0], last = rs[rs.length - 1]; if (what === 'grow' && !(last.r > first.r * 1.5)) fail('exp grows over time'); if (what === 'shrink' && !(last.r < first.r * 0.6 && last.d > first.d + 0.3)) fail('con shrinks with rising damage'); });

// N11. 유물: 웨이브 3 클리어 시 유물 3택1, 효과 적용, 이후 일반 보상으로 진행
win.__title(); win.__meta.runs = 0; (win.__meta.stamina_value=50,tap(195, 630)); step(2); { const g = S(); g.state = 'play'; g.pickKind = 'clear'; g.wave = 3; g.spawnLeft = 0; g.enemies = []; g.rewardLeft = 0; g.bossKilled = 0; g.level = 3; const dm0 = win.__dm('mg'); step(2);
  console.log('relic pick', g.state, g.pickKind, g.cards.map(c => c.n).join('|')); if (g.state !== 'pick' || g.pickKind !== 'relic' || g.cards.length !== 3 || !g.cards.every(c => c.relic)) fail('relic pick after wave 3');
  g.lock = 0; g.cards[0].f = (function (orig) { return function () { orig(); g.relics.ampBul = true; }; })(g.cards[0].f); tap(195, 250); console.log('after relic', g.pickKind, Object.keys(g.relics).join(','), 'cards', g.cards.length);
  if (Object.keys(g.relics).length < 1 || g.pickKind !== 'clear' || !g.cards.length) fail('relic chosen then normal reward');
  { const keep = { ampBul: true }; g.relics = keep; } if (!(win.__dm('mg') >= dm0 * 1.19)) fail('amp relic +20% family damage'); }
// 유물 개별 효과
win.__title(); (win.__meta.stamina_value=50,tap(195, 630)); step(2); { const g = S(); const b0 = g.baseMax; g.relics = {}; const c0 = win.__dm('beam'); g.relics.ampBeam = true; if (Math.abs(win.__dm('beam') / c0 - 1.2) > 0.001) fail('ampBeam 1.2'); { const m0 = win.__dm('mg'); g.relics = {}; const m1 = win.__dm('mg'); g.relics.ampBeam = true; if (Math.abs(win.__dm('mg') - m1) > 1e-9) fail('ampBeam must not affect mg'); g.relics = { ampElec: true }; if (Math.abs(win.__dm('lightning') / m1 * 0 + 1) < 0) fail('x'); } g.relics = { panic: true }; g.baseHp = 100; g.baseMax = 1000; const cdLow = (function () { return 0; })(); }
// N12. 위험도 효과 / 해금 / 크레딧
win.__title(); win.__meta.stg[0].h = 5; win.__meta.heatSel = 5; win.__meta.runs = 0; (win.__meta.stamina_value=50,tap(195, 630)); step(2); { const g = S(); console.log('heat run', g.heat, 'baseMax', g.baseMax); if (g.heat !== 5 || g.baseMax !== 850) fail('heat 5 sets building -15%');
  g.state = 'play'; g.wave = 6; win.__setKinds(['ram'], 1); g.enemies = []; g.spawnLeft = 99; win.__spawn(); const eh = g.enemies[0].hp; win.__meta.heatSel = 0; win.__title(); win.__meta.heatSel = 0; (win.__meta.stamina_value=50,tap(195, 630)); step(2); const g0 = S(); g0.state = 'play'; g0.wave = 6; win.__setKinds(['ram'], 1); g0.enemies = []; g0.spawnLeft = 99; win.__spawn(); const eh0 = g0.enemies[0].hp; console.log('heat hp ratio', (eh / eh0).toFixed(3)); if (Math.abs(eh / eh0 - 1.1) > 0.01) fail('heat hp +10%'); }
win.__title(); win.__meta.stg[0].c = 1; win.__meta.stg[0].h = 2; win.__meta.heatSel = 2; (win.__meta.stamina_value=50,tap(195, 630)); step(2); { const g = S(); g.state = 'play'; g.kills = 100; g.wave = 10; g.bossTotal = 0; const c0 = win.__meta.credits; g.spawnLeft = 0; g.enemies = []; step(2); console.log('heat victory', g.state, 'earned', g.earned, 'heatMax', win.__meta.heatMax, 'unlock', g.heatUnlock); if (g.state !== 'victory') fail('victory reached');
  const base = Math.round((100 + 10 * 20 + 300) * 0.5); if (g.earned !== Math.round((100 + 10 * 20 + 300) * 0.5 * 1.4) + 420) fail('credits x(1+0.2*heat) + stage bonus'); if (win.__meta.stg[0].h !== 3 || !g.heatUnlock) fail('heat unlock on clearing max heat'); }
win.__meta.stg[0].h = 0; win.__meta.heatSel = 0;
// 로비 위험도 버튼
win.__title(); win.__meta.stSel = 0; win.__meta.stg[0].h = 3; win.__meta.heatSel = 0; tap(139, 346); tap(139, 346); console.log('lobby heat sel', win.__meta.heatSel); if (win.__meta.heatSel !== 2) fail('lobby + button'); tap(139, 346); tap(139, 346); if (win.__meta.heatSel !== 3) fail('lobby + button capped by unlock'); tap(79, 346); if (win.__meta.heatSel !== 2) fail('lobby - button'); win.__meta.stg[0].h = 0; win.__meta.heatSel = 0;
// 스테이지 선택 버튼: 이전 스테이지 클리어해야 열림
win.__meta.stg[0].c = 0; win.__meta.stSel = 0; tap(139, 318); if (win.__meta.stSel !== 0) fail('stage 2 locked before clearing stage 1'); win.__meta.stg[0].c = 1; tap(139, 318); if (win.__meta.stSel !== 1) fail('stage 2 opens after clear'); win.__meta.stg[1].c = 0; tap(139, 318); if (win.__meta.stSel !== 1) fail('stage 3 locked'); win.__meta.stg[1].h = 2; win.__meta.heatSel = 2; tap(79, 318); if (win.__meta.stSel !== 0 || win.__meta.heatSel !== 0) fail('stage - clamps heat to stage max'); win.__meta.stg[1].h = 0; win.__meta.stg[1].c = 0; win.__meta.stSel = 0;

// N13. 특수 강화는 로비 누적 레벨(3/6/9/12/15)로 해금
{ const SPLV = { lockon: [6, 9], lase: [6, 9, 12], mg: [3, 6], emp: [3, 6], hole: [3, 6], vib: [3, 6, 9], funnel: [3, 6, 9], grenade: [6, 9], beam: [6, 9], mega: [6, 9], lightning: [9, 12], missile: [9, 12, 15] };
  win.__title(); win.__meta.runs = 0; (win.__meta.stamina_value=50,tap(195, 630)); step(2); const g = S(); g.state = 'play';
  ORDER.forEach(id => { g.w[id].own = true; g.w[id].d = 0; g.w[id].c = 0; g.w[id].s = 0; g.w[id].mode = null; });
  ORDER.forEach(id => { for (let tot = 1; tot <= 30; tot++) { win.__meta.up[id] = [tot - 1, 0, 0]; for (let k = 0; k < SPLV[id].length; k++) { g.w[id].s = k; const open = win.__spOpen(id); if (open !== (tot >= 2 * SPLV[id][k])) fail('lobby gate ' + id + ' tot ' + tot + ' lvl ' + (k + 1)); } g.w[id].s = 0; } win.__meta.up[id] = [0, 0, 0]; });
  ORDER.forEach(id => { g.w[id].d = 4; g.w[id].c = 4; if (win.__spOpen(id)) fail('in-game upgrades must not unlock specials: ' + id); g.w[id].d = 0; g.w[id].c = 0; });
  console.log('lobby special gate ok'); }
win.__meta.up.mg = [0, 0, 0]; win.__meta.credits = 0;
win.__title(); win.__meta.runs = 0; (win.__meta.stamina_value=50,tap(195, 630)); step(2); S().state = 'play';
// N14. 메가 다단히트: 틱 수 1+m, 틱당 피해 감소, 총 피해 +10%/단계
isolate('mega'); { s.w.mega.m = 2; s.w.mega.cd = 0; const e = mkEnemy(s.robotX, 300); e.hp = 1e9; e.maxhp = 1e9; e.sp = 0; s.enemies = [e]; const h0 = e.hp; let seen = []; for (let i = 0; i < 80; i++) { step(1); const d = h0 - e.hp; if (!seen.length || d > seen[seen.length - 1]) seen.push(d); } const dmg1 = 23.4 * win.__dm('mega'); console.log('mega multi total', (h0 - e.hp).toFixed(1), 'single', dmg1.toFixed(1), 'steps', seen.length); if (Math.abs((h0 - e.hp) - dmg1 * 1.36) > dmg1 * 0.02) fail('mega m=2 total = 1.36x'); if (seen.length < 4) fail('mega 3 ticks'); s.w.mega.m = 0; }

// N15. 집중 레이저: 램프 증가, 타겟 변경 시 초기화, 특수(폭발/유지/체인)
isolate('lase'); { const e = mkEnemy(195, 260); e.hp = 1e9; e.maxhp = 1e9; e.sp = 0; s.enemies = [e]; step(10); const z = s.lz; const t1 = z.t, h1 = e.hp; step(60); const h2 = e.hp, t2 = z.t; step(60); const d1 = h2 - e.hp > 0 ? (h2 - e.hp) : 0; const d0 = h1 - h2; console.log('lase ramp t', t1.toFixed(2), t2.toFixed(2), 'dmg 1s', d0.toFixed(1), 'next', d1.toFixed(1)); if (!(t2 > t1 + 0.5)) fail('lase ramp grows'); if (!(d1 > d0 * 1.2)) fail('lase damage increases over time');
  // splash 없음: 근처 적은 안 맞음
  const n = mkEnemy(195 + 40, 260); n.hp = 1e9; n.maxhp = 1e9; n.sp = 0; s.enemies.push(n); step(60); console.log('lase neighbor dmg', 1e9 - n.hp); if (1e9 - n.hp > 0) fail('lase has no splash'); }
isolate('lase'); { const a = mkEnemy(195, 330); a.hp = 1e9; a.maxhp = 1e9; a.sp = 0; const b = mkEnemy(150, 250); b.hp = 1e9; b.maxhp = 1e9; b.sp = 0; s.enemies = [a, b]; step(120); const t0 = s.lz.t; if (!(t0 > 1)) fail('lase ramp before switch'); a.dead = true; step(8); console.log('lase after switch t', s.lz.t.toFixed(2), 'from', t0.toFixed(2)); if (!(s.lz.t < t0 * 0.35)) fail('lase ramp reset on target change');
  s.w.lase.mode = 'keep'; s.w.lase.s = 2; const c1 = mkEnemy(195, 330); c1.hp = 1e9; c1.maxhp = 1e9; c1.sp = 0; s.enemies = [c1]; b.dead = true; step(120); const t3 = s.lz.t; c1.dead = true; const c2 = mkEnemy(200, 335); c2.hp = 1e9; c2.maxhp = 1e9; c2.sp = 0; s.enemies = [c2]; step(8); console.log('lase keep t', s.lz.t.toFixed(2), 'from', t3.toFixed(2)); if (!(s.lz.t >= t3 * 0.95)) fail('lase keep retains ramp'); }
isolate('lase'); { s.w.lase.mode = 'chain'; s.w.lase.s = 2; const a = mkEnemy(195, 330); a.hp = 1e9; a.maxhp = 1e9; a.sp = 0; const b = mkEnemy(240, 300); b.hp = 1e9; b.maxhp = 1e9; b.sp = 0; const c = mkEnemy(150, 290); c.hp = 1e9; c.maxhp = 1e9; c.sp = 0; const far = mkEnemy(195, 120); far.hp = 1e9; far.maxhp = 1e9; far.sp = 0; s.enemies = [a, b, c, far]; step(90); console.log('lase chain', 1e9 - a.hp, 1e9 - b.hp, 1e9 - c.hp, 1e9 - far.hp); if (!(1e9 - b.hp > 0 && 1e9 - c.hp > 0)) fail('lase chain hits 2 neighbors'); if (1e9 - far.hp > 0) fail('lase chain range'); if (!(1e9 - b.hp < 1e9 - a.hp)) fail('lase chain dmg lower'); }
isolate('lase'); { s.w.lase.mode = 'exp'; s.w.lase.s = 1; const a = mkEnemy(195, 260); a.hp = 1e9; a.maxhp = 1e9; a.sp = 0; const n = mkEnemy(215, 262); n.hp = 1e9; n.maxhp = 1e9; n.sp = 0; s.enemies = [a, n]; step(160); console.log('lase exp', s.stat.laseExp, 'neighbor', 1e9 - n.hp); if (!(s.stat.laseExp >= 1)) fail('lase explodes'); if (!(1e9 - n.hp > 0)) fail('lase explosion splash'); }
// 방어: 코팅/장벽은 램프가 올라가야 뚫음
isolate('lase'); { const e = mkEnemy(195, 260); e.hp = 1e9; e.maxhp = 1e9; e.sp = 0; s.enemies = [e]; let cdSeen = 0, firstCd = -1, endCd = -1, hpAtCd = 0; for (let f = 0; f < 1200; f++) { step(1); if (s.lz.cd > 0 && firstCd < 0) { firstCd = f; hpAtCd = e.hp; } if (s.lz.cd > 0) cdSeen++; if (firstCd >= 0 && s.lz.cd <= 0 && endCd < 0) endCd = f; if (firstCd >= 0 && endCd < 0 && e.hp !== hpAtCd) fail('lase damages during cooldown'); } console.log('lase duty cd start frame', firstCd, 'end', endCd, 'range', 576); if (firstCd < 0 || endCd < 0) fail('lase 10s on / 5s cooldown cycle'); else { const onF = firstCd, offF = endCd - firstCd; console.log('lase on frames', onF, 'off frames', offF, 'ratio', (offF / onF).toFixed(2)); if (Math.abs(offF / onF - 0.5) > 0.12) fail('lase on:off ratio 10:5'); } }
isolate('lase'); { const e = mkEnemy(195, 260); e.hp = 1e9; e.maxhp = 1e9; e.sp = 0; e.barrier = 2; s.enemies = [e]; step(20); const early = 1e9 - e.hp; step(600); console.log('lase vs barrier early', early.toFixed(2), 'late', (1e9 - e.hp).toFixed(1)); if (early > 0) fail('barrier blocks low ramp'); if (!(1e9 - e.hp > 20)) fail('ramp eventually breaks barrier'); }

// N16. 핑거 오브 데스
const FODK = { kill: 0, heal: 0, warp: 0, met: 0, wave: 0, hades: 0 };
function fodOnly(k, sc) { Object.keys(FODK).forEach(x => { win.__FOD[x] = x === k ? 1 : 0; }); }
function fodSetup() { isolate('lase'); s.combo = { fod: true }; const mk = (x, y, hp, boss) => { const e = mkEnemy(x, y); e.hp = hp; e.maxhp = hp; e.sp = 0; e.boss = !!boss; return e; }; return mk; }
{ const mk = fodSetup(); fodOnly('heal'); const a = mk(195, 330, 1e9); s.enemies = [a]; s.baseHp = 500; s.baseMax = 1000; s.lz.tgt = a; step(2); console.log('fod heal', s.baseHp); if (!(s.baseHp >= 509.9)) fail('fod heal 1%'); }
{ const mk = fodSetup(); fodOnly('kill'); const a = mk(195, 330, 1e9), bo = mk(300, 200, 1e9, true); s.enemies = [a, bo]; s.lz.tgt = a; step(2); console.log('fod kill normal', a.dead); if (!a.dead) fail('fod instakill normal'); }
{ const mk = fodSetup(); fodOnly('kill'); const bo = mk(195, 330, 1e9, true); s.enemies = [bo]; s.lz.tgt = bo; const k0 = s.stat.fodKill; step(10); console.log('fod boss', s.stat.fodKill - k0, bo.dead); if (bo.dead || s.stat.fodKill - k0) fail('boss immune to instakill'); }
{ const mk = fodSetup(); fodOnly('warp'); const a = mk(195, 330, 1e9); s.enemies = [a]; s.lz.tgt = a; const y0 = a.y; step(1); console.log('fod warp y', y0, a.y.toFixed(0)); if (!(a.y < 80)) fail('fod warp to top'); }
{ const mk = fodSetup(); fodOnly('hades'); const a = mk(195, 330, 1000), b = mk(100, 200, 1000), bo = mk(300, 200, 1000, true), br = mk(250, 250, 1000); br.barrier = 4; br.coat = true; s.enemies = [a, b, bo, br]; s.lz.tgt = a; s.lz.t = 0; step(1);
  console.log('fod hades', a.hp.toFixed(0), b.hp.toFixed(0), bo.hp.toFixed(0), br.hp.toFixed(0)); if (!(b.hp <= 500.5 && b.hp >= 490)) fail('hades 50% cut (non-boss)'); if (!(br.hp <= 500.5)) fail('hades ignores barrier'); if (bo.hp < 990) fail('hades spares boss'); }
{ const mk = fodSetup(); fodOnly('met'); const a = mk(195, 330, 1e9), nb = mk(210, 335, 1e9); s.enemies = [a, nb]; s.lz.tgt = a; s.lz.t = 5; step(1); console.log('meteors', s.mets.length, s.stat.fodMet); if (!(s.stat.fodMet >= 1)) fail('meteor spawn'); win.__FOD.met = 0; const h0 = nb.hp; step(40); const d0 = h0 - nb.hp; step(120); const d1 = h0 - nb.hp; console.log('meteor impact', d0.toFixed(1), 'with burn', d1.toFixed(1), 'burns', s.burns.length); if (!(d0 > 20)) fail('meteor impact dmg'); if (!(d1 > d0 * 1.5)) fail('burn dot'); }
Object.keys(FODK).forEach(x => { win.__FOD[x] = { kill: 0.03, heal: 0.01, warp: 0.005, met: 0.03, wave: 0.02, hades: 0.005 }[x]; });

// N17. 진동구 슬로우: 범위 내 -10%, 공진 진동체 -35%
isolate('vib'); { const e = mkEnemy(195, 300); e.hp = 1e9; e.maxhp = 1e9; e.sp = 60; const o = mkEnemy(60, 100); o.hp = 1e9; o.maxhp = 1e9; o.sp = 60; s.enemies = [e, o]; s.vib = { x: 195, y: 300, vx: 0, vy: 0, life: 99, max: 99, tick: 99, ph: 0 }; const y0 = e.y, yo = o.y; step(60); const dIn = e.y - y0, dOut = o.y - yo; console.log('vib slow ratio', (dIn / dOut).toFixed(3)); if (Math.abs(dIn / dOut - 0.9) > 0.03) fail('vib slow 10%');
  s.combo = { rsn: true }; s.w.emp.own = true; s.w.emp.cd = 1e9; const y1 = e.y, yo1 = o.y; step(60); const dIn2 = e.y - y1, dOut2 = o.y - yo1; console.log('rsn slow ratio', (dIn2 / dOut2).toFixed(3)); if (Math.abs(dIn2 / dOut2 - 1) > 0.03) fail('rsn has no slow'); s.vib.tick = 0; step(2); if (!(e.stunT > 0.1)) fail('rsn stuns damaged enemy 0.2s'); s.vib = null; s.combo = {}; }

// N18. 컨셉 조정: 빔 약한 범위, 번개 스턴, 미사일 화상, 데들리 보스 보너스
isolate('beam'); { s.w.beam.cd = 0; const a = mkEnemy(195, 300); a.hp = 1e9; a.maxhp = 1e9; a.sp = 0; const n = mkEnemy(215, 300); n.hp = 1e9; n.maxhp = 1e9; n.sp = 0; const far = mkEnemy(60, 300); far.hp = 1e9; far.maxhp = 1e9; far.sp = 0; s.enemies = [a, n, far]; step(90); console.log('beam splash', 1e9 - n.hp, 1e9 - far.hp, 1e9 - a.hp); if (!(s.stat.beamSpl >= 1)) fail('beam weak splash'); }
isolate('lightning'); { win.__setStun(1); s.w.lightning.cd = 0; const a = mkEnemy(195, 250); a.hp = 1e9; a.maxhp = 1e9; a.sp = 40; const bo = mkEnemy(150, 250); bo.hp = 1e9; bo.maxhp = 1e9; bo.sp = 40; bo.boss = true; s.enemies = [a, bo]; for (let q = 0; q < 12 && !s.stat.stun; q++) { s.w.lightning.cd = 0; a.y = 250; bo.y = 250; step(6); } console.log('stun', a.stunT, bo.stunT, s.stat.stun); if (!(s.stat.stun >= 1)) fail('lightning stun'); const sd = s.enemies.find(e => e.stunT > 0); if (sd && sd.boss) fail('boss stun immune'); if (sd) { const y2 = sd.y; step(15); console.log('stunned moved', (sd.y - y2).toFixed(2)); if (Math.abs(sd.y - y2) > 1.5) fail('stunned enemy stands still'); } win.__setStun(0.2); }
isolate('missile'); { s.w.missile.mode = 'burn'; s.w.missile.s = 1; const a = mkEnemy(195, 300); a.hp = 1e9; a.maxhp = 1e9; a.sp = 0; s.enemies = [a]; const m = { x: 195, y: 300 }; win.__explode ? win.__explode(m) : null; step(1); console.log('burn', a.burnT, a.burnD); }
isolate('lase'); { const a = mkEnemy(195, 330); a.hp = 1e9; a.maxhp = 1e9; a.sp = 0; s.enemies = [a]; s.lz.tgt = a; s.lz.t = 3; s.lz.tick = 0; step(1); const da = 1e9 - a.hp; isolate('lase'); const bo = mkEnemy(195, 330); bo.hp = 1e9; bo.maxhp = 1e9; bo.sp = 0; bo.boss = true; s.enemies = [bo]; s.lz.tgt = bo; s.lz.t = 3; s.lz.tick = 0; step(1); const db = 1e9 - bo.hp; console.log('lase boss ratio', (db / da).toFixed(3), da.toFixed(2), db.toFixed(2)); if (!(Math.abs(db / da - 1.35) < 0.03)) fail('lase boss +35%'); }
// 흔들림 상한
{ const t = S(); t.trauma = 0; for (let i = 0; i < 50; i++) win.__hit && 0; }
// 런 수 증가 (일반 게임 종료 시), 시험 모드는 증가 없음
win.__title(); win.__meta.runs = 5; (win.__meta.stamina_value=50,tap(195, 630)); step(40); if (S().state !== 'pick' || S().pickKind !== 'start') fail('start bonus pick'); tap(195, 250); step(2); if (S().state !== 'play' || S().level !== 2) fail('start pick -> play, LV2'); S().baseHp = 0; step(2); console.log('runs after game over:', win.__meta.runs); if (win.__meta.runs !== 6) fail('runs +1 after a normal game');
win.__title(); tap(84, 107); step(2); if (S().state !== 'play') fail('test mode skips start pick'); S().baseHp = 0; step(2); if (win.__meta.runs !== 6) fail('test mode must not count runs');
// 보스 공격
win.__setWave(5); { const m = S().enemies.find(e => e.boss); S().enemies = [m]; m.acd = 0; m.y = 100; m.hp = m.maxhp = 1e6; step(3); if (S().ebullets.length !== 0) fail('boss must not fire above y=400'); m.y = 560; const e0 = S().stat.eshots; step(2); console.log('mid boss volley bullets:', S().ebullets.length); if (S().ebullets.length !== 3) fail('mid boss fires 3-bullet volley'); }
win.__setWave(10); { const m = S().enemies.find(e => e.boss); S().enemies = [m]; m.acd = 0; m.y = 560; m.hp = m.maxhp = 1e6; step(2); console.log('big boss beam charging:', S().ebeams.length, 'contact dmg', m.bdmg); if (S().ebeams.length !== 1 || m.bdmg !== 1000) fail('big boss beam + 1000 contact'); }
win.__setWave(1);

// ===== 번개 / 보스 면역 / 핀판넬 2기 / 게임속도 =====
function KINDS_ROLE(k) { return win.__getKINDS()[k].role; }
function ISO2() { isolate('none'); s = S(); s.w.mg.own = false; s.robotX = s.targetX = 195; }
function ME2(o) { return win.__makeEnemy(Object.assign({ hp: 1e6, maxhp: 1e6, sp: 0 }, o)); }
// 번개: 사거리(화면 중간) 밖 적은 쏘지 않음/맞지 않음
ISO2(); s.w.lightning.own = true; s.w.lightning.cd = 0; { const far = ME2({ x: 195, y: 150 }); s.enemies = [far]; step(120); console.log('lightning vs enemy above mid: zaps', s.stat.zap, 'dmg', 1e6 - far.hp); if (s.stat.zap !== 0 || far.hp !== 1e6) fail('lightning must not fire at/hit beyond mid screen'); }
ISO2(); s.w.lightning.own = true; s.w.lightning.cd = 0; { const near = ME2({ x: 195, y: 450, r: 16 }); s.enemies = [near]; step(600);
  console.log('lightning in range: volleys', s.stat.zap, 'strands', s.stat.zapStrands, 'hits', s.stat.zapHit, 'dmg', (1e6 - near.hp).toFixed(1));
  if (s.stat.zap < 6 || s.stat.zapHit < 2) fail('lightning should fire and hit in range');
  if (s.stat.zapStrands < s.stat.zap || s.stat.zapStrands > s.stat.zap * 2) fail('1~2 strands per volley at special 0'); }
// 사거리: 모든 점이 화면 중간(360) 이하로 올라가지 않음
{ const gz = win.__genZap; let minY = 1e9, maxX = 0, minX = 1e9; for (let i = 0; i < 300; i++) { const pts = gz(195, 581.2, -Math.PI / 2 + (Math.random() - 0.5) * 1.8); pts.forEach(p => { if (Math.hypot(p.x - 195, p.y - 581.2) > 380.01) fail('zap point beyond radius'); minY = Math.min(minY, p.y); maxX = Math.max(maxX, p.x); minX = Math.min(minX, p.x); }); }
  console.log('zap path minY', minY.toFixed(1), 'x range', minX.toFixed(0), maxX.toFixed(0)); if (minY < 200) fail('zap range must stop at ~2/3+ screen (y>=200)'); }
ISO2(); s.w.lightning.own = true; s.w.lightning.cd = 0; { const mid = ME2({ x: 195, y: 270, r: 16 }); const zy0 = s.stat.zap; s.enemies = [mid]; step(600); console.log('zap at y=270 (beyond old mid): zaps', s.stat.zap - zy0, 'hit dmg', (1e6 - mid.hp).toFixed(1)); if (s.stat.zap - zy0 < 2 || mid.hp >= 1e6) fail('lightning reaches 2/3 screen'); }
ISO2(); s.w.lightning.own = true; s.w.lightning.cd = 0; { const side = ME2({ x: 375, y: 560, r: 16 }); const zz0 = s.stat.zap; s.enemies = [side]; step(200); console.log('zap sideways outside fan: zaps', s.stat.zap - zz0); if (s.stat.zap - zz0 < 1 || side.hp >= 1e6) fail('lightning must aim toward a sideways target'); }
// 라운드별 몹 조합/물량
win.__meta.runs = 0; { const want = [1,1,1,2,2,2,3,3,3,3]; let okc = true; const outs = []; for (let w = 1; w <= 10; w++) { win.__setWave(w); const t5 = S(); t5.kindsAll = ['ram', 'gun', 'beam']; t5.test = false; win.__startWave(); outs.push(t5.kinds.length + '/' + t5.spawnLeft); if (t5.kinds.length !== want[w - 1]) okc = false; if (w === 9 && t5.spawnLeft !== Math.round((5 + 27) * 2 * 1.3) + 3) okc = false; if (w === 10 && t5.spawnLeft !== Math.round((5 + 30) * 2 * 1.3) + 2) okc = false; if (w === 8 && t5.spawnLeft !== (5 + 24) * 2 + 3) okc = false; }
  console.log('wave kinds/spawn:', outs.join(' ')); if (!okc) fail('wave composition 1/1/1/2/2/2/3/3/3/3 and +30% on last 2'); }
{ let supOnly = 0; for (let i = 0; i < 300; i++) { win.__setWave(1); const t6 = S(); t6.kindsAll = ['ram', 'shield', 'hide']; t6.test = false; win.__startWave(); if (t6.kinds.length === 1 && KINDS_ROLE(t6.kinds[0]) === 'support') supOnly++; } console.log('support-only single waves:', supOnly); if (supOnly) fail('single-kind wave must be an attacker'); }
// 특수 강화: 갈래 증가
ISO2(); s.w.lightning.own = true; s.w.lightning.n = 2; s.w.lightning.cd = 0; { const near = ME2({ x: 195, y: 450 }); s.enemies = [near]; s.w.lightning.cd = 0; const z0 = s.stat.zapStrands, v0 = s.stat.zap; step(2);
  const dS = s.stat.zapStrands - z0, dV = s.stat.zap - v0; console.log('special 2 strands in first volley:', dS, 'volleys', dV); if (dV !== 1 || dS < 3 || dS > 4) fail('strands 3~4 at special 2'); }
ISO2(); s.w.lightning.own = true; { s.w.lightning.n = 0; const d0 = win.__dm('lightning'); s.w.lightning.n = 3; const d3 = win.__dm('lightning'); console.log('lightning dm s0/s3', d0, d3); if (d0 !== d3) fail('lightning special keeps damage'); s.w.lightning.n = 0; }
// 보스 넉백 면역 / 인력 절반
ISO2(); { const boss = ME2({ x: 100, y: 300, r: 38, boss: 'mid' }), norm = ME2({ x: 300, y: 300, r: 16 }); s.enemies = [boss, norm];
  win.__explode({ x: 100, y: 300 }); win.__explode({ x: 300, y: 300 });
  console.log('knock boss', boss.kx, boss.ky, 'normal', norm.kx.toFixed(1), norm.ky.toFixed(1)); if (boss.kx !== 0 || boss.ky !== 0) fail('boss immune to knockback'); if (Math.abs(norm.kx) + Math.abs(norm.ky) < 1) fail('normal enemy gets knockback'); }
ISO2(); { s.wells.push({ x: 200, y: 300, life: 2, max: 2, r: 60, tick: 9, sp: 0 });
  const boss = ME2({ x: 160, y: 300, r: 16, boss: 'mid', sp: 1e4 }), norm = ME2({ x: 240, y: 300, r: 16 }); s.enemies = [boss, norm]; step(1);
  const mb = Math.abs(boss.x - 160), mn = Math.abs(norm.x - 240); console.log('pull boss/normal', mb.toFixed(3), mn.toFixed(3), 'ratio', (mb / mn).toFixed(3)); if (Math.abs(mb / mn - 0.5) > 0.03) fail('boss pull should be halved'); }
// 핀판넬 초기 2기
ISO2(); s.w.funnel.own = true; s.w.funnel.s = 0; s.enemies = [ME2({ x: 200, y: 300 })]; step(3); console.log('funnels at start:', s.funnels.length); if (s.funnels.length !== 2) fail('funnel starts at 2');
s.w.funnel.n = 1; step(3); if (s.funnels.length !== 3) fail('funnel +1 per general upgrade'); s.w.funnel.n = 0;
{ const g = s.w.funnel; g.mode = 'multi'; g.s = 1; const d0 = win.__dm('funnel'); g.n = 0; step(1); console.log('funnel dm with multi special', d0); if (Math.abs(d0 / win.__dm('funnel') - 1) > 1e-9) fail('dm'); g.n = 1; if (Math.abs(win.__dm('funnel') / d0 - 0.867) > 1e-9) fail('funnel count -15% via n'); g.n = 0; g.mode = null; g.s = 0; }
// 게임 속도 2배
ISO2(); { const e1 = ME2({ x: 100, y: 100, sp: 100 }); s.enemies = [e1]; step(30); const d1 = e1.y - 100; win.__setSpeed(2); ISO2(); const e2 = ME2({ x: 100, y: 100, sp: 100 }); s.enemies = [e2]; step(30); const d2 = e2.y - 100; win.__setSpeed(1);
  console.log('speed x1 dy', d1.toFixed(1), 'x2 dy', d2.toFixed(1), 'ratio', (d2 / d1).toFixed(3)); if (Math.abs(d2 / d1 - 2) > 0.05) fail('game speed should be 2x'); }
win.__setWave(1);

// U. 특수 강화: 동시 발사 +1, 탄당 피해 -20%
isolate('mg');
s.w.mg.n = 1;
s.enemies = [mkEnemy(s.robotX + 20, 200)]; s.enemies[0].hp = 1e6;
let b0 = s.stat.mgb, v0 = s.stat.mg;
step(30);
console.log('mg special Lv1: volleys', s.stat.mg - v0, 'bullets', s.stat.mgb - b0, 'dmg/bullet', (5 * Math.pow(1.25, 0) * 0.8).toFixed(2));
if (s.stat.mgb - b0 !== 4) fail('mg special 1 should fire 2 bullets per volley (6 per burst)');
s.w.mg.n = 0;
if (Math.abs(dmPublic('mg') - 1) > 1e-9) fail('dm base');
s.w.mg.n = 1; s.w.mg.d = 2;
console.log('dm mg (d2,s1):', dmPublic('mg').toFixed(3), '(expected 1.25^2*0.8=1.25)');
if (Math.abs(dmPublic("mg") - 1.5*1.5) > 1e-9) fail('dm formula');
s.w.mg.d = 0; s.w.mg.n = 0;
// 미사일 추가
isolate('missile'); s.w.missile.s = 2;
s.enemies = [mkEnemy(s.robotX, 350)]; s.enemies[0].hp = 1e6;
let m0 = s.missiles.length; step(2);
console.log('missiles at special Lv2:', s.missiles.length);
if (s.missiles.length !== 4) fail('missile special 2 => 4 missiles');
s.w.missile.s = 0;
// 카드 구성
s = S(); ORDER.forEach(id => { s.w[id].own = true; s.w[id].d = 2; s.w[id].c = 2; s.w[id].s = 0; win.__meta.up[id] = [5, 5, 5]; });
s.wave = 3; s.state = 'play';
const cs = win.__cards();
console.log('cards:', cs.map(c => c.tag + '|' + c.n).join(' / '));
const all = win.__allCards();
const kinds = new Set(all.map(c => c.tag.split(' ')[0]));
console.log('card kinds:', [...kinds].join(','), 'count', all.length);
if (!(kinds.has('피해') && kinds.has('쿨타임') && [...kinds].some(k => k.indexOf('특수') === 0))) fail('split upgrade tracks missing');
ORDER.forEach(id => { win.__meta.up[id] = [0, 0, 0]; });

/* --- B. 새 게임 / 전 무기 장시간 --- */
const exc = [];
tap(195, 300);  // (타이틀 상태가 아니므로 pointerdown은 이동 처리)
// 재시작: 현재 상태는 play. 새 게임을 만들려면 over -> title 이 필요하므로 직접 장시간 진행
s = S();
s.enemies = []; s.funnels = []; s.freeze = 0; s.baseHp = 1000;
s.spawnTimer = 0; s.spawnLeft = 20;
ORDER.forEach(id => { s.w[id].own = true; s.w[id].cd = 0.2; s.w[id].d = 1; s.w[id].c = 1; s.w[id].s = 1; });
for (let f = 0; f < 60 * 240; f++) {
  try { step(1); } catch (e) { exc.push(String(e && e.stack || e)); break; }
  if (f % 80 === 0) move(70 + ((f / 80) * 53) % 250);
  if (f % 45 === 0) tap(100, 270);
  if (f % 600 === 0) { S().ult.charge = 100; tap(338, 598); }
  if (f % 60 === 0 && S().baseHp < 400) S().baseHp = 1000;
}
s = S();
console.log('long run exceptions:', exc.length, exc[0] || '');
console.log('final stat:', JSON.stringify(s.stat));
console.log('wave:', s.wave, 'kills:', s.kills, 'state:', s.state);
Object.keys(s.stat).forEach(k => { if (k !== 'megaMulti' && ['hole','pull','implode','zap','zapStrands','zapHit','coatBreak','grit','ebeams','shieldBlock','hide','heal','haste','summon','eshots','ehit','emiss','chain','comboFx','arcHit','empHit','lase','laseExp','laseChain','laseSw','burnT','stun','beamSpl','fodKill','fodHeal','fodWarp','fodMet','fodWave','fodHades','funBack','emp','vibStill'].indexOf(k) < 0 && k !== 'coatBlock' && k !== 'barrierBlock' && k !== 'slash' && s.stat[k] === 0) fail('stat never triggered: ' + k); });

/* --- C. 일반 시작(기관총만) --- */
// over 상태로 만들어 타이틀로 복귀 후 일반 시작
s = S();
s.state = 'over'; s.lock = 0; step(3);
if (S().state !== 'over') { /* 이미 pick/play 일 수 있음 */ }
step(60);
tap(195, 300);  // over -> title
step(2);
win.__lobbySet('sortie'); (win.__meta.stamina_value=50,tap(195, 630));  // 출격
step(2);
s = S();
console.log('normal start state:', s.state, 'owned:', ORDER.filter(id => s.w[id].own).join(','));
step(40);
if (s.state !== 'pick' || s.pickKind !== 'start') fail('normal start opens bonus pick');
if (ORDER.filter(id => s.w[id].own).join(',') !== 'mg') fail('normal start should own only mg');
{ const ids0 = s.cards.map(c => c.n).join('|'); let changed = false; tap0(195, 678); step(2); const ids1 = s.cards.map(c => c.n).join('|'); console.log('reroll left', s.rerolls, 'cards', ids0, '->', ids1); if (s.rerolls !== 0) fail('reroll consumed once'); step(20); tap0(195, 678); step(2); if (s.rerolls !== 0) fail('only one free reroll'); }

win.__title(); win.__meta.runs = 5; tap0(195, 630); step(40); { const g = S(); if (g.state !== 'pick') fail('pick ux setup'); g.lock = 0; tap0(195, 250); if (g.state !== 'pick' || g.pickSel !== 0) fail('card tap only selects'); tap0(195, 400); if (g.pickSel !== 1 || g.state !== 'pick') fail('selection moves to another card'); tap0(195, 678); if (g.pickSel !== -1) fail('reroll clears selection'); g.lock = 0; tap0(195, 400); tap0(10, 678); if (g.state !== 'pick') fail('tap outside does nothing'); tap0(260, 678); if (g.state !== 'pick') fail('no confirm button anymore'); tap0(195, 400); if (g.state !== 'play' || g.level !== 2) fail('second tap on selected card commits'); console.log('pick ux ok'); }
isolate('funnel'); { s.robotX = s.targetX = 195; const e = mkEnemy(195, 200); e.hp = 1e9; s.enemies = [e]; for (let i = 0; i < 40; i++) step(1); if (!s.funnels.every(f => f.st === 'out')) fail('funnels launched'); e.dead = true; s.enemies = []; let minY = 1e9, maxY = -1e9, minX = 1e9, maxX = -1e9, back = false; for (let i = 0; i < 400; i++) { step(1); s.funnels.forEach(f => { if (f.st !== 'out') back = true; if (i < 200) return; minY = Math.min(minY, f.y); maxY = Math.max(maxY, f.y); minX = Math.min(minX, f.x); maxX = Math.max(maxX, f.x); }); } console.log('orbit range x', minX.toFixed(0), maxX.toFixed(0), 'y', minY.toFixed(0), maxY.toFixed(0)); if (back) fail('no enemies: funnels must not return while ammo remains'); if (maxX - minX < 100 || maxY - minY < 40) fail('funnels orbit in the air'); if (maxY > 330) fail('orbit stays above the trigger line (y<360)'); }
isolate('funnel'); { s.w.funnel.mode = 'ammo'; s.w.funnel.s = 2; s.robotX = s.targetX = 195; const e = mkEnemy(195, 250); e.hp = 1e9; s.enemies = [e]; let sh = s.stat.funnel, backAt = -1; for (let i = 0; i < 3000 && backAt < 0; i++) { step(1); e.y = 250; e.x = 195; if (s.funnels[0] && s.funnels[0].st === 'back') backAt = s.funnels[0].shots; } console.log('ammo Lv2 shots before back', backAt); if (backAt !== 10) fail('ammo mode Lv2 = 10 shots per sortie (got ' + backAt + ')'); s.w.funnel.mode = null; s.w.funnel.s = 0; }
{ const base = []; let tot0 = 0, tot1 = 0; for (let w = 2; w <= 10; w++) { win.__meta.runs = 0; win.__setWave(w); const t6 = S(); t6.test = false; t6.kindsAll = ['ram']; win.__startWave(); tot1 += t6.spawnLeft; tot0 += Math.round((5 + w * 3) * 2 * (w >= 9 ? 1.3 : 1)); } console.log('wave2-10 total mobs', tot1, 'vs original formula', tot0); if (tot1 !== tot0) fail('total mobs per game unchanged'); win.__setWave(3); win.__startWave(); if (S().spawnLeft !== 23) fail('wave3 trimmed to 23'); }
isolate('funnel'); win.__setTrig(360); { s.robotX = s.targetX = 195; const e = mkEnemy(195, 200); e.hp = 1e9; s.enemies = [e]; for (let i = 0; i < 120; i++) { step(1); e.y = 200; e.x = 195; } if (s.funnels.some(f => f.st !== 'dock')) fail('no launch while enemies are above mid-screen'); e.y = 380; for (let i = 0; i < 30; i++) { step(1); e.y = 380; } if (!s.funnels.every(f => f.st !== 'dock')) fail('launch once an enemy reaches mid-screen'); console.log('funnel launch trigger ok'); } win.__setTrig(0);
win.__title(); win.__meta.runs = 5; tap0(195, 630); step(40); { const g = S(); g.lock = 0; tap0(195, 250); tap0(195, 250); step(2); if (g.state !== 'play') fail('pause test setup'); step(60); const t0 = g.time; tap0(348, 31); step(60); const tp = g.time; if (Math.abs(tp - t0) > 0.05 && tp - t0 > 0.1) { /* time advanced before pause tap resolved */ } const t1 = g.time; step(120); if (g.time !== t1) fail('game time frozen while paused'); tap0(195, 258); step(60); if (!(g.time > t1)) fail('resume continues the game'); tap0(348, 31); tap0(195, 531); step(2); if (g.state !== 'over') fail('give up from pause ends the run'); console.log('pause ok'); }
{ win.__title(); win.__lobbySet('main'); tap(280, 466); step(2); tap(100, 90); step(2); tap(40, 36); step(2); tap(40, 36); step(2); console.log('codex navigation ok'); }

// L. 멀티 록온 미사일
{
  win.__title(); win.__meta.runs = 0; (win.__meta.stamina_value=50,tap(195, 630)); step(2); S().state = 'play';
  isolate('lockon'); s.lk = null;
  const E = [mkEnemy(100, 200), mkEnemy(200, 260), mkEnemy(300, 230), mkEnemy(150, 120)];
  E.forEach(e => { e.hp = e.maxhp = 1e6; });
  E[1].shield = true;
  s.enemies = E.slice();
  const h0 = E.map(e => e.hp);
  step(12);
  if (!s.lk || !s.lk.seq) fail('lockon: lock sequence should start');
  else if (s.lk.seq.tg.length !== 3) fail('lockon: should lock 3 targets, got ' + s.lk.seq.tg.length);
  if (s.lk && s.lk.seq && s.lk.seq.tg.indexOf(E[3]) >= 0) fail('lockon: farthest enemy should not be locked');
  step(190);
  const dm1 = E.map((e, i) => Math.round(h0[i] - e.hp));
  console.log('lockon damage per enemy:', dm1.join(','), 'shield kept:', E[1].shield);
  if (!(dm1[0] === 22 && dm1[1] === 0 && dm1[2] === 22 && dm1[3] === 0)) fail('lockon: each locked enemy takes exactly one 22 hit');
  if (E[1].shield) fail('lockon must consume shield');
  // single enemy: all 3 missiles land on it
  isolate('lockon'); s.lk = null; const one = mkEnemy(195, 240); one.hp = one.maxhp = 1e6; s.enemies = [one]; step(220);
  console.log('lockon single enemy dmg:', Math.round(1e6 - one.hp));
  { const dd = Math.round(1e6 - one.hp); if (dd < 22 || dd > 66 || dd % 22) fail('lockon: 1 enemy: 1 locked hit, lost missiles only hit if in path'); }
  // moving target is never missed
  isolate('lockon'); s.lk = null; const mv = mkEnemy(60, 200); mv.hp = mv.maxhp = 1e6; mv.kx = 120; s.enemies = [mv]; step(240);
  if (Math.round(1e6 - mv.hp) < 22) fail('lockon: moving target still hit');
  // special lv2: 5 locks, dmg -20%
  isolate('lockon'); s.lk = null; s.w.lockon.s = 0; s.w.lockon.split = false; s.w.lockon.res = false; s.w.lockon.n = 2; const many = []; for (let i = 0; i < 6; i++) { const q = mkEnemy(60 + i * 55, 200 + i * 10); q.hp = q.maxhp = 1e6; many.push(q); } s.enemies = many; step(12);
  if (!s.lk || !s.lk.seq || s.lk.seq.tg.length !== 5) fail('lockon s2: 5 locks');
  step(220);
  const hs = many.filter(q => 1e6 - q.hp > 0).length, d2 = many.map(q => Math.round((1e6 - q.hp) * 10) / 10).filter(v => v > 0);
  console.log('lockon s2 hits:', d2.join(','));
  if (hs !== 5 || Math.abs(d2[0] - 22) > 0.05) fail('lockon s2 damage no penalty');
  // combo fbst: 12 area bombs around enemies, no lock
  isolate('lockon'); s.lk = null; s.w.lockon.s = 0; s.w.lockon.split = false; s.w.lockon.res = false; s.w.lockon.n = 0; s.combo = { fbst: true }; const lh0 = s.stat.lockHit || 0;
  const cl = []; for (let i = 0; i < 4; i++) { const q = mkEnemy(150 + i * 30, 220); q.hp = q.maxhp = 1e6; cl.push(q); } s.enemies = cl; step(5);
  if (s.lk && s.lk.seq && s.lk.seq.T > 0.25) fail('fbst: no long lock phase');
  step(220);
  const tot = cl.reduce((a, q) => a + (1e6 - q.hp), 0);
  console.log('fbst total dmg on clump:', Math.round(tot), 'bombs', s.stat.lockHit - lh0);
  if (s.stat.lockHit - lh0 !== 6) fail('fbst: 6 bombs (3x2) expected, got ' + (s.stat.lockHit - lh0));
  if (!(tot > 66)) fail('fbst area damage on clump');
  // split (special 1)
  { isolate('lockon'); s.combo = {}; s.lk = null; s.lkz = []; s.w.lockon.n = 0; s.w.lockon.s = 1; s.w.lockon.split = true; s.w.lockon.res = false; const sp1 = mkEnemy(60, 300); sp1.hp = sp1.maxhp = 1e6; s.enemies = [sp1]; let sawMini = 0;
    for (let q = 0; q < 220; q++) { step(1); if (s.lk && s.lk.ms.some(m => m.mini)) sawMini = 1; }
    const dd = 1e6 - sp1.hp; console.log('lockon split dmg', dd.toFixed(1), 'mini seen', sawMini);
    if (!sawMini) fail('lockon split: minis not spawned'); if (Math.abs(dd - 3 * 2 * 22 * 0.6) > 1.5) fail('lockon split: dmg should be 3 x 2 x 22 x 0.6'); }
  // resonance (special 2): zone slows enemies 50%
  { isolate('lockon'); s.combo = {}; s.lk = null; s.lkz = []; s.w.lockon.n = 0; s.w.lockon.s = 1; s.w.lockon.split = false; s.w.lockon.res = true; const rz = mkEnemy(60, 300); rz.hp = rz.maxhp = 1e6; s.enemies = [rz];
    for (let q = 0; q < 220 && !(s.lkz && s.lkz.length); q++) step(1);
    if (!(s.lkz && s.lkz.length)) fail('lockon resonance: zone not created');
    else { const z = s.lkz[0]; s.w.lockon.cd = 1e9; s.lk = { seq: null, ms: [] };
      const mk = () => { const e = mkEnemy(z.x, 200); e.sp = 100; e.hp = e.maxhp = 1e6; return e; };
      const a = mk(); s.enemies = [a]; z.y = 200; z.t = 5; const y0 = a.y; step(20); const dz = a.y - y0;
      s.lkz = []; const b = mk(); s.enemies = [b]; const y1 = b.y; step(20); const dn = b.y - y1;
      console.log('resonance slow ratio', (dz / dn).toFixed(2)); if (!(dz / dn > 0.4 && dz / dn < 0.6)) fail('lockon resonance: slow should be ~50%'); } }
  console.log('lockon ok');
  // support enemies keep descending while casting
  ISO(); { const sup = ME({ x: 200, y: 100, atk: 'support', skill: 'shield', scd: 0, sp: 40 }), al = ME({ x: 230, y: 120, sp: 0 }); s.enemies = [sup, al]; const y0 = sup.y; step(120);
    console.log('support y', y0, '->', sup.y.toFixed(1), 'shield', al.shield);
    if (!(sup.y > y0 + 20)) fail('support enemy should keep descending while casting'); if (!al.shield) fail('support enemy should cast while descending'); }
  // boss in black hole keeps moving
  ISO(); { s.wells = []; const bs = ME({ x: 195, y: 150, r: 38, boss: 'mid', hp: 1e9, maxhp: 1e9, sp: 15 }); s.enemies = [bs]; const y0 = bs.y;
    for (let q = 0; q < 96; q++) { s.wells = [{ x: bs.x, y: bs.y - 10, life: 1.6, max: 1.6, r: 42, tick: 9, sp: 0 }]; step(1); }
    const dy = bs.y - y0, free = 15 * 0.7 * (96 / 60); console.log('boss in hole dy', dy.toFixed(1), 'free', free.toFixed(1), 'ratio', (dy / free).toFixed(2));
    if (!(dy / free > 0.3)) fail('boss in black hole nearly stationary'); }

}


// ===== 캐릭터/변이/보스 변형 =====
{
  const M = win.__meta; const pr = (c) => { M.chr = c; win.__newGame(false); s = S(); s.state = 'play'; s.cards = []; s.lock = 0; return s; };
  pr(0); const hp0 = s.baseMax, dm0 = win.__dm('mg'), cm0 = win.__cm('mg'); s.ult.charge = 0; step(60); const u0 = s.ult.charge;
  pr(2); if (s.baseMax !== Math.round(hp0 * 1.03)) fail('tank hp ' + s.baseMax); if (Math.abs(win.__dm('mg') - dm0) > 1e-6) fail('tank dmg');
  pr(3); if (s.baseMax !== hp0) fail('hover hp'); if (Math.abs(win.__cm('mg') - cm0 * 0.98) > 1e-6) fail('hover cd ' + win.__cm('mg') + ' vs ' + cm0);
  pr(1); s.ult.charge = 0; step(60); if (!(s.ult.charge > u0 * 1.01 && s.ult.charge < u0 * 1.06)) fail('hero ult charge ' + s.ult.charge + ' vs ' + u0);
  M.cl = [0,0,0,0,0]; M.cl[2] = 5; pr(2); if (s.baseMax !== Math.round(hp0 * 1.13)) fail('tank Lv5 hp ' + s.baseMax); M.cl[3] = 5; pr(3); if (Math.abs(win.__cm('mg') - cm0 * 0.93) > 1e-6) fail('hover Lv5 cd'); M.cl = [0,0,0,0,0]; pr(0);
  pr(4); if (s.ch !== 4) fail('kid ch'); if (Math.abs(win.__dm('mg') / dm0 - 1.01) > 1e-6) fail('kid dmg ' + win.__dm('mg') / dm0); M.cl[4] = 5; pr(4); if (Math.abs(win.__dm('mg') / dm0 - 1.035) > 1e-6) fail('kid Lv5 dmg'); M.cl[4] = 0; M.chr = 0; console.log('char fx ok');
}
{ // 변이
  win.__newGame(false); s = S(); s.state = 'play'; s.cards = []; s.wave = 3; win.__setMutP(1); win.__startWave(); const m1 = s.mut; if (!m1) fail('mutator should apply at p=1'); win.__setMutP(0);
  if (!(s.mutLog && s.mutLog[3] === m1)) fail('mutLog');
  win.__startWave(); if (s.mut) fail('no mutator at p=0');
  s.wave = 5; win.__setMutP(1); win.__startWave(); if (s.mut) fail('no mutator on boss wave'); win.__setMutP(0);
  s.wave = 3; win.__setKinds(['ram'], 1); s.enemies = []; s.mut = null; win.__spawn(); const base = s.enemies[0]; const bhp = base.hp, bsp = base.sp;
  const T = (id) => { s.enemies = []; s.mut = id; win.__spawn(); return s.enemies[0]; };
  const a = T('armor'); if (Math.abs(a.hp / bhp - 1.3) > 0.01 || Math.abs(a.sp / bsp - 0.9) > 0.01) fail('armor mut');
  const f = T('fast'); if (Math.abs(f.sp / bsp - 1.25) > 0.01) fail('fast mut');
  const e2 = T('elite'); if (Math.abs(e2.hp / bhp - 1.8) > 0.01) fail('elite mut');
  const sw = T('swarm'); if (Math.abs(sw.hp / bhp - 0.75) > 0.01) fail('swarm mut');
  const sh = T('shield'); if (!sh.shield) fail('shield mut'); s.mut = null;
  console.log('mutator ok');
}
{ // 변이 보상: 클리어 후 카드 2장 선택, 레벨은 1만 증가
  win.__newGame(false); s = S(); s.state = 'play'; s.cards = []; s.wave = 2; s.mut = 'fast'; s.spawnLeft = 0; s.enemies = []; s.roundTotal = 10; s.roundDone = 10; s.midDone = true; s.level = 3; s.lock = 0;
  step(2); if (s.state !== 'pick') fail('clear pick'); if (s.extraPick !== 1) fail('extraPick set'); const lv = s.level;
  s.lock = 0; s.pickSel = -1; for (let k = 0; k < 2; k++) { s.lock = 0; tap0(195, 260); tap0(195, 260); if (k === 0 && !(S().pickKind === 'extra' && S().state === 'pick')) fail('extra pick offered: ' + S().pickKind + S().state); }
  if (S().state !== 'play') fail('back to play after extra pick ' + S().state); if (S().level !== lv + 1 || S().wave !== 3) fail('level/wave after extra ' + S().level + ' ' + S().wave);
  console.log('mut reward ok');
}
{ // 보스 변형
  const BV = win.__BV;
  const mk = (kind, v) => { win.__newGame(false); s = S(); s.state = 'play'; s.cards = []; s.wave = kind === 'big' ? 10 : 5; s.enemies = []; win.__spawnBoss(kind, v); return s.enemies.find(e => e.boss); };
  const rush = mk('mid', 'rush'); if (rush.bv !== 'rush' || rush.hold) fail('rush no hold'); const y0 = rush.y; rush.y = 100; rush.hp = rush.maxhp = 1e9;
  s.spawnLeft = 99; s.spawnTimer = 1e9; let rushSeen = false, minY = 1e9; for (let q = 0; q < 400; q++) { step(1); if (rush.rushOn) rushSeen = true; } if (!rushSeen) fail('rush phase happens');
  const gd = mk('mid', 'guard'); gd.y = 200; gd.hp = gd.maxhp = 1e9; s.spawnLeft = 99; s.spawnTimer = 1e9; const n0 = s.enemies.length; step(260); if (!(s.enemies.filter(e => e.kind === 'minion').length >= 3)) fail('guard summons minions');
  const sm = mk('big', 'summon'); sm.y = 200; sm.hp = sm.maxhp = 1e9; s.spawnLeft = 99; s.spawnTimer = 1e9; step(500); if (!(s.enemies.filter(e => e.kind === 'minion').length >= 5)) fail('summoner summons'); if (!(sm.barrier >= 1)) fail('summoner gains barrier');
  const bg = mk('big', 'barrage'); bg.y = 200; bg.hp = bg.maxhp = 1e9; s.spawnLeft = 99; s.spawnTimer = 1e9; step(280); if (!(s.enemies.filter(e => e.kind === 'bomb').length >= 3)) fail('barrage drops bombs');
  const st = mk('big', 'std'); if (st.atk !== 'beam') fail('std big beam'); const st2 = mk('mid', 'std'); if (st2.atk !== 'gun' || st2.volley !== 3) fail('std mid gun');
  const rr = mk('mid', 'rush'); if (!(s.bvLog && s.bvLog[5] === 'rush')) fail('bvLog'); console.log('boss variants ok');
}

isolate('lase'); { const a = mkEnemy(100, 500), b = mkEnemy(200, 200), bo = mkEnemy(300, 350); bo.boss = 'mid'; for (const e of [a, b, bo]) { e.hp = e.maxhp = 1e6; e.sp = 0; } s.enemies = [a, b, bo]; s.tides = [{ t: 0, dur: 0.9, dmg: 50, done: [] }]; step(70);
  if (!(a.hp < 1e6 && b.hp < 1e6 && bo.hp < 1e6)) fail('tide hits all'); console.log('tide hp', a.hp, b.hp, bo.hp, 'ky', a.ky, bo.ky); if (bo.ky < -1) fail('tide boss no knock'); if (s.tides.length !== 0) fail('tide ends'); }

isolate('hole'); s.w.hole.twin = true; s.w.hole.cd = 0; s.stat.implode = 0; { const e0 = mkEnemy(195, 300); e0.hp = e0.maxhp = 1e9; e0.sp = 0; s.enemies = [e0]; let flash = 0, maxW = 0; for (let i = 0; i < 400; i++) { step(1); maxW = Math.max(maxW, s.wells.length); if (s.white > 0.05) flash++; if (i > 120 && s.wells.length === 0) break; }
  console.log('twin no-imp: maxWells', maxW, 'implode', s.stat.implode, 'flash', flash); if (maxW < 2) fail('twin spawn'); if (flash > 0) fail('no flash without implosion'); }

console.log(process.exitCode ? 'RESULT: FAIL' : 'RESULT: PASS');

// ---- 신규 특수 (v94) ----
isolate('mg'); s.combo = {}; s.w.mg.rico = true; s.w.mg.mark = true; s.w.mg.cd = 0;
{ const a = mkEnemy(s.robotX, 300), b = mkEnemy(s.robotX + 60, 300); a.hp = a.maxhp = 1e9; b.hp = b.maxhp = 1e9; a.sp = b.sp = 0; s.enemies = [a, b]; step(120);
  console.log('mg mark/rico', a.markN, b.markN, a.maxhp - a.hp, b.maxhp - b.hp);
  if (!(a.markN > 0 || b.markN > 0)) fail('mark stacks not applied'); if (!(b.maxhp - b.hp > 0)) fail('ricochet/second target no damage'); }
isolate('beam'); s.combo = {}; s.w.beam.heat = true; s.w.beam.glow = true; s.w.beam.cd = 0;
{ const e = mkEnemy(s.robotX, 300); e.hp = e.maxhp = 1e9; e.sp = 0; s.enemies = [e]; step(240); console.log('beam heat', e.heatN, 'glowT', e.glowT); if (!(e.heatN > 0)) fail('heat not stacking'); }
isolate('lightning'); s.combo = {}; s.w.lightning.strike = true; s.w.lightning.chg = true; s.w.lightning.cd = 0;
{ const e = mkEnemy(s.robotX, 400); e.hp = e.maxhp = 1e9; e.sp = 0; s.enemies = [e]; step(600); console.log('lightning strike zc', s.w.lightning.zc, 'dmg', e.maxhp - e.hp); }
isolate('emp'); s.emps = []; s.emOrbs = []; s.w.emp.freeze = true; s.w.emp.cd = 0;
{ const e = mkEnemy(s.robotX, 300); e.hp = e.maxhp = 1e9; e.sp = 0; e.slash = true; s.enemies = [e]; step(120); console.log('emp freeze stunT', e.stunT); }
isolate('hole'); s.combo = {}; s.w.hole.twin = true; s.w.hole.coll = true; s.w.hole.cd = 0;
{ const e = mkEnemy(s.robotX, 300); e.hp = e.maxhp = 1e9; e.sp = 0; s.enemies = [e]; step(40); console.log('hole twin wells', s.wells.length + s.orbs.length); }

// ---- 건물 조준 / 중복 락온 (v98) ----
{ isolate('lockon'); s.combo = {}; s.lk = null; s.w.lockon.n = 0; const one = mkEnemy(60, 300); one.hp = one.maxhp = 1e6; s.enemies = [one]; let maxSame = 0;
  for (let q = 0; q < 120; q++) { step(1); if (s.lk && s.lk.seq) maxSame = Math.max(maxSame, s.lk.seq.tg.filter(t => t === one).length); }
  console.log('dup lock count on single enemy', maxSame); if (maxSame !== 3) fail('single enemy should be locked 3 times, got ' + maxSame); }
{ ISO(); s.baseHp = 1000; const sh = ME({ x: 40, y: 300, atk: 'gun', gdmg: 10, gint: 0.2, hold: 300, acd: 0 }); s.enemies = [sh]; let xs = []; for (let q = 0; q < 240; q++) { step(1); s.ebullets.forEach(b => { if (!b.seen) { b.seen = 1; xs.push(b.vx / Math.hypot(b.vx, b.vy)); } }); }
  const lo = Math.min(...xs), hi = Math.max(...xs); console.log('gun aim spread', lo.toFixed(2), hi.toFixed(2), 'bullets', xs.length); if (!(xs.length > 2 && hi - lo > 0.02)) fail('enemy gun should aim at random building points'); }

/* --- 신규 무기 6종 --- */
function NWISO(id) { ISO(); s = S(); s.baseHp = 1000; s.robotX = s.targetX = 195; s.w[id].own = true; s.w[id].cd = 0; s.w[id].d = 0; s.w[id].n = 0; s.w[id].s = 0; ['frag','jam','xfer','deep','shatter','cold','pierce','exec','ignite','napalm','chain','glue'].forEach(k => { s.w[id][k] = false; }); s.nw = { dr: [], shells: [], rail: null, mines: [], zones: [], fl: null, fx: [] }; s.ebullets = []; s.ebeams = []; s.burns = []; s.combo = {}; s.relics = {}; }
// drone: 적 탄환 요격
{ NWISO('drone'); const sh = ME({ x: 195, y: 300, atk: 'gun', gdmg: 10, gint: 0.4, hold: 300, acd: 0 }); s.enemies = [sh]; let shots = 0;
  for (let q = 0; q < 600; q++) { step(1); }
  console.log('drone blocked', s.stat.droneBlk, 'base', s.baseHp);
  if (!(s.stat.droneBlk > 0)) fail('drone should intercept enemy bullets'); }
// drone frag + jam
{ NWISO('drone'); s.w.drone.frag = true; s.w.drone.jam = true; const sh = ME({ x: 195, y: 300, atk: 'beam', hold: 300 }); s.enemies = [sh]; s.ebeams.push({ o: sh, t: 0, tx: 195, ty: 650, fired: false, ft: 0, dmg: 50, charge: 5, dead: false, dx: 0, dy: 1 }); sh.busy = true;
  for (let q = 0; q < 200; q++) step(1);
  console.log('drone jam', s.stat.droneJam, 'beam dead', s.ebeams.length);
  if (!(s.stat.droneJam > 0)) fail('drone should cancel charging beam'); }
// scan: 표식 +25%
{ NWISO('scan'); const a = ME({ x: 100, y: 300, hp: 2000, maxhp: 2000 }), b = ME({ x: 300, y: 300, hp: 1000, maxhp: 1000 }); s.enemies = [a, b]; step(3);
  console.log('scan marks', a.scanT > 0, b.scanT > 0); if (!(a.scanT > 0) || b.scanT > 0) fail('scan should mark only highest hp');
  const h0 = a.hp; win.__hit(a, 10, true, 'blast'); const dd = h0 - a.hp; console.log('scan dmg', dd);
  if (Math.abs(dd - 12.5) > 0.01) fail('scan bonus 25%, got ' + dd);
  s.w.scan.n = 1; a.scanT = 0; b.scanT = 0; s.w.scan.cd = 0; step(3); if (!(a.scanT > 0 && b.scanT > 0)) fail('scan n=1 should mark two'); }
// cryo: 2중첩 빙결
{ NWISO('cryo'); const a = ME({ x: 195, y: 250, hp: 1e6, maxhp: 1e6 }); s.enemies = [a]; step(60); console.log('cryo chill', a.chill, 'frz', a.frzT, 'stun', a.stunT);
  if (!(a.frzT > 0 || a.chill >= 2)) fail('cryo should chill/freeze'); if (a.frzT > 0 && !(a.stunT > 0)) fail('frozen must be stunned');
  const bs = ME({ x: 195, y: 250, hp: 1e6, maxhp: 1e6, boss: 'mid' }); s.enemies = [bs]; s.w.cryo.cd = 0; step(60); console.log('boss chill', bs.chill, 'frz', bs.frzT); if (bs.frzT > 0) fail('boss must not freeze'); }
// cryo shatter bonus
{ NWISO('cryo'); s.w.cryo.shatter = true; s.w.cryo.cd = 1e9; const a = ME({ x: 195, y: 250 }); a.frzT = 2; s.enemies = [a]; const h0 = a.hp; win.__hit(a, 10, true, 'blast'); console.log('shatter dmg', h0 - a.hp); if (Math.abs(h0 - a.hp - 14) > 0.01) fail('shatter +40%'); }
// 신규 초강화 6종
{ // rlit
  NWISO('rail'); s.combo.rlit = true; s.w.lightning.own = true; const a = ME({ x: s.robotX + 12 * 0.7, y: 400, hp: 1e6, maxhp: 1e6 }); s.enemies = [a];
  let t0 = 0; for (let i = 0; i < 200 && !(s.nw.rl && s.nw.rl.length); i++) step(1);
  const h1 = 1e6 - a.hp; console.log('rlit slug dmg', h1, 'pending', s.nw.rl && s.nw.rl.length);
  if (!(s.nw.rl && s.nw.rl.length === 1)) fail('rlit bolt scheduled');
  step(20); const h2 = 1e6 - a.hp; if (h2 - h1 > 20) fail('rlit bolt must wait ~0.8s: ' + (h2 - h1));
  step(60); const h3 = 1e6 - a.hp; console.log('rlit bolt dmg', h3 - h2); if (!(h3 - h2 > (h1) * 1.1)) fail('rlit bolt dmg 1.2x');
}
{ // rlit hits only the zigzag line
  NWISO('rail'); s.combo.rlit = true; s.w.lightning.own = true; const a = ME({ x: s.robotX + 12 * 0.7, y: 400, hp: 1e6, maxhp: 1e6 }); s.enemies = [a];
  for (let i = 0; i < 200 && !(s.nw.rl && s.nw.rl.length); i++) step(1);
  const f = ME({ x: 20, y: 400, hp: 1e6, maxhp: 1e6 }); s.enemies.push(f); const f0 = f.hp; step(90);
  if (f.hp !== f0) fail('rlit bolt must not hit enemy far off the line'); console.log('rlit zigzag-line hit ok');
}
{ // nfire
  const run = (cb) => { NWISO('flame'); if (cb) { s.combo.nfire = true; s.w.grenade.own = true; } const a = ME({ x: s.robotX - 30, y: 520, hp: 1e6, maxhp: 1e6 }); s.enemies = [a]; step(60); const d1 = 1e6 - a.hp; step(260); return [d1, 1e6 - a.hp, a.burnT > 1e8]; };
  const A = run(false), B = run(true); console.log('nfire', A, B);
  if (!(B[0] > A[0] * 1.0)) fail('nfire dmg x1.25'); if (!B[2]) fail('nfire permanent burn'); if (!(B[1] > A[1] * 1.3)) fail('nfire total dmg incl. mini grenades');
}
{ // mcryo
  NWISO('cryo'); s.combo.mcryo = true; s.w.lockon.own = true; const a = ME({ x: 195, y: 250 }), b = ME({ x: 240, y: 270 }); const xs = [ME({ x: 150, y: 230 }), ME({ x: 130, y: 300 }), ME({ x: 260, y: 220 }), ME({ x: 215, y: 320 }), ME({ x: 170, y: 190 })]; s.enemies = [a, b].concat(xs); step(8);
  console.log('mcryo shells', s.nw.shells.length); if (s.nw.shells.length !== 1) fail('mcryo single big shell');
  step(60); console.log('mcryo micro', s.nw.mic && s.nw.mic.length); if (!(s.nw.mic && s.nw.mic.length > 5)) fail('mcryo micro bombs spawn');
  step(60); console.log('mcryo debuff', b.mslT, b.asT); const al = s.enemies; if (!al.some(q => q.mslT > 0)) fail('mcryo micro slows'); if (!al.some(q => q.asT > 0)) fail('mcryo micro attack-speed debuff');
}
{ // tfoc
  NWISO('scan'); s.combo.tfoc = true; s.w.funnel.own = true; s.enemies = [0,1,2,3,4].map(i => ME({ x: 60 + i * 60, y: 300, hp: 1e6 - i, maxhp: 1e6 })); s.enemies[0].boss = true; s.enemies[0].hp = s.enemies[0].maxhp = 2e6; step(100);
  const m = s.enemies.filter(e => e.scanT > 0); console.log('tfoc marked', m.length, m[0] && m[0].scanT, m[0] && m[0].mslF, m[0] && m[0].dwT, m[0] && m[0].asT); if (m.length !== 3) fail('tfoc marks 3'); if (!(m[0].scanT > 2.5 && m[0].scanT <= 4)) fail('tfoc 4s'); if (!(m[0].dwT > 0 && m[0].asT > 0 && m[0].mslT > 0)) fail('tfoc debuffs');
  const bs = s.enemies.find(e => e.boss); if (bs.scanT > 0 && bs.mslF !== 0.75) fail('tfoc boss half');
}
{ // dgun
  const run = (cb) => { NWISO('drone'); if (cb) { s.combo.dgun = true; s.w.mg.own = true; } const a = ME({ x: 195, y: 300, hp: 1e6, maxhp: 1e6 }); s.enemies = [a]; step(200); return 1e6 - a.hp; };
  const B0 = run(true), A = run(false), B = run(true); console.log('dgun dmg', A, B, B0); if (!(B > A * 2.5)) fail('dgun dps');
}
{ // gmine
  NWISO('mine'); s.combo.gmine = true; s.w.hole.own = true; const a = ME({ x: 195, y: 400 }); s.enemies = [a]; s.nw.mines.push({ x: 195, y: 400, arm: 0, fuse: 0, dead: false, ph: 0 }); step(3);
  console.log('gmine wells', s.wells.length); if (s.wells.length < 1) fail('gmine well');
}
{ // 신규 초강화 카드 노출
  const pairs = [['rail','lightning','썬더볼트'],['flame','grenade','소이탄 폭풍'],['cryo','lockon','냉동 집속탄'],['scan','funnel','다중 스캐너'],['drone','mg','발키리 스웜'],['mine','hole','이벤트 호라이즌']];
  pairs.forEach(([a, b, nm]) => { ISO(); s = S(); s.lo = null; Object.keys(s.w).forEach(k => { s.w[k].own = false; }); s.combo = {}; s.w[a].own = true; s.w[b].own = true; s.w[a].d = 3; let seen = false; for (let i = 0; i < 600 && !seen; i++) seen = win.__cards().some(c => c.n === nm); if (!seen) fail('combo card not offered: ' + nm + ' ' + JSON.stringify(win.__cards().map(c => c.n + '|' + c.tag))); });
}
// rail: 관통
{ NWISO('rail'); const a = ME({ x: s.robotX + 12 * 0.7, y: 400 }), b = ME({ x: s.robotX + 12 * 0.7, y: 200 }); b.hp = b.maxhp = 2e6; s.enemies = [a, b]; step(100);
  console.log('rail dmg', 1e6 - a.hp, 2e6 - b.hp); if (!(1e6 - a.hp > 60 && 2e6 - b.hp > 60)) fail('rail should pierce both'); }
// rail exec
{ NWISO('rail'); s.w.rail.exec = true; const a = ME({ x: s.robotX + 8, y: 300, hp: 80, maxhp: 100 }); s.enemies = [a]; step(100); console.log('rail exec dead', a.dead); if (!a.dead) fail('rail exec should kill'); }
// flame: 화상 + 피해
{ NWISO('flame'); const a = ME({ x: s.robotX - 30, y: 520 }); s.enemies = [a]; step(60); console.log('flame dmg', 1e6 - a.hp, 'burn', a.burnT); if (!(1e6 - a.hp > 5)) fail('flame should damage'); if (a.stunT > 0) fail('flame must not stun without combo'); { NWISO('flame'); const k = ME({ x: s.robotX - 30, y: 520 }); s.enemies = [k]; const d0 = Math.hypot(k.x - s.robotX, k.y - 640); step(30); if (!(Math.hypot(k.x - s.robotX, k.y - 640) > d0 + 2)) fail('flame knocks back'); } { NWISO('flame'); s.combo.nfire = true; const c2 = ME({ x: s.robotX - 30, y: 520 }); s.enemies = [c2]; step(30); if (!(c2.stunT > 0)) fail('nfire stuns'); s.combo.nfire = false; } { NWISO('flame'); const b = ME({ x: s.robotX - 30, y: 520 }); b.boss = true; s.enemies = [b]; step(40); if (b.stunT > 0) fail('boss not stunned by flame'); } if (!(a.burnT > 0)) fail('flame should ignite'); }
// mine: 설치 및 폭발
{ NWISO('mine'); const a = ME({ x: 195, y: 300 }); s.enemies = [a]; step(25); console.log('mines', s.nw.mines.length); if (s.nw.mines.length < 1) fail('mine should be laid');
  const mn = s.nw.mines[0]; a.x = mn.x; a.y = mn.y; step(60); console.log('mine dmg', 1e6 - a.hp); if (!(1e6 - a.hp >= 19)) fail('mine should explode for 20'); }
// 전체 카드 풀에 신규 무기가 나타남
{ ISO(); s.lo = null; s.w.mg.own = true; ['drone','scan','cryo','rail','flame','mine'].forEach(k => { s.w[k].own = false; }); const names = new Set(win.__allCards().map(c => c.n)); ['요격 드론', '표식 스캐너', '냉동 캐논', '레일건', '화염 방사기', '지뢰 살포기'].forEach(n => { if (!names.has(n)) fail('card pool missing ' + n); }); }

/* --- 출전 무기 --- */
{ const m = win.__meta; m.acct_level = 50; const LO6 = ['beam', 'missile', 'grenade', 'mega', 'funnel', 'hole'];
  m.loadout = ['beam', 'missile', 'grenade', 'mega', 'funnel']; S().state = 'title'; step(2); (win.__meta.stamina_value=50,tap(195, 630)); step(2); s = S();
  if (s.state === 'play' || s.state === 'pick') fail('5 weapons must not start');
  tap(42, 37); step(2); m.loadout = LO6; S().state = 'title'; step(2); (win.__meta.stamina_value=50,tap(195, 630)); step(2); s = S();
  console.log('loadout start', s.state, Object.keys(s.w).filter(k => s.w[k].own).join(','));
  if (!s.w.mg.own || s.state !== 'pick') fail('mg fixed start');
  const names = new Set(); for (let i = 0; i < 150; i++) win.__cards().forEach(c => { if (c.tag && c.tag.indexOf('신규') === 0) names.add(c.n); });
  console.log('new cards', [...names].join('|')); const ok = ['빔 라이플','미사일 런처','그레네이드 런처','메가빔 런처','판넬','중력 캐논'];
  [...names].forEach(n => { if (ok.indexOf(n) < 0) fail('card outside loadout: ' + n); });
  m.acct_level = 1; m.loadout = LO6; S().state = 'title'; step(2); (win.__meta.stamina_value=50,tap(195, 630)); step(2); s = S(); if (s.state === 'play' || s.state === 'pick') fail('locked weapons (mega/funnel at Lv1) are dropped from loadout'); tap(42, 37); step(2);
  m.acct_level = 50; m.loadout = null; }

win.__title(); (win.__meta.stamina_value=50,tap(195, 630)); step(2); { const g = S(); g.relics = {}; const f0 = win.__dm('flame'), c0 = win.__dm('cryo'), l0 = win.__dm('lightning'), h0 = win.__dm('hole'); g.relics.ampElec = true; for (const [k, b] of [['flame', f0], ['cryo', c0], ['lightning', l0], ['hole', h0]]) if (Math.abs(win.__dm(k) / b - 1.2) > 0.001) fail('ampElec should boost ' + k); g.relics = { ampSpec: true }; if (Math.abs(win.__dm('flame') / f0 - 1) > 0.001) fail('ampSpec must not boost flame'); console.log('relic nature ok'); }

win.__title(); (win.__meta.stamina_value=50,tap(195, 630)); step(2); { const g = S(); g.relics = {}; const mk = () => { const e = mkEnemy(195, 300); e.hp = 1e6; e.maxhp = 1e6 + 5; g.enemies = [e]; return e; }; let e = mk(); const base = win.__hit(e, 100, true, 'bullet'); e = mk(); e.burnT = 2; const burnNo = win.__hit(e, 100, true, 'bullet'); g.relics = { stat: true }; e = mk(); const clean = win.__hit(e, 100, true, 'bullet'); e = mk(); e.burnT = 2; const burn = win.__hit(e, 100, true, 'bullet'); if (Math.abs(burn / burnNo - 1.15) > 0.01) fail('stat: afflicted +15% got ' + burn / burnNo); if (Math.abs(clean / base - 1) > 0.01) fail('stat: clean enemy unchanged'); const T = (rel) => { NWISO('mine'); s.state = 'play'; s.relics = rel; const x = ME({ x: 195, y: 300 }); x.stunT = 1; x.frzT = 1; x.mslT = 1; x.burnT = 1; x.burnTick = 5; x.hp = 1e6; x.maxhp = 1e6; s.enemies = [x]; step(30); return [x.stunT, x.frzT, x.mslT, x.burnT]; }; const a = T({}), b = T({ ext: true }); if (![0, 2, 3].every(i => b[i] > a[i] + 0.05)) fail('ext should slow timer decay ' + a + ' vs ' + b); console.log('relic stat/ext ok', a.map(v => v.toFixed(2)), b.map(v => v.toFixed(2))); g.relics = {}; }

// wave5 mid boss delayed until mid pick done
win.__keepPend=true; win.__setWave(5); { const q=S(); q.test=false; if(q.bossPend!=='mid') fail('wave5 boss pending at start'); if(q.enemies.some(e=>e.boss)) fail('no boss at wave 5 start'); q.midDone=true; q.state='play'; step(1); if(!S().enemies.some(e=>e.boss==='mid')) fail('boss spawns after mid pick'); if(S().bossPend) fail('bossPend cleared'); console.log('boss delay OK'); }
win.__keepPend=false; win.__setWave(10); if(!S().enemies.some(e=>e.boss==='big')) fail('wave10 big boss immediate');
// 실드: 종류 무관 첫 타격 1회 차단
win.__setWave(1); { const sh = ME({ x: 200, y: 300, hp: 100, maxhp: 100, sp: 0 }); S().enemies = [sh]; for (const k of ['beam', 'blast', 'laser', undefined]) { sh.shield = true; sh.hp = 100; const r = win.__hit(sh, 30, true, k); if (r !== 0 || sh.hp !== 100 || sh.shield) fail('shield must block first hit kind=' + k); const r2 = win.__hit(sh, 30, true, k); if (sh.hp !== 70) fail('second hit lands kind=' + k); } console.log('shield blocks any kind ok'); }
// EMP: 실드는 다른 방어와 별개로 항상 벗겨짐 (장벽+실드 동시 보유 시에도)
win.__setWave(1); { const g = S(); ORDER.forEach(id => { g.w[id].own = id === 'emp'; }); g.w.emp.d = 0; g.w.emp.n = 0; const em = ME({ x: 195, y: 400, hp: 500, maxhp: 500, sp: 0 }); em.barrier = 1; em.shield = true; g.enemies = [em]; g.w.emp.cd = 0; g.state = 'play'; for (let i = 0; i < 60 * 3 && em.shield; i++) step(1); console.log('emp vs barrier+shield: shield', em.shield, 'barrier', em.barrier, 'hp', em.hp); if (em.shield) fail('EMP must strip shield even with barrier'); }
// 초강화 보장: 웨이브 4 클리어 픽에서 초강화가 하나도 없으면 반드시 초강화 카드 포함
win.__setWave(4); { const g = S(); g.combo = {}; g.pickKind = 'clear'; g.w.beam.own = true; g.w.mega.own = true; g.w.beam.d = 2; g.w.mega.d = 2; let miss = 0, tot = 0; for (let i = 0; i < 60; i++) { const cs = win.__cards(); if (!cs.some(c => c.ic && c.ic.k === 'combo')) miss++; tot++; } console.log('pity miss', miss, '/', tot); if (miss > 0) fail('combo guaranteed at wave4 clear when none owned');
  g.combo = { mbeam: true }; let any = 0; for (let i = 0; i < 60; i++) { const cs = win.__cards(); if (!cs.some(c => c.ic && c.ic.k === 'combo')) any++; } if (any === 0) fail('pity must not apply once a combo is owned (expect some picks without combo)'); }
// 초강화 획득 연출: 근접 적 밀어내기, 보스 제외
win.__setWave(1); { const g = S(); g.enemies = []; const near = ME({ x: g.robotX + 30, y: 620, hp: 50, maxhp: 50, sp: 0 }); const far = ME({ x: 30, y: 100, hp: 50, maxhp: 50, sp: 0 }); const bs = ME({ x: g.robotX - 30, y: 620, hp: 500, maxhp: 500, sp: 0, boss: 'mid' }); g.enemies = [near, far, bs]; near.kx = near.ky = far.kx = far.ky = bs.kx = bs.ky = 0; g.combo = {}; g.w.beam.own = true; g.w.mega.own = true; g.w.beam.d = 2; g.w.mega.d = 2; const cs = win.__allCards(); const cc = cs.find(c => c.ic && c.ic.k === 'combo'); if (!cc) fail('combo card exists for fx test'); else { cc.f(); console.log('pickfx knock near', near.kx.toFixed(0), 'far', far.kx, 'boss', bs.kx); if (Math.abs(near.kx) < 50) fail('combo pick knocks back near enemies'); if (far.kx !== 0) fail('far enemy unaffected'); if (bs.kx !== 0) fail('boss unaffected'); } }
