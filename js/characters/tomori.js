(function (global) {
  'use strict';

  var root = global.Asukayama = global.Asukayama || {};
  root.Characters = root.Characters || {};

  // Soft sel-out palette for Takamatsu Tomori
  // Hair: Dusty ash steel-blue fluffy short bob with top ahoge tufts
  // Eyes: Warm honey-amber brown
  var COMMON_PALETTE = {
    'o': '#42546b', // dusty steel-blue outline (sel-out)
    'd': '#596e85', // hair shadow & soft brows
    'h': '#7a8fa6', // steel-blue hair base
    'H': '#a4bad1', // soft muted highlight
    's': '#fff2eb', // fair skin
    'a': '#ebd0c7', // soft skin shadow
    'p': '#f79eb0', // shy blush / soft lip
    'm': '#d46378', // open mouth
    'L': '#4a3a3a', // warm dark eyelashes
    'E': '#5c4033', // deep honey-brown upper iris
    'e': '#9e7454', // warm amber-brown lower iris
    'w': '#ffffff', // eye catchlight / sclera
    't': '#8cd9ff', // teardrop highlight
    'T': '#4ba3e8', // teardrop shade
    'c': '#f7f9fc', // white blouse collar
    'C': '#dce3f0', // collar shade
    'n': '#bfa97a', // notebook cover shade
    'N': '#e8d9b5', // lyric notebook cover
    'W': '#ffffff', // notebook paper / band-aid pad
    'P': '#e6c29f', // band-aid beige strip
    'f': '#2c303d', // black school loafers
    'F': '#161821'  // loafer sole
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
  // IDLE_0: Shy clasped-hands posture, fluffy short bob with messy top ahoge
  var IDLE_0 = [
    '.............oo.oo..............',
    '..........oooHhHHhoooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhdhhhdhhdhhdhhhhhHo....',
    '....oHhhddhhdhhhhhhdhhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohddasssssssssssssaaddho....',
    '.....ohdooaassssssssaaoodho.....',
    '......ohdoooaassssaaooodho......',
    '.......oooccccurruccccooo.......',
    '.........oCccucrrRccuCco........',
    '........ouuUcccrrcuuUuuo........',
    '........ouuucssasssuuuUo........',
    '........oauucsaassauuaUo........',
    '.........ouuccccccccuuo.........',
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
    '................................'
  ];

  // IDLE_1: Gentle anxious breathing
  var IDLE_1 = IDLE_0.slice();
  IDLE_1[1] = '..........oooHhhHHoooo..........';
  IDLE_1[19] = '........ouuucssssssuuuUo........';
  IDLE_1[20] = '........oauucsaassauuaUo........';

  // WALK: Brisk shy steps facing right
  var WALK_0 = [
    '.............oo.oo..............',
    '..........oooHhHHhoooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhdhhhdhhdhhdhhhhhHo....',
    '....oHhhddhhdhhhhhhdhhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohddasssssssssssssaaddho....',
    '.....ohdooaassssssssaaoodho.....',
    '......ohdoooaaassssaaaoohdo.....',
    '.......ooocccucrruccccoo........',
    '.........oCccucrrcuuUco.........',
    '........ouuUccrrcuuuuuuo........',
    '........ouuucrrcuuussao.........',
    '........oauuccccccccoo..........',
    '.........oqQqQqQqQqQqQo.........',
    '........oqQqQqQqQqQqQqQo........',
    '........oBBBBBBBBBBBBBBo........',
    '........oqQqQqQqQqQqQqQo........',
    '........oBBBBBBBBBBBBBBo........',
    '.........oQQQQQQQQQQQQo.........',
    '.........oaaso....oaaso.........',
    '........okkko......okkko........',
    '........okkko......okkko........',
    '.......okkko........okkko.......',
    '.......okKko........okKko.......',
    '......offffo........offffo......',
    '......oFFFFo........oFFFFo......',
    '......oooooo........oooooo......',
    '................................'
  ];

  var WALK_1 = [
    '.............oo.oo..............',
    '..........oooHhhHHoooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhdhhhdhhdhhdhhhhhHo....',
    '....oHhhddhhdhhhhhhdhhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohddasssssssssssssaaddho....',
    '.....ohdooaassssssssaaoodho.....',
    '......ohdoooaaassssaaaoohdo.....',
    '.......ooocccucrruccccoo........',
    '.........oCccucrrcuuUco.........',
    '........ouuUccrrcuuuuUo.........',
    '........ouuucrrcuuuuuUo.........',
    '........oauuccccccccoo..........',
    '.........oqQqQqQqQqQqo..........',
    '.........oqQqQqQqQqQqo..........',
    '.........oBBBBBBBBBBBo..........',
    '.........oqQqQqQqQqQqo..........',
    '.........oBBBBBBBBBBBo..........',
    '..........oQQQQQQQQQo...........',
    '...........oaasooaaso...........',
    '...........okkkoookko...........',
    '...........okkkoookko...........',
    '...........okkkoookko...........',
    '...........okKkoookKo...........',
    '..........offffooffffo..........',
    '..........oFFFFooFFFFo..........',
    '..........oooooo.ooooo..........',
    '................................'
  ];

  var WALK_2 = [
    '.............oo.oo..............',
    '..........oooHhHHhoooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhdhhhdhhdhhdhhhhhHo....',
    '....oHhhddhhdhhhhhhdhhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohddasssssssssssssaaddho....',
    '.....ohdooaassssssssaaoodho.....',
    '......ohdoooaaassssaaaoohdo.....',
    '.......ooocccucrruccccoo........',
    '.........oCccucrrcuuUco.........',
    '........ouuUccrrcuuuuuuo........',
    '........osaucrrcuuuuuaao........',
    '........oaooccccccccoo..........',
    '.........oqQqQqQqQqQqQo.........',
    '........oqQqQqQqQqQqQqQo........',
    '........oBBBBBBBBBBBBBBo........',
    '........oqQqQqQqQqQqQqQo........',
    '........oBBBBBBBBBBBBBBo........',
    '.........oQQQQQQQQQQQQo.........',
    '.........oaaso....oaaso.........',
    '........okkko......okkko........',
    '........okkko......okkko........',
    '.......okkko........okkko.......',
    '.......okKko........okKko.......',
    '......offffo........offffo......',
    '......oFFFFo........oFFFFo......',
    '......oooooo........oooooo......',
    '................................'
  ];

  var WALK_3 = WALK_1;

  // TALK: Small earnest chest-level gesture
  var TALK_0 = IDLE_0;
  var TALK_1 = IDLE_0.slice();
  TALK_1[18] = '........ouuUcccrrcuuUuuo........';
  TALK_1[19] = '........ouuucssasssuusso........';
  TALK_1[20] = '........oauucsaassauuaoo........';

  // NOTEBOOK: Holding open cream/white lyric notebook in both hands
  var NOTEBOOK_0 = [
    '.............oo.oo..............',
    '..........oooHhHHhoooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhdhhhdhhdhhdhhhhhHo....',
    '....oHhhddhhdhhhhhhdhhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohddasssssssssssssaaddho....',
    '.....ohdooaassssssssaaoodho.....',
    '......ohdoooaassssaaooodho......',
    '.......oooccccurruccccooo.......',
    '.........oCccucrrRccuCco........',
    '........ouuUoooooooooUUo........',
    '........ouuoNWWnWWnNNoUo........',
    '........osaoNWWnWWnNNaso........',
    '........oaaoNnnnnnnnNooo........',
    '.........oqQqooooooooQo.........',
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
    '................................'
  ];

  var NOTEBOOK_1 = NOTEBOOK_0.slice();
  NOTEBOOK_1[1] = '..........oooHhhHHoooo..........';
  NOTEBOOK_1[19] = '........ouuoNWWnWWdNNoUo........';
  NOTEBOOK_1[20] = '........osaoNWWnWdWNNaso........';

  // BANDAID: Reaching out gently with a beige+white band-aid
  var BANDAID_0 = [
    '.............oo.oo..............',
    '..........oooHhHHhoooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhdhhhdhhdhhdhhhhhHo....',
    '....oHhhddhhdhhhhhhdhhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohddasssssssssssssaaddho....',
    '.....ohdooaassssssssaaoodho.....',
    '......ohdoooaassssaaooodho......',
    '.......oooccccurruccccooo.......',
    '.........oCccucrrRccuCco........',
    '........ouuUcccrrcuuUuuo.oooo...',
    '........ouuucssasssuuuo.oPWWPo..',
    '........oauucsaassauuo..ossPPo..',
    '.........ouuccccccccuuooaaooo...',
    '.........oqQqQqQqQqQqQooo.......',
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
    '................................'
  ];

  var BANDAID_1 = BANDAID_0.slice();
  BANDAID_1[18] = '........ouuUcccrrcuuUuuo........';
  BANDAID_1[19] = '........ouuucssasssuuuo..oooo...';
  BANDAID_1[20] = '........oauucsaassauuo..oPWWPo..';
  BANDAID_1[21] = '.........ouuccccccccuuo.ossPPo..';
  BANDAID_1[22] = '.........oqQqQqQqQqQqQoooaaao...';

  // SING: Heartfelt poetry recitation / singing with hands pressed to chest
  var SING_0 = [
    '.............oo.oo..............',
    '..........oooHhHHhoooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhdhhhdhhdhhdhhhhhHo....',
    '....oHhhddhhdhhhhhhdhhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohddasssssssssssssaaddho....',
    '.....ohdooaassssssssaaoodho.....',
    '......ohdoooaassssaaooodho......',
    '.......oooccccurruccccooo.......',
    '........oCccucrssrcuCcco........',
    '.......ouuUccrssassrcuUuo.......',
    '.......ouuuccsaassaacuuUo.......',
    '........oauuccccccccuaao........',
    '.........ouuccccccccuuo.........',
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
    '................................'
  ];

  var SING_1 = SING_0.slice();
  SING_1[0] = '............oo.oo...............';
  SING_1[1] = '..........oooHhhHHoooo..........';
  SING_1[18] = '.......ouuUccsssassccuUuo.......';
  SING_1[19] = '.......ouuuccasssssacuuUo.......';

  // 12x7 Expression Overlays — All non-dot pixels land cleanly on skin ('s' / 'a')
  var EXPRESSIONS = {
    shy: [
      '............',
      '..dd....dd..',
      '.LLL....LLL.',
      '.wEe....eEw.',
      '.wee....eew.',
      'p..........p',
      '.....pp.....'
    ],
    earnest: [
      '............',
      '..d......d..',
      '.LLL....LLL.',
      '.wEe....eEw.',
      '.wEe....eEw.',
      'p..........p',
      '....mmmm....'
    ],
    cry: [
      '............',
      '...d....d...',
      '.LLL....LLL.',
      '.tEe....eEt.',
      '.TEw....wET.',
      '.t........T.',
      '....mmmm....'
    ],
    recite: [
      '............',
      '..d......d..',
      '.LL......LL.',
      '..LL....LL..',
      '............',
      'p..........p',
      '....mmmm....'
    ],
    happy: [
      '............',
      '..dd....dd..',
      '.LL......LL.',
      '.L.L....L.L.',
      '............',
      'p..........p',
      '....mmmm....'
    ]
  };

  root.Characters.tomori = {
    id: 'tomori',
    name: '高松燈',
    subtitle: 'Takamatsu Tomori · 羽丘女子學園 (高一B組)',
    imageColor: '#77bbdd',
    tagBg: '#1e3c52',
    width: 32,
    height: 36,
    defaultPalette: 'winter',
    paletteLabels: {
      winter: '羽丘冬季西裝 (灰外套＋綠格裙)',
      summer: '羽丘夏季制服 (米背心＋綠格裙)'
    },
    palettes: {
      winter: makePalette({
        'u': '#c2cbd9', // Haneoka cool-gray blazer
        'U': '#96a2b8',
        'r': '#2e7d67', // emerald-green 1st-year tie
        'R': '#1d5445',
        'q': '#2d6654',
        'Q': '#1c4538',
        'B': '#6eb399',
        'k': '#263633',
        'K': '#172120'
      }),
      summer: makePalette({
        'u': '#ece2cf', // Haneoka cream-beige summer vest
        'U': '#cfc1a7',
        'r': '#3d9978',
        'R': '#266951',
        'q': '#3e8068',
        'Q': '#285948',
        'B': '#97d4bc',
        'k': '#263633',
        'K': '#172120'
      })
    },
    animations: {
      idle: {
        label: '小心翼翼站姿',
        fps: 2,
        frames: [
          { grid: IDLE_0, headOffset: { x: 10, y: 8 } },
          { grid: IDLE_1, headOffset: { x: 10, y: 8 } }
        ]
      },
      walk: {
        label: '小碎步趕來',
        fps: 5,
        frames: [
          { grid: WALK_0, headOffset: { x: 10, y: 8 } },
          { grid: WALK_1, headOffset: { x: 10, y: 8 } },
          { grid: WALK_2, headOffset: { x: 10, y: 8 } },
          { grid: WALK_3, headOffset: { x: 10, y: 8 } }
        ]
      },
      talk: {
        label: '認真傾訴',
        fps: 3,
        frames: [
          { grid: TALK_0, headOffset: { x: 10, y: 8 } },
          { grid: TALK_1, headOffset: { x: 10, y: 8 } }
        ]
      },
      notebook: {
        label: '翻開歌詞筆記本',
        fps: 3,
        frames: [
          { grid: NOTEBOOK_0, headOffset: { x: 10, y: 8 } },
          { grid: NOTEBOOK_1, headOffset: { x: 10, y: 8 } }
        ]
      },
      bandaid: {
        label: '遞出創可貼',
        fps: 3,
        frames: [
          { grid: BANDAID_0, headOffset: { x: 10, y: 8 } },
          { grid: BANDAID_1, headOffset: { x: 10, y: 8 } }
        ]
      },
      sing: {
        label: '閉眼吶喊朗誦',
        fps: 4,
        frames: [
          { grid: SING_0, headOffset: { x: 10, y: 8 } },
          { grid: SING_1, headOffset: { x: 10, y: 8 } }
        ]
      }
    },
    expressions: EXPRESSIONS,
    expressionLabels: {
      shy: '內向拘謹',
      earnest: '認真堅定',
      cry: '淚眼汪汪',
      recite: '忘我朗誦',
      happy: '收集到石頭'
    },
    sampleLines: {
      idle: '「那個……我還是不知道，自己算不算是真正的人類……」',
      walk: '「爽世同學……！大家在飛鳥山做什麼……？」',
      talk: '「我想組一輩子的樂團……就算迷失方向也沒關係！」',
      notebook: '「這是我寫在筆記本上的歌……請你聽一聽……」',
      bandaid: '「你看起來很受傷……這個創可貼，給妳……」',
      sing: '「就算迷路了——就算在這裡跌倒，我也要把心意喊出來！」'
    }
  };
})(window);
