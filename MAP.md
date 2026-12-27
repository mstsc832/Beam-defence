# 코드 지도 (MAP.md)
> 용도: index.html의 섹션·함수·변수 줄번호 목차. 자동 생성 파일이므로 직접 수정하지 말고 `python3 tools/mkmap.py index.html` 로 갱신.


이 주석의 용도: 게임 코드 검색을 빠르게 하는 목차(자동 생성, 게임 동작과 무관). 파일 설명은 tools/README.md 참고.
CODE MAP (자동 생성: python3 tools/mkmap.py) · 줄번호=이 파일 기준 · 총 6821줄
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
  fn: stamMax:442 xpNeed:443 stamEv:444 stamTake:445 stamSync:446 stamNext:457 stamGainXp:458 devTap:467 stamStart:469 adToday:481 adLeft:482 stamAd:484 loadoutList:498 loadMeta:504 saveMeta:543 metaCost:547 heatHp:548 heatSp:549 heatCnt:550 runRamp:551 lateHp:553 runHp:554 runSp:555 runCnt:556 stgDm:557 baseMaxOf:558 mD:559 mC:560 dm:561 relMul:562 cm:570 plOf:573 mpInit:574 plRun:580 nearRobotX:594 setTarget:595 makeState:596 tmSh:615 tmMs:616 tmHt:617 tmInc:618 startWave:619 bvPick:667 addMinions:668 bossBV:681 newGame:702
  var: STAM:441 DEVUI:466 playMode:468 AD_DAILY:480 LO_N:497 MP_HP:552 DRAW_PL:572 WAVE_GAP:613 WAVE_SHIFT:614 MUT:647 MUT_P:654 BV:655 testWave:701
[L727] positions
  fn: mpos:728 nearest:748
[L759] effects
  fn: burst:760 addDebris:766 drawDebris:772 addImpact:782 addExplosion:789 fxBlast:796 addTrauma:803 addFreeze:804 addBeam:805 floatText:809 coatAng:810 coatArc:811 drawCoatFx:816 coatFx:857 barrierFx:871 shieldFx:877 slashFx:884 lzFx:890 hit:891
[L946] ray helper
  fn: rayHits:947
[L961] weapons
  fn: mgHitFx:962 clusFx:971 mgRicochet:982 updMG:991 microBoom:1019 updBullets:1032 fireBeamShot:1115 updBeam:1128 updBolts:1146 updGrenade:1184 updMissile:1220
  var: DRONE_MG:990
[L1239] 재밍: 미사일 계통 탄을 옆으로 튕겨냄
  fn: jamReady:1241 jamDeflect:1242 explodeMissile:1254 explodeMissile0:1255 updMissiles:1282
  var: JAM_CD:1240 MIS_R:1253
[L1318] 멀티 록온 미사일
  fn: lkN:1337 lkDmg:1338 lkLive:1339 lkState:1340 lkRetarget:1341 lkFire:1346 lkZone:1361 lkHit:1367 lkHit0:1368 updLockon:1400 drawLockon:1467 beamStopFx:1503 updMega:1511 genZap:1574 zapFan:1589 inZapSector:1590 segDist:1595 updLightning:1600 funSlot:1655 funMulti:1669 funWeak:1670 funAmmo:1671 funShots:1672 updFunnels:1674
  var: HEAT_PER:1319 GEN:1320 NEWSP:1322 NF_STEP:1335 LK_CD:1336 BEAM_SPL_R:1502 ZAP_STUN:1599 FUN_MULTI_PEN:1668 FUN_TRIG_Y:1673
[L1746] EMP pulse
  fn: empRange:1748 empStrip:1749 empTick:1762 updEmp:1778 drawEmps:1836
  var: EMP_DMG:1747
[L1855] vibration ball
  fn: vibMode:1858 vibR:1859 vibTick:1860 vibDmg:1861 vibShape:1862 vibPulse:1868 lzMode:1878 lzCap:1879 lzDps:1880 lzKeep:1881 lzDrop:1882 sfxAdd:1885 fodRoll:1886 updTides:1930 updMets:1949 lzTick:1973 updLase:2000 vibSlowAmt:2028 vibSlow:2029 updVib:2034 drawVibBall:2077 drawVib:2098 clusterTarget:2104 holeImp:2120 holeSpawn:2122 updHole:2128 updOrbsWells:2143
  var: VIB_SPD:1856 VIB_MAXLV:1857 LZ_TICK:1877 FOD:1883 TIDE_DUR:1884 HOLE_SHR:2121
[L2230] ultimate
  fn: ultDmg:2231 fireUlt:2232 ultHit:2251 updUlt:2257
  var: ULT_ON:2250
[L2357] enemies / waves
  fn: makeEnemy:2365 spawnBoss:2371 gradeForRuns:2404 pickKinds:2405 subsetKinds:2418 spawnEnemy:2428
  var: ENEMY_SPEED:2358 HOLE_GROW:2359 BAR:2360 BOSS:2361 ENEMY_SCALE:2390 KINDS:2391
[L2456] enemy attacks
  fn: robotHit:2457 damageBase:2458 fireGun:2476 updEBullets:2485 startEBeam:2494 updEBeams:2500 alliesOf:2522 supportFx:2525 sk0:2530 supportAI:2531 breachFx:2566 meleeAI:2585 enemyAI:2607 metaTot:2621 spOpen:2622 spHint:2623 ftCombo:2628 ftTrees:2629 ftTagIt:2632 ftInject:2633 ftAfterPick:2661 ftTick:2668 buildCards:2682 mgShare:2774 mpKeys:2778 mpBld:2779 mpBegin:2788 mpMirror:2797 mpChoose:2801 mpPickTick:2822 buildRelicCards:2831
  var: HASTE_R:2529 MINION:2583 MELEE:2584 BUILD_ID:2618 MEGA_MAXM:2619 SPLV:2620 FT_TREES:2627 MG_VOL:2773
[L2840] 신규 무기 6종 (초안 수치)
  fn: nwClear:2842 XT:2843 afflicted:2844 scanBonus:2845 nwAng:2846 nwDeath:2847 dgBeams:2866 dgHitFx:2884 domeUpdate:2890 updDrone:2909 scanDebuff:2966 scanSweep:2974 updScan:2982 cryoBurst:3008 microCryo:3038 updCryo:3049 railTarget:3075 railBolt:3081 railBoltHit:3118 updRail:3138 flameGren:3178 updFlame:3185 mineBoom:3230 updMine:3246 debuffTick:3277 updNW:3280 cfx:3293 jag:3294 polyl:3295 polyStar:3296 updCmb:3297 drawCmb:3302 drawNW:3424 updateGame:3555 comboPickFx:3680 drawFlameBorder:3693 tmRecord:3710 tmLoad:3728 endGame:3729 updateFx:3762
  var: NW_CD:2841 DGB:2865 DOME:2889 RLIT_DELAY:3080
[L3808] draw
  fn: poly:3809 line:3817 rectSt:3823 circ:3827 wrapKo:3832 txt:3854
  var: EN_DICT:3847
[L3862] icon library (unit space, neon line-art)
  fn: icOpen:3863 icL:3864 icC:3865 icA:3866 icS:3867 icBolt:3868 icStar:3869 icArrow:3870 icEn:3871 icM:3878 icSpark:3879 icTr:3880 icMis:3881 drawWIcon:3889 drawGlyph:3987 icPlate:4049 icPips:4054 wSpec:4090 codexTotal:4095 drawStar:4096 drawStars:4102 codexChip:4103 codexChipL:4111
  var: FAMN:4063 CODEX:4064 WSPEC:4085 CODEX_AX:4094 codexSel:4119
[L4120] 적 도감
  fn: codexTabs:4148 polyIcon:4155 drawCodexE:4160 spGlyph:4201 spMax:4209 comboHints:4215 roleBadge:4220 cardSub:4221 cardEffect:4235 drawOwnedPanel:4242 terseOf:4293 cardDesc:4295 relAff:4310 drawRelAff:4317 drawCardIcon:4324 bwPos:4372 bwSync:4373 drawCoatDome:4388 addDome:4395 drawDomes:4399 drawCoatArc:4406 domeShatter:4428 drawBuilding:4436 drawBaseBar:4471 hexRGB:4480 lighten:4481 glowSpr:4486 glowAt:4493 assetImg:4503 assetSpr:4513 baseSpr:4523 glyphSpr:4532 bgBuild:4547 drawBg:4574 cst:4580 drawChassis:4581 ownD:4615 drawRobotBody:4616 drawZapPath:4687 drawRobot:4720 drawFunnel:4726 drawEnemy:4737 drawMets:4811 drawSfxWorld:4830 drawSfxScreen:4903 drawLase:4927 drawWells:4960 drawFxAdd:4984 drawWorld:5177 btn:5243
  var: codexETab:4121 ENEMY_DEX:4122 BOSS_DEX:4135 ABIL_DEX:4139 COMBO_MAIN:4200 ROLE_COL:4219 CARD_BRIEF:4290 TERSE_SUB:4292 WEAP_BRIEF:4294 DOMES:4394 NEON:4478 GLOW_C:4479 LETTER:4494 GLY_C:4495 ASSET_ON:4499 BASE_SC:4522 BG_CV:4546 BEAMSTYLE:4803
[L5249] 플레이 기록(텔레메트리)
  fn: tmAgg:5251 drawTm2:5263 drawTm:5274 tmCopy:5311 consOpen:5319 consApply:5320 consWrap:5323 drawCons:5325 consClick:5346 tutOpen:5362 tutClose:5363 drawTut:5364 drawPause:5397 drawHud:5415 drawUltBtn:5443 bkCode:5469 bkOpen:5470 lobbyNote:5490 loPmsg:5491 loSet:5492 loSame:5493 loCombos:5494 drawLoIcons:5495 drawLoRowBox:5499 drawLoBtn:5500 drawLoNames:5501 loRecipeLines:5502 loComboLine:5515 drawPresets:5516 presetsClick:5562 drawPager:5586 pagerHit:5590 loadoutClick:5591 lobbyBack:5606 lobbyBtn:5607 tmKey:5609 tmCard:5610 pickSync:5611 drawOverlay:5612 leafPath:5931 drawDpsGraph:5936
  var: tmArm:5250 consView:5318 TUT_KEY:5355 TUT_PAGES:5356 LROWS:5459 LR:5460 LO_PRESETS:5461 loPopR:5468 CARD_Y:5608
[L5977] b264: 인트로 + 버튼 연출
  fn: nowS:5981 eo:5982 ixSeed:5983 ixShuffle:5996 ixPoly:6001 ixGlowText:6002 drawIntro:6011 btnFx:6122 drawBtnFx:6131 ctaFx:6147 drawTrans:6157 lobbyMin:6169 lobbyUnl1:6170 mpTutSeen:6172 sortieLay:6173 lobbyDemo:6189 lobbyHubDraw:6234 render:6266 drawMpPickInfo:6287
  var: FXOK:5978 INTRO:5979 BTNREC:5980 IX_EN:5984 SORT_LV:6171 DEMO:6188
[L6308] input
  fn: toLocal:6309 inRect:6313 pidOf:6315 pickTap:6317 pdMain:6357 uiRelease:6477
  var: uiPid:6314 PK:6316
[L6494] online (호스트 권위 · 스냅샷 동기화)
  fn: netRep:6496 netSend:6502 netClose:6503 netPeerLost:6509 netOpened:6513 netUnwrap:6518 netRoomOpen:6519 netMkTr:6529 netHostRoom:6532 netJoinRoom:6553 netHasRoom:6570 netHost:6571 netJoin:6572 netLoadPeer:6573 netPeerOpts:6581 netWrapPeer:6582 netHostPeer:6585 netJoinPeer:6610 netWatch:6628 netSendR:6642 netStartUI:6647 netRecv:6651 netSnd:6664 netHostTick:6669 netApply:6677 netCap:6690 netInterp:6698 netExtrap:6712 netGuestFrame:6720 netUIClick:6733 drawNetUI:6754 drawNetLost:6788
  var: NET_SKIP:6495 NET_ARR:6689
[L6793] loop
  fn: frame:6795
  var: SPEEDS:6794

