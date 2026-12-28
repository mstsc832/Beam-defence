# 코드 지도 (MAP.md)
> 용도: index.html의 섹션·함수·변수 줄번호 목차. 자동 생성 파일이므로 직접 수정하지 말고 `python3 tools/mkmap.py index.html` 로 갱신.


이 주석의 용도: 게임 코드 검색을 빠르게 하는 목차(자동 생성, 게임 동작과 무관). 파일 설명은 tools/README.md 참고.
CODE MAP (자동 생성: python3 tools/mkmap.py) · 줄번호=이 파일 기준 · 총 6985줄
검색 팁: grep -n "^function 이름" / 섹션 이동은 아래 [L시작] 사용. 수정 후 반드시 mkmap 재실행.
[L1] (top)
  fn: bldPoint:104 saveSettings:109 wakeAcquire:113 wakeRelease:122 resize:130 rnd:143 clamp:144
  var: W:103 cv:105 shakeOn:106 SRC:107 SET_KEY:108 wakeOn:111
[L146] sound
  fn: initAudio:148 tone:154 noise:168 lpNoise:179 nz:190 boomMissile:203 boomLock:212 boom:219 railCharge:225 railFire:229 whoosh:236 rumble:237
  var: ac:147
[L241] data
  fn: comboAvail:341 wUps:346 chainZap:347 spPenMul:370
  var: ORDER:242 W1_A:243 WDEF:244 TYPES:264 MAXD:269 SP:270 RELICS:291 WTYPE:314 WTYPE_N:315 RELFAM:316 RELNEED:317 RELREP:318 MAXRELIC:319 HEAT_TXT:320 COMBO:321 COMBO_MINUP:345 ULT_CHARGE:357 ULT:358 ULTORDER:363 ULT_TICKS:365 ultSel:366 UBX:367 DMG_STEP:368 PEN_T:369 S:376 NET:377 SND:378 NET_SRV:379 NET_HZ:380 RK:381 SKILLS:382 MAXW:389
[L390] 챕터·스테이지 (b303): 10챕터 × 10스테이지 = 100. 난이도
  fn: chOf:408 stLabel:409 stDifAt:410 stgDmAt:413 chNm:414 chFxTxt:415 stFirstGold:423 wUnl:425 stOpen:426 stHeatMax:427 wMul:428 wGold:429 wShard:430 shcSet:432 wShAvail:433 wShPay:434 stComShard:435 stBonus:436 stShard:437
  var: NCH:391 CHAP:393 WTAG:406 FXN:407 DIF_HP:412 WUNL:424 SHC_USE:431 FIRST_GOLD:438
[L439] 분석 이벤트: 로컬 링버퍼 + (앱) Firebase 브리지
  fn: trL:443 langSet:451 faPlugin:454 consSetPlugin:455 trackBoot:456 trackProps:457 track:458 trackUserProps:470 chKitCost:474 chPct:475 chDesc:476 chf:477
  var: LANG_KEY:440 _enRe:442 AN_KEY:452 meta:471 CHARS:472 CH_MAXLV:473 metaSave:478
[L479] 피로도 / 계정 레벨 (설정값은 STAM에 모아둠)
  fn: stamMax:481 xpNeed:482 stamEv:483 stamTake:484 stamSync:485 stamNext:496 stamGainXp:497 devTap:506 stamStart:508 adToday:520 adLeft:521 stamAd:523 loadoutList:537 loadMeta:543 saveMeta:582 metaCost:586 heatHp:587 heatSp:588 heatCnt:589 runRamp:590 lateHp:592 stDif:593 runHp:594 runSp:595 runCnt:596 stgDm:597 baseMaxOf:598 mD:599 mC:600 chCur:601 envDm:602 envBlast:603 envEnemy:604 dm:605 relMul:606 cm:614 plOf:617 mpInit:618 plRun:624 nearRobotX:638 setTarget:639 makeState:640 tmSh:659 tmMs:660 tmHt:661 tmInc:662 startWave:663 bvPick:711 addMinions:712 bossBV:725 newGame:746
  var: STAM:480 DEVUI:505 playMode:507 AD_DAILY:519 LO_N:536 MP_HP:591 DRAW_PL:616 WAVE_GAP:657 WAVE_SHIFT:658 MUT:691 MUT_P:698 BV:699 testWave:745
[L772] positions
  fn: mpos:773 nearest:793
[L804] effects
  fn: burst:805 addDebris:811 drawDebris:817 plasImpact:828 addImpact:834 addExplosion:841 fxBlast:848 addTrauma:855 addFreeze:856 addBeam:857 floatText:861 coatAng:862 coatArc:863 drawCoatFx:868 coatFx:909 barrierFx:923 shieldFx:929 slashFx:936 lzFx:942 hit:945
  var: SHOCK_T:944
[L1001] ray helper
  fn: rayHits:1002
[L1016] weapons
  fn: mgHitFx:1017 clusFx:1026 mgRicochet:1037 updMG:1046 microBoom:1074 updBullets:1087 fireBeamShot:1170 updBeam:1183 updBolts:1201 updGrenade:1239 updMissile:1275
  var: DRONE_MG:1045
[L1294] 재밍: 미사일 계통 탄을 옆으로 튕겨냄
  fn: jamReady:1296 jamDeflect:1297 explodeMissile:1309 explodeMissile0:1310 updMissiles:1337
  var: JAM_CD:1295 MIS_R:1308
[L1373] 멀티 록온 미사일
  fn: lkN:1392 lkDmg:1393 lkLive:1394 lkState:1395 lkRetarget:1396 lkFire:1401 lkZone:1416 lkHit:1422 lkHit0:1423 updLockon:1455 drawLockon:1522 beamStopFx:1558 updMega:1566 genZap:1629 zapFan:1644 zapR:1645 inZapSector:1646 segDist:1651 updLightning:1656 funSlot:1711 funMulti:1725 funWeak:1726 funAmmo:1727 funShots:1728 updFunnels:1730
  var: HEAT_PER:1374 GEN:1375 NEWSP:1377 NF_STEP:1390 LK_CD:1391 BEAM_SPL_R:1557 ZAP_STUN:1655 FUN_MULTI_PEN:1724 FUN_TRIG_Y:1729
[L1802] EMP pulse
  fn: empRange:1804 empStrip:1805 empTick:1818 updEmp:1834 drawEmps:1892
  var: EMP_DMG:1803
[L1911] vibration ball
  fn: vibMode:1914 vibR:1915 vibTick:1916 vibDmg:1917 vibShape:1918 vibPulse:1924 lzMode:1934 lzCap:1935 lzDps:1936 lzKeep:1937 lzDrop:1938 sfxAdd:1941 fodRoll:1942 updTides:1986 updMets:2005 lzTick:2029 updLase:2056 vibSlowAmt:2084 vibSlow:2085 updVib:2090 drawVibBall:2133 drawVib:2154 clusterTarget:2160 holeImp:2176 holeSpawn:2178 updHole:2184 updOrbsWells:2199
  var: VIB_SPD:1912 VIB_MAXLV:1913 LZ_TICK:1933 FOD:1939 TIDE_DUR:1940 HOLE_SHR:2177
[L2286] ultimate
  fn: ultDmg:2287 fireUlt:2288 ultHit:2307 updUlt:2313
  var: ULT_ON:2306
[L2413] enemies / waves
  fn: makeEnemy:2421 spawnBoss:2428 gradeForRuns:2461 pickKinds:2462 subsetKinds:2475 spawnEnemy:2485
  var: ENEMY_SPEED:2414 HOLE_GROW:2415 BAR:2416 BOSS:2417 BOSS_SAFE_Y:2427 ENEMY_SCALE:2447 KINDS:2448
[L2513] enemy attacks
  fn: robotHit:2514 damageBase:2515 fireGun:2533 updEBullets:2542 startEBeam:2551 updEBeams:2557 alliesOf:2579 supportFx:2582 sk0:2587 supportAI:2588 breachFx:2623 meleeAI:2642 enemyAI:2664 metaTot:2678 spOpen:2679 spHint:2680 ftCombo:2685 ftTrees:2686 ftTagIt:2689 ftInject:2690 ftAfterPick:2718 ftTick:2725 buildCards:2739 mgShare:2832 mpKeys:2836 mpBld:2837 mpBegin:2846 mpMirror:2855 mpChoose:2859 mpPickTick:2880 buildRelicCards:2889
  var: HASTE_R:2586 MINION:2640 MELEE:2641 BUILD_ID:2675 MEGA_MAXM:2676 SPLV:2677 FT_TREES:2684 MG_VOL:2831
[L2898] 신규 무기 6종 (초안 수치)
  fn: nwClear:2900 XT:2901 afflicted:2902 scanBonus:2903 nwAng:2904 nwDeath:2905 dgBeams:2924 dgHitFx:2942 domeUpdate:2948 updDrone:2967 scanDebuff:3024 scanSweep:3032 updScan:3040 cryoBurst:3066 microCryo:3096 updCryo:3107 railTarget:3133 railBolt:3139 railBoltHit:3176 updRail:3196 flameGren:3236 updFlame:3243 mineBoom:3288 updMine:3304 debuffTick:3335 updNW:3338 cfx:3351 jag:3352 polyl:3353 polyStar:3354 updCmb:3355 drawCmb:3360 drawNW:3482 updateGame:3613 comboPickFx:3740 drawFlameBorder:3753 tmRecord:3770 tmLoad:3788 endGame:3789 updateFx:3822
  var: NW_CD:2899 DGB:2923 DOME:2947 RLIT_DELAY:3138
[L3868] draw
  fn: poly:3869 line:3877 rectSt:3883 circ:3887 wrapKo:3892 txt:3914
  var: EN_DICT:3907
[L3922] icon library (unit space, neon line-art)
  fn: icOpen:3923 icL:3924 icC:3925 icA:3926 icS:3927 icBolt:3928 icStar:3929 icArrow:3930 icEn:3931 icM:3938 icSpark:3939 icTr:3940 icMis:3941 drawWIcon:3949 drawGlyph:4047 icPlate:4109 icPips:4114 wSpec:4150 codexTotal:4155 drawStar:4156 drawStars:4162 codexChip:4163 codexChipL:4171
  var: FAMN:4123 CODEX:4124 WSPEC:4145 CODEX_AX:4154 codexSel:4179
[L4180] 적 도감
  fn: codexTabs:4208 polyIcon:4215 drawCodexE:4220 spGlyph:4261 spMax:4269 comboHints:4275 roleBadge:4280 cardSub:4281 cardEffect:4295 drawOwnedPanel:4302 terseOf:4353 cardDesc:4355 relAff:4370 drawRelAff:4377 drawCardIcon:4384 bwPos:4432 bwSync:4433 drawCoatDome:4448 addDome:4455 drawDomes:4459 drawCoatArc:4466 domeShatter:4488 drawBuilding:4496 drawBaseBar:4531 hexRGB:4540 lighten:4541 glowSpr:4546 glowAt:4553 assetImg:4563 assetSpr:4573 baseSpr:4583 glyphSpr:4592 pxImg:4623 pxSpr:4630 enemySpr:4643
  var: codexETab:4181 ENEMY_DEX:4182 BOSS_DEX:4195 ABIL_DEX:4199 COMBO_MAIN:4260 ROLE_COL:4279 CARD_BRIEF:4350 TERSE_SUB:4352 WEAP_BRIEF:4354 DOMES:4454 NEON:4538 GLOW_C:4539 LETTER:4554 GLY_C:4555 ASSET_ON:4559 BASE_SC:4582 ASSET_PX_ON:4608
[L4645] 챕터 맵 (b303): 450×800 WebP 10장 내장 (챕터당 1장
  fn: mapImg:4657 mapBg:4663 bgBuild:4683 drawBg:4710 cst:4717 drawChassis:4718 ownD:4752 drawRobotBody:4753 drawZapPath:4824 drawRobot:4857 drawFunnel:4863 drawEnemy:4874 drawMets:4949 drawSfxWorld:4968 drawSfxScreen:5041 drawLase:5070 drawWells:5103 drawFxAdd:5127 drawWorld:5320 btn:5386
  var: ASSET_MAP_ON:4646 BG_CV:4682 BEAMSTYLE:4941
[L5392] 플레이 기록(텔레메트리)
  fn: tmAgg:5394 drawTm2:5406 drawTm:5417 tmCopy:5454 consOpen:5462 consApply:5463 consWrap:5466 drawCons:5468 consClick:5489 tutOpen:5505 tutClose:5506 drawTut:5507 drawPause:5540 drawHud:5558 drawUltBtn:5587 bkCode:5613 bkOpen:5614 lobbyNote:5634 loPmsg:5635 loSet:5636 loSame:5637 loCombos:5638 drawLoIcons:5639 drawLoRowBox:5643 drawLoBtn:5644 drawLoNames:5645 loRecipeLines:5646 loComboLine:5659 drawPresets:5660 presetsClick:5706 drawPager:5730 pagerHit:5734 loadoutClick:5735 lobbyBack:5750 lobbyBtn:5751 tmKey:5753 tmCard:5754 pickSync:5755 drawOverlay:5756 leafPath:6091 drawDpsGraph:6096
  var: tmArm:5393 consView:5461 TUT_KEY:5498 TUT_PAGES:5499 LROWS:5603 LR:5604 LO_PRESETS:5605 loPopR:5612 CARD_Y:5752
[L6137] b264: 인트로 + 버튼 연출
  fn: nowS:6141 eo:6142 ixSeed:6143 ixShuffle:6156 ixPoly:6161 ixGlowText:6162 drawIntro:6171 btnFx:6282 drawBtnFx:6291 ctaFx:6307 drawTrans:6317 lobbyMin:6329 lobbyUnl1:6330 mpTutSeen:6332 sortieLay:6333 lobbyDemo:6349 lobbyUiFade:6395 lobbyHubDraw:6396 render:6428 drawMpPickInfo:6449
  var: FXOK:6138 INTRO:6139 BTNREC:6140 IX_EN:6144 SORT_LV:6331 DEMO:6348 LOBBY_UI:6394
[L6470] input
  fn: toLocal:6471 inRect:6475 pidOf:6477 pickTap:6479 pdMain:6519 uiRelease:6641
  var: uiPid:6476 PK:6478
[L6658] online (호스트 권위 · 스냅샷 동기화)
  fn: netRep:6660 netSend:6666 netClose:6667 netPeerLost:6673 netOpened:6677 netUnwrap:6682 netRoomOpen:6683 netMkTr:6693 netHostRoom:6696 netJoinRoom:6717 netHasRoom:6734 netHost:6735 netJoin:6736 netLoadPeer:6737 netPeerOpts:6745 netWrapPeer:6746 netHostPeer:6749 netJoinPeer:6774 netWatch:6792 netSendR:6806 netStartUI:6811 netRecv:6815 netSnd:6828 netHostTick:6833 netApply:6841 netCap:6854 netInterp:6862 netExtrap:6876 netGuestFrame:6884 netUIClick:6897 drawNetUI:6918 drawNetLost:6952
  var: NET_SKIP:6659 NET_ARR:6853
[L6957] loop
  fn: frame:6959
  var: SPEEDS:6958

