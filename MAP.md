# 코드 지도 (MAP.md)
> 용도: index.html의 섹션·함수·변수 줄번호 목차. 자동 생성 파일이므로 직접 수정하지 말고 `python3 tools/mkmap.py index.html` 로 갱신.


이 주석의 용도: 게임 코드 검색을 빠르게 하는 목차(자동 생성, 게임 동작과 무관). 파일 설명은 tools/README.md 참고.
CODE MAP (자동 생성: python3 tools/mkmap.py) · 줄번호=이 파일 기준 · 총 7485줄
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
  fn: chOf:410 stLabel:411 stDifAt:412 stgDmAt:415 chNm:416 chFxTxt:417 stFirstGold:425 wUnl:427 stOpen:428 stHeatMax:429 wMul:430 wGold:431 wShard:432 shcSet:434 wShAvail:435 shopOff:438 shopWin:439 shopNext:440 shopBase:441 shopGen:442 shopCheck:452 shopBuy:453 shopName:459 wShPay:460 stComShard:461 stBonus:462 stShard:463
  var: NCH:392 CHAP:394 WTAG:407 FXN:408 CHC:409 DIF_HP:414 WUNL:426 SHC_USE:433 SHOP_H:437 FIRST_GOLD:464
[L465] 분석 이벤트: 로컬 링버퍼 + (앱) Firebase 브리지
  fn: trL:469 langSet:477 faPlugin:480 consSetPlugin:481 trackBoot:482 trackProps:483 track:484 trackUserProps:496 chKitCost:500 chPct:501 chDesc:502 chf:503
  var: LANG_KEY:466 _enRe:468 AN_KEY:478 meta:497 CHARS:498 CH_MAXLV:499 metaSave:504
[L505] 피로도 / 계정 레벨 (설정값은 STAM에 모아둠)
  fn: stamMax:507 xpNeed:508 stamEv:509 stamTake:510 stamSync:511 stamNext:522 stamGainXp:523 devTap:532 stamStart:534 adToday:546 adLeft:547 stamAd:549 loadoutList:563 loadMeta:569 saveMeta:609 metaCost:613 heatHp:614 heatSp:615 heatCnt:616 runRamp:617 lateHp:619 stDif:620 runHp:621 runSp:622 runCnt:623 stgDm:624 baseMaxOf:625 mD:626 mC:627 chCur:628 envDm:629 envBlast:630 envEnemy:631 dm:632 relMul:633 cm:641 plOf:644 mpInit:645 plRun:651 nearRobotX:665 setTarget:666 makeState:667 tmSh:686 tmMs:687 tmHt:688 tmInc:689 startWave:690 bvPick:738 addMinions:739 bossBV:752 newGame:773
  var: STAM:506 DEVUI:531 playMode:533 AD_DAILY:545 LO_N:562 MP_HP:618 DRAW_PL:643 WAVE_GAP:684 WAVE_SHIFT:685 MUT:718 MUT_P:725 BV:726 testWave:772
[L799] positions
  fn: mpos:800 nearest:821
[L832] effects
  fn: burst:833 addDebris:839 drawDebris:845 plasImpact:856 addImpact:862 addExplosion:869 fxBlast:876 addTrauma:883 addFreeze:884 addBeam:885 floatText:889 coatAng:890 coatArc:891 drawCoatFx:896 coatFx:937 barrierFx:951 shieldFx:957 slashFx:964 lzFx:970 resMul:987 durMul:994 hit:995
  var: SHOCK_T:972 ENEMY_RES:974 ETAG:985 FLD_RES:986
[L1051] ray helper
  fn: rayHits:1052
[L1066] weapons
  fn: mgHitFx:1067 clusFx:1076 mgRicochet:1087 updMG:1096 microBoom:1124 updBullets:1137 fireBeamShot:1219 updBeam:1232 updBolts:1250 updGrenade:1288 updMissile:1324
  var: DRONE_MG:1095
[L1343] 재밍: 미사일 계통 탄을 옆으로 튕겨냄
  fn: jamReady:1345 jamDeflect:1346 explodeMissile:1358 explodeMissile0:1359 updMissiles:1386
  var: JAM_CD:1344 MIS_R:1357
[L1422] 멀티 록온 미사일
  fn: lkN:1441 lkDmg:1442 lkLive:1443 lkState:1444 lkRetarget:1445 lkFire:1450 lkZone:1465 lkHit:1471 lkHit0:1472 updLockon:1504 drawLockon:1571 beamStopFx:1607 updMega:1615 genZap:1678 zapFan:1693 zapR:1694 inZapSector:1695 segDist:1700 updLightning:1705 funSlot:1760 funMulti:1774 funBurst:1776 funAmmo:1777 funShots:1778 updFunnels:1780
  var: SWEEP_MUL:1423 GEN:1424 NEWSP:1426 NF_STEP:1439 LK_CD:1440 BEAM_SPL_R:1606 ZAP_STUN:1704 FUN_MULTI_PEN:1773 FUN_TRIG_Y:1779
[L1853] EMP pulse
  fn: empRange:1856 empStrip:1857 empTick:1870 updEmp:1886 drawEmps:1944
  var: OVLD_T:1854 EMP_DMG:1855
[L1963] vibration ball
  fn: vibMode:1966 vibR:1967 vibTick:1968 vibDmg:1969 vibShape:1970 vibPulse:1976 lzMode:1986 lzCap:1987 lzDps:1988 lzKeep:1989 lzDrop:1990 sfxAdd:1993 fodRoll:1994 updTides:2038 updMets:2057 lzTick:2081 updLase:2108 vibSlowAmt:2136 vibSlow:2137 updVib:2142 drawVibBall:2185 drawVib:2206 clusterTarget:2212 holeImp:2228 holeSpawn:2230 updHole:2236 updOrbsWells:2251
  var: VIB_SPD:1964 VIB_MAXLV:1965 LZ_TICK:1985 FOD:1991 TIDE_DUR:1992 HOLE_SHR:2229
[L2338] ultimate
  fn: ultDmg:2339 fireUlt:2340 ultHit:2359 updUlt:2365
  var: ULT_ON:2358
[L2465] enemies / waves
  fn: makeEnemy:2473 spawnBoss:2480 gradeForRuns:2513 pickKinds:2514 subsetKinds:2527 spawnEnemy:2537
  var: ENEMY_SPEED:2466 HOLE_GROW:2467 BAR:2468 BOSS:2469 BOSS_SAFE_Y:2479 ENEMY_SCALE:2499 KINDS:2500
[L2566] enemy attacks
  fn: robotHit:2567 damageBase:2568 fireGun:2587 updEBullets:2596 startEBeam:2605 updEBeams:2611 alliesOf:2633 supportFx:2636 sk0:2641 supportAI:2642 breachFx:2681 meleeAI:2700 enemyAI:2722 metaTot:2736 spOpen:2737 spHint:2738 ftCombo:2743 ftTrees:2744 ftTagIt:2747 ftInject:2748 ftAfterPick:2776 ftTick:2783 buildCards:2797 mgShare:2890 mpKeys:2894 mpBld:2895 mpBegin:2904 mpMirror:2913 mpChoose:2917 mpPickTick:2938 buildRelicCards:2947
  var: HASTE_R:2640 MINION:2698 MELEE:2699 BUILD_ID:2733 MEGA_MAXM:2734 SPLV:2735 FT_TREES:2742 MG_VOL:2889
[L2956] 신규 무기 6종 (초안 수치)
  fn: nwClear:2958 XT:2959 slowApply:2961 afflicted:2962 tagNm:2965 stageKindList:2966 weakTagsOf:2967 strongTagsOf:2968 stageWeakSet:2969 weaponWeakTag:2970 scanBonus:2971 nwAng:2972 nwDeath:2973 dgBeams:2992 dgHitFx:3010 domeUpdate:3016 updDrone:3035 updScan:3092 cryoBurst:3116 microCryo:3146 updCryo:3157 railTarget:3183 railBolt:3189 railBoltHit:3226 updRail:3246 flameGren:3286 updFlame:3293 mineBoom:3338 updMine:3354 debuffTick:3385 updNW:3388 cfx:3401 jag:3402 polyl:3403 polyStar:3404 updCmb:3405 drawCmb:3410 drawNW:3534 updateGame:3665 comboPickFx:3789 drawFlameBorder:3802 tmRecord:3819 tmLoad:3837 endGame:3838 updateFx:3871
  var: NW_CD:2957 TAGN:2964 DGB:2991 DOME:3015 RLIT_DELAY:3188
[L3917] draw
  fn: poly:3918 line:3926 rectSt:3932 circ:3936 wrapKo:3941 txt:4075
  var: EN_DICT:3956
[L4083] icon library (unit space, neon line-art)
  fn: icOpen:4084 icL:4085 icC:4086 icA:4087 icS:4088 icBolt:4089 icStar:4090 icArrow:4091 icEn:4092 icM:4099 icSpark:4100 icTr:4101 icMis:4102 drawWIcon:4110 drawGlyph:4208 icPlate:4270 icPips:4275 wSpec:4311 codexTotal:4316 drawStar:4317 drawStars:4323 codexChip:4324 codexChipL:4332
  var: FAMN:4284 CODEX:4285 WSPEC:4306 CODEX_AX:4315 codexSel:4340
[L4341] 적 도감
  fn: codexTabs:4369 polyIcon:4376 drawStatusDex:4382 drawCodexE:4396 spGlyph:4440 spMax:4448 comboHints:4454 roleBadge:4459 cardSub:4460 cardEffect:4474 drawOwnedPanel:4481 terseOf:4532 cardDesc:4534 relAff:4549 drawRelAff:4557 drawCardIcon:4564 bwPos:4612 bwSync:4613 drawCoatDome:4628 addDome:4635 drawDomes:4639 drawCoatArc:4646 domeShatter:4668 bzOf:4678 bdInit:4679 bdLvl:4692 bdPulse:4693 bdCracks:4694 bdSmoke:4702 bdFire:4709 drawWing:4721 bdCenterFx:4741 drawBuilding:4745 drawBaseBar:4782 hexRGB:4791 lighten:4792 glowSpr:4797 glowAt:4804 assetImg:4814 assetSpr:4824 baseSpr:4834 glyphSpr:4843 pxImg:4875 pxSpr:4882 enemySpr:4903
  var: codexETab:4342 ENEMY_DEX:4343 BOSS_DEX:4356 ABIL_DEX:4360 STATUS_DEX:4381 COMBO_MAIN:4439 ROLE_COL:4458 CARD_BRIEF:4529 TERSE_SUB:4531 WEAP_BRIEF:4533 DOMES:4634 BZ:4677 NEON:4789 GLOW_C:4790 LETTER:4805 GLY_C:4806 ASSET_ON:4810 BASE_SC:4833 ASSET_PX_ON:4859 PX_OFF:4874
[L4905] 챕터 맵 (b303): 450×800 WebP 10장 내장 (챕터당 1장
  fn: mapImg:4917 mapBg:4923 bgBuild:4943 drawBg:4970 cst:4977 drawChassis:4978 ownD:5012 sockR:5018 loadCharSock:5028 loadCharSockPack:5035 loadRigPack:5038 wSprOf:5053 rigArm:5054 charSprOn:5058 charSockSet:5059 flipOf:5142 updFlip:5143 updArm:5151 sockKey:5165 sockAssign:5166 sockLocal:5176 podLocal:5177 armOf:5183 armClamp:5184 armHand:5186 wSpot:5192 mgSide:5196 mgMuzzle:5197 drawMgMuzzles:5199 weaponMuzzle:5201 drawWeaponAt:5208 drawRigArm:5217 wLayer:5222 drawRobotBody:5223 drawZapPath:5244 drawRobot:5277 drawFunnel:5283 drawEnemy:5294 drawMets:5368 drawSfxWorld:5387 drawSfxScreen:5460 drawLase:5489 drawWells:5522 drawFxAdd:5546 drawWorld:5739 btn:5805
  var: ASSET_MAP_ON:4906 BG_CV:4942 SOCK_BOX:5017 CHAR_SOCK_VEC:5019 CHAR_SOCK_SPR:5027 RIG_IMG:5037 WSPR:5051 CHAR_B64:5056 CHAR_PACK:5060 RIG_PACK:5063 WORDER:5066 WPREF:5067 WANCH:5068 WMZ:5069 WBEHIND:5070 SOCK_DBG:5071 WD:5072 FLIP_DZ:5141 WH:5178 ARM_PV:5182 MG_SIDE:5195 BEAMSTYLE:5360
[L5811] 플레이 기록(텔레메트리)
  fn: tmAgg:5813 drawTm2:5825 drawTm:5836 tmCopy:5873 consOpen:5881 consApply:5882 consWrap:5885 drawCons:5887 consClick:5908 tutOpen:5924 tutClose:5925 drawTut:5926 drawPause:5959 drawHud:5977 drawUltBtn:6021 bkCode:6047 bkOpen:6048 lobbyNote:6068 loPmsg:6069 loSet:6070 loSame:6071 loCombos:6072 drawLoIcons:6073 drawLoRowBox:6077 drawLoBtn:6078 drawLoNames:6079 loRecipeLines:6080 loComboLine:6093 drawPresets:6094 presetsClick:6140 drawPager:6164 pagerHit:6168 loadoutClick:6169 lobbyBack:6184 lobbyBtn:6185 tmKey:6187 tmCard:6188 pickSync:6189 drawOverlay:6190 leafPath:6487 drawDpsGraph:6492
  var: tmArm:5812 consView:5880 TUT_KEY:5917 TUT_PAGES:5918 LROWS:6037 LR:6038 LO_PRESETS:6039 loPopR:6046 CARD_Y:6186
[L6533] b264: 인트로 + 버튼 연출
  fn: nowS:6537 eo:6538 ixSeed:6539 ixShuffle:6552 ixPoly:6557 ixGlowText:6558 drawIntro:6567 btnFx:6686 drawBtnFx:6698 ctaFx:6715 drawTrans:6725 lobbyMin:6737 lobbyUnl1:6738 mpTutSeen:6740 sortieLay:6741 lobbyDemo:6758 lobbyUiFade:6804 loRowOn:6805 hubBtns:6806 lobbyHubDraw:6811 drawStagePreview:6849 shopRect:6871 shopBtn:6873 drawShopPage:6874 drawCharsPage:6900 render:6922 drawMpPickInfo:6943
  var: FXOK:6534 INTRO:6535 BTNREC:6536 IX_EN:6540 SORT_LV:6739 DEMO:6757 LOBBY_UI:6803 CHD:6870 shopSel:6872
[L6964] input
  fn: toLocal:6965 inRect:6969 pidOf:6971 pickTap:6973 pdMain:7013 uiRelease:7141
  var: uiPid:6970 PK:6972
[L7158] online (호스트 권위 · 스냅샷 동기화)
  fn: netRep:7160 netSend:7166 netClose:7167 netPeerLost:7173 netOpened:7177 netUnwrap:7182 netRoomOpen:7183 netMkTr:7193 netHostRoom:7196 netJoinRoom:7217 netHasRoom:7234 netHost:7235 netJoin:7236 netLoadPeer:7237 netPeerOpts:7245 netWrapPeer:7246 netHostPeer:7249 netJoinPeer:7274 netWatch:7292 netSendR:7306 netStartUI:7311 netRecv:7315 netSnd:7328 netHostTick:7333 netApply:7341 netCap:7354 netInterp:7362 netExtrap:7376 netGuestFrame:7384 netUIClick:7397 drawNetUI:7418 drawNetLost:7452
  var: NET_SKIP:7159 NET_ARR:7353
[L7457] loop
  fn: frame:7459
  var: SPEEDS:7458

