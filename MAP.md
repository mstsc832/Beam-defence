# 코드 지도 (MAP.md)
> 용도: index.html의 섹션·함수·변수 줄번호 목차. 자동 생성 파일이므로 직접 수정하지 말고 `python3 tools/mkmap.py index.html` 로 갱신.


이 주석의 용도: 게임 코드 검색을 빠르게 하는 목차(자동 생성, 게임 동작과 무관). 파일 설명은 tools/README.md 참고.
CODE MAP (자동 생성: python3 tools/mkmap.py) · 줄번호=이 파일 기준 · 총 7171줄
검색 팁: grep -n "^function 이름" / 섹션 이동은 아래 [L시작] 사용. 수정 후 반드시 mkmap 재실행.
[L1] (top)
  fn: bldPoint:104 saveSettings:109 wakeAcquire:113 wakeRelease:122 resize:130 rnd:143 clamp:144
  var: W:103 cv:105 shakeOn:106 SRC:107 SET_KEY:108 wakeOn:111
[L146] sound
  fn: initAudio:148 tone:154 noise:168 lpNoise:179 nz:190 boomMissile:203 boomLock:212 boom:219 railCharge:225 railFire:229 whoosh:236 rumble:237
  var: ac:147
[L241] data
  fn: comboAvail:342 wUps:347 chainZap:348 spPenMul:371
  var: ORDER:242 W1_A:243 WDEF:244 TYPES:264 MAXD:269 SP:270 RELICS:291 WTYPE:315 WTYPE_N:316 RELFAM:317 RELNEED:318 RELREP:319 MAXRELIC:320 HEAT_TXT:321 COMBO:322 COMBO_MINUP:346 ULT_CHARGE:358 ULT:359 ULTORDER:364 ULT_TICKS:366 ultSel:367 UBX:368 DMG_STEP:369 PEN_T:370 S:377 NET:378 SND:379 NET_SRV:380 NET_HZ:381 RK:382 SKILLS:383 MAXW:390
[L391] 챕터·스테이지 (b303): 10챕터 × 10스테이지 = 100. 난이도
  fn: chOf:410 stLabel:411 stDifAt:412 stgDmAt:415 chNm:416 chFxTxt:417 stFirstGold:425 wUnl:427 stOpen:428 stHeatMax:429 wMul:430 wGold:431 wShard:432 shcSet:434 wShAvail:435 wShPay:436 stComShard:437 stBonus:438 stShard:439
  var: NCH:392 CHAP:394 WTAG:407 FXN:408 CHC:409 DIF_HP:414 WUNL:426 SHC_USE:433 FIRST_GOLD:440
[L441] 분석 이벤트: 로컬 링버퍼 + (앱) Firebase 브리지
  fn: trL:445 langSet:453 faPlugin:456 consSetPlugin:457 trackBoot:458 trackProps:459 track:460 trackUserProps:472 chKitCost:476 chPct:477 chDesc:478 chf:479
  var: LANG_KEY:442 _enRe:444 AN_KEY:454 meta:473 CHARS:474 CH_MAXLV:475 metaSave:480
[L481] 피로도 / 계정 레벨 (설정값은 STAM에 모아둠)
  fn: stamMax:483 xpNeed:484 stamEv:485 stamTake:486 stamSync:487 stamNext:498 stamGainXp:499 devTap:508 stamStart:510 adToday:522 adLeft:523 stamAd:525 loadoutList:539 loadMeta:545 saveMeta:584 metaCost:588 heatHp:589 heatSp:590 heatCnt:591 runRamp:592 lateHp:594 stDif:595 runHp:596 runSp:597 runCnt:598 stgDm:599 baseMaxOf:600 mD:601 mC:602 chCur:603 envDm:604 envBlast:605 envEnemy:606 dm:607 relMul:608 cm:616 plOf:619 mpInit:620 plRun:626 nearRobotX:640 setTarget:641 makeState:642 tmSh:661 tmMs:662 tmHt:663 tmInc:664 startWave:665 bvPick:713 addMinions:714 bossBV:727 newGame:748
  var: STAM:482 DEVUI:507 playMode:509 AD_DAILY:521 LO_N:538 MP_HP:593 DRAW_PL:618 WAVE_GAP:659 WAVE_SHIFT:660 MUT:693 MUT_P:700 BV:701 testWave:747
[L774] positions
  fn: mpos:775 nearest:795
[L806] effects
  fn: burst:807 addDebris:813 drawDebris:819 plasImpact:830 addImpact:836 addExplosion:843 fxBlast:850 addTrauma:857 addFreeze:858 addBeam:859 floatText:863 coatAng:864 coatArc:865 drawCoatFx:870 coatFx:911 barrierFx:925 shieldFx:931 slashFx:938 lzFx:944 resMul:960 durMul:967 hit:968
  var: SHOCK_T:946 ENEMY_RES:948 ETAG:959
[L1024] ray helper
  fn: rayHits:1025
[L1039] weapons
  fn: mgHitFx:1040 clusFx:1049 mgRicochet:1060 updMG:1069 microBoom:1097 updBullets:1110 fireBeamShot:1192 updBeam:1205 updBolts:1223 updGrenade:1261 updMissile:1297
  var: DRONE_MG:1068
[L1316] 재밍: 미사일 계통 탄을 옆으로 튕겨냄
  fn: jamReady:1318 jamDeflect:1319 explodeMissile:1331 explodeMissile0:1332 updMissiles:1359
  var: JAM_CD:1317 MIS_R:1330
[L1395] 멀티 록온 미사일
  fn: lkN:1414 lkDmg:1415 lkLive:1416 lkState:1417 lkRetarget:1418 lkFire:1423 lkZone:1438 lkHit:1444 lkHit0:1445 updLockon:1477 drawLockon:1544 beamStopFx:1580 updMega:1588 genZap:1651 zapFan:1666 zapR:1667 inZapSector:1668 segDist:1673 updLightning:1678 funSlot:1733 funMulti:1747 funBurst:1749 funAmmo:1750 funShots:1751 updFunnels:1753
  var: SWEEP_MUL:1396 GEN:1397 NEWSP:1399 NF_STEP:1412 LK_CD:1413 BEAM_SPL_R:1579 ZAP_STUN:1677 FUN_MULTI_PEN:1746 FUN_TRIG_Y:1752
[L1826] EMP pulse
  fn: empRange:1828 empStrip:1829 empTick:1842 updEmp:1858 drawEmps:1916
  var: EMP_DMG:1827
[L1935] vibration ball
  fn: vibMode:1938 vibR:1939 vibTick:1940 vibDmg:1941 vibShape:1942 vibPulse:1948 lzMode:1958 lzCap:1959 lzDps:1960 lzKeep:1961 lzDrop:1962 sfxAdd:1965 fodRoll:1966 updTides:2010 updMets:2029 lzTick:2053 updLase:2080 vibSlowAmt:2108 vibSlow:2109 updVib:2114 drawVibBall:2157 drawVib:2178 clusterTarget:2184 holeImp:2200 holeSpawn:2202 updHole:2208 updOrbsWells:2223
  var: VIB_SPD:1936 VIB_MAXLV:1937 LZ_TICK:1957 FOD:1963 TIDE_DUR:1964 HOLE_SHR:2201
[L2310] ultimate
  fn: ultDmg:2311 fireUlt:2312 ultHit:2331 updUlt:2337
  var: ULT_ON:2330
[L2437] enemies / waves
  fn: makeEnemy:2445 spawnBoss:2452 gradeForRuns:2485 pickKinds:2486 subsetKinds:2499 spawnEnemy:2509
  var: ENEMY_SPEED:2438 HOLE_GROW:2439 BAR:2440 BOSS:2441 BOSS_SAFE_Y:2451 ENEMY_SCALE:2471 KINDS:2472
[L2538] enemy attacks
  fn: robotHit:2539 damageBase:2540 fireGun:2558 updEBullets:2567 startEBeam:2576 updEBeams:2582 alliesOf:2604 supportFx:2607 sk0:2612 supportAI:2613 breachFx:2652 meleeAI:2671 enemyAI:2693 metaTot:2707 spOpen:2708 spHint:2709 ftCombo:2714 ftTrees:2715 ftTagIt:2718 ftInject:2719 ftAfterPick:2747 ftTick:2754 buildCards:2768 mgShare:2861 mpKeys:2865 mpBld:2866 mpBegin:2875 mpMirror:2884 mpChoose:2888 mpPickTick:2909 buildRelicCards:2918
  var: HASTE_R:2611 MINION:2669 MELEE:2670 BUILD_ID:2704 MEGA_MAXM:2705 SPLV:2706 FT_TREES:2713 MG_VOL:2860
[L2927] 신규 무기 6종 (초안 수치)
  fn: nwClear:2929 XT:2930 slowApply:2932 afflicted:2933 scanBonus:2934 nwAng:2935 nwDeath:2936 dgBeams:2955 dgHitFx:2973 domeUpdate:2979 updDrone:2998 scanDebuff:3055 scanSweep:3063 updScan:3071 cryoBurst:3097 microCryo:3127 updCryo:3138 railTarget:3164 railBolt:3170 railBoltHit:3207 updRail:3227 flameGren:3267 updFlame:3274 mineBoom:3319 updMine:3335 debuffTick:3366 updNW:3369 cfx:3382 jag:3383 polyl:3384 polyStar:3385 updCmb:3386 drawCmb:3391 drawNW:3513 updateGame:3644 comboPickFx:3768 drawFlameBorder:3781 tmRecord:3798 tmLoad:3816 endGame:3817 updateFx:3850
  var: NW_CD:2928 DGB:2954 DOME:2978 RLIT_DELAY:3169
[L3896] draw
  fn: poly:3897 line:3905 rectSt:3911 circ:3915 wrapKo:3920 txt:4039
  var: EN_DICT:3935
[L4047] icon library (unit space, neon line-art)
  fn: icOpen:4048 icL:4049 icC:4050 icA:4051 icS:4052 icBolt:4053 icStar:4054 icArrow:4055 icEn:4056 icM:4063 icSpark:4064 icTr:4065 icMis:4066 drawWIcon:4074 drawGlyph:4172 icPlate:4234 icPips:4239 wSpec:4275 codexTotal:4280 drawStar:4281 drawStars:4287 codexChip:4288 codexChipL:4296
  var: FAMN:4248 CODEX:4249 WSPEC:4270 CODEX_AX:4279 codexSel:4304
[L4305] 적 도감
  fn: codexTabs:4333 polyIcon:4340 drawStatusDex:4346 drawCodexE:4360 spGlyph:4404 spMax:4412 comboHints:4418 roleBadge:4423 cardSub:4424 cardEffect:4438 drawOwnedPanel:4445 terseOf:4496 cardDesc:4498 relAff:4513 drawRelAff:4521 drawCardIcon:4528 bwPos:4576 bwSync:4577 drawCoatDome:4592 addDome:4599 drawDomes:4603 drawCoatArc:4610 domeShatter:4632 drawBuilding:4640 drawBaseBar:4675 hexRGB:4684 lighten:4685 glowSpr:4690 glowAt:4697 assetImg:4707 assetSpr:4717 baseSpr:4727 glyphSpr:4736 pxImg:4768 pxSpr:4775 enemySpr:4796
  var: codexETab:4306 ENEMY_DEX:4307 BOSS_DEX:4320 ABIL_DEX:4324 STATUS_DEX:4345 COMBO_MAIN:4403 ROLE_COL:4422 CARD_BRIEF:4493 TERSE_SUB:4495 WEAP_BRIEF:4497 DOMES:4598 NEON:4682 GLOW_C:4683 LETTER:4698 GLY_C:4699 ASSET_ON:4703 BASE_SC:4726 ASSET_PX_ON:4752 PX_OFF:4767
[L4798] 챕터 맵 (b303): 450×800 WebP 10장 내장 (챕터당 1장
  fn: mapImg:4810 mapBg:4816 bgBuild:4836 drawBg:4863 cst:4870 drawChassis:4871 ownD:4905 drawRobotBody:4906 drawZapPath:4977 drawRobot:5010 drawFunnel:5016 drawEnemy:5027 drawMets:5101 drawSfxWorld:5120 drawSfxScreen:5193 drawLase:5222 drawWells:5255 drawFxAdd:5279 drawWorld:5472 btn:5538
  var: ASSET_MAP_ON:4799 BG_CV:4835 BEAMSTYLE:5093
[L5544] 플레이 기록(텔레메트리)
  fn: tmAgg:5546 drawTm2:5558 drawTm:5569 tmCopy:5606 consOpen:5614 consApply:5615 consWrap:5618 drawCons:5620 consClick:5641 tutOpen:5657 tutClose:5658 drawTut:5659 drawPause:5692 drawHud:5710 drawUltBtn:5742 bkCode:5768 bkOpen:5769 lobbyNote:5789 loPmsg:5790 loSet:5791 loSame:5792 loCombos:5793 drawLoIcons:5794 drawLoRowBox:5798 drawLoBtn:5799 drawLoNames:5800 loRecipeLines:5801 loComboLine:5814 drawPresets:5815 presetsClick:5861 drawPager:5885 pagerHit:5889 loadoutClick:5890 lobbyBack:5905 lobbyBtn:5906 tmKey:5908 tmCard:5909 pickSync:5910 drawOverlay:5911 leafPath:6207 drawDpsGraph:6212
  var: tmArm:5545 consView:5613 TUT_KEY:5650 TUT_PAGES:5651 LROWS:5758 LR:5759 LO_PRESETS:5760 loPopR:5767 CARD_Y:5907
[L6253] b264: 인트로 + 버튼 연출
  fn: nowS:6257 eo:6258 ixSeed:6259 ixShuffle:6272 ixPoly:6277 ixGlowText:6278 drawIntro:6287 btnFx:6406 drawBtnFx:6418 ctaFx:6435 drawTrans:6445 lobbyMin:6457 lobbyUnl1:6458 mpTutSeen:6460 sortieLay:6461 lobbyDemo:6478 lobbyUiFade:6524 loRowOn:6525 hubBtns:6526 lobbyHubDraw:6531 drawStagePreview:6569 drawCharsPage:6591 render:6613 drawMpPickInfo:6634
  var: FXOK:6254 INTRO:6255 BTNREC:6256 IX_EN:6260 SORT_LV:6459 DEMO:6477 LOBBY_UI:6523 CHD:6590
[L6655] input
  fn: toLocal:6656 inRect:6660 pidOf:6662 pickTap:6664 pdMain:6704 uiRelease:6827
  var: uiPid:6661 PK:6663
[L6844] online (호스트 권위 · 스냅샷 동기화)
  fn: netRep:6846 netSend:6852 netClose:6853 netPeerLost:6859 netOpened:6863 netUnwrap:6868 netRoomOpen:6869 netMkTr:6879 netHostRoom:6882 netJoinRoom:6903 netHasRoom:6920 netHost:6921 netJoin:6922 netLoadPeer:6923 netPeerOpts:6931 netWrapPeer:6932 netHostPeer:6935 netJoinPeer:6960 netWatch:6978 netSendR:6992 netStartUI:6997 netRecv:7001 netSnd:7014 netHostTick:7019 netApply:7027 netCap:7040 netInterp:7048 netExtrap:7062 netGuestFrame:7070 netUIClick:7083 drawNetUI:7104 drawNetLost:7138
  var: NET_SKIP:6845 NET_ARR:7039
[L7143] loop
  fn: frame:7145
  var: SPEEDS:7144

