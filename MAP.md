# 코드 지도 (MAP.md)
> 용도: index.html의 섹션·함수·변수 줄번호 목차. 자동 생성 파일이므로 직접 수정하지 말고 `python3 tools/mkmap.py index.html` 로 갱신.


이 주석의 용도: 게임 코드 검색을 빠르게 하는 목차(자동 생성, 게임 동작과 무관). 파일 설명은 tools/README.md 참고.
CODE MAP (자동 생성: python3 tools/mkmap.py) · 줄번호=이 파일 기준 · 총 7029줄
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
  fn: chOf:409 stLabel:410 stDifAt:411 stgDmAt:414 chNm:415 chFxTxt:416 stFirstGold:424 wUnl:426 stOpen:427 stHeatMax:428 wMul:429 wGold:430 wShard:431 shcSet:433 wShAvail:434 wShPay:435 stComShard:436 stBonus:437 stShard:438
  var: NCH:391 CHAP:393 WTAG:406 FXN:407 CHC:408 DIF_HP:413 WUNL:425 SHC_USE:432 FIRST_GOLD:439
[L440] 분석 이벤트: 로컬 링버퍼 + (앱) Firebase 브리지
  fn: trL:444 langSet:452 faPlugin:455 consSetPlugin:456 trackBoot:457 trackProps:458 track:459 trackUserProps:471 chKitCost:475 chPct:476 chDesc:477 chf:478
  var: LANG_KEY:441 _enRe:443 AN_KEY:453 meta:472 CHARS:473 CH_MAXLV:474 metaSave:479
[L480] 피로도 / 계정 레벨 (설정값은 STAM에 모아둠)
  fn: stamMax:482 xpNeed:483 stamEv:484 stamTake:485 stamSync:486 stamNext:497 stamGainXp:498 devTap:507 stamStart:509 adToday:521 adLeft:522 stamAd:524 loadoutList:538 loadMeta:544 saveMeta:583 metaCost:587 heatHp:588 heatSp:589 heatCnt:590 runRamp:591 lateHp:593 stDif:594 runHp:595 runSp:596 runCnt:597 stgDm:598 baseMaxOf:599 mD:600 mC:601 chCur:602 envDm:603 envBlast:604 envEnemy:605 dm:606 relMul:607 cm:615 plOf:618 mpInit:619 plRun:625 nearRobotX:639 setTarget:640 makeState:641 tmSh:660 tmMs:661 tmHt:662 tmInc:663 startWave:664 bvPick:712 addMinions:713 bossBV:726 newGame:747
  var: STAM:481 DEVUI:506 playMode:508 AD_DAILY:520 LO_N:537 MP_HP:592 DRAW_PL:617 WAVE_GAP:658 WAVE_SHIFT:659 MUT:692 MUT_P:699 BV:700 testWave:746
[L773] positions
  fn: mpos:774 nearest:794
[L805] effects
  fn: burst:806 addDebris:812 drawDebris:818 plasImpact:829 addImpact:835 addExplosion:842 fxBlast:849 addTrauma:856 addFreeze:857 addBeam:858 floatText:862 coatAng:863 coatArc:864 drawCoatFx:869 coatFx:910 barrierFx:924 shieldFx:930 slashFx:937 lzFx:943 hit:946
  var: SHOCK_T:945
[L1002] ray helper
  fn: rayHits:1003
[L1017] weapons
  fn: mgHitFx:1018 clusFx:1027 mgRicochet:1038 updMG:1047 microBoom:1075 updBullets:1088 fireBeamShot:1171 updBeam:1184 updBolts:1202 updGrenade:1240 updMissile:1276
  var: DRONE_MG:1046
[L1295] 재밍: 미사일 계통 탄을 옆으로 튕겨냄
  fn: jamReady:1297 jamDeflect:1298 explodeMissile:1310 explodeMissile0:1311 updMissiles:1338
  var: JAM_CD:1296 MIS_R:1309
[L1374] 멀티 록온 미사일
  fn: lkN:1393 lkDmg:1394 lkLive:1395 lkState:1396 lkRetarget:1397 lkFire:1402 lkZone:1417 lkHit:1423 lkHit0:1424 updLockon:1456 drawLockon:1523 beamStopFx:1559 updMega:1567 genZap:1630 zapFan:1645 zapR:1646 inZapSector:1647 segDist:1652 updLightning:1657 funSlot:1712 funMulti:1726 funWeak:1727 funAmmo:1728 funShots:1729 updFunnels:1731
  var: HEAT_PER:1375 GEN:1376 NEWSP:1378 NF_STEP:1391 LK_CD:1392 BEAM_SPL_R:1558 ZAP_STUN:1656 FUN_MULTI_PEN:1725 FUN_TRIG_Y:1730
[L1803] EMP pulse
  fn: empRange:1805 empStrip:1806 empTick:1819 updEmp:1835 drawEmps:1893
  var: EMP_DMG:1804
[L1912] vibration ball
  fn: vibMode:1915 vibR:1916 vibTick:1917 vibDmg:1918 vibShape:1919 vibPulse:1925 lzMode:1935 lzCap:1936 lzDps:1937 lzKeep:1938 lzDrop:1939 sfxAdd:1942 fodRoll:1943 updTides:1987 updMets:2006 lzTick:2030 updLase:2057 vibSlowAmt:2085 vibSlow:2086 updVib:2091 drawVibBall:2134 drawVib:2155 clusterTarget:2161 holeImp:2177 holeSpawn:2179 updHole:2185 updOrbsWells:2200
  var: VIB_SPD:1913 VIB_MAXLV:1914 LZ_TICK:1934 FOD:1940 TIDE_DUR:1941 HOLE_SHR:2178
[L2287] ultimate
  fn: ultDmg:2288 fireUlt:2289 ultHit:2308 updUlt:2314
  var: ULT_ON:2307
[L2414] enemies / waves
  fn: makeEnemy:2422 spawnBoss:2429 gradeForRuns:2462 pickKinds:2463 subsetKinds:2476 spawnEnemy:2486
  var: ENEMY_SPEED:2415 HOLE_GROW:2416 BAR:2417 BOSS:2418 BOSS_SAFE_Y:2428 ENEMY_SCALE:2448 KINDS:2449
[L2514] enemy attacks
  fn: robotHit:2515 damageBase:2516 fireGun:2534 updEBullets:2543 startEBeam:2552 updEBeams:2558 alliesOf:2580 supportFx:2583 sk0:2588 supportAI:2589 breachFx:2624 meleeAI:2643 enemyAI:2665 metaTot:2679 spOpen:2680 spHint:2681 ftCombo:2686 ftTrees:2687 ftTagIt:2690 ftInject:2691 ftAfterPick:2719 ftTick:2726 buildCards:2740 mgShare:2833 mpKeys:2837 mpBld:2838 mpBegin:2847 mpMirror:2856 mpChoose:2860 mpPickTick:2881 buildRelicCards:2890
  var: HASTE_R:2587 MINION:2641 MELEE:2642 BUILD_ID:2676 MEGA_MAXM:2677 SPLV:2678 FT_TREES:2685 MG_VOL:2832
[L2899] 신규 무기 6종 (초안 수치)
  fn: nwClear:2901 XT:2902 afflicted:2903 scanBonus:2904 nwAng:2905 nwDeath:2906 dgBeams:2925 dgHitFx:2943 domeUpdate:2949 updDrone:2968 scanDebuff:3025 scanSweep:3033 updScan:3041 cryoBurst:3067 microCryo:3097 updCryo:3108 railTarget:3134 railBolt:3140 railBoltHit:3177 updRail:3197 flameGren:3237 updFlame:3244 mineBoom:3289 updMine:3305 debuffTick:3336 updNW:3339 cfx:3352 jag:3353 polyl:3354 polyStar:3355 updCmb:3356 drawCmb:3361 drawNW:3483 updateGame:3614 comboPickFx:3741 drawFlameBorder:3754 tmRecord:3771 tmLoad:3789 endGame:3790 updateFx:3823
  var: NW_CD:2900 DGB:2924 DOME:2948 RLIT_DELAY:3139
[L3869] draw
  fn: poly:3870 line:3878 rectSt:3884 circ:3888 wrapKo:3893 txt:3915
  var: EN_DICT:3908
[L3923] icon library (unit space, neon line-art)
  fn: icOpen:3924 icL:3925 icC:3926 icA:3927 icS:3928 icBolt:3929 icStar:3930 icArrow:3931 icEn:3932 icM:3939 icSpark:3940 icTr:3941 icMis:3942 drawWIcon:3950 drawGlyph:4048 icPlate:4110 icPips:4115 wSpec:4151 codexTotal:4156 drawStar:4157 drawStars:4163 codexChip:4164 codexChipL:4172
  var: FAMN:4124 CODEX:4125 WSPEC:4146 CODEX_AX:4155 codexSel:4180
[L4181] 적 도감
  fn: codexTabs:4209 polyIcon:4216 drawCodexE:4221 spGlyph:4262 spMax:4270 comboHints:4276 roleBadge:4281 cardSub:4282 cardEffect:4296 drawOwnedPanel:4303 terseOf:4354 cardDesc:4356 relAff:4371 drawRelAff:4378 drawCardIcon:4385 bwPos:4433 bwSync:4434 drawCoatDome:4449 addDome:4456 drawDomes:4460 drawCoatArc:4467 domeShatter:4489 drawBuilding:4497 drawBaseBar:4532 hexRGB:4541 lighten:4542 glowSpr:4547 glowAt:4554 assetImg:4564 assetSpr:4574 baseSpr:4584 glyphSpr:4593 pxImg:4625 pxSpr:4632 enemySpr:4653
  var: codexETab:4182 ENEMY_DEX:4183 BOSS_DEX:4196 ABIL_DEX:4200 COMBO_MAIN:4261 ROLE_COL:4280 CARD_BRIEF:4351 TERSE_SUB:4353 WEAP_BRIEF:4355 DOMES:4455 NEON:4539 GLOW_C:4540 LETTER:4555 GLY_C:4556 ASSET_ON:4560 BASE_SC:4583 ASSET_PX_ON:4609 PX_OFF:4624
[L4655] 챕터 맵 (b303): 450×800 WebP 10장 내장 (챕터당 1장
  fn: mapImg:4667 mapBg:4673 bgBuild:4693 drawBg:4720 cst:4727 drawChassis:4728 ownD:4762 drawRobotBody:4763 drawZapPath:4834 drawRobot:4867 drawFunnel:4873 drawEnemy:4884 drawMets:4959 drawSfxWorld:4978 drawSfxScreen:5051 drawLase:5080 drawWells:5113 drawFxAdd:5137 drawWorld:5330 btn:5396
  var: ASSET_MAP_ON:4656 BG_CV:4692 BEAMSTYLE:4951
[L5402] 플레이 기록(텔레메트리)
  fn: tmAgg:5404 drawTm2:5416 drawTm:5427 tmCopy:5464 consOpen:5472 consApply:5473 consWrap:5476 drawCons:5478 consClick:5499 tutOpen:5515 tutClose:5516 drawTut:5517 drawPause:5550 drawHud:5568 drawUltBtn:5599 bkCode:5625 bkOpen:5626 lobbyNote:5646 loPmsg:5647 loSet:5648 loSame:5649 loCombos:5650 drawLoIcons:5651 drawLoRowBox:5655 drawLoBtn:5656 drawLoNames:5657 loRecipeLines:5658 loComboLine:5671 drawPresets:5672 presetsClick:5718 drawPager:5742 pagerHit:5746 loadoutClick:5747 lobbyBack:5762 lobbyBtn:5763 tmKey:5765 tmCard:5766 pickSync:5767 drawOverlay:5768 leafPath:6069 drawDpsGraph:6074
  var: tmArm:5403 consView:5471 TUT_KEY:5508 TUT_PAGES:5509 LROWS:5615 LR:5616 LO_PRESETS:5617 loPopR:5624 CARD_Y:5764
[L6115] b264: 인트로 + 버튼 연출
  fn: nowS:6119 eo:6120 ixSeed:6121 ixShuffle:6134 ixPoly:6139 ixGlowText:6140 drawIntro:6149 btnFx:6268 drawBtnFx:6280 ctaFx:6297 drawTrans:6307 lobbyMin:6319 lobbyUnl1:6320 mpTutSeen:6322 sortieLay:6323 lobbyDemo:6341 lobbyUiFade:6387 hubBtns:6388 lobbyHubDraw:6393 drawStagePreview:6426 drawCharsPage:6448 render:6470 drawMpPickInfo:6491
  var: FXOK:6116 INTRO:6117 BTNREC:6118 IX_EN:6122 SORT_LV:6321 DEMO:6340 LOBBY_UI:6386 CHD:6447
[L6512] input
  fn: toLocal:6513 inRect:6517 pidOf:6519 pickTap:6521 pdMain:6561 uiRelease:6685
  var: uiPid:6518 PK:6520
[L6702] online (호스트 권위 · 스냅샷 동기화)
  fn: netRep:6704 netSend:6710 netClose:6711 netPeerLost:6717 netOpened:6721 netUnwrap:6726 netRoomOpen:6727 netMkTr:6737 netHostRoom:6740 netJoinRoom:6761 netHasRoom:6778 netHost:6779 netJoin:6780 netLoadPeer:6781 netPeerOpts:6789 netWrapPeer:6790 netHostPeer:6793 netJoinPeer:6818 netWatch:6836 netSendR:6850 netStartUI:6855 netRecv:6859 netSnd:6872 netHostTick:6877 netApply:6885 netCap:6898 netInterp:6906 netExtrap:6920 netGuestFrame:6928 netUIClick:6941 drawNetUI:6962 drawNetLost:6996
  var: NET_SKIP:6703 NET_ARR:6897
[L7001] loop
  fn: frame:7003
  var: SPEEDS:7002

