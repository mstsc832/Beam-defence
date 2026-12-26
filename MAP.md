# 코드 지도 (MAP.md)
> 용도: index.html의 섹션·함수·변수 줄번호 목차. 자동 생성 파일이므로 직접 수정하지 말고 `python3 tools/mkmap.py index.html` 로 갱신.


이 주석의 용도: 게임 코드 검색을 빠르게 하는 목차(자동 생성, 게임 동작과 무관). 파일 설명은 tools/README.md 참고.
CODE MAP (자동 생성: python3 tools/mkmap.py) · 줄번호=이 파일 기준 · 총 6681줄
검색 팁: grep -n "^function 이름" / 섹션 이동은 아래 [L시작] 사용. 수정 후 반드시 mkmap 재실행.
[L1] (top)
  fn: bldPoint:97 saveSettings:102 wakeAcquire:106 wakeRelease:115 resize:123 rnd:136 clamp:137
  var: W:96 cv:98 shakeOn:99 SRC:100 SET_KEY:101 wakeOn:104
[L139] sound
  fn: initAudio:141 tone:147 noise:161 lpNoise:172 nz:183 boomMissile:196 boomLock:205 boom:212 railCharge:218 railFire:222 whoosh:229 rumble:230
  var: ac:140
[L234] data
  fn: comboAvail:334 wUps:339 chainZap:340 spPenMul:363 wUnl:386 stOpen:387 stHeatMax:388 wMul:389 wGold:390 wShard:391 shcSet:393 wShAvail:394 wShPay:395 stComShard:396 stBonus:397 stShard:398
  var: ORDER:235 W1_A:236 WDEF:237 TYPES:257 MAXD:262 SP:263 RELICS:284 WTYPE:307 WTYPE_N:308 RELFAM:309 RELNEED:310 RELREP:311 MAXRELIC:312 HEAT_TXT:313 COMBO:314 COMBO_MINUP:338 ULT_CHARGE:350 ULT:351 ULTORDER:356 ULT_TICKS:358 ultSel:359 UBX:360 DMG_STEP:361 PEN_T:362 SPPEN:368 S:370 NET:371 SND:372 NET_SRV:373 NET_HZ:374 RK:375 SKILLS:376 MAXW:383 NSTG:384 WUNL:385 SHC_USE:392 FIRST_GOLD:399
[L400] 분석 이벤트: 로컬 링버퍼 + (앱) Firebase 브리지
  fn: trL:404 langSet:412 faPlugin:415 consSetPlugin:416 trackBoot:417 trackProps:418 track:419 trackUserProps:431 chKitCost:435 chPct:436 chDesc:437 chf:438
  var: LANG_KEY:401 _enRe:403 AN_KEY:413 meta:432 CHARS:433 CH_MAXLV:434 metaSave:439
[L440] 피로도 / 계정 레벨 (설정값은 STAM에 모아둠)
  fn: stamMax:442 xpNeed:443 stamEv:444 stamTake:445 stamSync:446 stamNext:457 stamGainXp:458 devTap:467 stamStart:469 adToday:481 adLeft:482 stamAd:484 loadoutList:498 loadMeta:504 saveMeta:542 metaCost:546 heatHp:547 heatSp:548 heatCnt:549 runRamp:550 lateHp:552 runHp:553 runSp:554 runCnt:555 stgDm:556 baseMaxOf:557 mD:558 mC:559 dm:560 relMul:561 cm:569 plOf:572 mpInit:573 plRun:579 nearRobotX:593 setTarget:594 makeState:595 tmSh:614 tmMs:615 tmHt:616 tmInc:617 startWave:618 bvPick:666 addMinions:667 bossBV:680 newGame:701
  var: STAM:441 DEVUI:466 playMode:468 AD_DAILY:480 LO_N:497 MP_HP:551 DRAW_PL:571 WAVE_GAP:612 WAVE_SHIFT:613 MUT:646 MUT_P:653 BV:654 testWave:700
[L725] positions
  fn: mpos:726 nearest:746
[L757] effects
  fn: burst:758 addDebris:764 drawDebris:770 addImpact:780 addExplosion:787 fxBlast:794 addTrauma:801 addFreeze:802 addBeam:803 floatText:807 coatAng:808 coatArc:809 drawCoatFx:814 coatFx:855 barrierFx:869 shieldFx:875 slashFx:882 lzFx:888 hit:889
[L943] ray helper
  fn: rayHits:944
[L958] weapons
  fn: mgHitFx:959 clusFx:968 mgRicochet:979 updMG:988 microBoom:1016 updBullets:1029 fireBeamShot:1112 updBeam:1125 updBolts:1143 updGrenade:1181 updMissile:1217
  var: DRONE_MG:987
[L1236] 재밍: 미사일 계통 탄을 옆으로 튕겨냄
  fn: jamReady:1238 jamDeflect:1239 explodeMissile:1251 explodeMissile0:1252 updMissiles:1279
  var: JAM_CD:1237 MIS_R:1250
[L1315] 멀티 록온 미사일
  fn: lkN:1334 lkDmg:1335 lkLive:1336 lkState:1337 lkRetarget:1338 lkFire:1343 lkZone:1358 lkHit:1364 lkHit0:1365 updLockon:1397 drawLockon:1464 beamStopFx:1500 updMega:1508 genZap:1571 zapFan:1586 inZapSector:1587 segDist:1592 updLightning:1597 funSlot:1652 funMulti:1666 funWeak:1667 funAmmo:1668 funShots:1669 updFunnels:1671
  var: HEAT_PER:1316 GEN:1317 NEWSP:1319 NF_STEP:1332 LK_CD:1333 BEAM_SPL_R:1499 ZAP_STUN:1596 FUN_MULTI_PEN:1665 FUN_TRIG_Y:1670
[L1743] EMP pulse
  fn: empRange:1745 empStrip:1746 empTick:1759 updEmp:1775 drawEmps:1833
  var: EMP_DMG:1744
[L1852] vibration ball
  fn: vibMode:1855 vibR:1856 vibTick:1857 vibDmg:1858 vibShape:1859 vibPulse:1865 lzMode:1875 lzCap:1876 lzDps:1877 lzKeep:1878 lzDrop:1879 sfxAdd:1882 fodRoll:1883 updTides:1927 updMets:1946 lzTick:1970 updLase:1997 vibSlowAmt:2025 vibSlow:2026 updVib:2031 drawVibBall:2074 drawVib:2095 clusterTarget:2101 holeImp:2117 holeSpawn:2119 updHole:2125 updOrbsWells:2140
  var: VIB_SPD:1853 VIB_MAXLV:1854 LZ_TICK:1874 FOD:1880 TIDE_DUR:1881 HOLE_SHR:2118
[L2227] ultimate
  fn: ultDmg:2228 fireUlt:2229 ultHit:2248 updUlt:2254
  var: ULT_ON:2247
[L2354] enemies / waves
  fn: makeEnemy:2362 spawnBoss:2368 gradeForRuns:2401 pickKinds:2402 subsetKinds:2415 spawnEnemy:2425
  var: ENEMY_SPEED:2355 HOLE_GROW:2356 BAR:2357 BOSS:2358 ENEMY_SCALE:2387 KINDS:2388
[L2453] enemy attacks
  fn: robotHit:2454 damageBase:2455 fireGun:2473 updEBullets:2482 startEBeam:2491 updEBeams:2497 alliesOf:2519 supportFx:2522 sk0:2527 supportAI:2528 meleeAI:2564 enemyAI:2586 metaTot:2600 spOpen:2601 spHint:2602 buildCards:2603 mgShare:2694 mpKeys:2698 mpBld:2699 mpBegin:2708 mpMirror:2717 mpChoose:2721 mpPickTick:2742 buildRelicCards:2751
  var: HASTE_R:2526 MINION:2562 MELEE:2563 BUILD_ID:2597 MEGA_MAXM:2598 SPLV:2599 MG_VOL:2693
[L2760] 신규 무기 6종 (초안 수치)
  fn: nwClear:2762 XT:2763 afflicted:2764 scanBonus:2765 nwAng:2766 nwDeath:2767 dgBeams:2786 dgHitFx:2804 domeUpdate:2810 updDrone:2829 scanDebuff:2886 scanSweep:2894 updScan:2902 cryoBurst:2928 microCryo:2958 updCryo:2969 railTarget:2995 railBolt:3001 railBoltHit:3038 updRail:3058 flameGren:3098 updFlame:3105 mineBoom:3150 updMine:3166 debuffTick:3197 updNW:3200 cfx:3213 jag:3214 polyl:3215 polyStar:3216 updCmb:3217 drawCmb:3222 drawNW:3344 updateGame:3475 comboPickFx:3599 drawFlameBorder:3612 tmRecord:3629 tmLoad:3647 endGame:3648 updateFx:3679
  var: NW_CD:2761 DGB:2785 DOME:2809 RLIT_DELAY:3000
[L3725] draw
  fn: poly:3726 line:3734 rectSt:3740 circ:3744 wrapKo:3749 txt:3771
  var: EN_DICT:3764
[L3779] icon library (unit space, neon line-art)
  fn: icOpen:3780 icL:3781 icC:3782 icA:3783 icS:3784 icBolt:3785 icStar:3786 icArrow:3787 icEn:3788 icM:3795 icSpark:3796 icTr:3797 icMis:3798 drawWIcon:3806 drawGlyph:3904 icPlate:3966 icPips:3971 wSpec:4007 codexTotal:4012 drawStar:4013 drawStars:4019 codexChip:4020 codexChipL:4028
  var: FAMN:3980 CODEX:3981 WSPEC:4002 CODEX_AX:4011 codexSel:4036
[L4037] 적 도감
  fn: codexTabs:4065 polyIcon:4072 drawCodexE:4077 spGlyph:4118 spMax:4126 comboHints:4132 roleBadge:4137 cardSub:4138 cardEffect:4152 drawOwnedPanel:4159 terseOf:4210 cardDesc:4212 relAff:4227 drawRelAff:4234 drawCardIcon:4241 bwPos:4289 bwSync:4290 drawCoatDome:4305 addDome:4312 drawDomes:4316 drawCoatArc:4323 domeShatter:4345 drawBuilding:4353 drawBaseBar:4388 hexRGB:4397 lighten:4398 glowSpr:4403 glowAt:4410 assetImg:4420 assetSpr:4430 baseSpr:4440 glyphSpr:4449 bgBuild:4464 drawBg:4491 cst:4497 drawChassis:4498 ownD:4532 drawRobotBody:4533 drawZapPath:4604 drawRobot:4637 drawFunnel:4643 drawEnemy:4654 drawMets:4728 drawSfxWorld:4747 drawSfxScreen:4820 drawLase:4839 drawWells:4872 drawFxAdd:4896 drawWorld:5089 btn:5155
  var: codexETab:4038 ENEMY_DEX:4039 BOSS_DEX:4052 ABIL_DEX:4056 COMBO_MAIN:4117 ROLE_COL:4136 CARD_BRIEF:4207 TERSE_SUB:4209 WEAP_BRIEF:4211 DOMES:4311 NEON:4395 GLOW_C:4396 LETTER:4411 GLY_C:4412 ASSET_ON:4416 BASE_SC:4439 BG_CV:4463 BEAMSTYLE:4720
[L5161] 플레이 기록(텔레메트리)
  fn: tmAgg:5163 drawTm2:5175 drawTm:5186 tmCopy:5223 consOpen:5231 consApply:5232 consWrap:5235 drawCons:5237 consClick:5258 tutOpen:5274 tutClose:5275 drawTut:5276 drawPause:5309 drawHud:5327 drawUltBtn:5353 bkCode:5379 bkOpen:5380 lobbyNote:5400 loPmsg:5401 loSet:5402 loSame:5403 loCombos:5404 drawLoIcons:5405 drawLoRowBox:5409 drawLoBtn:5410 drawLoNames:5411 loRecipeLines:5412 loComboLine:5425 drawPresets:5426 presetsClick:5472 drawPager:5496 pagerHit:5500 loadoutClick:5501 lobbyBack:5516 lobbyBtn:5517 tmKey:5519 tmCard:5520 pickSync:5521 drawOverlay:5522 leafPath:5839 drawDpsGraph:5844
  var: tmArm:5162 consView:5230 TUT_KEY:5267 TUT_PAGES:5268 LROWS:5369 LR:5370 LO_PRESETS:5371 loPopR:5378 CARD_Y:5518
[L5885] b264: 인트로 + 버튼 연출
  fn: nowS:5889 eo:5890 ixSeed:5891 ixShuffle:5904 ixPoly:5909 ixGlowText:5910 drawIntro:5919 btnFx:6030 drawBtnFx:6039 ctaFx:6055 drawTrans:6065 lobbyMin:6077 lobbyUnl1:6078 mpTutSeen:6080 sortieLay:6081 lobbyHubDraw:6095 render:6126 drawMpPickInfo:6147
  var: FXOK:5886 INTRO:5887 BTNREC:5888 IX_EN:5892 SORT_LV:6079
[L6168] input
  fn: toLocal:6169 inRect:6173 pidOf:6175 pickTap:6177 pdMain:6217 uiRelease:6337
  var: uiPid:6174 PK:6176
[L6354] online (호스트 권위 · 스냅샷 동기화)
  fn: netRep:6356 netSend:6362 netClose:6363 netPeerLost:6369 netOpened:6373 netUnwrap:6378 netRoomOpen:6379 netMkTr:6389 netHostRoom:6392 netJoinRoom:6413 netHasRoom:6430 netHost:6431 netJoin:6432 netLoadPeer:6433 netPeerOpts:6441 netWrapPeer:6442 netHostPeer:6445 netJoinPeer:6470 netWatch:6488 netSendR:6502 netStartUI:6507 netRecv:6511 netSnd:6524 netHostTick:6529 netApply:6537 netCap:6550 netInterp:6558 netExtrap:6572 netGuestFrame:6580 netUIClick:6593 drawNetUI:6614 drawNetLost:6648
  var: NET_SKIP:6355 NET_ARR:6549
[L6653] loop
  fn: frame:6655
  var: SPEEDS:6654

