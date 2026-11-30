(function (global) {
  'use strict';

  var root = global.Asukayama = global.Asukayama || {};
  root.Characters = root.Characters || {};

  // Soft sel-out palette for Shiina Taki
  // Hair: Deep charcoal-indigo black with asymmetric side-tail over viewer's right shoulder
  // Eyes: Cool sharp violet-purple
  var COMMON_PALETTE = {
    'o': '#1a1d29', // deep charcoal-indigo outline (sel-out)
    'd': '#242838', // dark hair shadow & sharp brows
    'h': '#353a4f', // charcoal-indigo hair base
    'H': '#5c6482', // cool slate hair highlight
    's': '#fff2eb', // fair skin
    'a': '#ebd0c7', // soft skin shadow
    'p': '#f79eb0', // subtle blush (gap-moe!)
    'm': '#d46378', // shouting/open mouth
    'L': '#261c38', // dark plum-black lashes
    'E': '#5a3d7a', // deep violet upper iris
    'e': '#9b72cf', // cool lavender-violet lower iris
    'w': '#ffffff', // crisp eye catchlight / sclera
    't': '#8cd9ff', // sweat drop highlight
    'T': '#4ba3e8', // sweat drop shade
    'c': '#f5f7fb', // crisp white shirt collar
    'C': '#d5dce8', // shirt shadow
    'D': '#e6c08a', // wooden drumstick light
    'W': '#b88b52', // wooden drumstick shade
    'f': '#222530', // dark school loafers
    'F': '#12141c'  // loafer sole
  };

  function makePalette(overrides) {
    var result = {};
    var keys = Object.keys(COMMON_PALETTE);
    for (var i = 0; i < keys.length; i++) {
      result[keys[i]] = COMMON_PALETTE[keys[i]];
    }
    var oKeys = Object.keys(overrides);
    for (var j = 0; j < oKeys.length; j++) {
      result[oKeys[j]] = overrides[oKeys[j]];
    }
    return result;
  }

  // 32x36 Chibi Sprite Frames
  // IDLE_0: Cool arms-crossed stance; asymmetric charcoal side-tail drapes over viewer's right shoulder (rows 15-24)
  var IDLE_0 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhdhhhdhhdhhdhhhhhHo....',
    '....oHhhddhhddhhhhddhhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohddasssssssssssssaaddho....',
    '.....ohdooaassssssssaaoodhHo....',
    '......ohdoooaassssaaooohhhHho...',
    '.......oooccccurruccccohhdhho...',
    '.........oCccucrrRccuoohddhho...',
    '........ouuUcccrrcuuUohhdhho....',
    '........ouusssaaaasssohhdhho....',
    '........oaauuuuuuuuuuohddho.....',
    '.........ouuuuuuuuuuoodhho......',
    '.........oqQqQqQqQqQooohoo......',
    '........oqQqQqQqQqQqQqo.........',
    '........oBBBBBBBBBBBBBBo........',
    '........oqQqQqQqQqQqQqQo........',
    '........oBBBBBBBBBBBBBBo........',
    '.........oQQQQQQQQQQQQo.........',
    '..........oaaso..osaao..........',
    '..........okkko..okkko..........',
    '..........okkko..okkko..........',
    '..........okKko..okKko..........',
    '.........offffo..offffo.........',
    '.........oFFFFo..oFFFFo.........',
    '.........oooooo..oooooo.........',
    '................................'
  ];

  // IDLE_1: Slight breathing & side-tail sway
  var IDLE_1 = IDLE_0.slice();
  IDLE_1[16] = '.......oooccccurruccccohdHhho...';
  IDLE_1[20] = '........oauuuuuuuuuuuohddho.....';
  IDLE_1[21] = '.........ouuuuuuuuuuoodhho......';

  // WALK: Sharp brisk stride facing right, side-tail trailing behind
  var WALK_0 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhdhhhdhhdhhdhhhhhHo....',
    '....oHhhddhhddhhhhddhhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohddasssssssssssssaaddho....',
    '....ohhdooaassssssssaaoodho.....',
    '...ohdHhoooaaassssaaaoohdo......',
    '..ohddhhoocccucrruccccoo........',
    '..ohddhho.oCccucrrcuuUco........',
    '...ohdho..ouuUccrrcuuuuuo.......',
    '...ohdho..ouuucrrcuuussao.......',
    '....oho...oaaucccccccoo.........',
    '..........oqQqQqQqQqQqQo........',
    '.........oqQqQqQqQqQqQqQo.......',
    '.........oBBBBBBBBBBBBBBo.......',
    '.........oqQqQqQqQqQqQqQo.......',
    '.........oBBBBBBBBBBBBBBo.......',
    '..........oQQQQQQQQQQQQo........',
    '..........oaaso....oaaso........',
    '.........okkko......okkko.......',
    '.........okkko......okkko.......',
    '........okkko........okkko......',
    '........okKko........okKko......',
    '.......offffo........offffo.....',
    '.......oFFFFo........oFFFFo.....',
    '.......oooooo........oooooo.....',
    '................................'
  ];

  var WALK_1 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhdhhhdhhdhhdhhhhhHo....',
    '....oHhhddhhddhhhhddhhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohddasssssssssssssaaddho....',
    '....ohhdooaassssssssaaoodho.....',
    '...ohdHhoooaaassssaaaoohdo......',
    '..ohddhhoocccucrruccccoo........',
    '..ohddhho.oCccucrrcuuUco........',
    '...ohdho..ouuUccrrcuuuuUo.......',
    '...ohdho..ouuucrrcuuuuuUo.......',
    '....oho...oaaucccccccoo.........',
    '..........oqQqQqQqQqQqo.........',
    '..........oqQqQqQqQqQqo.........',
    '..........oBBBBBBBBBBBo.........',
    '..........oqQqQqQqQqQqo.........',
    '..........oBBBBBBBBBBBo.........',
    '...........oQQQQQQQQQo..........',
    '............oaasooaaso..........',
    '............okkkoookko..........',
    '............okkkoookko..........',
    '............okkkoookko..........',
    '............okKkoookKo..........',
    '...........offffooffffo.........',
    '...........oFFFFooFFFFo.........',
    '...........oooooo.ooooo.........',
    '................................'
  ];

  var WALK_2 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhdhhhdhhdhhdhhhhhHo....',
    '....oHhhddhhddhhhhddhhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohddasssssssssssssaaddho....',
    '....ohhdooaassssssssaaoodho.....',
    '...ohdHhoooaaassssaaaoohdo......',
    '..ohddhhoocccucrruccccoo........',
    '..ohddhho.oCccucrrcuuUco........',
    '...ohdho..ouuUccrrcuuuuuo.......',
    '...ohdho..osaucrrcuuuuuaao......',
    '....oho...oaooccccccccoo........',
    '..........oqQqQqQqQqQqQo........',
    '.........oqQqQqQqQqQqQqQo.......',
    '.........oBBBBBBBBBBBBBBo.......',
    '.........oqQqQqQqQqQqQqQo.......',
    '.........oBBBBBBBBBBBBBBo.......',
    '..........oQQQQQQQQQQQQo........',
    '..........oaaso....oaaso........',
    '.........okkko......okkko.......',
    '.........okkko......okkko.......',
    '........okkko........okkko......',
    '........okKko........okKko......',
    '.......offffo........offffo.....',
    '.......oFFFFo........oFFFFo.....',
    '.......oooooo........oooooo.....',
    '................................'
  ];

  var WALK_3 = WALK_1;

  // TALK: Impatient one-hand retort gesture
  var TALK_0 = IDLE_0;
  var TALK_1 = IDLE_0.slice();
  TALK_1[18] = '........ouuUcccrrcuuUuuo........';
  TALK_1[19] = '........ossuuuuuuuuuuohhdhho....';
  TALK_1[20] = '........oaauuuuuuuuuuohddho.....';

  // GLARE: Stepping in defensively and pointing accusingly ("蛤？")
  var GLARE_0 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhdhhhdhhdhhdhhhhhHo....',
    '....oHhhddhhddhhhhddhhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohddasssssssssssssaaddho....',
    '.....ohdooaassssssssaaoodhHo....',
    '......ohdoooaassssaaooohhhHho...',
    '.......oooccccurruccccohhdhho...',
    '.........oCccucrrRccuoohddhho...',
    '........ouuUcccrrcuuUohhdhho....',
    '........oaauuuuuuuuuuosssssaao..',
    '.........ouuuuuuuuuuuohoooooooo.',
    '.........oqQqQqQqQqQooohoo......',
    '........oqQqQqQqQqQqQqo.........',
    '........oBBBBBBBBBBBBBBo........',
    '........oqQqQqQqQqQqQqQo........',
    '........oBBBBBBBBBBBBBBo........',
    '.........oQQQQQQQQQQQQo.........',
    '..........oaaso..osaao..........',
    '..........okkko..okkko..........',
    '..........okkko..okkko..........',
    '..........okKko..okKko..........',
    '.........offffo..offffo.........',
    '.........oFFFFo..oFFFFo.........',
    '.........oooooo..oooooo.........',
    '................................',
    '................................'
  ];

  var GLARE_1 = GLARE_0.slice();
  GLARE_1[18] = '........ouuUcccrrcuuUohhdhho....';
  GLARE_1[19] = '........oaauuuuuuuuuuuosssssao..';
  GLARE_1[20] = '.........ouuuuuuuuuuuohoooooooo.';

  // DRUMSTICKS: Dual wooden drumsticks snapping rhythm in anger/focus
  var DRUMSTICKS_0 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhdhhhdhhdhhdhhhhhHo....',
    '....oHhhddhhddhhhhddhhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohddasssssssssssssaaddho....',
    '.....ohdooaassssssssaaoodhHo....',
    '...oo.ohdoooaassssaaooohhhHhoo..',
    '..oDDo.oooccccurruccccohhdhhWDo.',
    '...oWDo..oCccucrrRccuoohddhhWDo.',
    '....oWDoouuUcccrrcuuUohhdhoWDo..',
    '....oWssouuuuuuuuuuuuosshooDo...',
    '.....oaaouuuuuuuuuuuuaao..oo....',
    '.........oqQqQqQqQqQqQo.........',
    '........oqQqQqQqQqQqQqQo........',
    '........oBBBBBBBBBBBBBBo........',
    '........oqQqQqQqQqQqQqQo........',
    '........oBBBBBBBBBBBBBBo........',
    '.........oQQQQQQQQQQQQo.........',
    '..........oaaso..osaao..........',
    '..........okkko..okkko..........',
    '..........okkko..okkko..........',
    '..........okKko..okKko..........',
    '.........offffo..offffo.........',
    '.........oFFFFo..oFFFFo.........',
    '.........oooooo..oooooo.........',
    '................................',
    '................................'
  ];

  var DRUMSTICKS_1 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhdhhhdhhdhhdhhhhhHo....',
    '....oHhhddhhddhhhhddhhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohddasssssssssssssaaddho....',
    '.....ohdooaassssssssaaoodhHo....',
    '......ohdoooaassssaaooohhhHho...',
    '.......oooccccurruccccohhdhho...',
    '.........oCccucrrRccuoohddhho...',
    '...oooo.ouuUcccrrcuuUohhdhhooo..',
    '..oDDWWoouussssssssssohhdhWWDDoo',
    '...oooo.oaauuuuuuuuuuohddhoooo..',
    '.........oqQqQqQqQqQqQo.........',
    '........oqQqQqQqQqQqQqQo........',
    '........oBBBBBBBBBBBBBBo........',
    '........oqQqQqQqQqQqQqQo........',
    '........oBBBBBBBBBBBBBBo........',
    '.........oQQQQQQQQQQQQo.........',
    '..........oaaso..osaao..........',
    '..........okkko..okkko..........',
    '..........okkko..okkko..........',
    '..........okKko..okKko..........',
    '.........offffo..offffo.........',
    '.........oFFFFo..oFFFFo.........',
    '.........oooooo..oooooo.........',
    '................................',
    '................................'
  ];

  // FLUSTER: Both hands waving nervously when overwhelmed/flustered by Tomori
  var FLUSTER_0 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhdhhhdhhdhhdhhhhhHo....',
    '....oHhhddhhddhhhhddhhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '.ssoohdddssssssssssssssdddhooss.',
    '.saoohddasssssssssssssaaddhooao.',
    '.uuooohdooaassssssssaaoodhHouuo.',
    '.uuo..ohdoooaassssaaooohhhHhuuo.',
    '..oo...oooccccurruccccohhdhhoo..',
    '.........oCccucrrRccuoohddhho...',
    '........ouuUcccrrcuuUohhdhho....',
    '........ouuUuuuuuuuuUohhdhho....',
    '........oaauuuuuuuuuuohddho.....',
    '.........oqQqQqQqQqQqQo.........',
    '........oqQqQqQqQqQqQqQo........',
    '........oBBBBBBBBBBBBBBo........',
    '........oqQqQqQqQqQqQqQo........',
    '........oBBBBBBBBBBBBBBo........',
    '.........oQQQQQQQQQQQQo.........',
    '..........oaaso..osaao..........',
    '..........okkko..okkko..........',
    '..........okkko..okkko..........',
    '..........okKko..okKko..........',
    '.........offffo..offffo.........',
    '.........oFFFFo..oFFFFo.........',
    '.........oooooo..oooooo.........',
    '................................',
    '................................'
  ];

  var FLUSTER_1 = FLUSTER_0.slice();
  FLUSTER_1[12] = '....ohdddssssssssssssssdddho....';
  FLUSTER_1[13] = '.ssoohddasssssssssssssaaddhooss.';
  FLUSTER_1[14] = '.saaoohdooaassssssssaaoodhHoaao.';

  // 12x7 Expression Overlays — All non-dot pixels land cleanly on skin ('s' / 'a')
  var EXPRESSIONS = {
    annoyed: [
      '............',
      '.dd......dd.',
      '..LL....LL..',
      '.wEe....eEw.',
      '.wee....eew.',
      '............',
      '....aaaa....'
    ],
    glare: [
      '............',
      '.d........d.',
      '..dd....dd..',
      '.LEw....wEL.',
      '.wee....eew.',
      '............',
      '....mmmm....'
    ],
    sigh: [
      '............',
      '..dd....dd..',
      '.LL......LL.',
      '.LLL....LLL.',
      '............',
      '.tT.........',
      '.....aa.....'
    ],
    fluster: [
      '............',
      '...d....d...',
      '.LLL....LLL.',
      '.wEe....eEw.',
      '.wee....eew.',
      'pp........pp',
      '....pppp....'
    ],
    serious: [
      '............',
      '.dd......dd.',
      '.LLL....LLL.',
      '.wEe....eEw.',
      '.wee....eew.',
      '............',
      '....pppp....'
    ]
  };

  root.Characters.taki = {
    id: 'taki',
    name: '椎名立希',
    subtitle: 'Shiina Taki · 花咲川女子學園 (高一)',
    imageColor: '#8b77e8',
    tagBg: '#2e2554',
    width: 32,
    height: 36,
    defaultPalette: 'winter',
    paletteLabels: {
      winter: '花咲川冬季西裝 (藏青外套＋紅緞帶)',
      summer: '花咲川夏季制服 (白襯衫＋紅緞帶)'
    },
    palettes: {
      winter: makePalette({
        'u': '#2a3759', // Hanasakigawa dark navy blazer
        'U': '#1b243d',
        'r': '#c94052', // crimson ribbon
        'R': '#962838',
        'q': '#3a4259',
        'Q': '#24293b',
        'B': '#596380',
        'k': '#222533',
        'K': '#141621'
      }),
      summer: makePalette({
        'u': '#f2f5fa', // Hanasakigawa crisp white summer blouse
        'U': '#d0d8e6',
        'r': '#d6475a',
        'R': '#9e2b3b',
        'q': '#454e66',
        'Q': '#2c3245',
        'B': '#6a7491',
        'k': '#222533',
        'K': '#141621'
      })
    },
    animations: {
      idle: {
        label: '雙手抱胸冷眼',
        fps: 2,
        frames: [
          { grid: IDLE_0, headOffset: { x: 10, y: 8 } },
          { grid: IDLE_1, headOffset: { x: 10, y: 8 } }
        ]
      },
      walk: {
        label: '大步趕場',
        fps: 6,
        frames: [
          { grid: WALK_0, headOffset: { x: 10, y: 8 } },
          { grid: WALK_1, headOffset: { x: 10, y: 8 } },
          { grid: WALK_2, headOffset: { x: 10, y: 8 } },
          { grid: WALK_3, headOffset: { x: 10, y: 8 } }
        ]
      },
      talk: {
        label: '不耐煩吐槽',
        fps: 4,
        frames: [
          { grid: TALK_0, headOffset: { x: 10, y: 8 } },
          { grid: TALK_1, headOffset: { x: 10, y: 8 } }
        ]
      },
      glare: {
        label: '護駕指責開嗆',
        fps: 4,
        frames: [
          { grid: GLARE_0, headOffset: { x: 10, y: 8 } },
          { grid: GLARE_1, headOffset: { x: 10, y: 8 } }
        ]
      },
      drumsticks: {
        label: '怒敲鼓棒打拍子',
        fps: 5,
        frames: [
          { grid: DRUMSTICKS_0, headOffset: { x: 10, y: 8 } },
          { grid: DRUMSTICKS_1, headOffset: { x: 10, y: 8 } }
        ]
      },
      fluster: {
        label: '面對燈醬臉紅慌張',
        fps: 5,
        frames: [
          { grid: FLUSTER_0, headOffset: { x: 10, y: 8 } },
          { grid: FLUSTER_1, headOffset: { x: 10, y: 8 } }
        ]
      }
    },
    expressions: EXPRESSIONS,
    expressionLabels: {
      annoyed: '蛤？不爽',
      glare: '怒瞪開嗆',
      sigh: '無奈嘆氣',
      fluster: '面對燈臉紅',
      serious: '認真寫曲'
    },
    sampleLines: {
      idle: '「……蛤？你們幾個站在公園路燈底下幹嘛啊。」',
      walk: '「燈到底跑去哪裡了——喂，爽世？怎麼連豐川也在？！」',
      talk: '「少在那邊裝模作樣了！燈一直都很努力在寫詞啊！」',
      glare: '「喂豐川祥子！你剛才那副高高在上的語氣是什麼意思啊？！蛤？！」',
      drumsticks: '「1、2、3、4——別廢話了，現在馬上給我進副歌！！」',
      fluster: '「等、等一下燈！！為什麼突然在這裡念詩啦……太犯規了吧！！」'
    }
  };
})(window);
