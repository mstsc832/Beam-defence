# 코드 지도 (MAP.md)
> 용도: index.html의 섹션·함수·변수 줄번호 목차. 자동 생성 파일이므로 직접 수정하지 말고 `python3 tools/mkmap.py index.html` 로 갱신.


이 주석의 용도: 게임 코드 검색을 빠르게 하는 목차(자동 생성, 게임 동작과 무관). 파일 설명은 tools/README.md 참고.
CODE MAP (자동 생성: python3 tools/mkmap.py) · 줄번호=이 파일 기준 · 총 7330줄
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
  fn: mpos:775 nearest:796
[L807] effects
  fn: burst:808 addDebris:814 drawDebris:820 plasImpact:831 addImpact:837 addExplosion:844 fxBlast:851 addTrauma:858 addFreeze:859 addBeam:860 floatText:864 coatAng:865 coatArc:866 drawCoatFx:871 coatFx:912 barrierFx:926 shieldFx:932 slashFx:939 lzFx:945 resMul:962 durMul:969 hit:970
  var: SHOCK_T:947 ENEMY_RES:949 ETAG:960 FLD_RES:961
[L1026] ray helper
  fn: rayHits:1027
[L1041] weapons
  fn: mgHitFx:1042 clusFx:1051 mgRicochet:1062 updMG:1071 microBoom:1099 updBullets:1112 fireBeamShot:1194 updBeam:1207 updBolts:1225 updGrenade:1263 updMissile:1299
  var: DRONE_MG:1070
[L1318] 재밍: 미사일 계통 탄을 옆으로 튕겨냄
  fn: jamReady:1320 jamDeflect:1321 explodeMissile:1333 explodeMissile0:1334 updMissiles:1361
  var: JAM_CD:1319 MIS_R:1332
[L1397] 멀티 록온 미사일
  fn: lkN:1416 lkDmg:1417 lkLive:1418 lkState:1419 lkRetarget:1420 lkFire:1425 lkZone:1440 lkHit:1446 lkHit0:1447 updLockon:1479 drawLockon:1546 beamStopFx:1582 updMega:1590 genZap:1653 zapFan:1668 zapR:1669 inZapSector:1670 segDist:1675 updLightning:1680 funSlot:1735 funMulti:1749 funBurst:1751 funAmmo:1752 funShots:1753 updFunnels:1755
  var: SWEEP_MUL:1398 GEN:1399 NEWSP:1401 NF_STEP:1414 LK_CD:1415 BEAM_SPL_R:1581 ZAP_STUN:1679 FUN_MULTI_PEN:1748 FUN_TRIG_Y:1754
[L1828] EMP pulse
  fn: empRange:1831 empStrip:1832 empTick:1845 updEmp:1861 drawEmps:1919
  var: OVLD_T:1829 EMP_DMG:1830
[L1938] vibration ball
  fn: vibMode:1941 vibR:1942 vibTick:1943 vibDmg:1944 vibShape:1945 vibPulse:1951 lzMode:1961 lzCap:1962 lzDps:1963 lzKeep:1964 lzDrop:1965 sfxAdd:1968 fodRoll:1969 updTides:2013 updMets:2032 lzTick:2056 updLase:2083 vibSlowAmt:2111 vibSlow:2112 updVib:2117 drawVibBall:2160 drawVib:2181 clusterTarget:2187 holeImp:2203 holeSpawn:2205 updHole:2211 updOrbsWells:2226
  var: VIB_SPD:1939 VIB_MAXLV:1940 LZ_TICK:1960 FOD:1966 TIDE_DUR:1967 HOLE_SHR:2204
[L2313] ultimate
  fn: ultDmg:2314 fireUlt:2315 ultHit:2334 updUlt:2340
  var: ULT_ON:2333
[L2440] enemies / waves
  fn: makeEnemy:2448 spawnBoss:2455 gradeForRuns:2488 pickKinds:2489 subsetKinds:2502 spawnEnemy:2512
  var: ENEMY_SPEED:2441 HOLE_GROW:2442 BAR:2443 BOSS:2444 BOSS_SAFE_Y:2454 ENEMY_SCALE:2474 KINDS:2475
[L2541] enemy attacks
  fn: robotHit:2542 damageBase:2543 fireGun:2562 updEBullets:2571 startEBeam:2580 updEBeams:2586 alliesOf:2608 supportFx:2611 sk0:2616 supportAI:2617 breachFx:2656 meleeAI:2675 enemyAI:2697 metaTot:2711 spOpen:2712 spHint:2713 ftCombo:2718 ftTrees:2719 ftTagIt:2722 ftInject:2723 ftAfterPick:2751 ftTick:2758 buildCards:2772 mgShare:2865 mpKeys:2869 mpBld:2870 mpBegin:2879 mpMirror:2888 mpChoose:2892 mpPickTick:2913 buildRelicCards:2922
  var: HASTE_R:2615 MINION:2673 MELEE:2674 BUILD_ID:2708 MEGA_MAXM:2709 SPLV:2710 FT_TREES:2717 MG_VOL:2864
[L2931] 신규 무기 6종 (초안 수치)
  fn: nwClear:2933 XT:2934 slowApply:2936 afflicted:2937 tagNm:2940 stageKindList:2941 weakTagsOf:2942 strongTagsOf:2943 stageWeakSet:2944 weaponWeakTag:2945 scanBonus:2946 nwAng:2947 nwDeath:2948 dgBeams:2967 dgHitFx:2985 domeUpdate:2991 updDrone:3010 updScan:3067 cryoBurst:3091 microCryo:3121 updCryo:3132 railTarget:3158 railBolt:3164 railBoltHit:3201 updRail:3221 flameGren:3261 updFlame:3268 mineBoom:3313 updMine:3329 debuffTick:3360 updNW:3363 cfx:3376 jag:3377 polyl:3378 polyStar:3379 updCmb:3380 drawCmb:3385 drawNW:3509 updateGame:3640 comboPickFx:3764 drawFlameBorder:3777 tmRecord:3794 tmLoad:3812 endGame:3813 updateFx:3846
  var: NW_CD:2932 TAGN:2939 DGB:2966 DOME:2990 RLIT_DELAY:3163
[L3892] draw
  fn: poly:3893 line:3901 rectSt:3907 circ:3911 wrapKo:3916 txt:4040
  var: EN_DICT:3931
[L4048] icon library (unit space, neon line-art)
  fn: icOpen:4049 icL:4050 icC:4051 icA:4052 icS:4053 icBolt:4054 icStar:4055 icArrow:4056 icEn:4057 icM:4064 icSpark:4065 icTr:4066 icMis:4067 drawWIcon:4075 drawGlyph:4173 icPlate:4235 icPips:4240 wSpec:4276 codexTotal:4281 drawStar:4282 drawStars:4288 codexChip:4289 codexChipL:4297
  var: FAMN:4249 CODEX:4250 WSPEC:4271 CODEX_AX:4280 codexSel:4305
[L4306] 적 도감
  fn: codexTabs:4334 polyIcon:4341 drawStatusDex:4347 drawCodexE:4361 spGlyph:4405 spMax:4413 comboHints:4419 roleBadge:4424 cardSub:4425 cardEffect:4439 drawOwnedPanel:4446 terseOf:4497 cardDesc:4499 relAff:4514 drawRelAff:4522 drawCardIcon:4529 bwPos:4577 bwSync:4578 drawCoatDome:4593 addDome:4600 drawDomes:4604 drawCoatArc:4611 domeShatter:4633 bzOf:4643 bdInit:4644 bdLvl:4657 bdPulse:4658 bdCracks:4659 bdSmoke:4667 bdFire:4674 drawWing:4686 bdCenterFx:4706 drawBuilding:4710 drawBaseBar:4747 hexRGB:4756 lighten:4757 glowSpr:4762 glowAt:4769 assetImg:4779 assetSpr:4789 baseSpr:4799 glyphSpr:4808 pxImg:4840 pxSpr:4847 enemySpr:4868
  var: codexETab:4307 ENEMY_DEX:4308 BOSS_DEX:4321 ABIL_DEX:4325 STATUS_DEX:4346 COMBO_MAIN:4404 ROLE_COL:4423 CARD_BRIEF:4494 TERSE_SUB:4496 WEAP_BRIEF:4498 DOMES:4599 BZ:4642 NEON:4754 GLOW_C:4755 LETTER:4770 GLY_C:4771 ASSET_ON:4775 BASE_SC:4798 ASSET_PX_ON:4824 PX_OFF:4839
[L4870] 챕터 맵 (b303): 450×800 WebP 10장 내장 (챕터당 1장
  fn: mapImg:4882 mapBg:4888 bgBuild:4908 drawBg:4935 cst:4942 drawChassis:4943 ownD:4977 sockR:4983 loadCharSock:4993 loadCharSockPack:4998 charSprOn:5002 charSockSet:5003 sockKey:5080 sockAssign:5081 sockLocal:5091 podLocal:5092 wSpot:5095 weaponMuzzle:5097 drawWeaponAt:5103 drawRobotBody:5110 drawZapPath:5123 drawRobot:5156 drawFunnel:5162 drawEnemy:5173 drawMets:5247 drawSfxWorld:5266 drawSfxScreen:5339 drawLase:5368 drawWells:5401 drawFxAdd:5425 drawWorld:5618 btn:5684
  var: ASSET_MAP_ON:4871 BG_CV:4907 SOCK_BOX:4982 CHAR_SOCK_VEC:4984 CHAR_SOCK_SPR:4992 CHAR_B64:5000 CHAR_PACK:5004 WORDER:5006 WPREF:5007 WANCH:5008 WMZ:5009 WBEHIND:5010 SOCK_DBG:5011 WD:5012 WH:5093 BEAMSTYLE:5239
[L5690] 플레이 기록(텔레메트리)
  fn: tmAgg:5692 drawTm2:5704 drawTm:5715 tmCopy:5752 consOpen:5760 consApply:5761 consWrap:5764 drawCons:5766 consClick:5787 tutOpen:5803 tutClose:5804 drawTut:5805 drawPause:5838 drawHud:5856 drawUltBtn:5900 bkCode:5926 bkOpen:5927 lobbyNote:5947 loPmsg:5948 loSet:5949 loSame:5950 loCombos:5951 drawLoIcons:5952 drawLoRowBox:5956 drawLoBtn:5957 drawLoNames:5958 loRecipeLines:5959 loComboLine:5972 drawPresets:5973 presetsClick:6019 drawPager:6043 pagerHit:6047 loadoutClick:6048 lobbyBack:6063 lobbyBtn:6064 tmKey:6066 tmCard:6067 pickSync:6068 drawOverlay:6069 leafPath:6366 drawDpsGraph:6371
  var: tmArm:5691 consView:5759 TUT_KEY:5796 TUT_PAGES:5797 LROWS:5916 LR:5917 LO_PRESETS:5918 loPopR:5925 CARD_Y:6065
[L6412] b264: 인트로 + 버튼 연출
  fn: nowS:6416 eo:6417 ixSeed:6418 ixShuffle:6431 ixPoly:6436 ixGlowText:6437 drawIntro:6446 btnFx:6565 drawBtnFx:6577 ctaFx:6594 drawTrans:6604 lobbyMin:6616 lobbyUnl1:6617 mpTutSeen:6619 sortieLay:6620 lobbyDemo:6637 lobbyUiFade:6683 loRowOn:6684 hubBtns:6685 lobbyHubDraw:6690 drawStagePreview:6728 drawCharsPage:6750 render:6772 drawMpPickInfo:6793
  var: FXOK:6413 INTRO:6414 BTNREC:6415 IX_EN:6419 SORT_LV:6618 DEMO:6636 LOBBY_UI:6682 CHD:6749
[L6814] input
  fn: toLocal:6815 inRect:6819 pidOf:6821 pickTap:6823 pdMain:6863 uiRelease:6986
  var: uiPid:6820 PK:6822
[L7003] online (호스트 권위 · 스냅샷 동기화)
  fn: netRep:7005 netSend:7011 netClose:7012 netPeerLost:7018 netOpened:7022 netUnwrap:7027 netRoomOpen:7028 netMkTr:7038 netHostRoom:7041 netJoinRoom:7062 netHasRoom:7079 netHost:7080 netJoin:7081 netLoadPeer:7082 netPeerOpts:7090 netWrapPeer:7091 netHostPeer:7094 netJoinPeer:7119 netWatch:7137 netSendR:7151 netStartUI:7156 netRecv:7160 netSnd:7173 netHostTick:7178 netApply:7186 netCap:7199 netInterp:7207 netExtrap:7221 netGuestFrame:7229 netUIClick:7242 drawNetUI:7263 drawNetLost:7297
  var: NET_SKIP:7004 NET_ARR:7198
[L7302] loop
  fn: frame:7304
  var: SPEEDS:7303

