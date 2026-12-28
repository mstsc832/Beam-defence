# 코드 지도 (MAP.md)
> 용도: index.html의 섹션·함수·변수 줄번호 목차. 자동 생성 파일이므로 직접 수정하지 말고 `python3 tools/mkmap.py index.html` 로 갱신.


이 주석의 용도: 게임 코드 검색을 빠르게 하는 목차(자동 생성, 게임 동작과 무관). 파일 설명은 tools/README.md 참고.
CODE MAP (자동 생성: python3 tools/mkmap.py) · 줄번호=이 파일 기준 · 총 6834줄
검색 팁: grep -n "^function 이름" / 섹션 이동은 아래 [L시작] 사용. 수정 후 반드시 mkmap 재실행.
[L1] (top)
  fn: bldPoint:98 saveSettings:103 wakeAcquire:107 wakeRelease:116 resize:124 rnd:137 clamp:138
  var: W:97 cv:99 shakeOn:100 SRC:101 SET_KEY:102 wakeOn:105
[L140] sound
  fn: initAudio:142 tone:148 noise:162 lpNoise:173 nz:184 boomMissile:197 boomLock:206 boom:213 railCharge:219 railFire:223 whoosh:230 rumble:231
  var: ac:141
[L235] data
  fn: comboAvail:335 wUps:340 chainZap:341 spPenMul:364 wUnl:386 stOpen:387 stHeatMax:388 wMul:389 wGold:390 wShard:391 shcSet:393 wShAvail:394 wShPay:395 stComShard:396 stBonus:397 stShard:398
  var: ORDER:236 W1_A:237 WDEF:238 TYPES:258 MAXD:263 SP:264 RELICS:285 WTYPE:308 WTYPE_N:309 RELFAM:310 RELNEED:311 RELREP:312 MAXRELIC:313 HEAT_TXT:314 COMBO:315 COMBO_MINUP:339 ULT_CHARGE:351 ULT:352 ULTORDER:357 ULT_TICKS:359 ultSel:360 UBX:361 DMG_STEP:362 PEN_T:363 S:370 NET:371 SND:372 NET_SRV:373 NET_HZ:374 RK:375 SKILLS:376 MAXW:383 NSTG:384 WUNL:385 SHC_USE:392 FIRST_GOLD:399
[L400] 분석 이벤트: 로컬 링버퍼 + (앱) Firebase 브리지
  fn: trL:404 langSet:412 faPlugin:415 consSetPlugin:416 trackBoot:417 trackProps:418 track:419 trackUserProps:431 chKitCost:435 chPct:436 chDesc:437 chf:438
  var: LANG_KEY:401 _enRe:403 AN_KEY:413 meta:432 CHARS:433 CH_MAXLV:434 metaSave:439
[L440] 피로도 / 계정 레벨 (설정값은 STAM에 모아둠)
  fn: stamMax:442 xpNeed:443 stamEv:444 stamTake:445 stamSync:446 stamNext:457 stamGainXp:458 devTap:467 stamStart:469 adToday:481 adLeft:482 stamAd:484 loadoutList:498 loadMeta:504 saveMeta:543 metaCost:547 heatHp:548 heatSp:549 heatCnt:550 runRamp:551 lateHp:553 runHp:554 runSp:555 runCnt:556 stgDm:557 baseMaxOf:558 mD:559 mC:560 dm:561 relMul:562 cm:570 plOf:573 mpInit:574 plRun:580 nearRobotX:594 setTarget:595 makeState:596 tmSh:615 tmMs:616 tmHt:617 tmInc:618 startWave:619 bvPick:667 addMinions:668 bossBV:681 newGame:702
  var: STAM:441 DEVUI:466 playMode:468 AD_DAILY:480 LO_N:497 MP_HP:552 DRAW_PL:572 WAVE_GAP:613 WAVE_SHIFT:614 MUT:647 MUT_P:654 BV:655 testWave:701
[L727] positions
  fn: mpos:728 nearest:748
[L759] effects
  fn: burst:760 addDebris:766 drawDebris:772 plasImpact:783 addImpact:789 addExplosion:796 fxBlast:803 addTrauma:810 addFreeze:811 addBeam:812 floatText:816 coatAng:817 coatArc:818 drawCoatFx:823 coatFx:864 barrierFx:878 shieldFx:884 slashFx:891 lzFx:897 hit:900
  var: SHOCK_T:899
[L956] ray helper
  fn: rayHits:957
[L971] weapons
  fn: mgHitFx:972 clusFx:981 mgRicochet:992 updMG:1001 microBoom:1029 updBullets:1042 fireBeamShot:1125 updBeam:1138 updBolts:1156 updGrenade:1194 updMissile:1230
  var: DRONE_MG:1000
[L1249] 재밍: 미사일 계통 탄을 옆으로 튕겨냄
  fn: jamReady:1251 jamDeflect:1252 explodeMissile:1264 explodeMissile0:1265 updMissiles:1292
  var: JAM_CD:1250 MIS_R:1263
[L1328] 멀티 록온 미사일
  fn: lkN:1347 lkDmg:1348 lkLive:1349 lkState:1350 lkRetarget:1351 lkFire:1356 lkZone:1371 lkHit:1377 lkHit0:1378 updLockon:1410 drawLockon:1477 beamStopFx:1513 updMega:1521 genZap:1584 zapFan:1599 zapR:1600 inZapSector:1601 segDist:1606 updLightning:1611 funSlot:1666 funMulti:1680 funWeak:1681 funAmmo:1682 funShots:1683 updFunnels:1685
  var: HEAT_PER:1329 GEN:1330 NEWSP:1332 NF_STEP:1345 LK_CD:1346 BEAM_SPL_R:1512 ZAP_STUN:1610 FUN_MULTI_PEN:1679 FUN_TRIG_Y:1684
[L1757] EMP pulse
  fn: empRange:1759 empStrip:1760 empTick:1773 updEmp:1789 drawEmps:1847
  var: EMP_DMG:1758
[L1866] vibration ball
  fn: vibMode:1869 vibR:1870 vibTick:1871 vibDmg:1872 vibShape:1873 vibPulse:1879 lzMode:1889 lzCap:1890 lzDps:1891 lzKeep:1892 lzDrop:1893 sfxAdd:1896 fodRoll:1897 updTides:1941 updMets:1960 lzTick:1984 updLase:2011 vibSlowAmt:2039 vibSlow:2040 updVib:2045 drawVibBall:2088 drawVib:2109 clusterTarget:2115 holeImp:2131 holeSpawn:2133 updHole:2139 updOrbsWells:2154
  var: VIB_SPD:1867 VIB_MAXLV:1868 LZ_TICK:1888 FOD:1894 TIDE_DUR:1895 HOLE_SHR:2132
[L2241] ultimate
  fn: ultDmg:2242 fireUlt:2243 ultHit:2262 updUlt:2268
  var: ULT_ON:2261
[L2368] enemies / waves
  fn: makeEnemy:2376 spawnBoss:2382 gradeForRuns:2415 pickKinds:2416 subsetKinds:2429 spawnEnemy:2439
  var: ENEMY_SPEED:2369 HOLE_GROW:2370 BAR:2371 BOSS:2372 ENEMY_SCALE:2401 KINDS:2402
[L2467] enemy attacks
  fn: robotHit:2468 damageBase:2469 fireGun:2487 updEBullets:2496 startEBeam:2505 updEBeams:2511 alliesOf:2533 supportFx:2536 sk0:2541 supportAI:2542 breachFx:2577 meleeAI:2596 enemyAI:2618 metaTot:2632 spOpen:2633 spHint:2634 ftCombo:2639 ftTrees:2640 ftTagIt:2643 ftInject:2644 ftAfterPick:2672 ftTick:2679 buildCards:2693 mgShare:2786 mpKeys:2790 mpBld:2791 mpBegin:2800 mpMirror:2809 mpChoose:2813 mpPickTick:2834 buildRelicCards:2843
  var: HASTE_R:2540 MINION:2594 MELEE:2595 BUILD_ID:2629 MEGA_MAXM:2630 SPLV:2631 FT_TREES:2638 MG_VOL:2785
[L2852] 신규 무기 6종 (초안 수치)
  fn: nwClear:2854 XT:2855 afflicted:2856 scanBonus:2857 nwAng:2858 nwDeath:2859 dgBeams:2878 dgHitFx:2896 domeUpdate:2902 updDrone:2921 scanDebuff:2978 scanSweep:2986 updScan:2994 cryoBurst:3020 microCryo:3050 updCryo:3061 railTarget:3087 railBolt:3093 railBoltHit:3130 updRail:3150 flameGren:3190 updFlame:3197 mineBoom:3242 updMine:3258 debuffTick:3289 updNW:3292 cfx:3305 jag:3306 polyl:3307 polyStar:3308 updCmb:3309 drawCmb:3314 drawNW:3436 updateGame:3567 comboPickFx:3693 drawFlameBorder:3706 tmRecord:3723 tmLoad:3741 endGame:3742 updateFx:3775
  var: NW_CD:2853 DGB:2877 DOME:2901 RLIT_DELAY:3092
[L3821] draw
  fn: poly:3822 line:3830 rectSt:3836 circ:3840 wrapKo:3845 txt:3867
  var: EN_DICT:3860
[L3875] icon library (unit space, neon line-art)
  fn: icOpen:3876 icL:3877 icC:3878 icA:3879 icS:3880 icBolt:3881 icStar:3882 icArrow:3883 icEn:3884 icM:3891 icSpark:3892 icTr:3893 icMis:3894 drawWIcon:3902 drawGlyph:4000 icPlate:4062 icPips:4067 wSpec:4103 codexTotal:4108 drawStar:4109 drawStars:4115 codexChip:4116 codexChipL:4124
  var: FAMN:4076 CODEX:4077 WSPEC:4098 CODEX_AX:4107 codexSel:4132
[L4133] 적 도감
  fn: codexTabs:4161 polyIcon:4168 drawCodexE:4173 spGlyph:4214 spMax:4222 comboHints:4228 roleBadge:4233 cardSub:4234 cardEffect:4248 drawOwnedPanel:4255 terseOf:4306 cardDesc:4308 relAff:4323 drawRelAff:4330 drawCardIcon:4337 bwPos:4385 bwSync:4386 drawCoatDome:4401 addDome:4408 drawDomes:4412 drawCoatArc:4419 domeShatter:4441 drawBuilding:4449 drawBaseBar:4484 hexRGB:4493 lighten:4494 glowSpr:4499 glowAt:4506 assetImg:4516 assetSpr:4526 baseSpr:4536 glyphSpr:4545 bgBuild:4560 drawBg:4587 cst:4593 drawChassis:4594 ownD:4628 drawRobotBody:4629 drawZapPath:4700 drawRobot:4733 drawFunnel:4739 drawEnemy:4750 drawMets:4824 drawSfxWorld:4843 drawSfxScreen:4916 drawLase:4940 drawWells:4973 drawFxAdd:4997 drawWorld:5190 btn:5256
  var: codexETab:4134 ENEMY_DEX:4135 BOSS_DEX:4148 ABIL_DEX:4152 COMBO_MAIN:4213 ROLE_COL:4232 CARD_BRIEF:4303 TERSE_SUB:4305 WEAP_BRIEF:4307 DOMES:4407 NEON:4491 GLOW_C:4492 LETTER:4507 GLY_C:4508 ASSET_ON:4512 BASE_SC:4535 BG_CV:4559 BEAMSTYLE:4816
[L5262] 플레이 기록(텔레메트리)
  fn: tmAgg:5264 drawTm2:5276 drawTm:5287 tmCopy:5324 consOpen:5332 consApply:5333 consWrap:5336 drawCons:5338 consClick:5359 tutOpen:5375 tutClose:5376 drawTut:5377 drawPause:5410 drawHud:5428 drawUltBtn:5456 bkCode:5482 bkOpen:5483 lobbyNote:5503 loPmsg:5504 loSet:5505 loSame:5506 loCombos:5507 drawLoIcons:5508 drawLoRowBox:5512 drawLoBtn:5513 drawLoNames:5514 loRecipeLines:5515 loComboLine:5528 drawPresets:5529 presetsClick:5575 drawPager:5599 pagerHit:5603 loadoutClick:5604 lobbyBack:5619 lobbyBtn:5620 tmKey:5622 tmCard:5623 pickSync:5624 drawOverlay:5625 leafPath:5944 drawDpsGraph:5949
  var: tmArm:5263 consView:5331 TUT_KEY:5368 TUT_PAGES:5369 LROWS:5472 LR:5473 LO_PRESETS:5474 loPopR:5481 CARD_Y:5621
[L5990] b264: 인트로 + 버튼 연출
  fn: nowS:5994 eo:5995 ixSeed:5996 ixShuffle:6009 ixPoly:6014 ixGlowText:6015 drawIntro:6024 btnFx:6135 drawBtnFx:6144 ctaFx:6160 drawTrans:6170 lobbyMin:6182 lobbyUnl1:6183 mpTutSeen:6185 sortieLay:6186 lobbyDemo:6202 lobbyHubDraw:6247 render:6279 drawMpPickInfo:6300
  var: FXOK:5991 INTRO:5992 BTNREC:5993 IX_EN:5997 SORT_LV:6184 DEMO:6201
[L6321] input
  fn: toLocal:6322 inRect:6326 pidOf:6328 pickTap:6330 pdMain:6370 uiRelease:6490
  var: uiPid:6327 PK:6329
[L6507] online (호스트 권위 · 스냅샷 동기화)
  fn: netRep:6509 netSend:6515 netClose:6516 netPeerLost:6522 netOpened:6526 netUnwrap:6531 netRoomOpen:6532 netMkTr:6542 netHostRoom:6545 netJoinRoom:6566 netHasRoom:6583 netHost:6584 netJoin:6585 netLoadPeer:6586 netPeerOpts:6594 netWrapPeer:6595 netHostPeer:6598 netJoinPeer:6623 netWatch:6641 netSendR:6655 netStartUI:6660 netRecv:6664 netSnd:6677 netHostTick:6682 netApply:6690 netCap:6703 netInterp:6711 netExtrap:6725 netGuestFrame:6733 netUIClick:6746 drawNetUI:6767 drawNetLost:6801
  var: NET_SKIP:6508 NET_ARR:6702
[L6806] loop
  fn: frame:6808
  var: SPEEDS:6807

