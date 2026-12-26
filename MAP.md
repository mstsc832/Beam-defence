# 코드 지도 (MAP.md)
> 용도: index.html의 섹션·함수·변수 줄번호 목차. 자동 생성 파일이므로 직접 수정하지 말고 `python3 tools/mkmap.py index.html` 로 갱신.


이 주석의 용도: 게임 코드 검색을 빠르게 하는 목차(자동 생성, 게임 동작과 무관). 파일 설명은 tools/README.md 참고.
CODE MAP (자동 생성: python3 tools/mkmap.py) · 줄번호=이 파일 기준 · 총 6583줄
검색 팁: grep -n "^function 이름" / 섹션 이동은 아래 [L시작] 사용. 수정 후 반드시 mkmap 재실행.
[L1] (top)
  fn: bldPoint:97 saveSettings:102 wakeAcquire:106 wakeRelease:115 resize:123 rnd:136 clamp:137
  var: W:96 cv:98 shakeOn:99 SRC:100 SET_KEY:101 wakeOn:104
[L139] sound
  fn: initAudio:141 tone:147 noise:161 lpNoise:172 nz:183 boomMissile:196 boomLock:205 boom:212 railCharge:218 railFire:222 whoosh:229 rumble:230
  var: ac:140
[L234] data
  fn: comboAvail:334 wUps:339 chainZap:340 spPenMul:361 wUnl:384 stOpen:385 stHeatMax:386 wMul:387 wGold:388 wShard:389 shcSet:391 wShAvail:392 wShPay:393 stComShard:394 stBonus:395 stShard:396
  var: ORDER:235 W1_A:236 WDEF:237 TYPES:257 MAXD:262 SP:263 RELICS:284 WTYPE:307 WTYPE_N:308 RELFAM:309 RELNEED:310 RELREP:311 MAXRELIC:312 HEAT_TXT:313 COMBO:314 COMBO_MINUP:338 ULT_CHARGE:350 ULT:351 ULTORDER:356 ultSel:357 UBX:358 DMG_STEP:359 PEN_T:360 SPPEN:366 S:368 NET:369 SND:370 NET_SRV:371 NET_HZ:372 RK:373 SKILLS:374 MAXW:381 NSTG:382 WUNL:383 SHC_USE:390 FIRST_GOLD:397
[L398] 분석 이벤트: 로컬 링버퍼 + (앱) Firebase 브리지
  fn: trL:402 langSet:410 faPlugin:413 consSetPlugin:414 trackBoot:415 trackProps:416 track:417 trackUserProps:429 chKitCost:433 chPct:434 chDesc:435 chf:436
  var: LANG_KEY:399 _enRe:401 AN_KEY:411 meta:430 CHARS:431 CH_MAXLV:432 metaSave:437
[L438] 피로도 / 계정 레벨 (설정값은 STAM에 모아둠)
  fn: stamMax:440 xpNeed:441 stamEv:442 stamTake:443 stamSync:444 stamNext:455 stamGainXp:456 devTap:465 stamStart:467 adToday:479 adLeft:480 stamAd:482 loadoutList:496 loadMeta:502 saveMeta:540 metaCost:544 heatHp:545 heatSp:546 heatCnt:547 runRamp:548 lateHp:550 runHp:551 runSp:552 runCnt:553 stgDm:554 baseMaxOf:555 mD:556 mC:557 dm:558 relMul:559 cm:567 plOf:570 mpInit:571 plRun:577 nearRobotX:591 setTarget:592 makeState:593 tmSh:612 tmMs:613 tmHt:614 tmInc:615 startWave:616 bvPick:664 addMinions:665 bossBV:678 newGame:699
  var: STAM:439 DEVUI:464 playMode:466 AD_DAILY:478 LO_N:495 MP_HP:549 DRAW_PL:569 WAVE_GAP:610 WAVE_SHIFT:611 MUT:644 MUT_P:651 BV:652 testWave:698
[L723] positions
  fn: mpos:724 nearest:744
[L755] effects
  fn: burst:756 addDebris:762 drawDebris:768 addImpact:778 addExplosion:785 fxBlast:792 addTrauma:799 addFreeze:800 addBeam:801 floatText:805 coatAng:806 coatArc:807 drawCoatFx:812 coatFx:853 barrierFx:865 shieldFx:870 slashFx:877 lzFx:883 hit:884
[L938] ray helper
  fn: rayHits:939
[L953] weapons
  fn: mgHitFx:954 clusFx:963 mgRicochet:974 updMG:983 microBoom:1011 updBullets:1024 fireBeamShot:1107 updBeam:1120 updBolts:1138 updGrenade:1176 updMissile:1212
  var: DRONE_MG:982
[L1231] 재밍: 미사일 계통 탄을 옆으로 튕겨냄
  fn: jamReady:1233 jamDeflect:1234 explodeMissile:1246 explodeMissile0:1247 updMissiles:1274
  var: JAM_CD:1232 MIS_R:1245
[L1310] 멀티 록온 미사일
  fn: lkN:1329 lkDmg:1330 lkLive:1331 lkState:1332 lkRetarget:1333 lkFire:1338 lkZone:1353 lkHit:1359 lkHit0:1360 updLockon:1392 drawLockon:1459 beamStopFx:1495 updMega:1503 genZap:1566 zapFan:1581 inZapSector:1582 segDist:1587 updLightning:1592 funSlot:1647 funMulti:1661 funWeak:1662 funAmmo:1663 funShots:1664 updFunnels:1666
  var: HEAT_PER:1311 GEN:1312 NEWSP:1314 NF_STEP:1327 LK_CD:1328 BEAM_SPL_R:1494 ZAP_STUN:1591 FUN_MULTI_PEN:1660 FUN_TRIG_Y:1665
[L1738] EMP pulse
  fn: empRange:1740 empStrip:1741 empTick:1754 updEmp:1770 drawEmps:1828
  var: EMP_DMG:1739
[L1847] vibration ball
  fn: vibMode:1850 vibR:1851 vibTick:1852 vibDmg:1853 vibShape:1854 vibPulse:1860 lzMode:1870 lzCap:1871 lzDps:1872 lzKeep:1873 lzDrop:1874 sfxAdd:1877 fodRoll:1878 updTides:1922 updMets:1941 lzTick:1965 updLase:1992 vibSlowAmt:2020 vibSlow:2021 updVib:2026 drawVibBall:2069 drawVib:2090 clusterTarget:2096 holeImp:2112 holeSpawn:2114 updHole:2120 updOrbsWells:2135
  var: VIB_SPD:1848 VIB_MAXLV:1849 LZ_TICK:1869 FOD:1875 TIDE_DUR:1876 HOLE_SHR:2113
[L2222] ultimate
  fn: ultDmg:2223 fireUlt:2224 ultHit:2243 updUlt:2248
  var: ULT_ON:2242
[L2335] enemies / waves
  fn: makeEnemy:2343 spawnBoss:2349 gradeForRuns:2382 pickKinds:2383 subsetKinds:2396 spawnEnemy:2406
  var: ENEMY_SPEED:2336 HOLE_GROW:2337 BAR:2338 BOSS:2339 ENEMY_SCALE:2368 KINDS:2369
[L2434] enemy attacks
  fn: robotHit:2435 damageBase:2436 fireGun:2454 updEBullets:2463 startEBeam:2472 updEBeams:2478 alliesOf:2500 supportFx:2503 sk0:2508 supportAI:2509 meleeAI:2545 enemyAI:2567 metaTot:2581 spOpen:2582 spHint:2583 buildCards:2584 mgShare:2675 mpKeys:2679 mpBld:2680 mpBegin:2689 mpMirror:2698 mpChoose:2702 mpPickTick:2723 buildRelicCards:2732
  var: HASTE_R:2507 MINION:2543 MELEE:2544 BUILD_ID:2578 MEGA_MAXM:2579 SPLV:2580 MG_VOL:2674
[L2741] 신규 무기 6종 (초안 수치)
  fn: nwClear:2743 XT:2744 afflicted:2745 scanBonus:2746 nwAng:2747 nwDeath:2748 dgBeams:2767 dgHitFx:2785 domeUpdate:2791 updDrone:2810 scanDebuff:2867 scanSweep:2875 updScan:2883 cryoBurst:2909 microCryo:2939 updCryo:2950 railTarget:2976 railBolt:2982 railBoltHit:3019 updRail:3039 flameGren:3079 updFlame:3086 mineBoom:3131 updMine:3147 debuffTick:3178 updNW:3181 cfx:3194 jag:3195 polyl:3196 polyStar:3197 updCmb:3198 drawCmb:3203 drawNW:3325 updateGame:3456 comboPickFx:3580 drawFlameBorder:3593 tmRecord:3610 tmLoad:3628 endGame:3629 updateFx:3660
  var: NW_CD:2742 DGB:2766 DOME:2790 RLIT_DELAY:2981
[L3706] draw
  fn: poly:3707 line:3715 rectSt:3721 circ:3725 wrapKo:3730 txt:3752
  var: EN_DICT:3745
[L3760] icon library (unit space, neon line-art)
  fn: icOpen:3761 icL:3762 icC:3763 icA:3764 icS:3765 icBolt:3766 icStar:3767 icArrow:3768 icEn:3769 icM:3776 icSpark:3777 icTr:3778 icMis:3779 drawWIcon:3787 drawGlyph:3885 icPlate:3947 icPips:3952 wSpec:3988 codexTotal:3993 drawStar:3994 drawStars:4000 codexChip:4001 codexChipL:4009
  var: FAMN:3961 CODEX:3962 WSPEC:3983 CODEX_AX:3992 codexSel:4017
[L4018] 적 도감
  fn: codexTabs:4046 polyIcon:4053 drawCodexE:4058 spGlyph:4099 spMax:4107 comboHints:4113 roleBadge:4118 cardSub:4119 cardEffect:4133 drawOwnedPanel:4140 terseOf:4191 cardDesc:4193 relAff:4208 drawRelAff:4215 drawCardIcon:4222 bwPos:4270 bwSync:4271 drawBuilding:4285 drawBaseBar:4310 hexRGB:4319 lighten:4320 glowSpr:4325 glowAt:4332 assetImg:4340 assetSpr:4350 glyphSpr:4359 bgBuild:4374 drawBg:4401 cst:4407 drawChassis:4408 ownD:4442 drawRobotBody:4443 drawZapPath:4514 drawRobot:4547 drawFunnel:4553 drawEnemy:4564 drawMets:4638 drawSfxWorld:4657 drawSfxScreen:4730 drawLase:4749 drawWells:4782 drawFxAdd:4806 drawWorld:4994 btn:5060
  var: codexETab:4019 ENEMY_DEX:4020 BOSS_DEX:4033 ABIL_DEX:4037 COMBO_MAIN:4098 ROLE_COL:4117 CARD_BRIEF:4188 TERSE_SUB:4190 WEAP_BRIEF:4192 NEON:4317 GLOW_C:4318 LETTER:4333 GLY_C:4334 ASSET_ON:4338 BG_CV:4373 BEAMSTYLE:4630
[L5066] 플레이 기록(텔레메트리)
  fn: tmAgg:5068 drawTm2:5080 drawTm:5091 tmCopy:5128 consOpen:5136 consApply:5137 consWrap:5140 drawCons:5142 consClick:5163 tutOpen:5179 tutClose:5180 drawTut:5181 drawPause:5214 drawHud:5232 drawUltBtn:5258 bkCode:5284 bkOpen:5285 lobbyNote:5305 loPmsg:5306 loSet:5307 loSame:5308 loCombos:5309 drawLoIcons:5310 drawLoRowBox:5314 drawLoBtn:5315 drawLoNames:5316 loRecipeLines:5317 loComboLine:5330 drawPresets:5331 presetsClick:5374 drawPager:5398 pagerHit:5402 loadoutClick:5403 lobbyBack:5418 lobbyBtn:5419 tmKey:5421 tmCard:5422 pickSync:5423 drawOverlay:5424 leafPath:5741 drawDpsGraph:5746
  var: tmArm:5067 consView:5135 TUT_KEY:5172 TUT_PAGES:5173 LROWS:5274 LR:5275 LO_PRESETS:5276 loPopR:5283 CARD_Y:5420
[L5787] b264: 인트로 + 버튼 연출
  fn: nowS:5791 eo:5792 ixSeed:5793 ixShuffle:5806 ixPoly:5811 ixGlowText:5812 drawIntro:5821 btnFx:5932 drawBtnFx:5941 ctaFx:5957 drawTrans:5967 lobbyMin:5979 lobbyUnl1:5980 mpTutSeen:5982 sortieLay:5983 lobbyHubDraw:5997 render:6028 drawMpPickInfo:6049
  var: FXOK:5788 INTRO:5789 BTNREC:5790 IX_EN:5794 SORT_LV:5981
[L6070] input
  fn: toLocal:6071 inRect:6075 pidOf:6077 pickTap:6079 pdMain:6119 uiRelease:6239
  var: uiPid:6076 PK:6078
[L6256] online (호스트 권위 · 스냅샷 동기화)
  fn: netRep:6258 netSend:6264 netClose:6265 netPeerLost:6271 netOpened:6275 netUnwrap:6280 netRoomOpen:6281 netMkTr:6291 netHostRoom:6294 netJoinRoom:6315 netHasRoom:6332 netHost:6333 netJoin:6334 netLoadPeer:6335 netPeerOpts:6343 netWrapPeer:6344 netHostPeer:6347 netJoinPeer:6372 netWatch:6390 netSendR:6404 netStartUI:6409 netRecv:6413 netSnd:6426 netHostTick:6431 netApply:6439 netCap:6452 netInterp:6460 netExtrap:6474 netGuestFrame:6482 netUIClick:6495 drawNetUI:6516 drawNetLost:6550
  var: NET_SKIP:6257 NET_ARR:6451
[L6555] loop
  fn: frame:6557
  var: SPEEDS:6556

