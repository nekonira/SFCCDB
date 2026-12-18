// Player data (split across mockDataPart1.js, mockDataPart2.js, and mockData.js)
window.INITIAL_PLAYERS = [].concat(
  window.INITIAL_PLAYERS_PART1 || [],
  window.INITIAL_PLAYERS_PART2 || [],
  [
  {
    id: 'p400',
    name: 'テオ・エルナンデス',
    readingName: 'てお・えるなんです',
    category: 'DF',
    mainPosition: 'LFB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'フランス',
    policy: 'ムービング',
    playStyle: '攻撃的LFB',
    playStyleLevel: 'Ⅱ',
    overall: 7358,
    maxOverall: 15649,
    baseStats: { shoot: 1206, pass: 1272, dribble: 1336, defense: 1338, physical: 1334, speed: 937 },
    detailStats: {
      shoot: { finishing: 398, power: 405, composure: 403 },
      pass: { shortPass: 425, longPass: 420, accuracy: 427 },
      dribble: { breakout: 449, keeping: 449, ballTouch: 438 },
      defense: { tackle: 455, interception: 446, marking: 437 },
      physical: { jumping: 434, contact: 446, stamina: 454 },
      speed: { running: 477, agility: 460 }
    },
    maxEnhanced: {
      overall: 15649,
      baseStats: { shoot: 2703, pass: 2841, dribble: 2869, defense: 2943, physical: 2903, speed: 2007 },
      detailStats: {
        shoot: { finishing: 897, power: 904, composure: 902 },
        pass: { shortPass: 948, longPass: 943, accuracy: 950 },
        dribble: { breakout: 960, keeping: 960, ballTouch: 949 },
        defense: { tackle: 990, interception: 981, marking: 972 },
        physical: { jumping: 945, contact: 969, stamina: 989 },
        speed: { running: 1012, agility: 995 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 1
    },
    skill: {
      name: 'チェーンカッター',
      rank: '銀',
      description: '発動エリア：中左中右・後左中右　/　発動条件：タックル時　/　タックル・コンタクト・マークUP'
    },
    abilities: [
      { name: 'ハイスピードスティール', rank: '金', description: '発動条件：好調　/　タックル・走力・敏捷性UP' },
      { name: 'エンドレスマーカー', rank: '銀', description: '発動条件：好調　/　マーク・スタミナUP' },
      { name: '瞬間の球際力', rank: '銅', description: '発動条件：好調　/　パスカット・コンタクトUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p401',
    name: 'マロ・ギュスト',
    readingName: 'まろ・ぎゅすと',
    category: 'DF',
    mainPosition: 'RFB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'フランス',
    policy: 'ムービング',
    playStyle: '守備的RFB',
    playStyleLevel: 'Ⅱ',
    overall: 7162,
    maxOverall: 15422,
    baseStats: { shoot: 1228, pass: 1206, dribble: 1315, defense: 1330, physical: 1239, speed: 936 },
    detailStats: {
      shoot: { finishing: 423, power: 385, composure: 420 },
      pass: { shortPass: 398, longPass: 416, accuracy: 392 },
      dribble: { breakout: 449, keeping: 421, ballTouch: 445 },
      defense: { tackle: 457, interception: 436, marking: 437 },
      physical: { jumping: 372, contact: 413, stamina: 454 },
      speed: { running: 474, agility: 462 }
    },
    maxEnhanced: {
      overall: 15422,
      baseStats: { shoot: 2725, pass: 2775, dribble: 2848, defense: 2935, physical: 2808, speed: 2006 },
      detailStats: {
        shoot: { finishing: 922, power: 884, composure: 919 },
        pass: { shortPass: 921, longPass: 939, accuracy: 915 },
        dribble: { breakout: 960, keeping: 932, ballTouch: 956 },
        defense: { tackle: 992, interception: 971, marking: 972 },
        physical: { jumping: 883, contact: 936, stamina: 989 },
        speed: { running: 1009, agility: 997 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 1
    },
    skill: {
      name: '熟練のインターセプト',
      rank: '銀',
      description: '発動エリア：中左中右・後左中右　/　発動条件：パスカット時　/　パスカット・敏捷性UP'
    },
    abilities: [
      { name: 'スピードクラッシャー', rank: '銀', description: '発動条件：好調　/　タックル・走力UP' },
      { name: '俊敏なマーカー', rank: '銀', description: '発動条件：好調　/　パスカット・敏捷性UP' },
      { name: 'ピッチの分断者', rank: '銅', description: '発動条件：絶好調　/　パスカット・スタミナUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p402',
    name: 'ブラッドリー・バルコラ',
    readingName: 'ぶらっどりー・ばるこら',
    category: 'FW',
    mainPosition: 'LW',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'フランス',
    policy: 'ムービング',
    playStyle: 'ドリブラーLW',
    playStyleLevel: 'Ⅱ',
    overall: 7294,
    maxOverall: 15550,
    baseStats: { shoot: 1334, pass: 1230, dribble: 1395, defense: 988, physical: 1162, speed: 946 },
    detailStats: {
      shoot: { finishing: 452, power: 439, composure: 443 },
      pass: { shortPass: 416, longPass: 411, accuracy: 403 },
      dribble: { breakout: 475, keeping: 461, ballTouch: 459 },
      defense: { tackle: 312, interception: 347, marking: 329 },
      physical: { jumping: 415, contact: 379, stamina: 368 },
      speed: { running: 473, agility: 473 }
    },
    maxEnhanced: {
      overall: 15550,
      baseStats: { shoot: 2891, pass: 2799, dribble: 2988, defense: 2497, physical: 2707, speed: 2016 },
      detailStats: {
        shoot: { finishing: 975, power: 950, composure: 966 },
        pass: { shortPass: 939, longPass: 934, accuracy: 926 },
        dribble: { breakout: 1010, keeping: 996, ballTouch: 982 },
        defense: { tackle: 823, interception: 846, marking: 828 },
        physical: { jumping: 926, contact: 890, stamina: 891 },
        speed: { running: 1008, agility: 1008 }
      }
    },
    playTendencies: {
      attack: 2, defense: -1, dribble: 2, shoot: 1, longShoot: 0,
      shortPass: 0, longPass: -1, throughPass: 0, cutIn: 1, keep: 1,
      delay: -1, rushOut: 1, feint: 2, press: 0
    },
    skill: {
      name: 'ジャックナイフ',
      rank: '銀',
      description: '発動エリア：前左右　/　発動条件：ドリブル時　/　突破力・キープ力UP　/　成功時に自身のシュート発生確率UP'
    },
    abilities: [
      { name: '俊敏なドリブラー', rank: '銀', description: '発動条件：好調　/　突破力・敏捷性UP' },
      { name: 'ムービングターゲット', rank: '銀', description: '発動条件：好調　/　キープ力・走力UP' },
      { name: 'ゴール前の落ち着き', rank: '銅', description: '発動条件：途中出場　/　決定力・ボールタッチUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p403',
    name: 'デサビ(配布)',
    readingName: 'でさび',
    category: 'DF',
    mainPosition: 'CB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'フランス',
    policy: 'ムービング',
    playStyle: 'ストッパー',
    playStyleLevel: 'Ⅱ',
    overall: 5461,
    maxOverall: 13047,
    baseStats: { shoot: 962, pass: 739, dribble: 724, defense: 1137, physical: 1149, speed: 729 },
    detailStats: {
      shoot: { finishing: 280, power: 401, composure: 281 },
      pass: { shortPass: 294, longPass: 259, accuracy: 186 },
      dribble: { breakout: 229, keeping: 250, ballTouch: 245 },
      defense: { tackle: 379, interception: 379, marking: 379 },
      physical: { jumping: 379, contact: 379, stamina: 391 },
      speed: { running: 382, agility: 347 }
    },
    maxEnhanced: {
      overall: 13047,
      baseStats: { shoot: 2186, pass: 2035, dribble: 1984, defense: 2469, physical: 2469, speed: 1593 },
      detailStats: {
        shoot: { finishing: 688, power: 809, composure: 689 },
        pass: { shortPass: 726, longPass: 691, accuracy: 618 },
        dribble: { breakout: 649, keeping: 670, ballTouch: 665 },
        defense: { tackle: 823, interception: 823, marking: 823 },
        physical: { jumping: 823, contact: 823, stamina: 823 },
        speed: { running: 814, agility: 779 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 1
    },
    skill: { name: '奮戦のタックル', rank: '銅', description: '発動エリア：中左中右・後左中右　/　発動条件：タックル時　/　タックル・マーク・ショートパスUP　/　成功時に自身のショートパス発生確率UP' },
    abilities: [
      { name: 'ボールハンター', rank: '銀', description: '発動条件：絶好調　/　タックル・マークUP' },
      { name: '上空の寸断者', rank: '銅', description: '発動条件：絶好調　/　パスカット・ジャンプUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p404',
    name: 'デジレ・ドゥエ',
    readingName: 'でじれ・どぅえ',
    category: 'MF',
    mainPosition: 'AM',
    subPositions: ['LW'],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'フランス',
    policy: 'ムービング',
    playStyle: 'アタッカー',
    playStyleLevel: 'Ⅲ',
    overall: 7486,
    maxOverall: 15616,
    baseStats: { shoot: 1330, pass: 1344, dribble: 1478, defense: 1105, physical: 1263, speed: 965 },
    detailStats: {
      shoot: { finishing: 455, power: 431, composure: 444 },
      pass: { shortPass: 441, longPass: 454, accuracy: 449 },
      dribble: { breakout: 493, keeping: 493, ballTouch: 492 },
      defense: { tackle: 352, interception: 371, marking: 382 },
      physical: { jumping: 405, contact: 423, stamina: 435 },
      speed: { running: 476, agility: 489 }
    },
    maxEnhanced: {
      overall: 15616,
      baseStats: { shoot: 2875, pass: 2925, dribble: 3047, defense: 2650, physical: 2832, speed: 1999 },
      detailStats: {
        shoot: { finishing: 966, power: 942, composure: 967 },
        pass: { shortPass: 976, longPass: 977, accuracy: 972 },
        dribble: { breakout: 1016, keeping: 1016, ballTouch: 1015 },
        defense: { tackle: 875, interception: 882, marking: 893 },
        physical: { jumping: 916, contact: 946, stamina: 970 },
        speed: { running: 987, agility: 1012 }
      }
    },
    playTendencies: {
      attack: 0, defense: 0, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 1, longPass: 0, throughPass: 0, cutIn: 0, keep: 0,
      delay: 0, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: '変速ギア', rank: '銀', description: '発動エリア：前中・中中　/　発動条件：ドリブル時　/　突破力・キープ力UP' },
    abilities: [
      { name: '変幻自在のドリブラー', rank: '金', description: '発動条件：好調　/　突破力・キープ力・ボールタッチUP' },
      { name: '快速のロングパサー', rank: '銀', description: '発動条件：好調　/　ロングパス・走力UP' },
      { name: '俊敏なパサー', rank: '銅', description: '発動条件：好調　/　ショートパス・敏捷性UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p405',
    name: 'エンゴロ・カンテ',
    readingName: 'えんごろ・かんて',
    category: 'MF',
    mainPosition: 'DM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'フランス',
    policy: 'ムービング',
    playStyle: 'ハードマーカーDM',
    playStyleLevel: 'Ⅱ',
    overall: 7471,
    maxOverall: 15681,
    baseStats: { shoot: 1125, pass: 1354, dribble: 1379, defense: 1454, physical: 1302, speed: 854 },
    detailStats: {
      shoot: { finishing: 378, power: 368, composure: 379 },
      pass: { shortPass: 472, longPass: 457, accuracy: 425 },
      dribble: { breakout: 458, keeping: 455, ballTouch: 466 },
      defense: { tackle: 485, interception: 489, marking: 480 },
      physical: { jumping: 382, contact: 435, stamina: 485 },
      speed: { running: 370, agility: 484 }
    },
    maxEnhanced: {
      overall: 15681,
      baseStats: { shoot: 2670, pass: 2959, dribble: 2912, defense: 3035, physical: 2871, speed: 1876 },
      detailStats: {
        shoot: { finishing: 889, power: 879, composure: 902 },
        pass: { shortPass: 1007, longPass: 992, accuracy: 960 },
        dribble: { breakout: 969, keeping: 966, ballTouch: 977 },
        defense: { tackle: 1020, interception: 1012, marking: 1003 },
        physical: { jumping: 893, contact: 958, stamina: 1020 },
        speed: { running: 881, agility: 995 }
      }
    },
    playTendencies: {
      attack: 0, defense: 0, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 1, longPass: 0, throughPass: 0, cutIn: 0, keep: 0,
      delay: 0, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: '奪還', rank: '銀', description: '発動エリア：中左中右・後左中右　/　発動条件：タックル時　/　タックル・マーク・ショートパスUP　/　成功時に自身のショートパス発生確率UP' },
    abilities: [
      { name: '不死鳥のタックル', rank: '金', description: '発動条件：好調　/　タックル・スタミナUP　/　ハーフタイムにスタミナ回復量が30％UP' },
      { name: 'ピッチの分断者', rank: '銀', description: '発動条件：絶好調　/　パスカット・スタミナUP' },
      { name: 'リスクヘッジパサー', rank: '銅', description: '発動条件：絶好調　/　ショートパス・マークUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p406',
    name: 'マクサンス・ラクロワ',
    readingName: 'まくさんす・らくろわ',
    category: 'DF',
    mainPosition: 'CB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'フランス',
    policy: 'ムービング',
    playStyle: 'ストッパー',
    playStyleLevel: 'Ⅱ',
    overall: 7170,
    maxOverall: 15458,
    baseStats: { shoot: 1002, pass: 1108, dribble: 1237, defense: 1394, physical: 1276, speed: 918 },
    detailStats: {
      shoot: { finishing: 308, power: 367, composure: 327 },
      pass: { shortPass: 377, longPass: 374, accuracy: 357 },
      dribble: { breakout: 416, keeping: 405, ballTouch: 416 },
      defense: { tackle: 446, interception: 473, marking: 475 },
      physical: { jumping: 452, contact: 452, stamina: 372 },
      speed: { running: 489, agility: 429 }
    },
    maxEnhanced: {
      overall: 15458,
      baseStats: { shoot: 2499, pass: 2677, dribble: 2770, defense: 2999, physical: 2869, speed: 1964 },
      detailStats: {
        shoot: { finishing: 807, power: 866, composure: 826 },
        pass: { shortPass: 900, longPass: 897, accuracy: 880 },
        dribble: { breakout: 927, keeping: 916, ballTouch: 927 },
        defense: { tackle: 981, interception: 1008, marking: 1010 },
        physical: { jumping: 987, contact: 987, stamina: 895 },
        speed: { running: 1012, agility: 952 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 1
    },
    skill: { name: '熟練のインターセプト', rank: '銀', description: '発動エリア：中左中右・後左中右　/　発動条件：パスカット時　/　パスカット・敏捷性UP' },
    abilities: [
      { name: '上空の寸断者', rank: '銀', description: '発動条件：好調　/　パスカット・ジャンプUP' },
      { name: 'ランニングマーカー', rank: '銀', description: '発動条件：絶好調　/　マーク・走力UP' },
      { name: 'ハードタックラー', rank: '銅', description: '発動条件：好調　/　タックル・コンタクトUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p407',
    name: 'グラニト・ジャカ',
    readingName: 'ぐらにと・じゃか',
    category: 'MF',
    mainPosition: 'DM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'スイス',
    policy: 'リアクション',
    playStyle: 'ハードマーカーDM',
    playStyleLevel: 'Ⅱ',
    overall: 6844,
    maxOverall: 14990,
    baseStats: { shoot: 1150, pass: 1362, dribble: 1262, defense: 1319, physical: 1306, speed: 670 },
    detailStats: {
      shoot: { finishing: 354, power: 410, composure: 386 },
      pass: { shortPass: 459, longPass: 458, accuracy: 445 },
      dribble: { breakout: 383, keeping: 411, ballTouch: 468 },
      defense: { tackle: 433, interception: 451, marking: 435 },
      physical: { jumping: 414, contact: 435, stamina: 457 },
      speed: { running: 340, agility: 330 }
    },
    maxEnhanced: {
      overall: 14990,
      baseStats: { shoot: 2695, pass: 2967, dribble: 2795, defense: 2900, physical: 2875, speed: 1692 },
      detailStats: {
        shoot: { finishing: 865, power: 921, composure: 909 },
        pass: { shortPass: 994, longPass: 993, accuracy: 980 },
        dribble: { breakout: 894, keeping: 922, ballTouch: 979 },
        defense: { tackle: 968, interception: 974, marking: 958 },
        physical: { jumping: 925, contact: 958, stamina: 992 },
        speed: { running: 851, agility: 841 }
      }
    },
    playTendencies: {
      attack: 0, defense: 0, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 1, longPass: 0, throughPass: 0, cutIn: 0, keep: 0,
      delay: 0, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: '絶好の楔', rank: '銀', description: '発動エリア：中左中右・後左中右　/　発動条件：AM・CFの選手へのショートパス・ロングパス時　/　ロングパス・キック精度・ショートパスUP　/　成功時に受け手のショートパス発生確率UP' },
    abilities: [
      { name: '不屈のキッカー', rank: '銀', description: '発動条件：好調　/　キック精度・スタミナUP' },
      { name: '長短のキック', rank: '銀', description: '発動条件：途中出場　/　ショートパス・ロングパスUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p408',
    name: 'クリスティアーノ・ロナウド(2026)',
    readingName: 'くりすてぃあーの・ろなうど',
    category: 'FW',
    mainPosition: 'CF',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'ポルトガル',
    policy: 'カウンター',
    playStyle: 'ストライカー',
    playStyleLevel: 'Ⅲ',
    overall: 7778,
    maxOverall: 15972,
    baseStats: { shoot: 1487, pass: 1403, dribble: 1470, defense: 792, physical: 1417, speed: 963 },
    detailStats: {
      shoot: { finishing: 502, power: 487, composure: 498 },
      pass: { shortPass: 452, longPass: 444, accuracy: 507 },
      dribble: { breakout: 501, keeping: 487, ballTouch: 482 },
      defense: { tackle: 264, interception: 264, marking: 264 },
      physical: { jumping: 509, contact: 476, stamina: 432 },
      speed: { running: 488, agility: 475 }
    },
    maxEnhanced: {
      overall: 15972,
      baseStats: { shoot: 3092, pass: 2936, dribble: 3051, defense: 2289, physical: 2998, speed: 2009 },
      detailStats: {
        shoot: { finishing: 1037, power: 1022, composure: 1033 },
        pass: { shortPass: 963, longPass: 955, accuracy: 1018 },
        dribble: { breakout: 1024, keeping: 1010, ballTouch: 1017 },
        defense: { tackle: 763, interception: 763, marking: 763 },
        physical: { jumping: 1032, contact: 1011, stamina: 955 },
        speed: { running: 1011, agility: 998 }
      }
    },
    playTendencies: {
      attack: 1, defense: -1, dribble: 0, shoot: 1, longShoot: 0,
      shortPass: 0, longPass: 0, throughPass: 0, cutIn: 0, keep: 0,
      delay: -1, rushOut: 0, feint: 0, press: -1
    },
    skill: { name: 'アンストッパブルショット', rank: '金', description: '発動エリア：前中　/　発動条件：シュート時　/　決定力・キック力・冷静さUP' },
    abilities: [
      { name: 'カピタォン・アルティリェイロ', rank: '金', description: '発動条件：キャプテンに指定　/　CF・LW・RWのカウンター選手が冷静さ・突破力UP' },
      { name: '冷静なフィニッシュ', rank: '銀', description: '発動条件：好調　/　決定力・冷静さUP' },
      { name: '跳躍のステップ', rank: '銀', description: '発動条件：好調　/　ジャンプ・敏捷性UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p409',
    name: 'ヴィティーニャ',
    readingName: 'ゔぃてぃーにゃ',
    category: 'MF',
    mainPosition: 'DM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'ポルトガル',
    policy: 'カウンター',
    playStyle: 'パサーDM',
    playStyleLevel: 'Ⅲ',
    overall: 7525,
    maxOverall: 15753,
    baseStats: { shoot: 1184, pass: 1446, dribble: 1506, defense: 1333, physical: 1138, speed: 904 },
    detailStats: {
      shoot: { finishing: 409, power: 366, composure: 409 },
      pass: { shortPass: 488, longPass: 485, accuracy: 473 },
      dribble: { breakout: 501, keeping: 504, ballTouch: 501 },
      defense: { tackle: 409, interception: 464, marking: 460 },
      physical: { jumping: 283, contact: 368, stamina: 487 },
      speed: { running: 399, agility: 505 }
    },
    maxEnhanced: {
      overall: 15753,
      baseStats: { shoot: 2729, pass: 3051, dribble: 3039, defense: 2914, physical: 2707, speed: 1926 },
      detailStats: {
        shoot: { finishing: 920, power: 877, composure: 932 },
        pass: { shortPass: 1023, longPass: 1020, accuracy: 1008 },
        dribble: { breakout: 1012, keeping: 1015, ballTouch: 1012 },
        defense: { tackle: 944, interception: 987, marking: 983 },
        physical: { jumping: 794, contact: 891, stamina: 1022 },
        speed: { running: 910, agility: 1016 }
      }
    },
    playTendencies: {
      attack: 1, defense: 0, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 2, longPass: -1, throughPass: 0, cutIn: 0, keep: 0,
      delay: 0, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: 'クリティカルウェッジ', rank: '金', description: '発動エリア：中左中右・後左中右　/　発動条件：CF・AMの選手へのパス時　/　ロングパス・キック精度・ショートパスUP　/　成功時に受け手のショートパス発生確率UP　/　ドリブル・ショートパススキル所持者優先' },
    abilities: [
      { name: '変幻のパサー', rank: '金', description: '発動条件：好調　/　ショートパス・ロングパス・ボールタッチUP' },
      { name: '無限のアジリティ', rank: '銀', description: '発動条件：好調　/　スタミナ・敏捷性UP' },
      { name: '懐の深いロングパサー', rank: '銅', description: '発動条件：絶好調　/　ロングパス・キープ力UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p410',
    name: 'ネルソン・セメド',
    readingName: 'ねるそん・せめど',
    category: 'DF',
    mainPosition: 'RFB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'ポルトガル',
    policy: 'カウンター',
    playStyle: '攻撃的RFB',
    playStyleLevel: 'Ⅲ',
    overall: 7130,
    maxOverall: 15390,
    baseStats: { shoot: 1189, pass: 1244, dribble: 1371, defense: 1290, physical: 1259, speed: 919 },
    detailStats: {
      shoot: { finishing: 396, power: 393, composure: 400 },
      pass: { shortPass: 418, longPass: 410, accuracy: 416 },
      dribble: { breakout: 459, keeping: 462, ballTouch: 450 },
      defense: { tackle: 446, interception: 425, marking: 419 },
      physical: { jumping: 395, contact: 422, stamina: 442 },
      speed: { running: 459, agility: 460 }
    },
    maxEnhanced: {
      overall: 15390,
      baseStats: { shoot: 2686, pass: 2813, dribble: 2904, defense: 2895, physical: 2828, speed: 1989 },
      detailStats: {
        shoot: { finishing: 895, power: 892, composure: 899 },
        pass: { shortPass: 941, longPass: 933, accuracy: 939 },
        dribble: { breakout: 970, keeping: 973, ballTouch: 961 },
        defense: { tackle: 981, interception: 960, marking: 954 },
        physical: { jumping: 906, contact: 945, stamina: 977 },
        speed: { running: 994, agility: 995 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 1
    },
    skill: { name: '演出のアーティスト', rank: '金', description: '発動エリア：中左右・後左右　/　発動条件：ドリブル時　/　突破力・ショートパスUP　/　成功時に自身のショートパス発生確率UP' },
    abilities: [
      { name: 'スピードランナー', rank: '銀', description: '発動条件：好調　/　走力・敏捷性UP' },
      { name: 'ボールハンター', rank: '銀', description: '発動条件：絶好調　/　タックル・マークUP' },
      { name: '奪取のターゲットマン', rank: '銅', description: '発動条件：好調　/　キープ力・パスカットUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p411',
    name: 'レナト・ベイガ',
    readingName: 'れなと・べいが',
    category: 'DF',
    mainPosition: 'CB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'ポルトガル',
    policy: 'カウンター',
    playStyle: 'ストッパー',
    playStyleLevel: 'Ⅱ',
    overall: 7214,
    maxOverall: 15501,
    baseStats: { shoot: 984, pass: 1206, dribble: 1257, defense: 1414, physical: 1284, speed: 830 },
    detailStats: {
      shoot: { finishing: 304, power: 352, composure: 328 },
      pass: { shortPass: 412, longPass: 401, accuracy: 393 },
      dribble: { breakout: 414, keeping: 414, ballTouch: 429 },
      defense: { tackle: 469, interception: 470, marking: 475 },
      physical: { jumping: 434, contact: 450, stamina: 400 },
      speed: { running: 425, agility: 405 }
    },
    maxEnhanced: {
      overall: 15501,
      baseStats: { shoot: 2481, pass: 2775, dribble: 2790, defense: 3019, physical: 2877, speed: 1876 },
      detailStats: {
        shoot: { finishing: 803, power: 851, composure: 827 },
        pass: { shortPass: 935, longPass: 924, accuracy: 916 },
        dribble: { breakout: 925, keeping: 925, ballTouch: 940 },
        defense: { tackle: 1004, interception: 1005, marking: 1010 },
        physical: { jumping: 969, contact: 985, stamina: 923 },
        speed: { running: 948, agility: 928 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 1
    },
    skill: { name: 'エリアの格闘家', rank: '銀', description: '発動エリア：中左中右・後左中右　/　発動条件：コンタクト時　/　コンタクト・タックル・マークUP' },
    abilities: [
      { name: '瞬間の球際力', rank: '銀', description: '発動条件：好調　/　パスカット・コンタクトUP' },
      { name: 'ボールハンター', rank: '銀', description: '発動条件：絶好調　/　タックル・マークUP' },
      { name: '制空のボールタッチ', rank: '銅', description: '発動条件：途中出場　/　ボールタッチ・ジャンプUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p412',
    name: 'ラファエル・レオン',
    readingName: 'らふぁえる・れおん',
    category: 'FW',
    mainPosition: 'LW',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'ポルトガル',
    policy: 'カウンター',
    playStyle: 'サイドアタッカーLW',
    playStyleLevel: 'Ⅱ',
    overall: 7400,
    maxOverall: 15635,
    baseStats: { shoot: 1351, pass: 1193, dribble: 1439, defense: 918, physical: 1274, speed: 961 },
    detailStats: {
      shoot: { finishing: 460, power: 443, composure: 448 },
      pass: { shortPass: 402, longPass: 394, accuracy: 397 },
      dribble: { breakout: 481, keeping: 478, ballTouch: 480 },
      defense: { tackle: 286, interception: 321, marking: 311 },
      physical: { jumping: 466, contact: 437, stamina: 371 },
      speed: { running: 475, agility: 486 }
    },
    maxEnhanced: {
      overall: 15635,
      baseStats: { shoot: 2908, pass: 2762, dribble: 3032, defense: 2427, physical: 2819, speed: 2031 },
      detailStats: {
        shoot: { finishing: 983, power: 954, composure: 971 },
        pass: { shortPass: 925, longPass: 917, accuracy: 920 },
        dribble: { breakout: 1016, keeping: 1013, ballTouch: 1003 },
        defense: { tackle: 797, interception: 820, marking: 810 },
        physical: { jumping: 977, contact: 948, stamina: 894 },
        speed: { running: 1010, agility: 1021 }
      }
    },
    playTendencies: {
      attack: 1, defense: -1, dribble: 1, shoot: 0, longShoot: 0,
      shortPass: 0, longPass: 0, throughPass: 0, cutIn: -1, keep: 0,
      delay: -1, rushOut: 2, feint: 1, press: 0
    },
    skill: { name: 'カッティングエッジ', rank: '金', description: '発動エリア：前左右　/　発動条件：ドリブル中　/　突破力・キープ力UP　/　成功時にシュート発生確率UP' },
    abilities: [
      { name: '多彩な足技', rank: '金', description: '発動条件：好調　/　突破力・キープ力・敏捷性UP' },
      { name: '高速のボールタッチ', rank: '銀', description: '発動条件：好調　/　ボールタッチ・走力UP' },
      { name: '力強いフィニッシュ', rank: '銅', description: '発動条件：絶好調　/　決定力・コンタクトUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p413',
    name: 'ブルーノ・フェルナンデス',
    readingName: 'ぶるーの・ふぇるなんです',
    category: 'MF',
    mainPosition: 'AM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'ポルトガル',
    policy: 'カウンター',
    playStyle: 'パサーAM',
    playStyleLevel: 'Ⅱ',
    overall: 7485,
    maxOverall: 15660,
    baseStats: { shoot: 1406, pass: 1483, dribble: 1292, defense: 1148, physical: 1283, speed: 858 },
    detailStats: {
      shoot: { finishing: 489, power: 453, composure: 464 },
      pass: { shortPass: 486, longPass: 500, accuracy: 497 },
      dribble: { breakout: 420, keeping: 404, ballTouch: 468 },
      defense: { tackle: 374, interception: 374, marking: 400 },
      physical: { jumping: 372, contact: 423, stamina: 488 },
      speed: { running: 415, agility: 443 }
    },
    maxEnhanced: {
      overall: 15660,
      baseStats: { shoot: 2951, pass: 3064, dribble: 2861, defense: 2693, physical: 2852, speed: 1892 },
      detailStats: {
        shoot: { finishing: 1000, power: 964, composure: 987 },
        pass: { shortPass: 1021, longPass: 1023, accuracy: 1020 },
        dribble: { breakout: 943, keeping: 927, ballTouch: 991 },
        defense: { tackle: 897, interception: 885, marking: 911 },
        physical: { jumping: 883, contact: 946, stamina: 1023 },
        speed: { running: 926, agility: 966 }
      }
    },
    playTendencies: {
      attack: 1, defense: 0, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 0, longPass: 2, throughPass: 1, cutIn: 0, keep: 0,
      delay: 0, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: '妙なる調べ', rank: '金', description: '発動エリア：前中・中中　/　発動条件：前中・中中の位置に居る選手へのダイレクトショートパス時　/　ショートパス・キック精度UP　/　成功時に受け手のシュート発生確率UP' },
    abilities: [
      { name: '無尽蔵のパサー', rank: '金', description: '発動条件：好調　/　ショートパス・ロングパス・スタミナUP' },
      { name: '精密なフィニッシュ', rank: '銀', description: '発動条件：好調　/　決定力・キック精度UP' },
      { name: '冷静なボールタッチ', rank: '銅', description: '発動条件：絶好調　/　冷静さ・ボールタッチUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p414',
    name: 'ベルナルド・シウバ',
    readingName: 'べるなるど・しうば',
    category: 'FW',
    mainPosition: 'RW',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'ポルトガル',
    policy: 'カウンター',
    playStyle: 'ドリブラーRW',
    playStyleLevel: 'Ⅱ',
    overall: 7411,
    maxOverall: 15686,
    baseStats: { shoot: 1277, pass: 1466, dribble: 1459, defense: 1013, physical: 1108, speed: 890 },
    detailStats: {
      shoot: { finishing: 417, power: 400, composure: 460 },
      pass: { shortPass: 490, longPass: 490, accuracy: 486 },
      dribble: { breakout: 476, keeping: 487, ballTouch: 496 },
      defense: { tackle: 304, interception: 360, marking: 349 },
      physical: { jumping: 297, contact: 338, stamina: 473 },
      speed: { running: 420, agility: 470 }
    },
    maxEnhanced: {
      overall: 15686,
      baseStats: { shoot: 2834, pass: 3035, dribble: 3052, defense: 2222, physical: 2653, speed: 1960 },
      detailStats: {
        shoot: { finishing: 940, power: 911, composure: 983 },
        pass: { shortPass: 1013, longPass: 1013, accuracy: 1009 },
        dribble: { breakout: 1011, keeping: 1022, ballTouch: 1019 },
        defense: { tackle: 815, interception: 559, marking: 848 },
        physical: { jumping: 808, contact: 849, stamina: 996 },
        speed: { running: 955, agility: 1005 }
      }
    },
    playTendencies: {
      attack: 2, defense: -1, dribble: 2, shoot: 1, longShoot: 0,
      shortPass: 0, longPass: -1, throughPass: 0, cutIn: 1, keep: 1,
      delay: -1, rushOut: 1, feint: 2, press: 0
    },
    skill: { name: '予測不能', rank: '金', description: '発動エリア：前左右・中左右　/　発動条件：ドリブル中　/　突破力・キープ力UP　/　成功時にショートパス発生確率UP' },
    abilities: [
      { name: '誘いの遊戯', rank: '金', description: '発動条件：好調　/　ショートパス・キープ力・ボールタッチUP' },
      { name: 'すり抜けるロングパサー', rank: '銀', description: '発動条件：絶好調　/　ロングパス・突破力UP' },
      { name: '俊敏なキッカー', rank: '銅', description: '発動条件：好調　/　キック精度・敏捷性UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p415',
    name: 'ヌーノ・メンデス',
    readingName: 'ぬーの・めんです',
    category: 'DF',
    mainPosition: 'LFB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'ポルトガル',
    policy: 'カウンター',
    playStyle: '攻撃的LFB',
    playStyleLevel: 'Ⅱ',
    overall: 7206,
    maxOverall: 15442,
    baseStats: { shoot: 1213, pass: 1278, dribble: 1450, defense: 1269, physical: 1223, speed: 952 },
    detailStats: {
      shoot: { finishing: 397, power: 406, composure: 410 },
      pass: { shortPass: 427, longPass: 422, accuracy: 429 },
      dribble: { breakout: 485, keeping: 482, ballTouch: 483 },
      defense: { tackle: 440, interception: 419, marking: 410 },
      physical: { jumping: 366, contact: 425, stamina: 432 },
      speed: { running: 482, agility: 470 }
    },
    maxEnhanced: {
      overall: 15442,
      baseStats: { shoot: 2710, pass: 2847, dribble: 2983, defense: 2874, physical: 2792, speed: 2022 },
      detailStats: {
        shoot: { finishing: 896, power: 905, composure: 909 },
        pass: { shortPass: 950, longPass: 945, accuracy: 952 },
        dribble: { breakout: 996, keeping: 993, ballTouch: 994 },
        defense: { tackle: 975, interception: 954, marking: 945 },
        physical: { jumping: 877, contact: 948, stamina: 967 },
        speed: { running: 1017, agility: 1005 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 1
    },
    skill: { name: 'ビルドアップドライブ', rank: '銀', description: '発動エリア：中左右・後左右　/　発動条件：ドリブル時　/　突破力・ショートパスUP　/　成功時に自身のショートパス発生確率UP' },
    abilities: [
      { name: '俊敏なドリブラー', rank: '銀', description: '発動条件：好調　/　突破力・敏捷性UP' },
      { name: '高速のボールタッチ', rank: '銀', description: '発動条件：好調　/　ボールタッチ・走力UP' },
      { name: '不屈の魂', rank: '銅', description: '発動条件：好調　/　キープ力・スタミナUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p416',
    name: 'ポポ(配布)',
    readingName: 'ぽぽ',
    category: 'DF',
    mainPosition: 'CB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'ポルトガル',
    policy: 'カウンター',
    playStyle: 'スプリントCB',
    playStyleLevel: 'Ⅱ',
    overall: 5460,
    maxOverall: 12727,
    baseStats: { shoot: 914, pass: 767, dribble: 800, defense: 1138, physical: 1121, speed: 691 },
    detailStats: {
      shoot: { finishing: 285, power: 351, composure: 278 },
      pass: { shortPass: 209, longPass: 333, accuracy: 225 },
      dribble: { breakout: 244, keeping: 283, ballTouch: 273 },
      defense: { tackle: 374, interception: 375, marking: 389 },
      physical: { jumping: 374, contact: 383, stamina: 364 },
      speed: { running: 359, agility: 332 }
    },
    maxEnhanced: {
      overall: 12727,
      baseStats: { shoot: 2138, pass: 2063, dribble: 2060, defense: 2470, physical: 2441, speed: 1555 },
      detailStats: {
        shoot: { finishing: 693, power: 759, composure: 686 },
        pass: { shortPass: 641, longPass: 765, accuracy: 657 },
        dribble: { breakout: 664, keeping: 703, ballTouch: 693 },
        defense: { tackle: 818, interception: 819, marking: 833 },
        physical: { jumping: 818, contact: 827, stamina: 796 },
        speed: { running: 791, agility: 764 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 1
    },
    skill: { name: '反撃のパスカット', rank: '銅', description: '発動エリア：中左中右・後左中右　/　発動条件：パスカット時　/　パスカット・ロングパスUP　/　成功時に自身のロングパス発生確率UP' },
    abilities: [
      { name: 'ボールハンター', rank: '銀', description: '発動条件：絶好調　/　タックル・マークUP' },
      { name: 'ノンストップジャンパー', rank: '銅', description: '発動条件：途中出場　/　ジャンプ・スタミナUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p417',
    name: 'ハリー・ケイン(2026-2027)',
    readingName: 'はりーけいん',
    category: 'FW',
    mainPosition: 'CF',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'イングランド',
    policy: 'リアクション',
    playStyle: 'ポストプレーヤー',
    playStyleLevel: 'Ⅲ',
    overall: 8028,
    maxOverall: 16359,
    baseStats: { shoot: 1485, pass: 1521, dribble: 1419, defense: 903, physical: 1401, speed: 751 },
    detailStats: {
      shoot: { finishing: 496, power: 490, composure: 499 },
      pass: { shortPass: 513, longPass: 506, accuracy: 502 },
      dribble: { breakout: 437, keeping: 490, ballTouch: 492 },
      defense: { tackle: 300, interception: 309, marking: 294 },
      physical: { jumping: 496, contact: 474, stamina: 431 },
      speed: { running: 372, agility: 379 }
    },
    maxEnhanced: {
      overall: 16359,
      baseStats: { shoot: 3090, pass: 3054, dribble: 3000, defense: 2400, physical: 2982, speed: 1797 },
      detailStats: {
        shoot: { finishing: 1031, power: 1025, composure: 1034 },
        pass: { shortPass: 1024, longPass: 1017, accuracy: 1013 },
        dribble: { breakout: 960, keeping: 1013, ballTouch: 1027 },
        defense: { tackle: 799, interception: 808, marking: 793 },
        physical: { jumping: 1019, contact: 1009, stamina: 954 },
        speed: { running: 895, agility: 902 }
      }
    },
    playTendencies: {
      attack: 1, defense: -1, dribble: 0, shoot: 1, longShoot: 1,
      shortPass: 1, longPass: -1, throughPass: 1, cutIn: 0, keep: 2,
      delay: -1, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: 'ギフトタッチ', rank: '金', description: '発動エリア：前中・中中　/　発動条件：トラップ時　/　ボールタッチ・キープ力　/　成功時に自身のシュート発生確率UP' },
    abilities: [
      { name: '最優秀選手の証明', rank: '虹', description: '発動条件：常時　/　全パラメーターUP' },
      { name: '狙いすました強振', rank: '銀', description: '発動条件：好調　/　キック力・冷静さUP' },
      { name: '懐の深いボールタッチ', rank: '銀', description: '発動条件：絶好調　/　キープ力・ボールタッチUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p418',
    name: 'ルイス・ディアス(2026-2027)',
    readingName: 'るいすでぃあす',
    category: 'FW',
    mainPosition: 'LW',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'コロンビア',
    policy: 'リアクション',
    playStyle: 'ドリブラー',
    playStyleLevel: 'Ⅱ',
    overall: 7440,
    maxOverall: 15721,
    baseStats: { shoot: 1307, pass: 1314, dribble: 1463, defense: 1052, physical: 1161, speed: 934 },
    detailStats: {
      shoot: { finishing: 455, power: 402, composure: 450 },
      pass: { shortPass: 443, longPass: 435, accuracy: 436 },
      dribble: { breakout: 484, keeping: 487, ballTouch: 492 },
      defense: { tackle: 350, interception: 361, marking: 341 },
      physical: { jumping: 395, contact: 358, stamina: 408 },
      speed: { running: 452, agility: 482 }
    },
    maxEnhanced: {
      overall: 15721,
      baseStats: { shoot: 2864, pass: 2883, dribble: 3056, defense: 2561, physical: 2706, speed: 2004 },
      detailStats: {
        shoot: { finishing: 978, power: 913, composure: 973 },
        pass: { shortPass: 966, longPass: 958, accuracy: 959 },
        dribble: { breakout: 1019, keeping: 1022, ballTouch: 1015 },
        defense: { tackle: 861, interception: 860, marking: 840 },
        physical: { jumping: 906, contact: 869, stamina: 931 },
        speed: { running: 987, agility: 1017 }
      }
    },
    playTendencies: {
      attack: 2, defense: -1, dribble: 2, shoot: 1, longShoot: 0,
      shortPass: 0, longPass: -1, throughPass: 0, cutIn: 1, keep: 1,
      delay: -1, rushOut: 1, feint: 2, press: 0
    },
    skill: { name: '幻惑の疾走', rank: '金', description: '発動エリア：前左右・中左右　/　発動条件：プレースタイルがドリブラーの選手のドリブル時　/　突破力・キープ力UP　/　発動時にCF・AMの選手の決定力が一定時間UP、ドリブル成功時に自身のショートパス発生確率UP' },
    abilities: [
      { name: '多彩な足技', rank: '金', description: '発動条件：好調　/　突破力・キープ力・敏捷性UP' },
      { name: 'ゴール前の落ち着き', rank: '銀', description: '発動条件：好調　/　決定力・ボールタッチUP' },
      { name: '冷静な破壊者', rank: '銅', description: '発動条件：好調　/　冷静さ・コンタクトUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p419',
    name: 'ミカエル・オリーズ(2026-2027)',
    readingName: 'みかえるおりーず',
    category: 'FW',
    mainPosition: 'RW',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'フランス',
    policy: 'リアクション',
    playStyle: 'ワイドストライカー',
    playStyleLevel: 'Ⅲ',
    overall: 7480,
    maxOverall: 15699,
    baseStats: { shoot: 1415, pass: 1438, dribble: 1431, defense: 980, physical: 1111, speed: 865 },
    detailStats: {
      shoot: { finishing: 475, power: 453, composure: 487 },
      pass: { shortPass: 480, longPass: 480, accuracy: 478 },
      dribble: { breakout: 469, keeping: 475, ballTouch: 487 },
      defense: { tackle: 310, interception: 342, marking: 328 },
      physical: { jumping: 313, contact: 393, stamina: 405 },
      speed: { running: 416, agility: 449 }
    },
    maxEnhanced: {
      overall: 15699,
      baseStats: { shoot: 2972, pass: 3007, dribble: 3024, defense: 2489, physical: 2656, speed: 1935 },
      detailStats: {
        shoot: { finishing: 998, power: 964, composure: 1010 },
        pass: { shortPass: 1003, longPass: 1003, accuracy: 1001 },
        dribble: { breakout: 1004, keeping: 1010, ballTouch: 1010 },
        defense: { tackle: 821, interception: 841, marking: 827 },
        physical: { jumping: 824, contact: 904, stamina: 928 },
        speed: { running: 951, agility: 984 }
      }
    },
    playTendencies: {
      attack: 2, defense: -1, dribble: 2, shoot: 2, longShoot: 1,
      shortPass: 0, longPass: -1, throughPass: 0, cutIn: 2, keep: 0,
      delay: -1, rushOut: 1, feint: 1, press: 0
    },
    skill: { name: '流星の弾道', rank: '金', description: '発動エリア：前左中右　/　発動条件：シュート時　/　決定力、キック力UP' },
    abilities: [
      { name: '変幻自在のドリブラー', rank: '金', description: '発動条件：好調　/　突破力・キープ力・ボールタッチUP' },
      { name: 'ムービングスナイパー', rank: '銀', description: '発動条件：好調　/　冷静さ・敏捷性UP' },
      { name: '精緻なパサー', rank: '銅', description: '発動条件：絶好調　/　ショートパス・キック精度UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p420',
    name: 'ジャマル・ムシアラ(2026-2027)',
    readingName: 'じゃまるむしあら',
    category: 'MF',
    mainPosition: 'AM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'ドイツ',
    policy: 'リアクション',
    playStyle: 'アタッカー',
    playStyleLevel: 'Ⅱ',
    overall: 7589,
    maxOverall: 15732,
    baseStats: { shoot: 1336, pass: 1341, dribble: 1497, defense: 1195, physical: 1184, speed: 963 },
    detailStats: {
      shoot: { finishing: 465, power: 422, composure: 449 },
      pass: { shortPass: 446, longPass: 456, accuracy: 439 },
      dribble: { breakout: 500, keeping: 502, ballTouch: 495 },
      defense: { tackle: 391, interception: 407, marking: 397 },
      physical: { jumping: 423, contact: 382, stamina: 379 },
      speed: { running: 465, agility: 498 }
    },
    maxEnhanced: {
      overall: 15732,
      baseStats: { shoot: 2881, pass: 2922, dribble: 3066, defense: 2740, physical: 2753, speed: 1997 },
      detailStats: {
        shoot: { finishing: 976, power: 933, composure: 972 },
        pass: { shortPass: 981, longPass: 979, accuracy: 962 },
        dribble: { breakout: 1023, keeping: 1025, ballTouch: 1018 },
        defense: { tackle: 914, interception: 918, marking: 908 },
        physical: { jumping: 934, contact: 905, stamina: 914 },
        speed: { running: 976, agility: 1021 }
      }
    },
    playTendencies: {
      attack: 0, defense: 0, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 1, longPass: 0, throughPass: 0, cutIn: 0, keep: 0,
      delay: 0, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: 'ショックウェーブ', rank: '金', description: '発動エリア：前中・中中　/　発動条件：ドリブル時　/　突破力・キープ力UP' },
    abilities: [
      { name: '突破からの打開', rank: '金', description: '発動条件：好調　/　ショートパス・突破力・キープ力UP' },
      { name: '俊敏なタッチ', rank: '銀', description: '発動条件：絶好調　/　ボールタッチ・敏捷性UP' },
      { name: '冷静なフィニッシュ', rank: '銅', description: '発動条件：絶好調　/　決定力・冷静さUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p421',
    name: 'ヨシュア・キミッヒ(2026-2027)',
    readingName: 'よしゅあきみっひ',
    category: 'MF',
    mainPosition: 'DM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'ドイツ',
    policy: 'リアクション',
    playStyle: 'パサーDM',
    playStyleLevel: 'Ⅱ',
    overall: 7451,
    maxOverall: 15661,
    baseStats: { shoot: 1202, pass: 1468, dribble: 1371, defense: 1312, physical: 1302, speed: 821 },
    detailStats: {
      shoot: { finishing: 396, power: 389, composure: 417 },
      pass: { shortPass: 490, longPass: 491, accuracy: 487 },
      dribble: { breakout: 435, keeping: 448, ballTouch: 488 },
      defense: { tackle: 431, interception: 448, marking: 433 },
      physical: { jumping: 402, contact: 411, stamina: 489 },
      speed: { running: 401, agility: 420 }
    },
    maxEnhanced: {
      overall: 15661,
      baseStats: { shoot: 2747, pass: 3073, dribble: 2904, defense: 2893, physical: 2871, speed: 1843 },
      detailStats: {
        shoot: { finishing: 907, power: 900, composure: 940 },
        pass: { shortPass: 1025, longPass: 1026, accuracy: 1022 },
        dribble: { breakout: 946, keeping: 959, ballTouch: 999 },
        defense: { tackle: 966, interception: 971, marking: 956 },
        physical: { jumping: 913, contact: 934, stamina: 1024 },
        speed: { running: 912, agility: 931 }
      }
    },
    playTendencies: {
      attack: 1, defense: 0, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 2, longPass: -1, throughPass: 0, cutIn: 0, keep: 0,
      delay: 0, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: 'テレグノシス', rank: '金', description: '発動エリア：中中・後左中右　/　発動条件：CF・AMの選手へのショートパス・ロングパス時　/　ロングパス・キック精度・ショートパスUP　/　成功時に受け手のショートパス発生確率UP' },
    abilities: [
      { name: '精緻な指揮者', rank: '金', description: '発動条件：好調　/　ロングパス・キック精度・ボールタッチUP' },
      { name: '不屈の魂', rank: '銀', description: '発動条件：好調　/　キープ力・スタミナUP' },
      { name: 'リスクヘッジパサー', rank: '銅', description: '発動条件：絶好調　/　ショートパス・マークUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p422',
    name: 'アレクサンダル・パブロヴィッチ(2026-2027)',
    readingName: 'あれくさんだるぱぶろゔぃっち',
    category: 'MF',
    mainPosition: 'DM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'ドイツ',
    policy: 'リアクション',
    playStyle: 'セントラルDM',
    playStyleLevel: 'Ⅱ',
    overall: 7154,
    maxOverall: 15305,
    baseStats: { shoot: 1059, pass: 1439, dribble: 1373, defense: 1276, physical: 1306, speed: 810 },
    detailStats: {
      shoot: { finishing: 336, power: 346, composure: 377 },
      pass: { shortPass: 484, longPass: 484, accuracy: 471 },
      dribble: { breakout: 433, keeping: 444, ballTouch: 496 },
      defense: { tackle: 408, interception: 443, marking: 425 },
      physical: { jumping: 424, contact: 399, stamina: 483 },
      speed: { running: 393, agility: 417 }
    },
    maxEnhanced: {
      overall: 15305,
      baseStats: { shoot: 2604, pass: 3044, dribble: 2906, defense: 2857, physical: 2875, speed: 1832 },
      detailStats: {
        shoot: { finishing: 847, power: 857, composure: 900 },
        pass: { shortPass: 1019, longPass: 1019, accuracy: 1006 },
        dribble: { breakout: 944, keeping: 955, ballTouch: 1007 },
        defense: { tackle: 943, interception: 966, marking: 948 },
        physical: { jumping: 935, contact: 922, stamina: 1018 },
        speed: { running: 904, agility: 928 }
      }
    },
    playTendencies: {
      attack: 0, defense: 0, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 1, longPass: 1, throughPass: 0, cutIn: 0, keep: 0,
      delay: 0, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: '華麗なる一閃', rank: '銀', description: '発動エリア：中中・後左中右　/　発動条件：CF・AMの選手へのショートパス・ロングパス時　/　ロングパス・キック精度・ショートパスUP　/　成功時に受け手のショートパス発生確率UP' },
    abilities: [
      { name: '柔軟なキッカー', rank: '銀', description: '発動条件：絶好調　/　キック精度・ボールタッチUP' },
      { name: '懐の深いロングパサー', rank: '銀', description: '発動条件：好調　/　ロングパス・キープ力UP' },
      { name: '長短のキック', rank: '銅', description: '発動条件：好調　/　ショートパス・ロングパスUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p423',
    name: 'ナサニエル・ブラウン(2026-2027)',
    readingName: 'なさにえるぶらうん',
    category: 'DF',
    mainPosition: 'LFB',
    subPositions: ['AM'],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'ドイツ',
    policy: 'リアクション',
    playStyle: '攻撃的LFB',
    playStyleLevel: 'Ⅱ',
    overall: 7203,
    maxOverall: 15480,
    baseStats: { shoot: 1185, pass: 1289, dribble: 1374, defense: 1355, physical: 1193, speed: 914 },
    detailStats: {
      shoot: { finishing: 404, power: 383, composure: 398 },
      pass: { shortPass: 435, longPass: 428, accuracy: 426 },
      dribble: { breakout: 469, keeping: 437, ballTouch: 468 },
      defense: { tackle: 480, interception: 441, marking: 434 },
      physical: { jumping: 372, contact: 409, stamina: 412 },
      speed: { running: 459, agility: 455 }
    },
    maxEnhanced: {
      overall: 15480,
      baseStats: { shoot: 2682, pass: 2858, dribble: 2907, defense: 2960, physical: 2762, speed: 1984 },
      detailStats: {
        shoot: { finishing: 903, power: 882, composure: 897 },
        pass: { shortPass: 958, longPass: 951, accuracy: 949 },
        dribble: { breakout: 980, keeping: 948, ballTouch: 979 },
        defense: { tackle: 1015, interception: 976, marking: 969 },
        physical: { jumping: 883, contact: 932, stamina: 947 },
        speed: { running: 994, agility: 990 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 1
    },
    skill: { name: '極上のショートパス', rank: '銀', description: '発動エリア：中左中右・後左中右　/　発動条件：前中・中中のエリアに居る選手へのショートパス時　/　ショートパス・キック精度UP' },
    abilities: [
      { name: 'スピード溢れる突破', rank: '金', description: '発動条件：好調　/　突破力・走力・敏捷性UP' },
      { name: 'ハードスティール', rank: '銀', description: '発動条件：絶好調　/　キープ力・タックルUP' },
      { name: 'ムービングウォール', rank: '銅', description: '発動条件：絶好調　/　コンタクト・スタミナUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p424',
    name: 'コンラート・ライマー(2026-2027)',
    readingName: 'こんらーとらいまー',
    category: 'DF',
    mainPosition: 'RFB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'オーストリア',
    policy: 'リアクション',
    playStyle: '攻撃的RFB',
    playStyleLevel: 'Ⅱ',
    overall: 7089,
    maxOverall: 15322,
    baseStats: { shoot: 1152, pass: 1312, dribble: 1285, defense: 1330, physical: 1326, speed: 857 },
    detailStats: {
      shoot: { finishing: 392, power: 378, composure: 382 },
      pass: { shortPass: 444, longPass: 440, accuracy: 428 },
      dribble: { breakout: 445, keeping: 420, ballTouch: 420 },
      defense: { tackle: 485, interception: 435, marking: 410 },
      physical: { jumping: 404, contact: 437, stamina: 485 },
      speed: { running: 440, agility: 417 }
    },
    maxEnhanced: {
      overall: 15322,
      baseStats: { shoot: 2649, pass: 2881, dribble: 2818, defense: 2935, physical: 2895, speed: 1927 },
      detailStats: {
        shoot: { finishing: 891, power: 877, composure: 881 },
        pass: { shortPass: 967, longPass: 963, accuracy: 951 },
        dribble: { breakout: 956, keeping: 931, ballTouch: 931 },
        defense: { tackle: 1020, interception: 970, marking: 945 },
        physical: { jumping: 915, contact: 960, stamina: 1020 },
        speed: { running: 975, agility: 952 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 1
    },
    skill: { name: '逆襲', rank: '銀', description: '発動エリア：中左中右・後左中右　/　発動条件：タックル時　/　タックル・マーク・突破力UP　/　成功時に自身のドリブル発生確率UP' },
    abilities: [
      { name: 'ピッチの掃除屋', rank: '銀', description: '発動条件：好調　/　タックル・スタミナUP' },
      { name: '疾走するパサー', rank: '銀', description: '発動条件：絶好調　/　ショートパス・走力UP' },
      { name: 'すり抜けるロングパサー', rank: '銅', description: '発動条件：好調　/　ロングパス・突破力UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p425',
    name: 'ダヨ・ウパメカノ(2026-2027)',
    readingName: 'だよ・うぱめかの',
    category: 'DF',
    mainPosition: 'CB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'フランス',
    policy: 'リアクション',
    playStyle: 'スプリントCB',
    playStyleLevel: 'Ⅱ',
    overall: 7466,
    maxOverall: 15765,
    baseStats: { shoot: 995, pass: 1293, dribble: 1274, defense: 1459, physical: 1313, speed: 854 },
    detailStats: {
      shoot: { finishing: 292, power: 364, composure: 339 },
      pass: { shortPass: 447, longPass: 446, accuracy: 400 },
      dribble: { breakout: 415, keeping: 419, ballTouch: 440 },
      defense: { tackle: 483, interception: 487, marking: 489 },
      physical: { jumping: 450, contact: 480, stamina: 383 },
      speed: { running: 456, agility: 398 }
    },
    maxEnhanced: {
      overall: 15765,
      baseStats: { shoot: 2492, pass: 2862, dribble: 2807, defense: 3064, physical: 2906, speed: 1900 },
      detailStats: {
        shoot: { finishing: 791, power: 863, composure: 838 },
        pass: { shortPass: 970, longPass: 969, accuracy: 923 },
        dribble: { breakout: 926, keeping: 930, ballTouch: 951 },
        defense: { tackle: 1018, interception: 1022, marking: 1024 },
        physical: { jumping: 985, contact: 1015, stamina: 906 },
        speed: { running: 979, agility: 921 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 1
    },
    skill: { name: '逆襲の初動', rank: '金', description: '発動エリア：中左中右・後左中右　/　発動条件：パスカット時　/　パスカットUP　/　成功時に自身のショートパス発生確率UP' },
    abilities: [
      { name: '守りの哲学', rank: '金', description: '発動条件：好調　/　タックル・パスカット・マークUP' },
      { name: 'パワーアジリティ', rank: '銀', description: '発動条件：好調　/　コンタクト・敏捷性UP' },
      { name: '快速のロングパサー', rank: '銅', description: '発動条件：絶好調　/　ロングパス・走力UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p426',
    name: 'キム・ミンジェ(2026-2027)',
    readingName: 'きむみんじぇ',
    category: 'DF',
    mainPosition: 'CB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '韓国',
    policy: 'リアクション',
    playStyle: 'ストッパー',
    playStyleLevel: 'Ⅱ',
    overall: 7222,
    maxOverall: 15512,
    baseStats: { shoot: 1034, pass: 1173, dribble: 1242, defense: 1397, physical: 1315, speed: 807 },
    detailStats: {
      shoot: { finishing: 340, power: 364, composure: 330 },
      pass: { shortPass: 402, longPass: 401, accuracy: 370 },
      dribble: { breakout: 402, keeping: 408, ballTouch: 432 },
      defense: { tackle: 476, interception: 452, marking: 469 },
      physical: { jumping: 455, contact: 465, stamina: 395 },
      speed: { running: 414, agility: 393 }
    },
    maxEnhanced: {
      overall: 15512,
      baseStats: { shoot: 2531, pass: 2742, dribble: 2775, defense: 3002, physical: 2908, speed: 1853 },
      detailStats: {
        shoot: { finishing: 839, power: 863, composure: 829 },
        pass: { shortPass: 925, longPass: 924, accuracy: 893 },
        dribble: { breakout: 913, keeping: 919, ballTouch: 943 },
        defense: { tackle: 1011, interception: 987, marking: 1004 },
        physical: { jumping: 990, contact: 1000, stamina: 918 },
        speed: { running: 937, agility: 916 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 1
    },
    skill: { name: 'エリアの格闘家', rank: '銀', description: '発動エリア：中左中右・後左中右　/　発動条件：コンタクト時　/　コンタクト・タックル・マークUP' },
    abilities: [
      { name: '瞬間の球際力', rank: '銀', description: '発動条件：好調　/　パスカット・コンタクトUP' },
      { name: 'ハイタワーの天敵', rank: '銀', description: '発動条件：好調　/　マーク・ジャンプUP' },
      { name: 'スピードクラッシャー', rank: '銅', description: '発動条件：途中出場　/　タックル・走力UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p427',
    name: 'マヌエル・ノイアー(2026-2027)',
    readingName: 'まぬえるのいあー',
    category: 'GK',
    mainPosition: 'GK',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'ドイツ',
    policy: 'リアクション',
    playStyle: 'スイーパーGK',
    playStyleLevel: 'Ⅲ',
    overall: 7682,
    maxOverall: 15921,
    baseStats: { shoot: 981, pass: 1457, dribble: 1087, defense: 1487, physical: 1317, speed: 848 },
    detailStats: {
      shoot: { finishing: 305, power: 348, composure: 328 },
      pass: { shortPass: 482, longPass: 490, accuracy: 485 },
      dribble: { breakout: 348, keeping: 365, ballTouch: 374 },
      defense: { tackle: 491, interception: 497, marking: 499 },
      physical: { jumping: 482, contact: 487, stamina: 348 },
      speed: { running: 400, agility: 448 }
    },
    maxEnhanced: {
      overall: 15921,
      baseStats: { shoot: 2442, pass: 3062, dribble: 2548, defense: 3092, physical: 2910, speed: 1870 },
      detailStats: {
        shoot: { finishing: 792, power: 835, composure: 815 },
        pass: { shortPass: 1017, longPass: 1025, accuracy: 1020 },
        dribble: { breakout: 835, keeping: 852, ballTouch: 861 },
        defense: { tackle: 1026, interception: 1032, marking: 1034 },
        physical: { jumping: 1017, contact: 1022, stamina: 871 },
        speed: { running: 911, agility: 959 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -2, shoot: -1, longShoot: -1,
      shortPass: -1, longPass: 1, throughPass: -1, cutIn: -1, keep: -1,
      delay: -1, rushOut: -1, feint: -1, press: -1
    },
    skill: { name: '難攻不落', rank: '金', description: '発動エリア：後中　/　発動条件：セービング時　/　セービング・反応速度UP' },
    abilities: [
      { name: 'ヘクセラー・カピテーン', rank: '金', description: '発動条件：キャプテンに指定　/　GK・LFB・RFB・CBのリアクション選手がコンタクト・走力UP' },
      { name: '広域の守護神', rank: '銀', description: '発動条件：好調　/　セービング・1VS1UP' },
      { name: '反撃のロングキック', rank: '銀', description: '発動条件：絶好調　/　反応速度・ロングパスUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p428',
    name: 'マルキーニョス(2026-2027)',
    readingName: 'まるきーにょす',
    category: 'DF',
    mainPosition: 'CB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'ブラジル',
    policy: 'リアクション',
    playStyle: 'スプリントCB',
    playStyleLevel: 'Ⅲ',
    overall: 7734,
    maxOverall: 16032,
    baseStats: { shoot: 1072, pass: 1345, dribble: 1215, defense: 1480, physical: 1438, speed: 914 },
    detailStats: {
      shoot: { finishing: 351, power: 360, composure: 361 },
      pass: { shortPass: 470, longPass: 450, accuracy: 425 },
      dribble: { breakout: 402, keeping: 394, ballTouch: 419 },
      defense: { tackle: 486, interception: 497, marking: 497 },
      physical: { jumping: 472, contact: 476, stamina: 490 },
      speed: { running: 460, agility: 454 }
    },
    maxEnhanced: {
      overall: 16032,
      baseStats: { shoot: 2569, pass: 2914, dribble: 2748, defense: 3085, physical: 3031, speed: 1960 },
      detailStats: {
        shoot: { finishing: 850, power: 859, composure: 860 },
        pass: { shortPass: 993, longPass: 973, accuracy: 948 },
        dribble: { breakout: 913, keeping: 905, ballTouch: 930 },
        defense: { tackle: 1021, interception: 1032, marking: 1032 },
        physical: { jumping: 1007, contact: 1011, stamina: 1013 },
        speed: { running: 983, agility: 977 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 1
    },
    skill: { name: 'アイソレートフィード', rank: '金', description: '発動エリア：中中・後左中右　/　発動条件：ロングパス時　/　ロングパス・キック精度UP　/　成功時に受け手のトラップ発生確率UP' },
    abilities: [
      { name: '守りの哲学', rank: '金', description: '発動条件：好調　/　タックル・パスカット・マークUP' },
      { name: '跳躍のパサー', rank: '銀', description: '発動条件：好調　/　ショートパス・ジャンプUP' },
      { name: 'ムービングウォール', rank: '銅', description: '発動条件：絶好調　/　コンタクト・スタミナUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p429',
    name: 'キリアン・エンバペ(2026-2027)',
    readingName: 'きりあん・えんばぺ',
    category: 'FW',
    mainPosition: 'CF',
    subPositions: ['LW'],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'フランス',
    policy: 'ポゼッション',
    playStyle: 'ストライカー',
    playStyleLevel: 'Ⅲ',
    overall: 7701,
    maxOverall: 15950,
    baseStats: { shoot: 1465, pass: 1282, dribble: 1505, defense: 779, physical: 1342, speed: 1017 },
    detailStats: {
      shoot: { finishing: 493, power: 475, composure: 497 },
      pass: { shortPass: 413, longPass: 410, accuracy: 459 },
      dribble: { breakout: 506, keeping: 505, ballTouch: 494 },
      defense: { tackle: 239, interception: 280, marking: 260 },
      physical: { jumping: 431, contact: 466, stamina: 445 },
      speed: { running: 512, agility: 505 }
    },
    maxEnhanced: {
      overall: 15950,
      baseStats: { shoot: 3070, pass: 2815, dribble: 3086, defense: 2276, physical: 2923, speed: 2063 },
      detailStats: {
        shoot: { finishing: 1028, power: 1010, composure: 1032 },
        pass: { shortPass: 924, longPass: 921, accuracy: 970 },
        dribble: { breakout: 1029, keeping: 1028, ballTouch: 1029 },
        defense: { tackle: 738, interception: 779, marking: 759 },
        physical: { jumping: 954, contact: 1001, stamina: 968 },
        speed: { running: 1035, agility: 1028 }
      }
    },
    playTendencies: {
      attack: 1, defense: -1, dribble: 0, shoot: 1, longShoot: 0,
      shortPass: 0, longPass: 0, throughPass: 0, cutIn: 0, keep: 0,
      delay: -1, rushOut: 0, feint: 0, press: -1
    },
    skill: { name: 'イモータルショット', rank: '金', description: '発動エリア：前中　/　発動条件：シュート時　/　決定力・キック力・冷静さUP' },
    abilities: [
      { name: '砕氷船', rank: '金', description: '発動条件：好調　/　冷静さ・突破力・ボールタッチUP' },
      { name: 'ゴール前の落ち着き', rank: '銀', description: '発動条件：好調　/　決定力・ボールタッチUP' },
      { name: 'ムービングターゲット', rank: '銅', description: '発動条件：絶好調　/　キープ力・走力UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p430',
    name: 'ウィリアム・サリバ(2026-2027)',
    readingName: 'うぃりあむ・さりば',
    category: 'DF',
    mainPosition: 'CB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'フランス',
    policy: 'ムービング',
    playStyle: 'ストッパー',
    playStyleLevel: 'Ⅲ',
    overall: 7946,
    maxOverall: 16251,
    baseStats: { shoot: 1048, pass: 1409, dribble: 1328, defense: 1503, physical: 1471, speed: 925 },
    detailStats: {
      shoot: { finishing: 316, power: 368, composure: 364 },
      pass: { shortPass: 479, longPass: 469, accuracy: 461 },
      dribble: { breakout: 423, keeping: 436, ballTouch: 469 },
      defense: { tackle: 495, interception: 505, marking: 503 },
      physical: { jumping: 491, contact: 500, stamina: 480 },
      speed: { running: 469, agility: 456 }
    },
    maxEnhanced: {
      overall: 16251,
      baseStats: { shoot: 2545, pass: 2978, dribble: 2861, defense: 3108, physical: 3064, speed: 1971 },
      detailStats: {
        shoot: { finishing: 815, power: 867, composure: 863 },
        pass: { shortPass: 1002, longPass: 992, accuracy: 984 },
        dribble: { breakout: 934, keeping: 947, ballTouch: 980 },
        defense: { tackle: 1030, interception: 1040, marking: 1038 },
        physical: { jumping: 1026, contact: 1035, stamina: 1003 },
        speed: { running: 992, agility: 979 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 1
    },
    skill: { name: '絶対防壁', rank: '金', description: '発動エリア：中左中右・後左中右　/　発動条件：コンタクト時　/　コンタクト・タックル・マークUP' },
    abilities: [
      { name: '絶え間ない寸断', rank: '金', description: '発動条件：好調　/　パスカット・ジャンプ・スタミナUP' },
      { name: 'ピッチの掃除屋', rank: '銀', description: '発動条件：好調　/　タックル・スタミナUP' },
      { name: '剛柔のタッチ', rank: '銅', description: '発動条件：好調　/　ボールタッチ・コンタクトUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p431',
    name: 'トレント・アレクサンダー＝アーノルド(2026-2027)',
    readingName: 'とれんと・あれくさんだー＝あーのるど',
    category: 'DF',
    mainPosition: 'RFB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'イングランド',
    policy: 'リアクション',
    playStyle: 'ウイングバックRFB',
    playStyleLevel: 'Ⅱ',
    overall: 7903,
    maxOverall: 16114,
    baseStats: { shoot: 1191, pass: 1541, dribble: 1500, defense: 1395, physical: 1372, speed: 962 },
    detailStats: {
      shoot: { finishing: 384, power: 400, composure: 407 },
      pass: { shortPass: 506, longPass: 519, accuracy: 516 },
      dribble: { breakout: 498, keeping: 490, ballTouch: 512 },
      defense: { tackle: 471, interception: 468, marking: 456 },
      physical: { jumping: 445, contact: 462, stamina: 465 },
      speed: { running: 476, agility: 486 }
    },
    maxEnhanced: {
      overall: 16114,
      baseStats: { shoot: 2688, pass: 3110, dribble: 3033, defense: 3000, physical: 2941, speed: 2032 },
      detailStats: {
        shoot: { finishing: 883, power: 899, composure: 906 },
        pass: { shortPass: 1029, longPass: 1042, accuracy: 1039 },
        dribble: { breakout: 1009, keeping: 1001, ballTouch: 1023 },
        defense: { tackle: 1006, interception: 1003, marking: 991 },
        physical: { jumping: 956, contact: 985, stamina: 1000 },
        speed: { running: 1011, agility: 1021 }
      }
    },
    playTendencies: {
      attack: 1, defense: 1, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 1, longPass: 1, throughPass: 1, cutIn: -2, keep: -1,
      delay: 0, rushOut: 1, feint: 0, press: 0
    },
    skill: { name: '仕上げの架け橋', rank: '銀', description: '発動エリア：中左右・後左右　/　発動条件：ロングパス時　/　ロングパス・キック精度UP　/　成功時に受け手のシュート発生確率UP' },
    abilities: [
      { name: '正確無比なキック', rank: '金', description: '発動条件：好調　/　ショートパス・ロングパス・キック精度UP' },
      { name: '高速のボールタッチ', rank: '銀', description: '発動条件：好調　/　ボールタッチ・走力UP' },
      { name: 'ワイドカッター', rank: '銀', description: '発動条件：好調　/　突破力・パスカットUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p432',
    name: 'ディオゴ・コスタ(2026-2027)',
    readingName: 'でぃおご・こすた',
    category: 'GK',
    mainPosition: 'GK',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'ポルトガル',
    policy: 'カウンター',
    playStyle: 'オーソドックスGK',
    playStyleLevel: 'Ⅲ',
    overall: 7950,
    maxOverall: 16335,
    baseStats: { shoot: 928, pass: 1414, dribble: 1114, defense: 1490, physical: 1358, speed: 932 },
    detailStats: {
      shoot: { finishing: 274, power: 309, composure: 345 },
      pass: { shortPass: 480, longPass: 475, accuracy: 459 },
      dribble: { breakout: 367, keeping: 336, ballTouch: 411 },
      defense: { tackle: 482, interception: 504, marking: 504 },
      physical: { jumping: 462, contact: 490, stamina: 406 },
      speed: { running: 425, agility: 507 }
    },
    maxEnhanced: {
      overall: 16335,
      baseStats: { shoot: 2389, pass: 3019, dribble: 2575, defense: 3095, physical: 2951, speed: 1954 },
      detailStats: {
        shoot: { finishing: 761, power: 796, composure: 832 },
        pass: { shortPass: 1015, longPass: 1010, accuracy: 994 },
        dribble: { breakout: 854, keeping: 823, ballTouch: 898 },
        defense: { tackle: 1017, interception: 1039, marking: 1039 },
        physical: { jumping: 997, contact: 1025, stamina: 929 },
        speed: { running: 936, agility: 1018 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -2, shoot: -1, longShoot: -1,
      shortPass: -1, longPass: 1, throughPass: -1, cutIn: -1, keep: -1,
      delay: -1, rushOut: -1, feint: -1, press: -1
    },
    skill: { name: '難攻不落', rank: '金', description: '発動エリア：後中　/　発動条件：セービング時　/　セービング・反応速度UP' },
    abilities: [
      { name: '守護神', rank: '金', description: '発動条件：好調　/　セービング・反応速度・1対1UP' },
      { name: '俊敏なパサー', rank: '銀', description: '発動条件：好調　/　ショートパス・敏捷性UP' },
      { name: 'パワフルジャンパー', rank: '銀', description: '発動条件：好調　/　ジャンプ・コンタクトUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p433',
    name: 'ジョアン・ネベス(2026-2027)',
    readingName: 'じょあん・ねべす',
    category: 'MF',
    mainPosition: 'DM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'ポルトガル',
    policy: 'カウンター',
    playStyle: 'パサーDM',
    playStyleLevel: 'Ⅲ',
    overall: 7663,
    maxOverall: 15832,
    baseStats: { shoot: 1248, pass: 1498, dribble: 1530, defense: 1200, physical: 1371, speed: 922 },
    detailStats: {
      shoot: { finishing: 438, power: 371, composure: 439 },
      pass: { shortPass: 503, longPass: 499, accuracy: 496 },
      dribble: { breakout: 508, keeping: 519, ballTouch: 503 },
      defense: { tackle: 414, interception: 394, marking: 392 },
      physical: { jumping: 437, contact: 430, stamina: 504 },
      speed: { running: 434, agility: 488 }
    },
    maxEnhanced: {
      overall: 15832,
      baseStats: { shoot: 2793, pass: 3103, dribble: 3063, defense: 2781, physical: 2940, speed: 1944 },
      detailStats: {
        shoot: { finishing: 949, power: 882, composure: 962 },
        pass: { shortPass: 1038, longPass: 1034, accuracy: 1031 },
        dribble: { breakout: 1019, keeping: 1030, ballTouch: 1014 },
        defense: { tackle: 949, interception: 917, marking: 915 },
        physical: { jumping: 948, contact: 953, stamina: 1039 },
        speed: { running: 945, agility: 999 }
      }
    },
    playTendencies: {
      attack: 1, defense: 0, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 2, longPass: -1, throughPass: 0, cutIn: 0, keep: 0,
      delay: 0, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: 'ビルドアップサポート', rank: '銀', description: '発動エリア：中左右・後左右　/　発動条件：トラップ時　/　ボールタッチ・ショートパスUP　/　成功時に自身のショートパス発生確率UP' },
    abilities: [
      { name: 'スパイダーウェブ', rank: '金', description: '発動条件：好調　/　パスカット・マーク・スタミナUP' },
      { name: '反撃のパサー', rank: '銀', description: '発動条件：絶好調　/　ショートパス・タックルUP' },
      { name: '競り合うロングパサー', rank: '銅', description: '発動条件：好調　/　ロングパス・コンタクトUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p434',
    name: 'エベレチ・エゼ(2026-2027)',
    readingName: 'えべれち・えぜ',
    category: 'MF',
    mainPosition: 'AM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'イングランド',
    policy: 'ムービング',
    playStyle: 'アタッカー',
    playStyleLevel: 'Ⅲ',
    overall: 7676,
    maxOverall: 15812,
    baseStats: { shoot: 1389, pass: 1387, dribble: 1489, defense: 1125, physical: 1283, speed: 970 },
    detailStats: {
      shoot: { finishing: 463, power: 453, composure: 473 },
      pass: { shortPass: 463, longPass: 457, accuracy: 467 },
      dribble: { breakout: 501, keeping: 501, ballTouch: 487 },
      defense: { tackle: 367, interception: 387, marking: 371 },
      physical: { jumping: 403, contact: 431, stamina: 449 },
      speed: { running: 481, agility: 489 }
    },
    maxEnhanced: {
      overall: 15812,
      baseStats: { shoot: 2934, pass: 2968, dribble: 3058, defense: 2670, physical: 2852, speed: 2004 },
      detailStats: {
        shoot: { finishing: 974, power: 964, composure: 996 },
        pass: { shortPass: 998, longPass: 980, accuracy: 990 },
        dribble: { breakout: 1024, keeping: 1024, ballTouch: 1010 },
        defense: { tackle: 890, interception: 898, marking: 882 },
        physical: { jumping: 914, contact: 954, stamina: 984 },
        speed: { running: 992, agility: 1012 }
      }
    },
    playTendencies: {
      attack: 0, defense: 0, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 1, longPass: 0, throughPass: 0, cutIn: 0, keep: 0,
      delay: 0, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: '変速ギア', rank: '銀', description: '発動エリア：前中・中中　/　発動条件：ドリブル時　/　突破力・キープ力UP' },
    abilities: [
      { name: '変幻自在のドリブラー', rank: '金', description: '発動条件：好調　/　突破力・キープ力・ボールタッチUP' },
      { name: '俊敏なパサー', rank: '銀', description: '発動条件：好調　/　ショートパス・敏捷性UP' },
      { name: '冷静なファイター', rank: '銅', description: '発動条件：好調　/　冷静さ・スタミナUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p435',
    name: '遠藤航(2026-2027)',
    readingName: 'えんどうわたる',
    category: 'MF',
    mainPosition: 'DM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'ポゼッション',
    playStyle: 'ハードマーカーDM',
    playStyleLevel: 'Ⅲ',
    overall: 7429,
    maxOverall: 15576,
    baseStats: { shoot: 1129, pass: 1264, dribble: 1391, defense: 1455, physical: 1369, speed: 927 },
    detailStats: {
      shoot: { finishing: 354, power: 392, composure: 383 },
      pass: { shortPass: 436, longPass: 429, accuracy: 399 },
      dribble: { breakout: 449, keeping: 460, ballTouch: 482 },
      defense: { tackle: 489, interception: 489, marking: 477 },
      physical: { jumping: 459, contact: 454, stamina: 456 },
      speed: { running: 450, agility: 477 }
    },
    maxEnhanced: {
      overall: 15576,
      baseStats: { shoot: 2674, pass: 2869, dribble: 2924, defense: 3036, physical: 2938, speed: 1949 },
      detailStats: {
        shoot: { finishing: 865, power: 903, composure: 906 },
        pass: { shortPass: 971, longPass: 964, accuracy: 934 },
        dribble: { breakout: 960, keeping: 971, ballTouch: 993 },
        defense: { tackle: 1024, interception: 1012, marking: 1000 },
        physical: { jumping: 970, contact: 977, stamina: 991 },
        speed: { running: 961, agility: 988 }
      }
    },
    playTendencies: {
      attack: 0, defense: 0, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 1, longPass: 0, throughPass: 0, cutIn: 0, keep: 0,
      delay: 0, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: 'エリアの格闘家', rank: '銀', description: '発動エリア：中左中右・後左中右　/　発動条件：コンタクト時　/　コンタクト・タックル・マークUP' },
    abilities: [
      { name: '日本のキャプテン', rank: '銀', description: '発動条件：キャプテンに指定　/　DM・CBのポゼッション選手がマーク・コンタクトUP' },
      { name: 'ボールハンター', rank: '銀', description: '発動条件：絶好調　/　タックル・マークUP' },
      { name: 'ピッチの分断者', rank: '銅', description: '発動条件：絶好調　/　パスカット・スタミナUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p436',
    name: 'フリオ・エンシソ(2026-2027)',
    readingName: 'ふりお・えんしそ',
    category: 'MF',
    mainPosition: 'AM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'パラグアイ',
    policy: 'リアクション',
    playStyle: 'アタッカー',
    playStyleLevel: 'Ⅲ',
    overall: 7616,
    maxOverall: 15763,
    baseStats: { shoot: 1395, pass: 1316, dribble: 1474, defense: 1151, physical: 1271, speed: 960 },
    detailStats: {
      shoot: { finishing: 478, power: 460, composure: 457 },
      pass: { shortPass: 445, longPass: 447, accuracy: 424 },
      dribble: { breakout: 496, keeping: 499, ballTouch: 479 },
      defense: { tackle: 384, interception: 391, marking: 376 },
      physical: { jumping: 395, contact: 434, stamina: 442 },
      speed: { running: 478, agility: 482 }
    },
    maxEnhanced: {
      overall: 15763,
      baseStats: { shoot: 2940, pass: 2897, dribble: 3043, defense: 2696, physical: 2840, speed: 1994 },
      detailStats: {
        shoot: { finishing: 989, power: 971, composure: 980 },
        pass: { shortPass: 980, longPass: 970, accuracy: 947 },
        dribble: { breakout: 1019, keeping: 1022, ballTouch: 1002 },
        defense: { tackle: 907, interception: 902, marking: 887 },
        physical: { jumping: 906, contact: 957, stamina: 977 },
        speed: { running: 989, agility: 1005 }
      }
    },
    playTendencies: {
      attack: 1, defense: 0, dribble: 0, shoot: 1, longShoot: 2,
      shortPass: 0, longPass: 0, throughPass: 0, cutIn: 0, keep: 0,
      delay: 0, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: 'ロングキャノン', rank: '銀', description: '発動エリア：前中・中中　/　発動条件：シュート・ロングシュート時　/　決定力・キック力UP' },
    abilities: [
      { name: '多彩な足技', rank: '金', description: '発動条件：好調　/　突破力・キープ力・敏捷性UP' },
      { name: 'ゴール前の落ち着き', rank: '銀', description: '発動条件：好調　/　決定力・ボールタッチUP' },
      { name: '快速のロングパサー', rank: '銅', description: '発動条件：絶好調　/　ロングパス・走力UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p437',
    name: 'ケナン・ユルディズ(2026-2027)',
    readingName: 'けなん・ゆるでぃず',
    category: 'MF',
    mainPosition: 'LM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'トルコ',
    policy: 'ムービング',
    playStyle: 'サイドアタッカーLM',
    playStyleLevel: 'Ⅱ',
    overall: 7630,
    maxOverall: 15874,
    baseStats: { shoot: 1413, pass: 1398, dribble: 1481, defense: 894, physical: 1194, speed: 957 },
    detailStats: {
      shoot: { finishing: 485, power: 460, composure: 468 },
      pass: { shortPass: 469, longPass: 465, accuracy: 464 },
      dribble: { breakout: 498, keeping: 496, ballTouch: 487 },
      defense: { tackle: 302, interception: 310, marking: 282 },
      physical: { jumping: 355, contact: 425, stamina: 414 },
      speed: { running: 460, agility: 497 }
    },
    maxEnhanced: {
      overall: 15874,
      baseStats: { shoot: 2970, pass: 2967, dribble: 3074, defense: 2403, physical: 2739, speed: 2027 },
      detailStats: {
        shoot: { finishing: 1008, power: 971, composure: 991 },
        pass: { shortPass: 992, longPass: 988, accuracy: 987 },
        dribble: { breakout: 1033, keeping: 1031, ballTouch: 1010 },
        defense: { tackle: 813, interception: 809, marking: 781 },
        physical: { jumping: 866, contact: 936, stamina: 937 },
        speed: { running: 995, agility: 1032 }
      }
    },
    playTendencies: {
      attack: 1, defense: -1, dribble: 1, shoot: 0, longShoot: 0,
      shortPass: 0, longPass: 0, throughPass: 0, cutIn: -1, keep: 0,
      delay: -1, rushOut: 2, feint: 1, press: 0
    },
    skill: { name: '予測不能', rank: '金', description: '発動エリア：前左右・中左右　/　発動条件：ドリブル中　/　突破力・キープ力UP　/　成功時にショートパス発生確率UP' },
    abilities: [
      { name: '躍動するステップ', rank: '金', description: '発動条件：絶好調　/　突破力・ボールタッチ・敏捷性UP' },
      { name: 'ムービングターゲット', rank: '銀', description: '発動条件：好調　/　キープ力・走力UP' },
      { name: 'フィニッシュメイクセンス', rank: '銅', description: '発動条件：絶好調　/　決定力・ショートパスUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p438',
    name: 'アイメリク・ラポルテ(2026-2027)',
    readingName: 'あいめりく・らぽるて',
    category: 'DF',
    mainPosition: 'CB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'スペイン',
    policy: 'ポゼッション',
    playStyle: '組立CB',
    playStyleLevel: 'Ⅲ',
    overall: 7640,
    maxOverall: 15948,
    baseStats: { shoot: 1050, pass: 1357, dribble: 1236, defense: 1426, physical: 1412, speed: 838 },
    detailStats: {
      shoot: { finishing: 327, power: 365, composure: 358 },
      pass: { shortPass: 473, longPass: 460, accuracy: 424 },
      dribble: { breakout: 403, keeping: 397, ballTouch: 436 },
      defense: { tackle: 457, interception: 490, marking: 479 },
      physical: { jumping: 491, contact: 462, stamina: 459 },
      speed: { running: 412, agility: 426 }
    },
    maxEnhanced: {
      overall: 15948,
      baseStats: { shoot: 2547, pass: 2926, dribble: 2769, defense: 3031, physical: 3005, speed: 1884 },
      detailStats: {
        shoot: { finishing: 826, power: 864, composure: 857 },
        pass: { shortPass: 996, longPass: 983, accuracy: 947 },
        dribble: { breakout: 914, keeping: 908, ballTouch: 947 },
        defense: { tackle: 992, interception: 1025, marking: 1014 },
        physical: { jumping: 1026, contact: 997, stamina: 982 },
        speed: { running: 935, agility: 949 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 1
    },
    skill: { name: 'インビンシブルフィード', rank: '金', description: '発動エリア：中左中右・後左中右　/　発動条件：LW・RW・LM・RMの選手へのロングパス時　/　ロングパス・キック精度UP　/　成功時に受け手のトラップ発生確率UP' },
    abilities: [
      { name: 'パワフルマーカー', rank: '金', description: '発動条件：絶好調　/　パスカット・マーク・ジャンプUP' },
      { name: 'ハードタックラー', rank: '銀', description: '発動条件：好調　/　タックル・コンタクトUP' },
      { name: '長短のキック', rank: '銅', description: '発動条件：好調　/　ショートパス・ロングパスUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p439',
    name: 'ゴンサロ・ベルナルド・イナシオ(2026-2027)',
    readingName: 'ごんさろ・べるなるど・いなしお',
    category: 'DF',
    mainPosition: 'CB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'ポルトガル',
    policy: 'カウンター',
    playStyle: 'ストッパー',
    playStyleLevel: 'Ⅱ',
    overall: 7633,
    maxOverall: 15962,
    baseStats: { shoot: 1039, pass: 1343, dribble: 1284, defense: 1454, physical: 1365, speed: 797 },
    detailStats: {
      shoot: { finishing: 333, power: 355, composure: 351 },
      pass: { shortPass: 455, longPass: 459, accuracy: 429 },
      dribble: { breakout: 408, keeping: 427, ballTouch: 449 },
      defense: { tackle: 471, interception: 488, marking: 495 },
      physical: { jumping: 479, contact: 462, stamina: 424 },
      speed: { running: 398, agility: 399 }
    },
    maxEnhanced: {
      overall: 15962,
      baseStats: { shoot: 2536, pass: 2912, dribble: 2817, defense: 3059, physical: 2958, speed: 1843 },
      detailStats: {
        shoot: { finishing: 832, power: 854, composure: 850 },
        pass: { shortPass: 978, longPass: 982, accuracy: 952 },
        dribble: { breakout: 919, keeping: 938, ballTouch: 960 },
        defense: { tackle: 1006, interception: 1023, marking: 1030 },
        physical: { jumping: 1014, contact: 997, stamina: 947 },
        speed: { running: 921, agility: 922 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 1
    },
    skill: { name: 'エリアの格闘家', rank: '銀', description: '発動エリア：中左中右・後左中右　/　発動条件：コンタクト時　/　コンタクト・タックル・マークUP' },
    abilities: [
      { name: '強襲', rank: '金', description: '発動条件：絶好調　/　タックル・マーク・コンタクトUP' },
      { name: '上空の寸断者', rank: '銀', description: '発動条件：好調　/　パスカット・ジャンプUP' },
      { name: '競り合うロングパサー', rank: '銅', description: '発動条件：好調　/　ロングパス・コンタクトUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p440',
    name: 'ダビド・デ・ヘア(2026-2027)',
    readingName: 'だびど・で・へあ',
    category: 'GK',
    mainPosition: 'GK',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'スペイン',
    policy: 'ムービング',
    playStyle: 'オーソドックスGK',
    playStyleLevel: 'Ⅱ',
    overall: 7533,
    maxOverall: 15928,
    baseStats: { shoot: 1050, pass: 886, dribble: 1095, defense: 1467, physical: 1343, speed: 913 },
    detailStats: {
      shoot: { finishing: 322, power: 371, composure: 357 },
      pass: { shortPass: 297, longPass: 281, accuracy: 308 },
      dribble: { breakout: 363, keeping: 337, ballTouch: 395 },
      defense: { tackle: 490, interception: 490, marking: 487 },
      physical: { jumping: 468, contact: 443, stamina: 432 },
      speed: { running: 425, agility: 488 }
    },
    maxEnhanced: {
      overall: 15928,
      baseStats: { shoot: 2511, pass: 2491, dribble: 2556, defense: 3072, physical: 2936, speed: 1935 },
      detailStats: {
        shoot: { finishing: 809, power: 858, composure: 844 },
        pass: { shortPass: 832, longPass: 816, accuracy: 843 },
        dribble: { breakout: 850, keeping: 824, ballTouch: 882 },
        defense: { tackle: 1025, interception: 1025, marking: 1022 },
        physical: { jumping: 1003, contact: 978, stamina: 955 },
        speed: { running: 936, agility: 999 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -2, shoot: -1, longShoot: -1,
      shortPass: -1, longPass: 1, throughPass: -1, cutIn: -1, keep: -1,
      delay: -1, rushOut: -1, feint: -1, press: -1
    },
    skill: { name: 'エレガントセーブ', rank: '銀', description: '発動エリア：後中　/　発動条件：セービング時　/　セービング・反応速度UP' },
    abilities: [
      { name: '孤高(GK)', rank: '銀', description: '発動条件：常時　/　セービング・反応速度・1対1UP' },
      { name: '広域の守護神', rank: '銀', description: '発動条件：好調　/　セービング・1対1UP' },
      { name: '無限のアジリティ', rank: '銅', description: '発動条件：途中出場　/　スタミナ・敏捷性UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p441',
    name: 'レニー・ヨロ(2026-2027)',
    readingName: 'れにー・よろ',
    category: 'DF',
    mainPosition: 'CB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'フランス',
    policy: 'ポゼッション',
    playStyle: 'ストッパー',
    playStyleLevel: 'Ⅱ',
    overall: 7294,
    maxOverall: 15571,
    baseStats: { shoot: 937, pass: 1201, dribble: 1257, defense: 1409, physical: 1325, speed: 983 },
    detailStats: {
      shoot: { finishing: 285, power: 333, composure: 319 },
      pass: { shortPass: 415, longPass: 409, accuracy: 377 },
      dribble: { breakout: 421, keeping: 406, ballTouch: 430 },
      defense: { tackle: 459, interception: 480, marking: 470 },
      physical: { jumping: 456, contact: 438, stamina: 431 },
      speed: { running: 495, agility: 488 }
    },
    maxEnhanced: {
      overall: 15571,
      baseStats: { shoot: 2434, pass: 2770, dribble: 2790, defense: 3014, physical: 2918, speed: 2029 },
      detailStats: {
        shoot: { finishing: 784, power: 832, composure: 818 },
        pass: { shortPass: 938, longPass: 932, accuracy: 900 },
        dribble: { breakout: 932, keeping: 917, ballTouch: 941 },
        defense: { tackle: 994, interception: 1015, marking: 1005 },
        physical: { jumping: 991, contact: 973, stamina: 954 },
        speed: { running: 1018, agility: 1011 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 1
    },
    skill: { name: '熟練のインターセプト', rank: '銀', description: '発動エリア：中左中右・後左中右　/　発動条件：パスカット時　/　パスカット・敏捷性UP' },
    abilities: [
      { name: '上空の寸断者', rank: '銀', description: '発動条件：好調　/　パスカット・ジャンプUP' },
      { name: 'ランニングマーカー', rank: '銀', description: '発動条件：絶好調　/　マーク・走力UP' },
      { name: 'パワーアジリティ', rank: '銅', description: '発動条件：途中出場　/　コンタクト・敏捷性UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p442',
    name: 'ホセ・ガヤ(2026-2027)',
    readingName: 'ほせ・がや',
    category: 'DF',
    mainPosition: 'LFB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'スペイン',
    policy: 'リアクション',
    playStyle: '攻撃的LFB',
    playStyleLevel: 'Ⅱ',
    overall: 7184,
    maxOverall: 15407,
    baseStats: { shoot: 1192, pass: 1318, dribble: 1471, defense: 1313, physical: 1170, speed: 940 },
    detailStats: {
      shoot: { finishing: 397, power: 383, composure: 412 },
      pass: { shortPass: 436, longPass: 437, accuracy: 445 },
      dribble: { breakout: 493, keeping: 487, ballTouch: 491 },
      defense: { tackle: 439, interception: 441, marking: 433 },
      physical: { jumping: 362, contact: 396, stamina: 412 },
      speed: { running: 460, agility: 480 }
    },
    maxEnhanced: {
      overall: 15407,
      baseStats: { shoot: 2689, pass: 2887, dribble: 3004, defense: 2918, physical: 2739, speed: 2010 },
      detailStats: {
        shoot: { finishing: 896, power: 882, composure: 911 },
        pass: { shortPass: 959, longPass: 960, accuracy: 968 },
        dribble: { breakout: 1004, keeping: 998, ballTouch: 1002 },
        defense: { tackle: 974, interception: 976, marking: 968 },
        physical: { jumping: 873, contact: 919, stamina: 947 },
        speed: { running: 995, agility: 1015 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 1
    },
    skill: { name: 'オープンスペースの演出家', rank: '銀', description: '発動エリア：中左右・後左右　/　発動条件：ドリブル時　/　突破力・キープ力・ロングパスUP　/　成功時に自身のロングパス発生確率UP' },
    abilities: [
      { name: '俊敏なタッチ', rank: '銀', description: '発動条件：絶好調　/　ボールタッチ・敏捷性UP' },
      { name: '失わないドリブラー', rank: '銀', description: '発動条件：絶好調　/　突破力・キープ力UP' },
      { name: 'スピードクラッシャー', rank: '銅', description: '発動条件：途中出場　/　タックル・走力UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p443',
    name: 'フランシスコ・トリンコン(2026-2027)',
    readingName: 'ふらんしすこ・とりんこん',
    category: 'FW',
    mainPosition: 'RW',
    subPositions: ['RM'],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'ポルトガル',
    policy: 'カウンター',
    playStyle: 'ドリブラーRW',
    subPlayStyles: ['ドリブラーRM'],
    playStyleLevel: 'Ⅱ',
    overall: 7318,
    maxOverall: 15566,
    baseStats: { shoot: 1348, pass: 1420, dribble: 1454, defense: 918, physical: 1130, speed: 879 },
    detailStats: {
      shoot: { finishing: 454, power: 427, composure: 467 },
      pass: { shortPass: 471, longPass: 477, accuracy: 472 },
      dribble: { breakout: 474, keeping: 489, ballTouch: 491 },
      defense: { tackle: 310, interception: 313, marking: 295 },
      physical: { jumping: 358, contact: 365, stamina: 407 },
      speed: { running: 419, agility: 460 }
    },
    maxEnhanced: {
      overall: 15566,
      baseStats: { shoot: 2905, pass: 2989, dribble: 3047, defense: 2427, physical: 2675, speed: 1949 },
      detailStats: {
        shoot: { finishing: 977, power: 938, composure: 990 },
        pass: { shortPass: 994, longPass: 1000, accuracy: 995 },
        dribble: { breakout: 1009, keeping: 1024, ballTouch: 1014 },
        defense: { tackle: 821, interception: 812, marking: 794 },
        physical: { jumping: 869, contact: 876, stamina: 930 },
        speed: { running: 954, agility: 995 }
      }
    },
    playTendencies: {
      attack: 2, defense: -1, dribble: 2, shoot: 1, longShoot: 0,
      shortPass: 0, longPass: -1, throughPass: 0, cutIn: 1, keep: 1,
      delay: -1, rushOut: 1, feint: 2, press: 0
    },
    skill: { name: 'スリップビート', rank: '銀', description: '発動エリア：前左右・中左右　/　発動条件：ドリブル時　/　突破力・キープ力UP　/　成功時に自身のショートパス発生確率UP' },
    abilities: [
      { name: '失わないドリブラー', rank: '銀', description: '発動条件：絶好調　/　突破力・キープ力UP' },
      { name: '柔軟なロングパサー', rank: '銀', description: '発動条件：途中出場　/　ロングパス・ボールタッチUP' },
      { name: '俊敏なキッカー', rank: '銅', description: '発動条件：好調　/　キック精度・敏捷性UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p444',
    name: '守田英正(2026-2027)',
    readingName: 'もりたひでまさ',
    category: 'MF',
    mainPosition: 'DM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'ムービング',
    playStyle: 'セントラルDM',
    playStyleLevel: 'Ⅲ',
    overall: 7288,
    maxOverall: 15439,
    baseStats: { shoot: 1192, pass: 1410, dribble: 1390, defense: 1314, physical: 1242, speed: 757 },
    detailStats: {
      shoot: { finishing: 390, power: 402, composure: 400 },
      pass: { shortPass: 475, longPass: 469, accuracy: 466 },
      dribble: { breakout: 436, keeping: 461, ballTouch: 493 },
      defense: { tackle: 434, interception: 462, marking: 418 },
      physical: { jumping: 347, contact: 446, stamina: 449 },
      speed: { running: 351, agility: 406 }
    },
    maxEnhanced: {
      overall: 15439,
      baseStats: { shoot: 2737, pass: 3015, dribble: 2923, defense: 2895, physical: 2811, speed: 1779 },
      detailStats: {
        shoot: { finishing: 901, power: 913, composure: 923 },
        pass: { shortPass: 1010, longPass: 1004, accuracy: 1001 },
        dribble: { breakout: 947, keeping: 972, ballTouch: 1004 },
        defense: { tackle: 969, interception: 985, marking: 941 },
        physical: { jumping: 858, contact: 969, stamina: 984 },
        speed: { running: 862, agility: 917 }
      }
    },
    playTendencies: {
      attack: 0, defense: 0, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 1, longPass: 0, throughPass: 0, cutIn: 0, keep: 0,
      delay: 0, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: '極上のショートパス', rank: '銀', description: '発動エリア：中左中右・後左中右　/　発動条件：前中・中中のエリアに居る選手へのショートパス時　/　ショートパス・キック精度UP' },
    abilities: [
      { name: '精緻なパサー', rank: '銀', description: '発動条件：絶好調　/　ショートパス・キック精度UP' },
      { name: 'ピッチの分断者', rank: '銀', description: '発動条件：絶好調　/　パスカット・スタミナUP' },
      { name: '奪取のターゲットマン', rank: '銅', description: '発動条件：好調　/　キープ力・パスカットUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p445',
    name: 'ジェレミ・ピノ(2026-2027)',
    readingName: 'じぇれみ・ぴの',
    category: 'FW',
    mainPosition: 'LW',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'スペイン',
    policy: 'ポゼッション',
    playStyle: 'サイドアタッカーLW',
    playStyleLevel: 'Ⅱ',
    overall: 7291,
    maxOverall: 15490,
    baseStats: { shoot: 1349, pass: 1387, dribble: 1433, defense: 971, physical: 1068, speed: 930 },
    detailStats: {
      shoot: { finishing: 464, power: 427, composure: 458 },
      pass: { shortPass: 469, longPass: 462, accuracy: 456 },
      dribble: { breakout: 477, keeping: 470, ballTouch: 486 },
      defense: { tackle: 319, interception: 331, marking: 321 },
      physical: { jumping: 312, contact: 348, stamina: 408 },
      speed: { running: 453, agility: 477 }
    },
    maxEnhanced: {
      overall: 15490,
      baseStats: { shoot: 2906, pass: 2956, dribble: 3026, defense: 2480, physical: 2613, speed: 2000 },
      detailStats: {
        shoot: { finishing: 987, power: 938, composure: 981 },
        pass: { shortPass: 992, longPass: 985, accuracy: 979 },
        dribble: { breakout: 1012, keeping: 1005, ballTouch: 1009 },
        defense: { tackle: 830, interception: 830, marking: 820 },
        physical: { jumping: 823, contact: 859, stamina: 931 },
        speed: { running: 988, agility: 1012 }
      }
    },
    playTendencies: {
      attack: 1, defense: -1, dribble: 1, shoot: 0, longShoot: 0,
      shortPass: 0, longPass: 0, throughPass: 0, cutIn: -1, keep: 0,
      delay: -1, rushOut: 2, feint: 1, press: 0
    },
    skill: { name: 'スリップビート', rank: '銀', description: '発動エリア：前左右・中左右　/　発動条件：ドリブル時　/　突破力・キープ力UP　/　成功時に自身のショートパス発生確率UP' },
    abilities: [
      { name: '技巧派ドリブラー', rank: '銀', description: '発動条件：途中出場　/　突破力・ボールタッチUP' },
      { name: 'アジャイルターゲット', rank: '銀', description: '発動条件：途中出場　/　キープ力・敏捷性UP' },
      { name: 'フィニッシュメイクセンス', rank: '銅', description: '発動条件：絶好調　/　決定力・ショートパスUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p446',
    name: 'ニコラ・ペペ(2026-2027)',
    readingName: 'にこら・ぺぺ',
    category: 'FW',
    mainPosition: 'RW',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'コートジボワール',
    policy: 'リアクション',
    playStyle: 'ワイドストライカーRW',
    playStyleLevel: 'Ⅲ',
    overall: 7305,
    maxOverall: 15492,
    baseStats: { shoot: 1316, pass: 1314, dribble: 1460, defense: 1042, physical: 1101, speed: 926 },
    detailStats: {
      shoot: { finishing: 462, power: 414, composure: 440 },
      pass: { shortPass: 435, longPass: 433, accuracy: 446 },
      dribble: { breakout: 489, keeping: 487, ballTouch: 484 },
      defense: { tackle: 312, interception: 374, marking: 356 },
      physical: { jumping: 321, contact: 375, stamina: 405 },
      speed: { running: 453, agility: 473 }
    },
    maxEnhanced: {
      overall: 15492,
      baseStats: { shoot: 2873, pass: 2883, dribble: 3053, defense: 2551, physical: 2646, speed: 1996 },
      detailStats: {
        shoot: { finishing: 985, power: 925, composure: 963 },
        pass: { shortPass: 958, longPass: 956, accuracy: 969 },
        dribble: { breakout: 1024, keeping: 1022, ballTouch: 1007 },
        defense: { tackle: 823, interception: 873, marking: 855 },
        physical: { jumping: 832, contact: 886, stamina: 928 },
        speed: { running: 988, agility: 1008 }
      }
    },
    playTendencies: {
      attack: 2, defense: -1, dribble: 2, shoot: 2, longShoot: 1,
      shortPass: 0, longPass: -1, throughPass: 0, cutIn: 2, keep: 0,
      delay: -1, rushOut: 1, feint: 1, press: 0
    },
    skill: { name: 'ジャックナイフ', rank: '銀', description: '発動エリア：前左右　/　発動条件：ドリブル時　/　突破力・キープ力UP　/　成功時に自身のシュート発生確率UP' },
    abilities: [
      { name: '俊敏なドリブラー', rank: '銀', description: '発動条件：好調　/　突破力・敏捷性UP' },
      { name: '懐の深いボールタッチ', rank: '銀', description: '発動条件：絶好調　/　キープ力・ボールタッチUP' },
      { name: '高速のキッカー', rank: '銅', description: '発動条件：絶好調　/　キック精度・走力UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p447',
    name: '旗手怜央(2026-2027)',
    readingName: 'はたてれお',
    category: 'MF',
    mainPosition: 'DM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'カウンター',
    playStyle: 'パサーDM',
    playStyleLevel: 'Ⅱ',
    overall: 7134,
    maxOverall: 15301,
    baseStats: { shoot: 1261, pass: 1419, dribble: 1426, defense: 1086, physical: 1103, speed: 962 },
    detailStats: {
      shoot: { finishing: 432, power: 406, composure: 423 },
      pass: { shortPass: 472, longPass: 481, accuracy: 466 },
      dribble: { breakout: 469, keeping: 468, ballTouch: 489 },
      defense: { tackle: 372, interception: 371, marking: 343 },
      physical: { jumping: 309, contact: 360, stamina: 434 },
      speed: { running: 463, agility: 499 }
    },
    maxEnhanced: {
      overall: 15301,
      baseStats: { shoot: 2806, pass: 3024, dribble: 2959, defense: 2667, physical: 2672, speed: 1984 },
      detailStats: {
        shoot: { finishing: 943, power: 917, composure: 946 },
        pass: { shortPass: 1007, longPass: 1016, accuracy: 1001 },
        dribble: { breakout: 980, keeping: 979, ballTouch: 1000 },
        defense: { tackle: 907, interception: 894, marking: 866 },
        physical: { jumping: 820, contact: 883, stamina: 969 },
        speed: { running: 974, agility: 1010 }
      }
    },
    playTendencies: {
      attack: 1, defense: 0, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 0, longPass: 2, throughPass: 1, cutIn: 0, keep: 0,
      delay: 0, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: '指令のロングフィード', rank: '銀', description: '発動エリア：中左中右・後左中右　/　発動条件：LW・RW・LM・RMの選手へのロングパス時　/　ロングパス・キック精度UP　/　成功時に受け手のトラップ発生確率UP' },
    abilities: [
      { name: '機敏なロングパサー', rank: '銀', description: '発動条件：好調　/　ロングパス・敏捷性UP' },
      { name: '俊敏なキッカー', rank: '銀', description: '発動条件：好調　/　キック精度・敏捷性UP' },
      { name: '懐の深いボールタッチ', rank: '銅', description: '発動条件：絶好調　/　キープ力・ボールタッチUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p448',
    name: 'ケニー・テテ(2026-2027)',
    readingName: 'けにー・てて',
    category: 'DF',
    mainPosition: 'RFB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'オランダ',
    policy: 'ムービング',
    playStyle: '守備的RFB',
    playStyleLevel: 'Ⅱ',
    overall: 7136,
    maxOverall: 15377,
    baseStats: { shoot: 1158, pass: 1305, dribble: 1348, defense: 1450, physical: 1281, speed: 817 },
    detailStats: {
      shoot: { finishing: 378, power: 401, composure: 379 },
      pass: { shortPass: 444, longPass: 431, accuracy: 430 },
      dribble: { breakout: 444, keeping: 441, ballTouch: 463 },
      defense: { tackle: 472, interception: 489, marking: 489 },
      physical: { jumping: 402, contact: 446, stamina: 433 },
      speed: { running: 413, agility: 404 }
    },
    maxEnhanced: {
      overall: 15377,
      baseStats: { shoot: 2655, pass: 2874, dribble: 2881, defense: 3055, physical: 2850, speed: 1887 },
      detailStats: {
        shoot: { finishing: 877, power: 900, composure: 878 },
        pass: { shortPass: 967, longPass: 954, accuracy: 953 },
        dribble: { breakout: 955, keeping: 952, ballTouch: 974 },
        defense: { tackle: 1007, interception: 1024, marking: 1024 },
        physical: { jumping: 913, contact: 969, stamina: 968 },
        speed: { running: 948, agility: 939 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 1
    },
    skill: { name: '遮断のアクション', rank: '銀', description: '発動エリア：中左中右・後左中右　/　発動条件：パスカット時　/　パスカットUP　/　成功時に自身のショートパス発生確率UP' },
    abilities: [
      { name: 'ボールスティーラー', rank: '銀', description: '発動条件：途中出場　/　タックル・パスカットUP' },
      { name: '流麗なマーカー', rank: '銀', description: '発動条件：絶好調　/　ボールタッチ・マークUP' },
      { name: '強靭なパサー', rank: '銅', description: '発動条件：絶好調　/　ショートパス・コンタクトUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p449',
    name: 'ヘンリク・ムヒタリアン(2026-2027)',
    readingName: 'へんりく・むひたりあん',
    category: 'MF',
    mainPosition: 'AM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'アルメニア',
    policy: 'ポゼッション',
    playStyle: 'パサーAM',
    playStyleLevel: 'Ⅱ',
    overall: 7399,
    maxOverall: 15566,
    baseStats: { shoot: 1309, pass: 1476, dribble: 1381, defense: 1231, physical: 1143, speed: 884 },
    detailStats: {
      shoot: { finishing: 456, power: 410, composure: 443 },
      pass: { shortPass: 490, longPass: 501, accuracy: 485 },
      dribble: { breakout: 458, keeping: 441, ballTouch: 482 },
      defense: { tackle: 426, interception: 412, marking: 393 },
      physical: { jumping: 338, contact: 365, stamina: 440 },
      speed: { running: 431, agility: 453 }
    },
    maxEnhanced: {
      overall: 15566,
      baseStats: { shoot: 2854, pass: 3057, dribble: 2950, defense: 2776, physical: 2712, speed: 1918 },
      detailStats: {
        shoot: { finishing: 967, power: 921, composure: 966 },
        pass: { shortPass: 1025, longPass: 1024, accuracy: 1008 },
        dribble: { breakout: 981, keeping: 964, ballTouch: 1005 },
        defense: { tackle: 949, interception: 923, marking: 904 },
        physical: { jumping: 849, contact: 888, stamina: 975 },
        speed: { running: 942, agility: 976 }
      }
    },
    playTendencies: {
      attack: 1, defense: 0, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 2, longPass: -1, throughPass: 0, cutIn: 0, keep: 0,
      delay: 0, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: 'キラーパス', rank: '銀', description: '発動エリア：前中・中中　/　発動条件：CFの位置に居る選手へのショートパス時　/　ショートパス・キック精度UP　/　成功時に受け手のシュート発生確率UP' },
    abilities: [
      { name: '精緻なパサー', rank: '銀', description: '発動条件：絶好調　/　ショートパス・キック精度UP' },
      { name: '柔軟なロングパサー', rank: '銀', description: '発動条件：途中出場　/　ロングパス・ボールタッチUP' },
      { name: '不屈のドリブル突破', rank: '銅', description: '発動条件：途中出場　/　突破力・スタミナUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p450',
    name: 'アレックス・レミロ(2026-2027)',
    readingName: 'あれっくす・れみろ',
    category: 'GK',
    mainPosition: 'GK',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'スペイン',
    policy: 'リアクション',
    playStyle: 'スイーパーGK',
    playStyleLevel: 'Ⅲ',
    overall: 7295,
    maxOverall: 15592,
    baseStats: { shoot: 884, pass: 1346, dribble: 1001, defense: 1408, physical: 1204, speed: 849 },
    detailStats: {
      shoot: { finishing: 266, power: 315, composure: 303 },
      pass: { shortPass: 479, longPass: 457, accuracy: 410 },
      dribble: { breakout: 331, keeping: 321, ballTouch: 349 },
      defense: { tackle: 477, interception: 482, marking: 449 },
      physical: { jumping: 410, contact: 418, stamina: 376 },
      speed: { running: 406, agility: 443 }
    },
    maxEnhanced: {
      overall: 15592,
      baseStats: { shoot: 2345, pass: 2951, dribble: 2462, defense: 3013, physical: 2797, speed: 1871 },
      detailStats: {
        shoot: { finishing: 753, power: 802, composure: 790 },
        pass: { shortPass: 1014, longPass: 992, accuracy: 945 },
        dribble: { breakout: 818, keeping: 808, ballTouch: 836 },
        defense: { tackle: 1012, interception: 1017, marking: 984 },
        physical: { jumping: 945, contact: 953, stamina: 899 },
        speed: { running: 917, agility: 954 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -2, shoot: -1, longShoot: -1,
      shortPass: -1, longPass: 1, throughPass: -1, cutIn: -1, keep: -1,
      delay: -1, rushOut: -1, feint: -1, press: -1
    },
    skill: { name: 'ラストハードル', rank: '銀', description: '発動エリア：後中　/　発動条件：セービング時　/　1対1・反応速度・セービングUP' },
    abilities: [
      { name: '不動の守護神', rank: '銀', description: '発動条件：途中出場　/　セービング・反応速度UP' },
      { name: '長短のキック', rank: '銀', description: '発動条件：途中出場　/　ショートパス・ロングパスUP' },
      { name: '強靭な砦', rank: '銅', description: '発動条件：絶好調　/　1対1・コンタクトUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p451',
    name: 'ジョバンニ・ディ・ロレンツォ(2026-2027)',
    readingName: 'じょばんに・でぃ・ろれんつぉ',
    category: 'DF',
    mainPosition: 'RFB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'イタリア',
    policy: 'カウンター',
    playStyle: '攻撃的RFB',
    playStyleLevel: 'Ⅲ',
    overall: 7194,
    maxOverall: 15398,
    baseStats: { shoot: 1179, pass: 1224, dribble: 1260, defense: 1395, physical: 1455, speed: 920 },
    detailStats: {
      shoot: { finishing: 389, power: 412, composure: 378 },
      pass: { shortPass: 412, longPass: 408, accuracy: 404 },
      dribble: { breakout: 410, keeping: 418, ballTouch: 432 },
      defense: { tackle: 486, interception: 453, marking: 456 },
      physical: { jumping: 489, contact: 476, stamina: 490 },
      speed: { running: 471, agility: 449 }
    },
    maxEnhanced: {
      overall: 15398,
      baseStats: { shoot: 2676, pass: 2793, dribble: 2793, defense: 3000, physical: 3024, speed: 1990 },
      detailStats: {
        shoot: { finishing: 888, power: 911, composure: 877 },
        pass: { shortPass: 935, longPass: 931, accuracy: 927 },
        dribble: { breakout: 921, keeping: 929, ballTouch: 943 },
        defense: { tackle: 1021, interception: 988, marking: 991 },
        physical: { jumping: 1000, contact: 999, stamina: 1025 },
        speed: { running: 1006, agility: 984 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 1
    },
    skill: { name: 'チェーンカッター', rank: '銀', description: '発動エリア：中左中右・後左中右　/　発動条件：タックル時　/　タックル・コンタクト・マークUP' },
    abilities: [
      { name: 'エアバトラー', rank: '銀', description: '発動条件：絶好調　/　タックル・ジャンプUP' },
      { name: 'ムービングウォール', rank: '銀', description: '発動条件：好調　/　コンタクト・スタミナUP' },
      { name: 'ランニングマーカー', rank: '銀', description: '発動条件：絶好調　/　マーク・走力UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p452',
    name: 'レオ・セアラ(2026-2027)',
    readingName: 'れお・せあら',
    category: 'FW',
    mainPosition: 'CF',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'ブラジル',
    policy: 'リアクション',
    playStyle: 'ボックスストライカー',
    playStyleLevel: 'Ⅱ',
    overall: 7128,
    maxOverall: 15330,
    baseStats: { shoot: 1399, pass: 1171, dribble: 1302, defense: 788, physical: 1373, speed: 865 },
    detailStats: {
      shoot: { finishing: 481, power: 461, composure: 457 },
      pass: { shortPass: 402, longPass: 386, accuracy: 383 },
      dribble: { breakout: 416, keeping: 444, ballTouch: 442 },
      defense: { tackle: 268, interception: 268, marking: 252 },
      physical: { jumping: 458, contact: 458, stamina: 457 },
      speed: { running: 426, agility: 439 }
    },
    maxEnhanced: {
      overall: 15330,
      baseStats: { shoot: 3004, pass: 2704, dribble: 2883, defense: 2285, physical: 2954, speed: 1911 },
      detailStats: {
        shoot: { finishing: 1016, power: 996, composure: 992 },
        pass: { shortPass: 913, longPass: 897, accuracy: 894 },
        dribble: { breakout: 939, keeping: 967, ballTouch: 977 },
        defense: { tackle: 767, interception: 767, marking: 751 },
        physical: { jumping: 981, contact: 993, stamina: 980 },
        speed: { running: 949, agility: 962 }
      }
    },
    playTendencies: {
      attack: 2, defense: -2, dribble: 0, shoot: 2, longShoot: 0,
      shortPass: -1, longPass: -1, throughPass: -1, cutIn: -1, keep: 1,
      delay: -2, rushOut: 0, feint: 0, press: -1
    },
    skill: { name: 'コントロールショット', rank: '銀', description: '発動エリア：前中　/　発動条件：シュート時　/　決定力・キック力・冷静さUP' },
    abilities: [
      { name: '力強いフィニッシュ', rank: '銀', description: '発動条件：好調　/　決定力・コンタクトUP' },
      { name: '狙いすました強振', rank: '銀', description: '発動条件：好調　/　キック力・冷静さUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p453',
    name: '松村優太(2026-2027)',
    readingName: 'まつむらゆうた',
    category: 'FW',
    mainPosition: 'RW',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'リアクション',
    playStyle: 'ドリブラーRW',
    playStyleLevel: 'Ⅱ',
    overall: 6910,
    maxOverall: 15147,
    baseStats: { shoot: 1179, pass: 1228, dribble: 1326, defense: 1019, physical: 1088, speed: 921 },
    detailStats: {
      shoot: { finishing: 392, power: 402, composure: 385 },
      pass: { shortPass: 395, longPass: 413, accuracy: 420 },
      dribble: { breakout: 472, keeping: 425, ballTouch: 429 },
      defense: { tackle: 338, interception: 344, marking: 337 },
      physical: { jumping: 360, contact: 370, stamina: 358 },
      speed: { running: 480, agility: 441 }
    },
    maxEnhanced: {
      overall: 15147,
      baseStats: { shoot: 2736, pass: 2797, dribble: 2919, defense: 2528, physical: 2633, speed: 1991 },
      detailStats: {
        shoot: { finishing: 915, power: 913, composure: 908 },
        pass: { shortPass: 918, longPass: 936, accuracy: 943 },
        dribble: { breakout: 1007, keeping: 960, ballTouch: 952 },
        defense: { tackle: 849, interception: 843, marking: 836 },
        physical: { jumping: 871, contact: 881, stamina: 881 },
        speed: { running: 1015, agility: 976 }
      }
    },
    playTendencies: {
      attack: 2, defense: -1, dribble: 2, shoot: 1, longShoot: 0,
      shortPass: 0, longPass: -1, throughPass: 0, cutIn: 1, keep: 1,
      delay: -1, rushOut: 1, feint: 2, press: 0
    },
    skill: { name: 'テクニカルドリブル', rank: '銅', description: '発動エリア：前左右・中左右　/　発動条件：ドリブル中　/　突破力・キープ力UP　/　成功時にショートパス発生確率UP' },
    abilities: [
      { name: 'ムービングターゲット', rank: '銀', description: '発動条件：好調　/　キープ力・走力UP' },
      { name: '俊敏なドリブラー', rank: '銅', description: '発動条件：絶好調　/　突破力・敏捷性UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p454',
    name: '三竿健斗(2026-2027)',
    readingName: 'みさおけんと',
    category: 'MF',
    mainPosition: 'DM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'リアクション',
    playStyle: 'ハードマーカーDM',
    playStyleLevel: 'Ⅱ',
    overall: 6856,
    maxOverall: 15027,
    baseStats: { shoot: 1091, pass: 1230, dribble: 1227, defense: 1372, physical: 1249, speed: 838 },
    detailStats: {
      shoot: { finishing: 350, power: 381, composure: 360 },
      pass: { shortPass: 412, longPass: 417, accuracy: 401 },
      dribble: { breakout: 391, keeping: 402, ballTouch: 434 },
      defense: { tackle: 449, interception: 461, marking: 462 },
      physical: { jumping: 394, contact: 409, stamina: 446 },
      speed: { running: 417, agility: 421 }
    },
    maxEnhanced: {
      overall: 15027,
      baseStats: { shoot: 2636, pass: 2835, dribble: 2760, defense: 2953, physical: 2818, speed: 1860 },
      detailStats: {
        shoot: { finishing: 861, power: 892, composure: 883 },
        pass: { shortPass: 947, longPass: 952, accuracy: 936 },
        dribble: { breakout: 902, keeping: 913, ballTouch: 945 },
        defense: { tackle: 984, interception: 984, marking: 985 },
        physical: { jumping: 905, contact: 932, stamina: 981 },
        speed: { running: 928, agility: 932 }
      }
    },
    playTendencies: {
      attack: 0, defense: 0, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 1, longPass: 0, throughPass: 0, cutIn: 0, keep: 0,
      delay: 0, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: '奮戦のタックル', rank: '銅', description: '発動エリア：中左中右・後左中右　/　発動条件：タックル時　/　タックル・マーク・ショートパスUP　/　成功時に自身のショートパス発生確率UP' },
    abilities: [
      { name: 'ピッチの掃除屋', rank: '銀', description: '発動条件：好調　/　タックル・スタミナUP' },
      { name: '柔軟なロングパサー', rank: '銅', description: '発動条件：絶好調　/　ロングパス・ボールタッチUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p455',
    name: '渡邊新太(2026-2027)',
    readingName: 'わたなべあらた',
    category: 'FW',
    mainPosition: 'CF',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'カウンター',
    playStyle: 'ストライカー',
    playStyleLevel: 'Ⅱ',
    overall: 7087,
    maxOverall: 15312,
    baseStats: { shoot: 1364, pass: 1175, dribble: 1306, defense: 800, physical: 1298, speed: 893 },
    detailStats: {
      shoot: { finishing: 464, power: 430, composure: 470 },
      pass: { shortPass: 411, longPass: 377, accuracy: 387 },
      dribble: { breakout: 435, keeping: 430, ballTouch: 441 },
      defense: { tackle: 293, interception: 261, marking: 246 },
      physical: { jumping: 458, contact: 420, stamina: 420 },
      speed: { running: 440, agility: 453 }
    },
    maxEnhanced: {
      overall: 15312,
      baseStats: { shoot: 2969, pass: 2708, dribble: 2887, defense: 2297, physical: 2879, speed: 1939 },
      detailStats: {
        shoot: { finishing: 999, power: 965, composure: 1005 },
        pass: { shortPass: 922, longPass: 888, accuracy: 898 },
        dribble: { breakout: 958, keeping: 953, ballTouch: 976 },
        defense: { tackle: 792, interception: 760, marking: 745 },
        physical: { jumping: 981, contact: 955, stamina: 943 },
        speed: { running: 963, agility: 976 }
      }
    },
    playTendencies: {
      attack: 1, defense: -1, dribble: 0, shoot: 1, longShoot: 0,
      shortPass: 0, longPass: 0, throughPass: 0, cutIn: 0, keep: 0,
      delay: -1, rushOut: 0, feint: 0, press: -1
    },
    skill: { name: '魂のワンタッチ', rank: '銀', description: '発動エリア：前中　/　発動条件：シュート時　/　決定力・キック力・冷静さUP' },
    abilities: [
      { name: 'ゴール前の落ち着き', rank: '銀', description: '発動条件：好調　/　決定力・ボールタッチUP' },
      { name: '上空のスナイパー', rank: '銀', description: '発動条件：絶好調　/　冷静さ・ジャンプUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p456',
    name: '仙波大志(2026-2027)',
    readingName: 'せんばたいし',
    category: 'MF',
    mainPosition: 'AM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'カウンター',
    playStyle: 'パサーAM',
    playStyleLevel: 'Ⅱ',
    overall: 6927,
    maxOverall: 15071,
    baseStats: { shoot: 1167, pass: 1368, dribble: 1353, defense: 1117, physical: 1177, speed: 850 },
    detailStats: {
      shoot: { finishing: 412, power: 347, composure: 408 },
      pass: { shortPass: 457, longPass: 466, accuracy: 445 },
      dribble: { breakout: 457, keeping: 446, ballTouch: 450 },
      defense: { tackle: 373, interception: 377, marking: 367 },
      physical: { jumping: 391, contact: 332, stamina: 454 },
      speed: { running: 415, agility: 435 }
    },
    maxEnhanced: {
      overall: 15071,
      baseStats: { shoot: 2712, pass: 2949, dribble: 2922, defense: 2662, physical: 2746, speed: 1884 },
      detailStats: {
        shoot: { finishing: 923, power: 858, composure: 931 },
        pass: { shortPass: 992, longPass: 989, accuracy: 968 },
        dribble: { breakout: 980, keeping: 969, ballTouch: 973 },
        defense: { tackle: 896, interception: 888, marking: 878 },
        physical: { jumping: 902, contact: 855, stamina: 989 },
        speed: { running: 926, agility: 958 }
      }
    },
    playTendencies: {
      attack: 1, defense: 0, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 2, longPass: -1, throughPass: 0, cutIn: 0, keep: 0,
      delay: 0, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: '敵陣を切り裂くパス', rank: '銅', description: '発動エリア：前中・中中　/　発動条件：CFの位置に居る選手へのショートパス時　/　ショートパス・キック精度UP　/　成功時に受け手のシュート発生確率UP' },
    abilities: [
      { name: '不屈のパサー', rank: '銀', description: '発動条件：途中出場　/　ショートパス・スタミナUP' },
      { name: 'すり抜けるロングパサー', rank: '銅', description: '発動条件：好調　/　ロングパス・突破力UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p457',
    name: '鳥海芳樹(2026-2027)',
    readingName: 'とりかいよしき',
    category: 'FW',
    mainPosition: 'RW',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'カウンター',
    playStyle: 'ワイドストライカーRW',
    playStyleLevel: 'Ⅱ',
    overall: 6882,
    maxOverall: 15068,
    baseStats: { shoot: 1316, pass: 1205, dribble: 1314, defense: 1022, physical: 1038, speed: 877 },
    detailStats: {
      shoot: { finishing: 437, power: 437, composure: 442 },
      pass: { shortPass: 441, longPass: 402, accuracy: 362 },
      dribble: { breakout: 451, keeping: 412, ballTouch: 451 },
      defense: { tackle: 289, interception: 367, marking: 366 },
      physical: { jumping: 357, contact: 296, stamina: 385 },
      speed: { running: 423, agility: 454 }
    },
    maxEnhanced: {
      overall: 15068,
      baseStats: { shoot: 2873, pass: 2774, dribble: 2907, defense: 2531, physical: 2583, speed: 1947 },
      detailStats: {
        shoot: { finishing: 960, power: 948, composure: 965 },
        pass: { shortPass: 964, longPass: 925, accuracy: 885 },
        dribble: { breakout: 986, keeping: 947, ballTouch: 974 },
        defense: { tackle: 800, interception: 866, marking: 865 },
        physical: { jumping: 868, contact: 807, stamina: 908 },
        speed: { running: 958, agility: 989 }
      }
    },
    playTendencies: {
      attack: 2, defense: -1, dribble: 2, shoot: 2, longShoot: 1,
      shortPass: 0, longPass: -1, throughPass: 0, cutIn: 2, keep: 0,
      delay: -1, rushOut: 1, feint: 1, press: 0
    },
    skill: { name: '切り裂くドリブル', rank: '銅', description: '発動エリア：前左右　/　発動条件：ドリブル時　/　突破力・キープ力UP　/　成功時に自身のシュート発生確率UP' },
    abilities: [
      { name: 'ムービングスナイパー', rank: '銀', description: '発動条件：好調　/　冷静さ・敏捷性UP' },
      { name: '技巧派ドリブラー', rank: '銅', description: '発動条件：途中出場　/　突破力・ボールタッチUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p458',
    name: '宮本優太(2026-2027)',
    readingName: 'みやもとゆうた',
    category: 'DF',
    mainPosition: 'CB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'ポゼッション',
    playStyle: 'ハードマーカーCB',
    playStyleLevel: 'Ⅱ',
    overall: 7097,
    maxOverall: 15352,
    baseStats: { shoot: 1139, pass: 1158, dribble: 1089, defense: 1389, physical: 1349, speed: 812 },
    detailStats: {
      shoot: { finishing: 364, power: 412, composure: 363 },
      pass: { shortPass: 407, longPass: 402, accuracy: 349 },
      dribble: { breakout: 362, keeping: 347, ballTouch: 380 },
      defense: { tackle: 461, interception: 450, marking: 478 },
      physical: { jumping: 444, contact: 438, stamina: 467 },
      speed: { running: 401, agility: 411 }
    },
    maxEnhanced: {
      overall: 15352,
      baseStats: { shoot: 2636, pass: 2727, dribble: 2622, defense: 2994, physical: 2942, speed: 1858 },
      detailStats: {
        shoot: { finishing: 863, power: 911, composure: 862 },
        pass: { shortPass: 930, longPass: 925, accuracy: 872 },
        dribble: { breakout: 873, keeping: 858, ballTouch: 891 },
        defense: { tackle: 996, interception: 985, marking: 1013 },
        physical: { jumping: 979, contact: 973, stamina: 990 },
        speed: { running: 924, agility: 934 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 2
    },
    skill: { name: 'チェーンカッター', rank: '銀', description: '発動エリア：中左中右・後左中右　/　発動条件：タックル時　/　タックル・コンタクト・マークUP' },
    abilities: [
      { name: 'エンドレスマーカー', rank: '銀', description: '発動条件：好調　/　マーク・スタミナUP' },
      { name: 'パワフルジャンパー', rank: '銀', description: '発動条件：好調　/　ジャンプ・コンタクトUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p459',
    name: '金子拓郎(2026-2027)',
    readingName: 'かねこたくろう',
    category: 'FW',
    mainPosition: 'RW',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'ポゼッション',
    playStyle: 'ドリブラーRW',
    playStyleLevel: 'Ⅱ',
    overall: 6867,
    maxOverall: 15094,
    baseStats: { shoot: 1136, pass: 1176, dribble: 1365, defense: 1129, physical: 1045, speed: 909 },
    detailStats: {
      shoot: { finishing: 395, power: 372, composure: 369 },
      pass: { shortPass: 387, longPass: 388, accuracy: 401 },
      dribble: { breakout: 480, keeping: 439, ballTouch: 446 },
      defense: { tackle: 367, interception: 391, marking: 371 },
      physical: { jumping: 306, contact: 346, stamina: 393 },
      speed: { running: 429, agility: 480 }
    },
    maxEnhanced: {
      overall: 15094,
      baseStats: { shoot: 2693, pass: 2745, dribble: 2958, defense: 2638, physical: 2590, speed: 1979 },
      detailStats: {
        shoot: { finishing: 918, power: 883, composure: 892 },
        pass: { shortPass: 910, longPass: 911, accuracy: 924 },
        dribble: { breakout: 1015, keeping: 974, ballTouch: 969 },
        defense: { tackle: 878, interception: 890, marking: 870 },
        physical: { jumping: 817, contact: 857, stamina: 916 },
        speed: { running: 964, agility: 1015 }
      }
    },
    playTendencies: {
      attack: 2, defense: -1, dribble: 2, shoot: 1, longShoot: 0,
      shortPass: 0, longPass: -1, throughPass: 0, cutIn: 1, keep: 1,
      delay: -1, rushOut: 1, feint: 2, press: 0
    },
    skill: { name: 'テクニカルドリブル', rank: '銅', description: '発動エリア：前左右・中左右　/　発動条件：ドリブル中　/　突破力・キープ力UP　/　成功時にショートパス発生確率UP' },
    abilities: [
      { name: 'アジャイルターゲット', rank: '銀', description: '発動条件：途中出場　/　キープ力・敏捷性UP' },
      { name: '高速のキッカー', rank: '銅', description: '発動条件：絶好調　/　キック精度・走力UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p460',
    name: '西川周作(2026-2027)',
    readingName: 'にしかわしゅうさく',
    category: 'GK',
    mainPosition: 'GK',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'ポゼッション',
    playStyle: 'スイーパーGK',
    playStyleLevel: 'Ⅱ',
    overall: 6864,
    maxOverall: 15135,
    baseStats: { shoot: 841, pass: 1276, dribble: 774, defense: 1339, physical: 1261, speed: 842 },
    detailStats: {
      shoot: { finishing: 249, power: 304, composure: 288 },
      pass: { shortPass: 405, longPass: 452, accuracy: 419 },
      dribble: { breakout: 294, keeping: 228, ballTouch: 252 },
      defense: { tackle: 435, interception: 465, marking: 439 },
      physical: { jumping: 408, contact: 408, stamina: 445 },
      speed: { running: 401, agility: 441 }
    },
    maxEnhanced: {
      overall: 15135,
      baseStats: { shoot: 2302, pass: 2881, dribble: 2235, defense: 2944, physical: 2854, speed: 1864 },
      detailStats: {
        shoot: { finishing: 736, power: 791, composure: 775 },
        pass: { shortPass: 940, longPass: 987, accuracy: 954 },
        dribble: { breakout: 781, keeping: 715, ballTouch: 739 },
        defense: { tackle: 970, interception: 1000, marking: 974 },
        physical: { jumping: 943, contact: 943, stamina: 968 },
        speed: { running: 912, agility: 952 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -2, shoot: -1, longShoot: -1,
      shortPass: -1, longPass: 1, throughPass: -1, cutIn: -1, keep: -1,
      delay: -1, rushOut: -1, feint: -1, press: -1
    },
    skill: { name: '遠望のフィード', rank: '銅', description: '発動エリア：後中　/　発動条件：中左中右の位置に居る選手へのロングパス時　/　ロングパス・キック精度UP　/　成功時に受け手のトラップ発生確率UP' },
    abilities: [
      { name: '冷静沈着', rank: '銀', description: '発動条件：途中出場　/　反応速度・1対1UP' },
      { name: '守護のロングキック', rank: '銅', description: '発動条件：絶好調　/　セービング・ロングパスUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p461',
    name: 'ホセ・スアレス(2026-2027)',
    readingName: 'ほせ・すあれす',
    category: 'GK',
    mainPosition: 'GK',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'スペイン',
    policy: 'ムービング',
    playStyle: 'オーソドックスGK',
    playStyleLevel: 'Ⅱ',
    overall: 7157,
    maxOverall: 15477,
    baseStats: { shoot: 992, pass: 1032, dribble: 1082, defense: 1396, physical: 1234, speed: 823 },
    detailStats: {
      shoot: { finishing: 311, power: 364, composure: 317 },
      pass: { shortPass: 338, longPass: 349, accuracy: 345 },
      dribble: { breakout: 396, keeping: 347, ballTouch: 339 },
      defense: { tackle: 459, interception: 476, marking: 461 },
      physical: { jumping: 455, contact: 439, stamina: 340 },
      speed: { running: 394, agility: 429 }
    },
    maxEnhanced: {
      overall: 15477,
      baseStats: { shoot: 2453, pass: 2637, dribble: 2543, defense: 3001, physical: 2827, speed: 1845 },
      detailStats: {
        shoot: { finishing: 798, power: 851, composure: 804 },
        pass: { shortPass: 873, longPass: 884, accuracy: 880 },
        dribble: { breakout: 883, keeping: 834, ballTouch: 826 },
        defense: { tackle: 994, interception: 1011, marking: 996 },
        physical: { jumping: 990, contact: 974, stamina: 863 },
        speed: { running: 905, agility: 940 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -2, shoot: -1, longShoot: -1,
      shortPass: -1, longPass: 1, throughPass: -1, cutIn: -1, keep: -1,
      delay: -1, rushOut: -1, feint: -1, press: -1
    },
    skill: { name: 'エレガントセーブ', rank: '銀', description: '発動エリア：後中　/　発動条件：セービング時　/　セービング・反応速度UP' },
    abilities: [
      { name: '全方向の守護', rank: '銀', description: '発動条件：絶好調　/　反応速度・ジャンプUP' },
      { name: '広域の守護神', rank: '銀', description: '発動条件：好調　/　セービング・1対1UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p462',
    name: '米倉恒貴(2026-2027)',
    readingName: 'よねくらこうき',
    category: 'DF',
    mainPosition: 'RFB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'ムービング',
    playStyle: '攻撃的RFB',
    playStyleLevel: 'Ⅱ',
    overall: 6794,
    maxOverall: 15021,
    baseStats: { shoot: 1153, pass: 1256, dribble: 1324, defense: 1196, physical: 1284, speed: 884 },
    detailStats: {
      shoot: { finishing: 382, power: 392, composure: 379 },
      pass: { shortPass: 402, longPass: 438, accuracy: 416 },
      dribble: { breakout: 466, keeping: 423, ballTouch: 435 },
      defense: { tackle: 390, interception: 412, marking: 394 },
      physical: { jumping: 429, contact: 404, stamina: 451 },
      speed: { running: 455, agility: 429 }
    },
    maxEnhanced: {
      overall: 15021,
      baseStats: { shoot: 2650, pass: 2825, dribble: 2857, defense: 2801, physical: 2853, speed: 1954 },
      detailStats: {
        shoot: { finishing: 881, power: 891, composure: 878 },
        pass: { shortPass: 925, longPass: 961, accuracy: 939 },
        dribble: { breakout: 977, keeping: 934, ballTouch: 946 },
        defense: { tackle: 925, interception: 947, marking: 929 },
        physical: { jumping: 940, contact: 927, stamina: 986 },
        speed: { running: 990, agility: 964 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 1
    },
    skill: { name: 'コントロールフィード', rank: '銅', description: '発動エリア：中左中右・後左中右　/　発動条件：LW・RW・LM・RMの選手へのロングパス時　/　ロングパス・キック精度UP　/　成功時に受け手のトラップ発生確率UP' },
    abilities: [
      { name: '無限のアジリティ', rank: '銀', description: '発動条件：好調　/　スタミナ・敏捷性UP' },
      { name: '柔軟なロングパサー', rank: '銅', description: '発動条件：絶好調　/　ロングパス・ボールタッチUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p463',
    name: '津久井匠海(2026-2027)',
    readingName: 'つくいたくみ',
    category: 'MF',
    mainPosition: 'LM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'ムービング',
    playStyle: 'ドリブラーLM',
    playStyleLevel: 'Ⅱ',
    overall: 6813,
    maxOverall: 15027,
    baseStats: { shoot: 1184, pass: 1237, dribble: 1340, defense: 891, physical: 1235, speed: 881 },
    detailStats: {
      shoot: { finishing: 402, power: 377, composure: 405 },
      pass: { shortPass: 394, longPass: 415, accuracy: 428 },
      dribble: { breakout: 454, keeping: 437, ballTouch: 449 },
      defense: { tackle: 304, interception: 315, marking: 272 },
      physical: { jumping: 402, contact: 402, stamina: 431 },
      speed: { running: 442, agility: 439 }
    },
    maxEnhanced: {
      overall: 15027,
      baseStats: { shoot: 2741, pass: 2806, dribble: 2933, defense: 2400, physical: 2780, speed: 1951 },
      detailStats: {
        shoot: { finishing: 925, power: 888, composure: 928 },
        pass: { shortPass: 917, longPass: 938, accuracy: 951 },
        dribble: { breakout: 989, keeping: 972, ballTouch: 972 },
        defense: { tackle: 815, interception: 814, marking: 771 },
        physical: { jumping: 913, contact: 913, stamina: 954 },
        speed: { running: 977, agility: 974 }
      }
    },
    playTendencies: {
      attack: 2, defense: -1, dribble: 2, shoot: 1, longShoot: 0,
      shortPass: 0, longPass: -1, throughPass: 0, cutIn: 1, keep: 1,
      delay: -1, rushOut: 1, feint: 2, press: 0
    },
    skill: { name: '切り裂くドリブル', rank: '銅', description: '発動エリア：前左右　/　発動条件：ドリブル時　/　突破力・キープ力UP　/　成功時に自身のシュート発生確率UP' },
    abilities: [
      { name: 'スピードランナー', rank: '銀', description: '発動条件：好調　/　走力・敏捷性UP' },
      { name: '絶え間ないボールタッチ', rank: '銅', description: '発動条件：途中出場　/　ボールタッチ・スタミナUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p464',
    name: '中川敦瑛(2026-2027)',
    readingName: 'なかがわのぶてる',
    category: 'MF',
    mainPosition: 'DM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'ムービング',
    playStyle: 'ボックストゥボックス',
    playStyleLevel: 'Ⅱ',
    overall: 6871,
    maxOverall: 14975,
    baseStats: { shoot: 907, pass: 1264, dribble: 1430, defense: 1296, physical: 1170, speed: 976 },
    detailStats: {
      shoot: { finishing: 306, power: 288, composure: 313 },
      pass: { shortPass: 455, longPass: 421, accuracy: 388 },
      dribble: { breakout: 484, keeping: 473, ballTouch: 473 },
      defense: { tackle: 428, interception: 436, marking: 432 },
      physical: { jumping: 371, contact: 338, stamina: 461 },
      speed: { running: 472, agility: 504 }
    },
    maxEnhanced: {
      overall: 14975,
      baseStats: { shoot: 2452, pass: 2869, dribble: 2963, defense: 2877, physical: 2739, speed: 1998 },
      detailStats: {
        shoot: { finishing: 817, power: 799, composure: 836 },
        pass: { shortPass: 990, longPass: 956, accuracy: 923 },
        dribble: { breakout: 995, keeping: 984, ballTouch: 984 },
        defense: { tackle: 963, interception: 959, marking: 955 },
        physical: { jumping: 882, contact: 861, stamina: 996 },
        speed: { running: 983, agility: 1015 }
      }
    },
    playTendencies: {
      attack: 2, defense: 2, dribble: 1, shoot: 0, longShoot: 0,
      shortPass: 1, longPass: 0, throughPass: 0, cutIn: 0, keep: 0,
      delay: 1, rushOut: 1, feint: -1, press: 1
    },
    skill: { name: '意外性のあるミドルパス', rank: '銅', description: '発動エリア：中中・後左中右　/　発動条件：CF・AMの選手へのショートパス・ロングパス時　/　ロングパス・キック精度・ショートパスUP　/　成功時に受け手のショートパス発生確率UP' },
    abilities: [
      { name: '俊敏なドリブラー', rank: '銀', description: '発動条件：好調　/　突破力・敏捷性UP' },
      { name: '不屈のパサー', rank: '銅', description: '発動条件：途中出場　/　ショートパス・スタミナUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p465',
    name: '瀬川祐輔(2026-2027)',
    readingName: 'せがわゆうすけ',
    category: 'FW',
    mainPosition: 'CF',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'ムービング',
    playStyle: 'スペーススナッチャー',
    playStyleLevel: 'Ⅱ',
    overall: 7133,
    maxOverall: 15308,
    baseStats: { shoot: 1332, pass: 1254, dribble: 1347, defense: 851, physical: 1155, speed: 941 },
    detailStats: {
      shoot: { finishing: 466, power: 404, composure: 462 },
      pass: { shortPass: 435, longPass: 428, accuracy: 391 },
      dribble: { breakout: 474, keeping: 426, ballTouch: 447 },
      defense: { tackle: 259, interception: 285, marking: 307 },
      physical: { jumping: 361, contact: 347, stamina: 447 },
      speed: { running: 459, agility: 482 }
    },
    maxEnhanced: {
      overall: 15308,
      baseStats: { shoot: 2937, pass: 2787, dribble: 2928, defense: 2348, physical: 2736, speed: 1987 },
      detailStats: {
        shoot: { finishing: 1001, power: 939, composure: 997 },
        pass: { shortPass: 946, longPass: 939, accuracy: 902 },
        dribble: { breakout: 997, keeping: 949, ballTouch: 982 },
        defense: { tackle: 758, interception: 784, marking: 806 },
        physical: { jumping: 884, contact: 882, stamina: 970 },
        speed: { running: 982, agility: 1005 }
      }
    },
    playTendencies: {
      attack: 2, defense: -1, dribble: 0, shoot: 2, longShoot: 0,
      shortPass: 0, longPass: -1, throughPass: 0, cutIn: 0, keep: 0,
      delay: -1, rushOut: 2, feint: 1, press: 0
    },
    skill: { name: '魂のワンタッチ', rank: '銀', description: '発動エリア：前中　/　発動条件：シュート時　/　決定力・キック力・冷静さUP' },
    abilities: [
      { name: '俊敏なドリブラー', rank: '銀', description: '発動条件：好調　/　突破力・敏捷性UP' },
      { name: '冷静なフィニッシュ', rank: '銀', description: '発動条件：好調　/　決定力・冷静さUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p466',
    name: '熊坂光希(2026-2027)',
    readingName: 'くまさかこうき',
    category: 'MF',
    mainPosition: 'DM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'ムービング',
    playStyle: 'ハードマーカーDM',
    playStyleLevel: 'Ⅱ',
    overall: 6865,
    maxOverall: 15044,
    baseStats: { shoot: 1000, pass: 1250, dribble: 1307, defense: 1356, physical: 1255, speed: 866 },
    detailStats: {
      shoot: { finishing: 310, power: 374, composure: 316 },
      pass: { shortPass: 462, longPass: 422, accuracy: 366 },
      dribble: { breakout: 425, keeping: 442, ballTouch: 440 },
      defense: { tackle: 441, interception: 454, marking: 461 },
      physical: { jumping: 422, contact: 415, stamina: 418 },
      speed: { running: 419, agility: 447 }
    },
    maxEnhanced: {
      overall: 15044,
      baseStats: { shoot: 2545, pass: 2855, dribble: 2840, defense: 2937, physical: 2824, speed: 1888 },
      detailStats: {
        shoot: { finishing: 821, power: 885, composure: 839 },
        pass: { shortPass: 997, longPass: 957, accuracy: 901 },
        dribble: { breakout: 936, keeping: 953, ballTouch: 951 },
        defense: { tackle: 976, interception: 977, marking: 984 },
        physical: { jumping: 933, contact: 938, stamina: 953 },
        speed: { running: 930, agility: 958 }
      }
    },
    playTendencies: {
      attack: 0, defense: 0, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 1, longPass: 0, throughPass: 0, cutIn: 0, keep: 0,
      delay: 0, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: '意外性のあるミドルパス', rank: '銅', description: '発動エリア：中中・後左中右　/　発動条件：CF・AMの選手へのショートパス・ロングパス時　/　ロングパス・キック精度・ショートパスUP　/　成功時に受け手のショートパス発生確率UP' },
    abilities: [
      { name: 'ボールハンター', rank: '銀', description: '発動条件：絶好調　/　タックル・マークUP' },
      { name: 'アジャイルターゲット', rank: '銅', description: '発動条件：途中出場　/　キープ力・敏捷性UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p467',
    name: 'アレクサンダー・ショルツ(2026-2027)',
    readingName: 'あれくさんだーしょるつ',
    category: 'DF',
    mainPosition: 'CB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'デンマーク',
    policy: 'リアクション',
    playStyle: 'ハードマーカーCB',
    playStyleLevel: 'Ⅱ',
    overall: 7068,
    maxOverall: 15308,
    baseStats: { shoot: 1151, pass: 1276, dribble: 1127, defense: 1395, physical: 1324, speed: 719 },
    detailStats: {
      shoot: { finishing: 373, power: 412, composure: 366 },
      pass: { shortPass: 434, longPass: 434, accuracy: 408 },
      dribble: { breakout: 352, keeping: 367, ballTouch: 408 },
      defense: { tackle: 479, interception: 447, marking: 469 },
      physical: { jumping: 454, contact: 454, stamina: 416 },
      speed: { running: 367, agility: 352 }
    },
    maxEnhanced: {
      overall: 15308,
      baseStats: { shoot: 2648, pass: 2845, dribble: 2660, defense: 3000, physical: 2917, speed: 1765 },
      detailStats: {
        shoot: { finishing: 872, power: 911, composure: 865 },
        pass: { shortPass: 957, longPass: 957, accuracy: 931 },
        dribble: { breakout: 863, keeping: 878, ballTouch: 919 },
        defense: { tackle: 1014, interception: 982, marking: 1004 },
        physical: { jumping: 989, contact: 989, stamina: 939 },
        speed: { running: 890, agility: 875 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 2
    },
    skill: { name: '奪還', rank: '銀', description: '発動エリア：中左中右・後左中右　/　発動条件：タックル時　/　タックル・マーク・ショートパスUP　/　成功時に自身のショートパス発生確率UP' },
    abilities: [
      { name: 'ハイタワーの天敵', rank: '銀', description: '発動条件：好調　/　マーク・ジャンプUP' },
      { name: '分断のパサー', rank: '銀', description: '発動条件：途中出場　/　ショートパス・パスカットUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p468',
    name: '高宇洋(2026-2027)',
    readingName: 'こうたかひろ',
    category: 'MF',
    mainPosition: 'DM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'リアクション',
    playStyle: 'ハードマーカーDM',
    playStyleLevel: 'Ⅱ',
    overall: 6843,
    maxOverall: 14994,
    baseStats: { shoot: 987, pass: 1311, dribble: 1254, defense: 1339, physical: 1242, speed: 878 },
    detailStats: {
      shoot: { finishing: 319, power: 372, composure: 296 },
      pass: { shortPass: 465, longPass: 434, accuracy: 412 },
      dribble: { breakout: 403, keeping: 416, ballTouch: 435 },
      defense: { tackle: 459, interception: 443, marking: 437 },
      physical: { jumping: 375, contact: 414, stamina: 453 },
      speed: { running: 428, agility: 450 }
    },
    maxEnhanced: {
      overall: 14994,
      baseStats: { shoot: 2532, pass: 2916, dribble: 2787, defense: 2920, physical: 2811, speed: 1900 },
      detailStats: {
        shoot: { finishing: 830, power: 883, composure: 819 },
        pass: { shortPass: 1000, longPass: 969, accuracy: 947 },
        dribble: { breakout: 914, keeping: 927, ballTouch: 946 },
        defense: { tackle: 994, interception: 966, marking: 960 },
        physical: { jumping: 886, contact: 937, stamina: 988 },
        speed: { running: 939, agility: 961 }
      }
    },
    playTendencies: {
      attack: 0, defense: 0, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 1, longPass: 0, throughPass: 0, cutIn: 0, keep: 0,
      delay: 0, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: '意外性のあるミドルパス', rank: '銅', description: '発動エリア：中中・後左中右　/　発動条件：CF・AMの選手へのショートパス・ロングパス時　/　ロングパス・キック精度・ショートパスUP　/　成功時に受け手のショートパス発生確率UP' },
    abilities: [
      { name: '不屈のパサー', rank: '銀', description: '発動条件：途中出場　/　ショートパス・スタミナUP' },
      { name: '反攻のロングパサー', rank: '銅', description: '発動条件：好調　/　ロングパス・タックルUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p469',
    name: '佐藤恵允(2026-2027)',
    readingName: 'さとうけいん',
    category: 'MF',
    mainPosition: 'RM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'リアクション',
    playStyle: 'サイドアタッカーRM',
    playStyleLevel: 'Ⅱ',
    overall: 6904,
    maxOverall: 15103,
    baseStats: { shoot: 1293, pass: 1182, dribble: 1247, defense: 950, physical: 1175, speed: 919 },
    detailStats: {
      shoot: { finishing: 442, power: 423, composure: 428 },
      pass: { shortPass: 422, longPass: 405, accuracy: 355 },
      dribble: { breakout: 446, keeping: 375, ballTouch: 426 },
      defense: { tackle: 322, interception: 294, marking: 334 },
      physical: { jumping: 344, contact: 413, stamina: 418 },
      speed: { running: 479, agility: 440 }
    },
    maxEnhanced: {
      overall: 15103,
      baseStats: { shoot: 2850, pass: 2751, dribble: 2840, defense: 2459, physical: 2720, speed: 1989 },
      detailStats: {
        shoot: { finishing: 965, power: 934, composure: 951 },
        pass: { shortPass: 945, longPass: 928, accuracy: 878 },
        dribble: { breakout: 981, keeping: 910, ballTouch: 949 },
        defense: { tackle: 833, interception: 793, marking: 833 },
        physical: { jumping: 855, contact: 924, stamina: 941 },
        speed: { running: 1014, agility: 975 }
      }
    },
    playTendencies: {
      attack: 1, defense: -1, dribble: 1, shoot: 0, longShoot: 0,
      shortPass: 0, longPass: 0, throughPass: 0, cutIn: -1, keep: 0,
      delay: -1, rushOut: 2, feint: 1, press: 0
    },
    skill: { name: 'テクニカルドリブル', rank: '銅', description: '発動エリア：前左右・中左右　/　発動条件：ドリブル中　/　突破力・キープ力UP　/　成功時にショートパス発生確率UP' },
    abilities: [
      { name: '裏への飛び出し', rank: '銀', description: '発動条件：絶好調　/　決定力・走力UP' },
      { name: '俊敏なドリブラー', rank: '銅', description: '発動条件：絶好調　/　突破力・敏捷性UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p470',
    name: '平川怜(2026-2027)',
    readingName: 'ひらかわれい',
    category: 'MF',
    mainPosition: 'DM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'ムービング',
    playStyle: 'パサーDM',
    playStyleLevel: 'Ⅱ',
    overall: 7021,
    maxOverall: 15160,
    baseStats: { shoot: 1236, pass: 1397, dribble: 1424, defense: 1022, physical: 1249, speed: 885 },
    detailStats: {
      shoot: { finishing: 407, power: 378, composure: 451 },
      pass: { shortPass: 471, longPass: 464, accuracy: 462 },
      dribble: { breakout: 452, keeping: 484, ballTouch: 488 },
      defense: { tackle: 348, interception: 353, marking: 321 },
      physical: { jumping: 405, contact: 402, stamina: 442 },
      speed: { running: 433, agility: 452 }
    },
    maxEnhanced: {
      overall: 15160,
      baseStats: { shoot: 2781, pass: 3002, dribble: 2957, defense: 2603, physical: 2818, speed: 1907 },
      detailStats: {
        shoot: { finishing: 918, power: 889, composure: 974 },
        pass: { shortPass: 1006, longPass: 999, accuracy: 997 },
        dribble: { breakout: 963, keeping: 995, ballTouch: 999 },
        defense: { tackle: 883, interception: 876, marking: 844 },
        physical: { jumping: 916, contact: 925, stamina: 977 },
        speed: { running: 944, agility: 963 }
      }
    },
    playTendencies: {
      attack: 1, defense: 0, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 2, longPass: -1, throughPass: 0, cutIn: 0, keep: 0,
      delay: 0, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: '華麗なる一閃', rank: '銀', description: '発動エリア：中中・後左中右　/　発動条件：CF・AMの選手へのショートパス・ロングパス時　/　ロングパス・キック精度・ショートパスUP　/　成功時に受け手のショートパス発生確率UP' },
    abilities: [
      { name: '冷静なボールキープ', rank: '銀', description: '発動条件：好調　/　冷静さ・キープ力UP' },
      { name: 'シルクタッチ', rank: '銀', description: '発動条件：途中出場　/　ショートパス・ボールタッチUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p471',
    name: '林尚輝(2026-2027)',
    readingName: 'はやしなおき',
    category: 'DF',
    mainPosition: 'CB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'ムービング',
    playStyle: 'ハードマーカーCB',
    playStyleLevel: 'Ⅱ',
    overall: 6838,
    maxOverall: 15081,
    baseStats: { shoot: 967, pass: 1144, dribble: 1201, defense: 1329, physical: 1308, speed: 794 },
    detailStats: {
      shoot: { finishing: 293, power: 358, composure: 316 },
      pass: { shortPass: 380, longPass: 378, accuracy: 386 },
      dribble: { breakout: 397, keeping: 376, ballTouch: 428 },
      defense: { tackle: 441, interception: 440, marking: 448 },
      physical: { jumping: 437, contact: 438, stamina: 433 },
      speed: { running: 384, agility: 410 }
    },
    maxEnhanced: {
      overall: 15081,
      baseStats: { shoot: 2464, pass: 2713, dribble: 2734, defense: 2934, physical: 2901, speed: 1840 },
      detailStats: {
        shoot: { finishing: 792, power: 857, composure: 815 },
        pass: { shortPass: 903, longPass: 901, accuracy: 909 },
        dribble: { breakout: 908, keeping: 887, ballTouch: 939 },
        defense: { tackle: 976, interception: 975, marking: 983 },
        physical: { jumping: 972, contact: 973, stamina: 956 },
        speed: { running: 907, agility: 933 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 2
    },
    skill: { name: '鋭角的なタックル', rank: '銅', description: '発動エリア：中左中右・後左中右　/　発動条件：タックル時　/　タックル・コンタクト・マークUP' },
    abilities: [
      { name: 'ボールスティーラー', rank: '銀', description: '発動条件：途中出場　/　タックル・パスカットUP' },
      { name: 'ノンストップジャンパー', rank: '銅', description: '発動条件：途中出場　/　ジャンプ・スタミナUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p472',
    name: '鈴木海音(2026-2027)',
    readingName: 'すずきかいと',
    category: 'DF',
    mainPosition: 'CB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'ムービング',
    playStyle: '組立CB',
    playStyleLevel: 'Ⅱ',
    overall: 6869,
    maxOverall: 15111,
    baseStats: { shoot: 1055, pass: 1248, dribble: 1158, defense: 1362, physical: 1204, speed: 716 },
    detailStats: {
      shoot: { finishing: 340, power: 367, composure: 348 },
      pass: { shortPass: 425, longPass: 417, accuracy: 406 },
      dribble: { breakout: 361, keeping: 385, ballTouch: 412 },
      defense: { tackle: 452, interception: 455, marking: 455 },
      physical: { jumping: 411, contact: 451, stamina: 342 },
      speed: { running: 381, agility: 335 }
    },
    maxEnhanced: {
      overall: 15111,
      baseStats: { shoot: 2552, pass: 2817, dribble: 2691, defense: 2967, physical: 2797, speed: 1762 },
      detailStats: {
        shoot: { finishing: 839, power: 866, composure: 847 },
        pass: { shortPass: 948, longPass: 940, accuracy: 929 },
        dribble: { breakout: 872, keeping: 896, ballTouch: 923 },
        defense: { tackle: 987, interception: 990, marking: 990 },
        physical: { jumping: 946, contact: 986, stamina: 865 },
        speed: { running: 904, agility: 858 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 1
    },
    skill: { name: '奮戦のパスカット', rank: '銅', description: '発動エリア：中左中右・後左中右　/　発動条件：パスカット時　/　パスカットUP　/　成功時に自身のショートパス発生確率UP' },
    abilities: [
      { name: 'ボールスティーラー', rank: '銀', description: '発動条件：途中出場　/　タックル・パスカットUP' },
      { name: 'ストロングマーカー', rank: '銅', description: '発動条件：好調　/　マーク・コンタクトUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p473',
    name: '小川航基(2026-2027)',
    readingName: 'おがわこうき',
    category: 'FW',
    mainPosition: 'CF',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'カウンター',
    playStyle: 'ストライカー',
    playStyleLevel: 'Ⅱ',
    overall: 7186,
    maxOverall: 15425,
    baseStats: { shoot: 1358, pass: 1169, dribble: 1294, defense: 828, physical: 1402, speed: 862 },
    detailStats: {
      shoot: { finishing: 464, power: 436, composure: 458 },
      pass: { shortPass: 389, longPass: 385, accuracy: 395 },
      dribble: { breakout: 420, keeping: 458, ballTouch: 416 },
      defense: { tackle: 273, interception: 287, marking: 268 },
      physical: { jumping: 477, contact: 475, stamina: 450 },
      speed: { running: 392, agility: 470 }
    },
    maxEnhanced: {
      overall: 15425,
      baseStats: { shoot: 2963, pass: 2702, dribble: 2875, defense: 2325, physical: 2983, speed: 1908 },
      detailStats: {
        shoot: { finishing: 999, power: 971, composure: 993 },
        pass: { shortPass: 900, longPass: 896, accuracy: 906 },
        dribble: { breakout: 943, keeping: 981, ballTouch: 951 },
        defense: { tackle: 772, interception: 786, marking: 767 },
        physical: { jumping: 1000, contact: 1010, stamina: 973 },
        speed: { running: 915, agility: 993 }
      }
    },
    playTendencies: {
      attack: 1, defense: -1, dribble: 0, shoot: 1, longShoot: 0,
      shortPass: 0, longPass: 0, throughPass: 0, cutIn: 0, keep: 0,
      delay: -1, rushOut: 0, feint: 0, press: -1
    },
    skill: { name: 'キャノンヘッド', rank: '銀', description: '発動エリア：前中　/　発動条件：ヘディングシュート時　/　決定力・ジャンプUP' },
    abilities: [
      { name: '冷静な破壊者', rank: '銀', description: '発動条件：好調　/　冷静さ・コンタクトUP' },
      { name: 'パワーヘッド', rank: '銀', description: '発動条件：途中出場　/　決定力・ジャンプUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p474',
    name: '中村帆高(2026-2027)',
    readingName: 'なかむらほたか',
    category: 'DF',
    mainPosition: 'RFB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'カウンター',
    playStyle: '攻撃的RFB',
    playStyleLevel: 'Ⅱ',
    overall: 6789,
    maxOverall: 14987,
    baseStats: { shoot: 1114, pass: 1231, dribble: 1328, defense: 1287, physical: 1260, speed: 870 },
    detailStats: {
      shoot: { finishing: 372, power: 364, composure: 378 },
      pass: { shortPass: 407, longPass: 426, accuracy: 398 },
      dribble: { breakout: 451, keeping: 440, ballTouch: 437 },
      defense: { tackle: 439, interception: 422, marking: 426 },
      physical: { jumping: 421, contact: 402, stamina: 437 },
      speed: { running: 419, agility: 451 }
    },
    maxEnhanced: {
      overall: 14987,
      baseStats: { shoot: 2611, pass: 2800, dribble: 2861, defense: 2892, physical: 2829, speed: 1940 },
      detailStats: {
        shoot: { finishing: 871, power: 863, composure: 877 },
        pass: { shortPass: 930, longPass: 949, accuracy: 921 },
        dribble: { breakout: 962, keeping: 951, ballTouch: 948 },
        defense: { tackle: 974, interception: 957, marking: 961 },
        physical: { jumping: 932, contact: 925, stamina: 972 },
        speed: { running: 954, agility: 986 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 1
    },
    skill: { name: '鋭角的なタックル', rank: '銅', description: '発動エリア：中左中右・後左中右　/　発動条件：タックル時　/　タックル・コンタクト・マークUP' },
    abilities: [
      { name: '逆襲のドリブラー', rank: '銀', description: '発動条件：途中出場　/　突破力・タックルUP' },
      { name: 'ランニングマーカー', rank: '銅', description: '発動条件：絶好調　/　マーク・走力UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p475',
    name: '前寛之(2026-2027)',
    readingName: 'まえひろゆき',
    category: 'MF',
    mainPosition: 'DM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'カウンター',
    playStyle: 'ハードマーカーDM',
    playStyleLevel: 'Ⅱ',
    overall: 6914,
    maxOverall: 15095,
    baseStats: { shoot: 1070, pass: 1169, dribble: 1265, defense: 1306, physical: 1349, speed: 855 },
    detailStats: {
      shoot: { finishing: 342, power: 388, composure: 340 },
      pass: { shortPass: 404, longPass: 393, accuracy: 372 },
      dribble: { breakout: 420, keeping: 425, ballTouch: 420 },
      defense: { tackle: 431, interception: 440, marking: 435 },
      physical: { jumping: 418, contact: 477, stamina: 454 },
      speed: { running: 407, agility: 448 }
    },
    maxEnhanced: {
      overall: 15095,
      baseStats: { shoot: 2615, pass: 2774, dribble: 2798, defense: 2887, physical: 2918, speed: 1877 },
      detailStats: {
        shoot: { finishing: 853, power: 899, composure: 863 },
        pass: { shortPass: 939, longPass: 928, accuracy: 907 },
        dribble: { breakout: 931, keeping: 936, ballTouch: 931 },
        defense: { tackle: 966, interception: 963, marking: 958 },
        physical: { jumping: 929, contact: 1000, stamina: 989 },
        speed: { running: 918, agility: 959 }
      }
    },
    playTendencies: {
      attack: 0, defense: 0, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 1, longPass: 0, throughPass: 0, cutIn: 0, keep: 0,
      delay: 0, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: '奮戦のタックル', rank: '銅', description: '発動エリア：中左中右・後左中右　/　発動条件：タックル時　/　タックル・マーク・ショートパスUP　/　成功時に自身のショートパス発生確率UP' },
    abilities: [
      { name: 'ピッチの掃除屋', rank: '銀', description: '発動条件：好調　/　タックル・スタミナUP' },
      { name: 'アジャイルマーカー', rank: '銅', description: '発動条件：途中出場　/　マーク・敏捷性UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p476',
    name: '橘田健人(2026-2027)',
    readingName: 'たちばなだけんと',
    category: 'MF',
    mainPosition: 'DM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'ポゼッション',
    playStyle: 'ハードマーカーDM',
    playStyleLevel: 'Ⅱ',
    overall: 6940,
    maxOverall: 15118,
    baseStats: { shoot: 1026, pass: 1218, dribble: 1322, defense: 1363, physical: 1264, speed: 825 },
    detailStats: {
      shoot: { finishing: 337, power: 356, composure: 333 },
      pass: { shortPass: 407, longPass: 402, accuracy: 409 },
      dribble: { breakout: 437, keeping: 433, ballTouch: 452 },
      defense: { tackle: 436, interception: 468, marking: 459 },
      physical: { jumping: 415, contact: 402, stamina: 447 },
      speed: { running: 397, agility: 428 }
    },
    maxEnhanced: {
      overall: 15118,
      baseStats: { shoot: 2571, pass: 2823, dribble: 2855, defense: 2944, physical: 2833, speed: 1847 },
      detailStats: {
        shoot: { finishing: 848, power: 867, composure: 856 },
        pass: { shortPass: 942, longPass: 937, accuracy: 944 },
        dribble: { breakout: 948, keeping: 944, ballTouch: 963 },
        defense: { tackle: 971, interception: 991, marking: 982 },
        physical: { jumping: 926, contact: 925, stamina: 982 },
        speed: { running: 908, agility: 939 }
      }
    },
    playTendencies: {
      attack: 0, defense: 0, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 1, longPass: 0, throughPass: 0, cutIn: 0, keep: 0,
      delay: 0, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: '冴え渡るインターセプト', rank: '銅', description: '発動エリア：中左中右・後左中右　/　発動条件：パスカット時　/　パスカット・敏捷性UP' },
    abilities: [
      { name: 'ピッチの分断者', rank: '銀', description: '発動条件：絶好調　/　パスカット・スタミナUP' },
      { name: 'ボールハンター', rank: '銅', description: '発動条件：好調　/　タックル・マークUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p477',
    name: '小林悠(2026-2027)',
    readingName: 'こばやしゆう',
    category: 'FW',
    mainPosition: 'CF',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'ポゼッション',
    playStyle: 'ラインブレーカー',
    playStyleLevel: 'Ⅱ',
    overall: 7121,
    maxOverall: 15335,
    baseStats: { shoot: 1394, pass: 1170, dribble: 1320, defense: 898, physical: 1190, speed: 921 },
    detailStats: {
      shoot: { finishing: 482, power: 436, composure: 476 },
      pass: { shortPass: 402, longPass: 384, accuracy: 384 },
      dribble: { breakout: 432, keeping: 446, ballTouch: 442 },
      defense: { tackle: 273, interception: 296, marking: 329 },
      physical: { jumping: 393, contact: 392, stamina: 405 },
      speed: { running: 448, agility: 473 }
    },
    maxEnhanced: {
      overall: 15335,
      baseStats: { shoot: 2999, pass: 2703, dribble: 2901, defense: 2395, physical: 2771, speed: 1967 },
      detailStats: {
        shoot: { finishing: 1017, power: 971, composure: 1011 },
        pass: { shortPass: 913, longPass: 895, accuracy: 895 },
        dribble: { breakout: 955, keeping: 969, ballTouch: 977 },
        defense: { tackle: 772, interception: 795, marking: 828 },
        physical: { jumping: 916, contact: 927, stamina: 928 },
        speed: { running: 971, agility: 996 }
      }
    },
    playTendencies: {
      attack: 2, defense: -1, dribble: 0, shoot: 2, longShoot: 1,
      shortPass: -1, longPass: -1, throughPass: -1, cutIn: 0, keep: -1,
      delay: -1, rushOut: 2, feint: 0, press: 0
    },
    skill: { name: 'コントロールショット', rank: '銀', description: '発動エリア：前中　/　発動条件：シュート時　/　決定力・キック力・冷静さUP' },
    abilities: [
      { name: 'ゴール前の落ち着き', rank: '銀', description: '発動条件：好調　/　決定力・ボールタッチUP' },
      { name: 'ムービングスナイパー', rank: '銀', description: '発動条件：好調　/　冷静さ・敏捷性UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p478',
    name: 'マルシーニョ(2026-2027)',
    readingName: 'まるしーにょ',
    category: 'FW',
    mainPosition: 'LW',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'ブラジル',
    policy: 'ポゼッション',
    playStyle: 'ドリブラーLW',
    playStyleLevel: 'Ⅱ',
    overall: 6844,
    maxOverall: 15052,
    baseStats: { shoot: 1175, pass: 1252, dribble: 1373, defense: 992, physical: 1115, speed: 873 },
    detailStats: {
      shoot: { finishing: 417, power: 343, composure: 415 },
      pass: { shortPass: 426, longPass: 419, accuracy: 407 },
      dribble: { breakout: 466, keeping: 457, ballTouch: 450 },
      defense: { tackle: 320, interception: 345, marking: 327 },
      physical: { jumping: 370, contact: 355, stamina: 390 },
      speed: { running: 439, agility: 434 }
    },
    maxEnhanced: {
      overall: 15052,
      baseStats: { shoot: 2732, pass: 2821, dribble: 2966, defense: 2501, physical: 2660, speed: 1943 },
      detailStats: {
        shoot: { finishing: 940, power: 854, composure: 938 },
        pass: { shortPass: 949, longPass: 942, accuracy: 930 },
        dribble: { breakout: 1001, keeping: 992, ballTouch: 973 },
        defense: { tackle: 831, interception: 844, marking: 826 },
        physical: { jumping: 881, contact: 866, stamina: 913 },
        speed: { running: 974, agility: 969 }
      }
    },
    playTendencies: {
      attack: 2, defense: -1, dribble: 2, shoot: 1, longShoot: 0,
      shortPass: 0, longPass: -1, throughPass: 0, cutIn: 1, keep: 1,
      delay: -1, rushOut: 1, feint: 2, press: 0
    },
    skill: { name: 'テクニカルドリブル', rank: '銅', description: '発動エリア：前左右・中左右　/　発動条件：ドリブル中　/　突破力・キープ力UP　/　成功時にショートパス発生確率UP' },
    abilities: [
      { name: '懐の深いボールタッチ', rank: '銀', description: '発動条件：絶好調　/　キープ力・ボールタッチUP' },
      { name: '機敏なロングパサー', rank: '銅', description: '発動条件：途中出場　/　ロングパス・敏捷性UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p479',
    name: '谷村海那(2026-2027)',
    readingName: 'たにむらかいな',
    category: 'FW',
    mainPosition: 'CF',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'リアクション',
    playStyle: 'ストライカー',
    playStyleLevel: 'Ⅱ',
    overall: 7060,
    maxOverall: 15285,
    baseStats: { shoot: 1327, pass: 1157, dribble: 1284, defense: 850, physical: 1392, speed: 856 },
    detailStats: {
      shoot: { finishing: 447, power: 425, composure: 455 },
      pass: { shortPass: 424, longPass: 368, accuracy: 365 },
      dribble: { breakout: 424, keeping: 438, ballTouch: 422 },
      defense: { tackle: 362, interception: 255, marking: 233 },
      physical: { jumping: 502, contact: 469, stamina: 421 },
      speed: { running: 425, agility: 431 }
    },
    maxEnhanced: {
      overall: 15285,
      baseStats: { shoot: 2932, pass: 2690, dribble: 2865, defense: 2347, physical: 2973, speed: 1902 },
      detailStats: {
        shoot: { finishing: 982, power: 960, composure: 990 },
        pass: { shortPass: 935, longPass: 879, accuracy: 876 },
        dribble: { breakout: 947, keeping: 961, ballTouch: 957 },
        defense: { tackle: 861, interception: 754, marking: 732 },
        physical: { jumping: 1025, contact: 1004, stamina: 944 },
        speed: { running: 948, agility: 954 }
      }
    },
    playTendencies: {
      attack: 1, defense: -1, dribble: 0, shoot: 1, longShoot: 0,
      shortPass: 0, longPass: 0, throughPass: 0, cutIn: 0, keep: 0,
      delay: -1, rushOut: 0, feint: 0, press: -1
    },
    skill: { name: 'キャノンヘッド', rank: '銀', description: '発動エリア：前中　/　発動条件：ヘディングシュート時　/　決定力・ジャンプUP' },
    abilities: [
      { name: '冷静な破壊者', rank: '銀', description: '発動条件：好調　/　冷静さ・コンタクトUP' },
      { name: '保持からの一撃', rank: '銀', description: '発動条件：途中出場　/　キック力・キープ力UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p480',
    name: '井上太聖(2026-2027)',
    readingName: 'いのうえたいせい',
    category: 'DF',
    mainPosition: 'RFB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'リアクション',
    playStyle: '守備的RFB',
    playStyleLevel: 'Ⅱ',
    overall: 6851,
    maxOverall: 15083,
    baseStats: { shoot: 1150, pass: 1189, dribble: 1269, defense: 1299, physical: 1300, speed: 868 },
    detailStats: {
      shoot: { finishing: 360, power: 408, composure: 382 },
      pass: { shortPass: 418, longPass: 407, accuracy: 364 },
      dribble: { breakout: 425, keeping: 409, ballTouch: 435 },
      defense: { tackle: 443, interception: 431, marking: 425 },
      physical: { jumping: 434, contact: 422, stamina: 444 },
      speed: { running: 454, agility: 414 }
    },
    maxEnhanced: {
      overall: 15083,
      baseStats: { shoot: 2647, pass: 2758, dribble: 2802, defense: 2904, physical: 2869, speed: 1938 },
      detailStats: {
        shoot: { finishing: 859, power: 907, composure: 881 },
        pass: { shortPass: 941, longPass: 930, accuracy: 887 },
        dribble: { breakout: 936, keeping: 920, ballTouch: 946 },
        defense: { tackle: 978, interception: 966, marking: 960 },
        physical: { jumping: 945, contact: 945, stamina: 979 },
        speed: { running: 989, agility: 949 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 1
    },
    skill: { name: '鋭角的なタックル', rank: '銅', description: '発動エリア：中左中右・後左中右　/　発動条件：タックル時　/　タックル・コンタクト・マークUP' },
    abilities: [
      { name: 'スピードクラッシャー', rank: '銀', description: '発動条件：好調　/　タックル・走力UP' },
      { name: 'ピッチの分断者', rank: '銅', description: '発動条件：絶好調　/　パスカット・スタミナUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p481',
    name: '三井寺眞(2026-2027)',
    readingName: 'みいでらしん',
    category: 'FW',
    mainPosition: 'LW',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'リアクション',
    playStyle: 'ドリブラーLW',
    playStyleLevel: 'Ⅱ',
    overall: 6900,
    maxOverall: 15114,
    baseStats: { shoot: 1166, pass: 1197, dribble: 1379, defense: 1068, physical: 1081, speed: 886 },
    detailStats: {
      shoot: { finishing: 411, power: 363, composure: 392 },
      pass: { shortPass: 395, longPass: 397, accuracy: 405 },
      dribble: { breakout: 474, keeping: 467, ballTouch: 438 },
      defense: { tackle: 325, interception: 379, marking: 364 },
      physical: { jumping: 352, contact: 367, stamina: 362 },
      speed: { running: 410, agility: 476 }
    },
    maxEnhanced: {
      overall: 15114,
      baseStats: { shoot: 2723, pass: 2766, dribble: 2972, defense: 2577, physical: 2626, speed: 1956 },
      detailStats: {
        shoot: { finishing: 934, power: 874, composure: 915 },
        pass: { shortPass: 918, longPass: 920, accuracy: 928 },
        dribble: { breakout: 1009, keeping: 1002, ballTouch: 961 },
        defense: { tackle: 836, interception: 878, marking: 863 },
        physical: { jumping: 863, contact: 878, stamina: 885 },
        speed: { running: 945, agility: 1011 }
      }
    },
    playTendencies: {
      attack: 2, defense: -1, dribble: 2, shoot: 1, longShoot: 0,
      shortPass: 0, longPass: -1, throughPass: 0, cutIn: 1, keep: 1,
      delay: -1, rushOut: 1, feint: 2, press: 0
    },
    skill: { name: '一閃のドリブル', rank: '銅', description: '発動エリア：前左右・中中　/　発動条件：ドリブル時　/　突破力・キープ力UP　/　成功時に自身のロングシュート発生確率UP' },
    abilities: [
      { name: '俊敏なタッチ', rank: '銀', description: '発動条件：絶好調　/　ボールタッチ・敏捷性UP' },
      { name: '失わないドリブラー', rank: '銅', description: '発動条件：好調　/　突破力・キープ力UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p482',
    name: '梅田透吾(2026-2027)',
    readingName: 'うめだとうご',
    category: 'GK',
    mainPosition: 'GK',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'リアクション',
    playStyle: 'オーソドックスGK',
    playStyleLevel: 'Ⅱ',
    overall: 6859,
    maxOverall: 15164,
    baseStats: { shoot: 878, pass: 1007, dribble: 972, defense: 1384, physical: 1136, speed: 876 },
    detailStats: {
      shoot: { finishing: 215, power: 378, composure: 285 },
      pass: { shortPass: 354, longPass: 324, accuracy: 329 },
      dribble: { breakout: 320, keeping: 280, ballTouch: 372 },
      defense: { tackle: 448, interception: 474, marking: 462 },
      physical: { jumping: 438, contact: 389, stamina: 309 },
      speed: { running: 372, agility: 504 }
    },
    maxEnhanced: {
      overall: 15164,
      baseStats: { shoot: 2339, pass: 2612, dribble: 2433, defense: 2989, physical: 2729, speed: 1898 },
      detailStats: {
        shoot: { finishing: 702, power: 865, composure: 772 },
        pass: { shortPass: 889, longPass: 859, accuracy: 864 },
        dribble: { breakout: 807, keeping: 767, ballTouch: 859 },
        defense: { tackle: 983, interception: 1009, marking: 997 },
        physical: { jumping: 973, contact: 924, stamina: 832 },
        speed: { running: 883, agility: 1015 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -2, shoot: -1, longShoot: -1,
      shortPass: -1, longPass: 1, throughPass: -1, cutIn: -1, keep: -1,
      delay: -1, rushOut: -1, feint: -1, press: -1
    },
    skill: { name: '驚異的なセービング', rank: '銅', description: '発動エリア：後中　/　発動条件：セービング時　/　セービング・反応速度UP' },
    abilities: [
      { name: '不動の守護神', rank: '銀', description: '発動条件：途中出場　/　セービング・反応速度UP' },
      { name: '跳躍のパサー', rank: '銅', description: '発動条件：絶好調　/　ショートパス・ジャンプUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p483',
    name: '須貝英大(2026-2027)',
    readingName: 'すがいひでひろ',
    category: 'DF',
    mainPosition: 'RFB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'リアクション',
    playStyle: '守備的RFB',
    playStyleLevel: 'Ⅱ',
    overall: 6744,
    maxOverall: 14950,
    baseStats: { shoot: 1134, pass: 1233, dribble: 1248, defense: 1276, physical: 1290, speed: 888 },
    detailStats: {
      shoot: { finishing: 356, power: 426, composure: 352 },
      pass: { shortPass: 384, longPass: 444, accuracy: 405 },
      dribble: { breakout: 439, keeping: 395, ballTouch: 414 },
      defense: { tackle: 407, interception: 440, marking: 429 },
      physical: { jumping: 439, contact: 443, stamina: 408 },
      speed: { running: 408, agility: 480 }
    },
    maxEnhanced: {
      overall: 14950,
      baseStats: { shoot: 2631, pass: 2802, dribble: 2781, defense: 2881, physical: 2859, speed: 1958 },
      detailStats: {
        shoot: { finishing: 855, power: 925, composure: 851 },
        pass: { shortPass: 907, longPass: 967, accuracy: 928 },
        dribble: { breakout: 950, keeping: 906, ballTouch: 925 },
        defense: { tackle: 942, interception: 975, marking: 964 },
        physical: { jumping: 950, contact: 966, stamina: 943 },
        speed: { running: 943, agility: 1015 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 1
    },
    skill: { name: '反撃のパスカット', rank: '銅', description: '発動エリア：中左中右・後左中右　/　発動条件：パスカット時　/　パスカット・ロングパスUP　/　成功時に自身のロングパス発生確率UP' },
    abilities: [
      { name: '流れを切るロングパサー', rank: '銀', description: '発動条件：途中出場　/　ロングパス・パスカットUP' },
      { name: 'テイクオーバーターゲット', rank: '銅', description: '発動条件：絶好調　/　突破力・マークUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p484',
    name: '嶋本悠大(2026-2027)',
    readingName: 'しまもとゆうだい',
    category: 'MF',
    mainPosition: 'AM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'リアクション',
    playStyle: 'アタッカー',
    playStyleLevel: 'Ⅱ',
    overall: 7190,
    maxOverall: 15291,
    baseStats: { shoot: 1342, pass: 1277, dribble: 1392, defense: 1017, physical: 1267, speed: 937 },
    detailStats: {
      shoot: { finishing: 456, power: 449, composure: 437 },
      pass: { shortPass: 418, longPass: 439, accuracy: 420 },
      dribble: { breakout: 469, keeping: 471, ballTouch: 452 },
      defense: { tackle: 340, interception: 347, marking: 330 },
      physical: { jumping: 398, contact: 429, stamina: 440 },
      speed: { running: 465, agility: 472 }
    },
    maxEnhanced: {
      overall: 15291,
      baseStats: { shoot: 2887, pass: 2858, dribble: 2961, defense: 2562, physical: 2836, speed: 1971 },
      detailStats: {
        shoot: { finishing: 967, power: 960, composure: 960 },
        pass: { shortPass: 953, longPass: 962, accuracy: 943 },
        dribble: { breakout: 992, keeping: 994, ballTouch: 975 },
        defense: { tackle: 863, interception: 858, marking: 841 },
        physical: { jumping: 909, contact: 952, stamina: 975 },
        speed: { running: 976, agility: 995 }
      }
    },
    playTendencies: {
      attack: 0, defense: 0, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 1, longPass: 0, throughPass: 0, cutIn: 0, keep: 0,
      delay: 0, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: '変速ギア', rank: '銀', description: '発動エリア：前中・中中　/　発動条件：ドリブル時　/　突破力・キープ力UP' },
    abilities: [
      { name: '俊敏なドリブラー', rank: '銀', description: '発動条件：好調　/　突破力・敏捷性UP' },
      { name: 'ムービングターゲット', rank: '銀', description: '発動条件：好調　/　キープ力・走力UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p485',
    name: '高嶺朋樹(2026-2027)',
    readingName: 'たかみねともき',
    category: 'MF',
    mainPosition: 'DM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'カウンター',
    playStyle: 'セントラルDM',
    playStyleLevel: 'Ⅱ',
    overall: 7229,
    maxOverall: 15400,
    baseStats: { shoot: 1145, pass: 1340, dribble: 1364, defense: 1323, physical: 1315, speed: 747 },
    detailStats: {
      shoot: { finishing: 377, power: 407, composure: 361 },
      pass: { shortPass: 446, longPass: 444, accuracy: 450 },
      dribble: { breakout: 429, keeping: 454, ballTouch: 481 },
      defense: { tackle: 428, interception: 460, marking: 435 },
      physical: { jumping: 411, contact: 443, stamina: 461 },
      speed: { running: 374, agility: 373 }
    },
    maxEnhanced: {
      overall: 15400,
      baseStats: { shoot: 2690, pass: 2945, dribble: 2897, defense: 2904, physical: 2884, speed: 1769 },
      detailStats: {
        shoot: { finishing: 888, power: 918, composure: 884 },
        pass: { shortPass: 981, longPass: 979, accuracy: 985 },
        dribble: { breakout: 940, keeping: 965, ballTouch: 992 },
        defense: { tackle: 963, interception: 983, marking: 958 },
        physical: { jumping: 922, contact: 966, stamina: 996 },
        speed: { running: 885, agility: 884 }
      }
    },
    playTendencies: {
      attack: 0, defense: 0, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 1, longPass: 0, throughPass: 0, cutIn: 0, keep: 0,
      delay: 0, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: '遮断のアクション', rank: '銀', description: '発動エリア：中左中右・後左中右　/　発動条件：パスカット時　/　パスカットUP　/　成功時に自身のショートパス発生確率UP' },
    abilities: [
      { name: 'ピッチの分断者', rank: '銀', description: '発動条件：絶好調　/　パスカット・スタミナUP' },
      { name: '柔軟なキッカー', rank: '銀', description: '発動条件：絶好調　/　キック精度・ボールタッチUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p486',
    name: '木村勇大(2026-2027)',
    readingName: 'きむらゆうだい',
    category: 'FW',
    mainPosition: 'CF',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'カウンター',
    playStyle: 'ラインブレーカー',
    playStyleLevel: 'Ⅱ',
    overall: 6876,
    maxOverall: 15093,
    baseStats: { shoot: 1277, pass: 1132, dribble: 1209, defense: 832, physical: 1339, speed: 901 },
    detailStats: {
      shoot: { finishing: 418, power: 450, composure: 409 },
      pass: { shortPass: 379, longPass: 371, accuracy: 382 },
      dribble: { breakout: 413, keeping: 400, ballTouch: 396 },
      defense: { tackle: 277, interception: 287, marking: 268 },
      physical: { jumping: 416, contact: 480, stamina: 443 },
      speed: { running: 463, agility: 438 }
    },
    maxEnhanced: {
      overall: 15093,
      baseStats: { shoot: 2882, pass: 2665, dribble: 2790, defense: 2329, physical: 2920, speed: 1947 },
      detailStats: {
        shoot: { finishing: 953, power: 985, composure: 944 },
        pass: { shortPass: 890, longPass: 882, accuracy: 893 },
        dribble: { breakout: 936, keeping: 923, ballTouch: 931 },
        defense: { tackle: 776, interception: 786, marking: 767 },
        physical: { jumping: 939, contact: 1015, stamina: 966 },
        speed: { running: 986, agility: 961 }
      }
    },
    playTendencies: {
      attack: 2, defense: -1, dribble: 0, shoot: 2, longShoot: 1,
      shortPass: -1, longPass: -1, throughPass: -1, cutIn: 0, keep: -1,
      delay: -1, rushOut: 2, feint: 0, press: 0
    },
    skill: { name: '絶妙なトラップ', rank: '銅', description: '発動エリア：前中・中中　/　発動条件：トラップ時　/　ボールタッチ・キープ力UP　/　成功時に自身のシュート発生確率UP' },
    abilities: [
      { name: 'マラソンマン', rank: '銀', description: '発動条件：途中出場　/　スタミナ・走力UP' },
      { name: 'ムービングスナイパー', rank: '銅', description: '発動条件：途中出場　/　冷静さ・敏捷性UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p487',
    name: '中山克広(2026-2027)',
    readingName: 'なかやまかつひろ',
    category: 'MF',
    mainPosition: 'LM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'カウンター',
    playStyle: 'ドリブラーLM',
    playStyleLevel: 'Ⅱ',
    overall: 6839,
    maxOverall: 15060,
    baseStats: { shoot: 1009, pass: 1277, dribble: 1347, defense: 994, physical: 1245, speed: 898 },
    detailStats: {
      shoot: { finishing: 326, power: 360, composure: 323 },
      pass: { shortPass: 412, longPass: 444, accuracy: 421 },
      dribble: { breakout: 457, keeping: 436, ballTouch: 454 },
      defense: { tackle: 318, interception: 341, marking: 335 },
      physical: { jumping: 395, contact: 416, stamina: 434 },
      speed: { running: 455, agility: 443 }
    },
    maxEnhanced: {
      overall: 15060,
      baseStats: { shoot: 2566, pass: 2846, dribble: 2940, defense: 2503, physical: 2790, speed: 1968 },
      detailStats: {
        shoot: { finishing: 849, power: 871, composure: 846 },
        pass: { shortPass: 935, longPass: 967, accuracy: 944 },
        dribble: { breakout: 992, keeping: 971, ballTouch: 977 },
        defense: { tackle: 829, interception: 840, marking: 834 },
        physical: { jumping: 906, contact: 927, stamina: 957 },
        speed: { running: 990, agility: 978 }
      }
    },
    playTendencies: {
      attack: 2, defense: -1, dribble: 2, shoot: 1, longShoot: 0,
      shortPass: 0, longPass: -1, throughPass: 0, cutIn: 1, keep: 1,
      delay: -1, rushOut: 1, feint: 2, press: 0
    },
    skill: { name: '切り裂くドリブル', rank: '銅', description: '発動エリア：前左右　/　発動条件：ドリブル時　/　突破力・キープ力UP　/　成功時に自身のシュート発生確率UP' },
    abilities: [
      { name: 'スピードランナー', rank: '銀', description: '発動条件：好調　/　走力・敏捷性UP' },
      { name: '懐の深いロングパサー', rank: '銅', description: '発動条件：絶好調　/　ロングパス・キープ力UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p488',
    name: 'ラファエル・エリアス(2026-2027)',
    readingName: 'らふぁえるえりあす',
    category: 'FW',
    mainPosition: 'CF',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'ブラジル',
    policy: 'カウンター',
    playStyle: 'ストライカー',
    playStyleLevel: 'Ⅱ',
    overall: 7129,
    maxOverall: 15360,
    baseStats: { shoot: 1398, pass: 1170, dribble: 1297, defense: 860, physical: 1297, speed: 882 },
    detailStats: {
      shoot: { finishing: 478, power: 449, composure: 471 },
      pass: { shortPass: 385, longPass: 371, accuracy: 414 },
      dribble: { breakout: 442, keeping: 446, ballTouch: 409 },
      defense: { tackle: 276, interception: 296, marking: 288 },
      physical: { jumping: 446, contact: 427, stamina: 424 },
      speed: { running: 433, agility: 449 }
    },
    maxEnhanced: {
      overall: 15360,
      baseStats: { shoot: 3003, pass: 2703, dribble: 2878, defense: 2357, physical: 2878, speed: 1928 },
      detailStats: {
        shoot: { finishing: 1013, power: 984, composure: 1006 },
        pass: { shortPass: 896, longPass: 882, accuracy: 925 },
        dribble: { breakout: 965, keeping: 969, ballTouch: 944 },
        defense: { tackle: 775, interception: 795, marking: 787 },
        physical: { jumping: 969, contact: 962, stamina: 947 },
        speed: { running: 956, agility: 972 }
      }
    },
    playTendencies: {
      attack: 1, defense: -1, dribble: 0, shoot: 1, longShoot: 0,
      shortPass: 0, longPass: 0, throughPass: 0, cutIn: 0, keep: 0,
      delay: -1, rushOut: 0, feint: 0, press: -1
    },
    skill: { name: 'コントロールショット', rank: '銀', description: '発動エリア：前中　/　発動条件：シュート時　/　決定力・キック力・冷静さUP' },
    abilities: [
      { name: 'シュートセンス', rank: '銀', description: '発動条件：好調　/　決定力・キック力UP' },
      { name: 'ムービングスナイパー', rank: '銀', description: '発動条件：好調　/　冷静さ・敏捷性UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p489',
    name: '佐藤響(2026-2027)',
    readingName: 'さとうきょう',
    category: 'DF',
    mainPosition: 'LFB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'カウンター',
    playStyle: '攻撃的LFB',
    playStyleLevel: 'Ⅱ',
    overall: 6775,
    maxOverall: 14973,
    baseStats: { shoot: 1167, pass: 1196, dribble: 1336, defense: 1307, physical: 1197, speed: 878 },
    detailStats: {
      shoot: { finishing: 379, power: 417, composure: 371 },
      pass: { shortPass: 389, longPass: 414, accuracy: 393 },
      dribble: { breakout: 463, keeping: 432, ballTouch: 441 },
      defense: { tackle: 448, interception: 457, marking: 402 },
      physical: { jumping: 399, contact: 371, stamina: 427 },
      speed: { running: 451, agility: 427 }
    },
    maxEnhanced: {
      overall: 14973,
      baseStats: { shoot: 2664, pass: 2765, dribble: 2869, defense: 2912, physical: 2766, speed: 1948 },
      detailStats: {
        shoot: { finishing: 878, power: 916, composure: 870 },
        pass: { shortPass: 912, longPass: 937, accuracy: 916 },
        dribble: { breakout: 974, keeping: 943, ballTouch: 952 },
        defense: { tackle: 983, interception: 992, marking: 937 },
        physical: { jumping: 910, contact: 894, stamina: 962 },
        speed: { running: 986, agility: 962 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -1, shoot: -1, longShoot: -1,
      shortPass: 0, longPass: 0, throughPass: -1, cutIn: -1, keep: -1,
      delay: 0, rushOut: -1, feint: -1, press: 1
    },
    skill: { name: '冴え渡るインターセプト', rank: '銅', description: '発動エリア：中左中右・後左中右　/　発動条件：パスカット時　/　パスカット・敏捷性UP' },
    abilities: [
      { name: 'ワイドカッター', rank: '銀', description: '発動条件：好調　/　突破力・パスカットUP' },
      { name: 'スピードクラッシャー', rank: '銅', description: '発動条件：途中出場　/　タックル・走力UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p490',
    name: '新井晴樹(2026-2027)',
    readingName: 'あらいはるき',
    category: 'MF',
    mainPosition: 'LM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'カウンター',
    playStyle: 'ドリブラーLM',
    playStyleLevel: 'Ⅱ',
    overall: 6797,
    maxOverall: 14998,
    baseStats: { shoot: 1029, pass: 1311, dribble: 1361, defense: 963, physical: 1228, speed: 881 },
    detailStats: {
      shoot: { finishing: 319, power: 348, composure: 362 },
      pass: { shortPass: 443, longPass: 448, accuracy: 420 },
      dribble: { breakout: 452, keeping: 446, ballTouch: 463 },
      defense: { tackle: 288, interception: 351, marking: 324 },
      physical: { jumping: 378, contact: 413, stamina: 437 },
      speed: { running: 443, agility: 438 }
    },
    maxEnhanced: {
      overall: 14998,
      baseStats: { shoot: 2586, pass: 2880, dribble: 2954, defense: 2472, physical: 2773, speed: 1951 },
      detailStats: {
        shoot: { finishing: 842, power: 859, composure: 885 },
        pass: { shortPass: 966, longPass: 971, accuracy: 943 },
        dribble: { breakout: 987, keeping: 981, ballTouch: 986 },
        defense: { tackle: 799, interception: 850, marking: 823 },
        physical: { jumping: 889, contact: 924, stamina: 960 },
        speed: { running: 978, agility: 973 }
      }
    },
    playTendencies: {
      attack: 2, defense: -1, dribble: 2, shoot: 1, longShoot: 0,
      shortPass: 0, longPass: -1, throughPass: 0, cutIn: 1, keep: 1,
      delay: -1, rushOut: 1, feint: 2, press: 0
    },
    skill: { name: 'テクニカルドリブル', rank: '銅', description: '発動エリア：前左右・中左右　/　発動条件：ドリブル中　/　突破力・キープ力UP　/　成功時にショートパス発生確率UP' },
    abilities: [
      { name: '高速のボールタッチ', rank: '銀', description: '発動条件：好調　/　ボールタッチ・走力UP' },
      { name: '俊敏なパサー', rank: '銅', description: '発動条件：好調　/　ショートパス・敏捷性UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p491',
    name: '初瀬亮(2026-2027)',
    readingName: 'はつせりょう',
    category: 'DF',
    mainPosition: 'LFB',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'ポゼッション',
    playStyle: 'ウイングバックLFB',
    playStyleLevel: 'Ⅱ',
    overall: 7033,
    maxOverall: 15179,
    baseStats: { shoot: 1099, pass: 1364, dribble: 1381, defense: 1319, physical: 1277, speed: 846 },
    detailStats: {
      shoot: { finishing: 368, power: 374, composure: 357 },
      pass: { shortPass: 431, longPass: 452, accuracy: 481 },
      dribble: { breakout: 466, keeping: 471, ballTouch: 444 },
      defense: { tackle: 447, interception: 438, marking: 434 },
      physical: { jumping: 410, contact: 416, stamina: 451 },
      speed: { running: 424, agility: 422 }
    },
    maxEnhanced: {
      overall: 15179,
      baseStats: { shoot: 2596, pass: 2933, dribble: 2914, defense: 2924, physical: 2846, speed: 1916 },
      detailStats: {
        shoot: { finishing: 867, power: 873, composure: 856 },
        pass: { shortPass: 954, longPass: 975, accuracy: 1004 },
        dribble: { breakout: 977, keeping: 982, ballTouch: 955 },
        defense: { tackle: 982, interception: 973, marking: 969 },
        physical: { jumping: 921, contact: 939, stamina: 986 },
        speed: { running: 959, agility: 957 }
      }
    },
    playTendencies: {
      attack: 1, defense: 1, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 1, longPass: 1, throughPass: 1, cutIn: -2, keep: -1,
      delay: 0, rushOut: 1, feint: 0, press: 0
    },
    skill: { name: '奪還', rank: '銀', description: '発動エリア：中左中右・後左中右　/　発動条件：タックル時　/　タックル・マーク・ショートパスUP　/　成功時に自身のショートパス発生確率UP' },
    abilities: [
      { name: '不屈の魂', rank: '銀', description: '発動条件：好調　/　キープ力・スタミナUP' },
      { name: 'すり抜けるロングパサー', rank: '銀', description: '発動条件：絶好調　/　ロングパス・突破力UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p492',
    name: 'イッサム・ジェバリ(2026-2027)',
    readingName: 'いっさむじぇばり',
    category: 'FW',
    mainPosition: 'CF',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'チュニジア',
    policy: 'ポゼッション',
    playStyle: 'ポストプレーヤー',
    playStyleLevel: 'Ⅱ',
    overall: 6813,
    maxOverall: 15041,
    baseStats: { shoot: 1285, pass: 1349, dribble: 1241, defense: 820, physical: 1263, speed: 726 },
    detailStats: {
      shoot: { finishing: 424, power: 435, composure: 426 },
      pass: { shortPass: 469, longPass: 455, accuracy: 425 },
      dribble: { breakout: 405, keeping: 409, ballTouch: 427 },
      defense: { tackle: 251, interception: 268, marking: 301 },
      physical: { jumping: 435, contact: 459, stamina: 369 },
      speed: { running: 331, agility: 395 }
    },
    maxEnhanced: {
      overall: 15041,
      baseStats: { shoot: 2890, pass: 2882, dribble: 2822, defense: 2317, physical: 2844, speed: 1772 },
      detailStats: {
        shoot: { finishing: 959, power: 970, composure: 961 },
        pass: { shortPass: 980, longPass: 966, accuracy: 936 },
        dribble: { breakout: 928, keeping: 932, ballTouch: 962 },
        defense: { tackle: 750, interception: 767, marking: 800 },
        physical: { jumping: 958, contact: 994, stamina: 892 },
        speed: { running: 854, agility: 918 }
      }
    },
    playTendencies: {
      attack: 1, defense: -1, dribble: 0, shoot: 1, longShoot: 1,
      shortPass: 1, longPass: -1, throughPass: 1, cutIn: 0, keep: 2,
      delay: -1, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: '敵陣を切り裂くパス', rank: '銅', description: '発動エリア：前中・中中　/　発動条件：CFの位置に居る選手へのショートパス時　/　ショートパス・キック精度UP　/　成功時に受け手のシュート発生確率UP' },
    abilities: [
      { name: 'パワフルキッカー', rank: '銀', description: '発動条件：絶好調　/　キック力・コンタクトUP' },
      { name: '長短のキック', rank: '銅', description: '発動条件：好調　/　ショートパス・ロングパスUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p493',
    name: '山下諒也(2026-2027)',
    readingName: 'やましたりょうや',
    category: 'FW',
    mainPosition: 'RW',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'ポゼッション',
    playStyle: 'ドリブラーRW',
    playStyleLevel: 'Ⅱ',
    overall: 6858,
    maxOverall: 15070,
    baseStats: { shoot: 1260, pass: 1225, dribble: 1308, defense: 951, physical: 1108, speed: 922 },
    detailStats: {
      shoot: { finishing: 403, power: 432, composure: 425 },
      pass: { shortPass: 417, longPass: 409, accuracy: 399 },
      dribble: { breakout: 462, keeping: 411, ballTouch: 435 },
      defense: { tackle: 328, interception: 327, marking: 296 },
      physical: { jumping: 369, contact: 330, stamina: 409 },
      speed: { running: 480, agility: 442 }
    },
    maxEnhanced: {
      overall: 15070,
      baseStats: { shoot: 2817, pass: 2794, dribble: 2901, defense: 2460, physical: 2653, speed: 1992 },
      detailStats: {
        shoot: { finishing: 926, power: 943, composure: 948 },
        pass: { shortPass: 940, longPass: 932, accuracy: 922 },
        dribble: { breakout: 997, keeping: 946, ballTouch: 958 },
        defense: { tackle: 839, interception: 826, marking: 795 },
        physical: { jumping: 880, contact: 841, stamina: 932 },
        speed: { running: 1015, agility: 977 }
      }
    },
    playTendencies: {
      attack: 2, defense: -1, dribble: 2, shoot: 1, longShoot: 0,
      shortPass: 0, longPass: -1, throughPass: 0, cutIn: 1, keep: 1,
      delay: -1, rushOut: 1, feint: 2, press: 0
    },
    skill: { name: 'テクニカルドリブル', rank: '銅', description: '発動エリア：前左右・中左右　/　発動条件：ドリブル中　/　突破力・キープ力UP　/　成功時にショートパス発生確率UP' },
    abilities: [
      { name: '高速のボールタッチ', rank: '銀', description: '発動条件：好調　/　ボールタッチ・走力UP' },
      { name: '俊敏なドリブラー', rank: '銅', description: '発動条件：絶好調　/　突破力・敏捷性UP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p494',
    name: '中村航輔(2026-2027)',
    readingName: 'なかむらこうすけ',
    category: 'GK',
    mainPosition: 'GK',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'ポゼッション',
    playStyle: 'オーソドックスGK',
    playStyleLevel: 'Ⅱ',
    overall: 6975,
    maxOverall: 15212,
    baseStats: { shoot: 940, pass: 1004, dribble: 973, defense: 1380, physical: 1384, speed: 924 },
    detailStats: {
      shoot: { finishing: 282, power: 349, composure: 309 },
      pass: { shortPass: 353, longPass: 335, accuracy: 316 },
      dribble: { breakout: 336, keeping: 306, ballTouch: 331 },
      defense: { tackle: 450, interception: 484, marking: 446 },
      physical: { jumping: 471, contact: 446, stamina: 467 },
      speed: { running: 424, agility: 500 }
    },
    maxEnhanced: {
      overall: 15212,
      baseStats: { shoot: 2401, pass: 2609, dribble: 2434, defense: 2985, physical: 2977, speed: 1946 },
      detailStats: {
        shoot: { finishing: 769, power: 836, composure: 796 },
        pass: { shortPass: 888, longPass: 870, accuracy: 851 },
        dribble: { breakout: 823, keeping: 793, ballTouch: 818 },
        defense: { tackle: 985, interception: 1019, marking: 981 },
        physical: { jumping: 1006, contact: 981, stamina: 990 },
        speed: { running: 935, agility: 1011 }
      }
    },
    playTendencies: {
      attack: -1, defense: 1, dribble: -2, shoot: -1, longShoot: -1,
      shortPass: -1, longPass: 1, throughPass: -1, cutIn: -1, keep: -1,
      delay: -1, rushOut: -1, feint: -1, press: -1
    },
    skill: { name: 'エレガントセーブ', rank: '銀', description: '発動エリア：後中　/　発動条件：セービング時　/　セービング・反応速度UP' },
    abilities: [
      { name: '無限のアジリティ', rank: '銀', description: '発動条件：好調　/　スタミナ・敏捷性UP' },
      { name: '強靭な守護神', rank: '銀', description: '発動条件：好調　/　セービング・コンタクトUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p495',
    name: 'ジャクソン・アーバイン(2026-2027)',
    readingName: 'じゃくそんあーばいん',
    category: 'MF',
    mainPosition: 'DM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: 'オーストラリア',
    policy: 'ポゼッション',
    playStyle: 'ハードマーカーDM',
    playStyleLevel: 'Ⅱ',
    overall: 6946,
    maxOverall: 15124,
    baseStats: { shoot: 1146, pass: 1047, dribble: 1278, defense: 1290, physical: 1440, speed: 809 },
    detailStats: {
      shoot: { finishing: 366, power: 405, composure: 375 },
      pass: { shortPass: 351, longPass: 349, accuracy: 347 },
      dribble: { breakout: 416, keeping: 434, ballTouch: 428 },
      defense: { tackle: 433, interception: 432, marking: 425 },
      physical: { jumping: 504, contact: 456, stamina: 480 },
      speed: { running: 404, agility: 405 }
    },
    maxEnhanced: {
      overall: 15124,
      baseStats: { shoot: 2691, pass: 2652, dribble: 2811, defense: 2871, physical: 3009, speed: 1831 },
      detailStats: {
        shoot: { finishing: 877, power: 916, composure: 898 },
        pass: { shortPass: 886, longPass: 884, accuracy: 882 },
        dribble: { breakout: 927, keeping: 945, ballTouch: 939 },
        defense: { tackle: 968, interception: 955, marking: 948 },
        physical: { jumping: 1015, contact: 979, stamina: 1015 },
        speed: { running: 915, agility: 916 }
      }
    },
    playTendencies: {
      attack: 0, defense: 0, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 1, longPass: 0, throughPass: 0, cutIn: 0, keep: 0,
      delay: 0, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: '鋭角的なタックル', rank: '銅', description: '発動エリア：中左中右・後左中右　/　発動条件：タックル時　/　タックル・コンタクト・マークUP' },
    abilities: [
      { name: 'ムービングウォール', rank: '銀', description: '発動条件：好調　/　コンタクト・スタミナUP' },
      { name: 'インターセプター', rank: '銅', description: '発動条件：絶好調　/　パスカット・マークUP' }
    ],
    avatarUrl: ''
  },
  {
    id: 'p496',
    name: '横山夢樹(2026-2027)',
    readingName: 'よこやまゆめき',
    category: 'MF',
    mainPosition: 'AM',
    subPositions: [],
    rarity: '☆3',
    baseRarity: '☆3',
    nationality: '日本',
    policy: 'ポゼッション',
    playStyle: 'アタッカー',
    playStyleLevel: 'Ⅱ',
    overall: 6912,
    maxOverall: 14990,
    baseStats: { shoot: 1242, pass: 1218, dribble: 1356, defense: 1030, physical: 1244, speed: 936 },
    detailStats: {
      shoot: { finishing: 426, power: 380, composure: 436 },
      pass: { shortPass: 420, longPass: 428, accuracy: 370 },
      dribble: { breakout: 468, keeping: 433, ballTouch: 455 },
      defense: { tackle: 293, interception: 375, marking: 362 },
      physical: { jumping: 431, contact: 392, stamina: 421 },
      speed: { running: 466, agility: 470 }
    },
    maxEnhanced: {
      overall: 14990,
      baseStats: { shoot: 2787, pass: 2799, dribble: 2925, defense: 2575, physical: 2813, speed: 1970 },
      detailStats: {
        shoot: { finishing: 937, power: 891, composure: 959 },
        pass: { shortPass: 955, longPass: 951, accuracy: 893 },
        dribble: { breakout: 991, keeping: 956, ballTouch: 978 },
        defense: { tackle: 816, interception: 886, marking: 873 },
        physical: { jumping: 942, contact: 915, stamina: 956 },
        speed: { running: 977, agility: 993 }
      }
    },
    playTendencies: {
      attack: 0, defense: 0, dribble: 0, shoot: 0, longShoot: 0,
      shortPass: 1, longPass: 0, throughPass: 0, cutIn: 0, keep: 0,
      delay: 0, rushOut: -1, feint: 0, press: 0
    },
    skill: { name: '強引な中央突破', rank: '銅', description: '発動エリア：前中・中中　/　発動条件：ドリブル時　/　突破力・キープ力UP' },
    abilities: [
      { name: '俊敏なタッチ', rank: '銀', description: '発動条件：絶好調　/　ボールタッチ・敏捷性UP' },
      { name: 'スピードドリブラー', rank: '銅', description: '発動条件：途中出場　/　突破力・走力UP' }
    ],
    avatarUrl: ''
  }
  ]
);

window.SAKATSUKU_DATA = { INITIAL_PLAYERS: window.INITIAL_PLAYERS, POSITIONS: ['CF', 'ST', 'LW', 'RW', 'AM', 'CMF', 'DM', 'LFB', 'RFB', 'CB', 'GK'], POLICIES: ['カウンター', 'ムービング', 'ポゼッション', 'リアクション'], RARITIES: ['☆3', '☆3+', '☆3++', '☆4', '☆4+', '☆4++', '☆5'], PLAY_STYLE_LEVELS: ['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ', 'Ⅴ'], PLAY_STYLES: ['ストライカー', 'ラインブレーカー', 'サイドアタッカー', 'ターゲットマン', 'チャンスメーカー', 'アタッカー', '司令塔', 'ハードタッカー', 'セントラルMF', 'パサーDM', '潰し屋', 'クロサー', '攻撃的SB', '守備的SB', 'オーソドックスGK', 'スイーパーGK'] };
