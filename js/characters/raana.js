(function (global) {
  'use strict';

  var root = global.Asukayama = global.Asukayama || {};
  root.Characters = root.Characters || {};

  // Soft sel-out palette for Kaname Raana
  // Hair: Fluffy silver-white / ice-gray jellyfish-bob short hair
  // Eyes: Heterochromia (Viewer's left = amber-gold, Viewer's right = sky-blue)
  var COMMON_PALETTE = {
    'o': '#7b899e', // cool silver-slate outline (sel-out)
    'd': '#bcc7d6', // silver hair shadow & soft brows
    'h': '#e6ecf2', // silver-white hair base
    'H': '#ffffff', // bright hair highlight
    's': '#fff2eb', // fair skin
    'a': '#ebd0c7', // soft skin shadow
    'p': '#f79eb0', // subtle blush / cute cat mouth
    'm': '#d46378', // open mouth
    'L': '#566075', // cool slate eyelashes
    'Y': '#b58124', // Raana right eye (viewer left): deep amber-gold
    'y': '#f2c64d', // Raana right eye (viewer left): bright gold
    'E': '#2f63a8', // Raana left eye (viewer right): deep sapphire blue
    'e': '#6cb4f5', // Raana left eye (viewer right): sky blue
    'w': '#ffffff', // sparkling eye catchlight / sclera
    'g': '#731f2b', // ESP POTBELLY burgundy-red guitar body
    'G': '#421018', // guitar body shade
    'N': '#e8d0a0', // maple guitar neck / headstock
    'n': '#b59460', // neck shade
    'M': '#cfd7e6', // metallic pickup / strings
    'v': '#4da852', // matcha parfait green
    'V': '#2d7536', // matcha shade
    'W': '#d6f0ff', // parfait glass cup
    'z': '#ff5978'  // parfait cherry / red accent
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
  // IDLE_0: Sleek rounded silver jellyfish-bob curving inward along cheeks to shoulders
  var IDLE_0 = [
    '................................',
    '..........oooooooooooo..........',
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
    '.........ocuucrrrrccuco.........',
    '.........ocuuucrrccuuuo.........',
    '........osccuuuuuuuuuccso.......',
    '........osccuuuuuuuuuccso.......',
    '........oaccuuuuuuuuuccao.......',
    '.........ouuuuuuuuuuuuo.........',
    '.........oqqqqqqqqqqqqo.........',
    '........oqQqQqQqQqQqQqQo........',
    '........oqQqQqQqQqQqQqQo........',
    '........oqQqQo....oqQqQo........',
    '........oQQQQo....oQQQQo........',
    '.........oaaso....oaaso.........',
    '.........ossso....okkko.........',
    '.........ossso....okKko.........',
    '.........ossso....oKkKo.........',
    '.........okkko....okkko.........',
    '........offffo....offffo........',
    '........oFFFFo....oFFFFo........',
    '........oooooo....oooooo........'
  ];

  // IDLE_1: Gentle stray-cat bounce
  var IDLE_1 = IDLE_0.slice();
  IDLE_1[16] = '......oHooccccurruccccooHo......';
  IDLE_1[21] = '........osccuuuuuuuuuccso.......';

  // WALK: Carefree 3/4 walk facing right, rounded bob curving inward
  var WALK_0 = [
    '................................',
    '..........oooooooooooo..........',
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
    '.....ohddoaassssssssaaoodho.....',
    '.....ohddoooaaassssaaaoohdo.....',
    '......oohocccucrruccccoo........',
    '.......oo.ocuuucrrcuuuuco.......',
    '.........ocuuucrrcuuuuuo........',
    '.........occcuuuuuuussao........',
    '.........ossuuuuuuuoooo.........',
    '.........oaauuuuuuuo............',
    '..........ouuuuuuuuo............',
    '..........oqqqqqqqqo............',
    '.........oqQqQqQqQqQo...........',
    '.........oqQqQooqqQqQo..........',
    '........oqQqQo...oqQqQo.........',
    '........oQQQQo...oQQQQo.........',
    '.........oaaso....oaaso.........',
    '........ossso......okkko........',
    '........ossso......okKko........',
    '........ossso......oKkKo........',
    '........okkko......okkko........',
    '.......offffo......offffo.......',
    '.......oFFFFo......oFFFFo.......',
    '.......oooooo......oooooo.......'
  ];

  var WALK_1 = [
    '................................',
    '..........oooooooooooo..........',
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
    '.....ohddoaassssssssaaoodho.....',
    '.....ohddoooaaassssaaaoohdo.....',
    '......oohocccucrruccccoo........',
    '.......oo.ocuuucrrcuuuuco.......',
    '.........ocuuucrrcuuuuuo........',
    '.........occcuuuuuuuuuUo........',
    '.........occcuuuuuuuuuUo........',
    '.........ouuuuuuuuuuuuo.........',
    '..........ouuuuuuuuuuo..........',
    '..........oqqqqqqqqqqo..........',
    '..........oqQqQqQqQqQo..........',
    '..........oqQqQooqQqQo..........',
    '..........oQQQQooQQQQo..........',
    '...........oaaso.oaaso..........',
    '...........ossso.okkko..........',
    '...........ossso.okKko..........',
    '...........ossso.oKkKo..........',
    '...........okkko.okkko..........',
    '..........offffo.offffo.........',
    '..........oFFFFo.oFFFFo.........',
    '..........oooooo.oooooo.........',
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
    '....oHhhddhhdhhhhhhdhhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohddasssssssssssssaaddho....',
    '.....ohddoaassssssssaaoodho.....',
    '.....ohddoooaaassssaaaoohdo.....',
    '......oohocccucrruccccoo........',
    '.......oo.ocuuucrrcuuuuco.......',
    '.........ocuuucrrcuuuuuo........',
    '.........osscuuuuuuuaao.........',
    '.........ossuuuuuuuoooo.........',
    '.........oaauuuuuuuo............',
    '..........ouuuuuuuuo............',
    '..........oqqqqqqqqo............',
    '.........oqQqQqQqQqQo...........',
    '.........oqQqQooqqQqQo..........',
    '........oqQqQo...oqQqQo.........',
    '........oQQQQo...oQQQQo.........',
    '.........oaaso....oaaso.........',
    '........ossso......okkko........',
    '........ossso......okKko........',
    '........ossso......oKkKo........',
    '........okkko......okkko........',
    '.......offffo......offffo.......',
    '.......oFFFFo......oFFFFo.......',
    '.......oooooo......oooooo.......'
  ];

  var WALK_3 = WALK_1;

  // TALK: Casual cat-like deadpan point/gesture
  var TALK_0 = IDLE_0;
  var TALK_1 = [
    '................................',
    '..........oooooooooooo..........',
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
    '.........ocuucrrrrccuco.........',
    '.........ocuuucrrcuusssso.......',
    '........osccuuuuuuuussao........',
    '........osccuuuuuuuuoooo........',
    '........oaccuuuuuuuuuo..........',
    '.........ouuuuuuuuuuuuo.........',
    '.........oqqqqqqqqqqqqo.........',
    '........oqQqQqQqQqQqQqQo........',
    '........oqQqQqQqQqQqQqQo........',
    '........oqQqQo....oqQqQo........',
    '........oQQQQo....oQQQQo........',
    '.........oaaso....oaaso.........',
    '.........ossso....okkko.........',
    '.........ossso....okKko.........',
    '.........ossso....oKkKo.........',
    '.........okkko....okkko.........',
    '........offffo....offffo........',
    '........oFFFFo....oFFFFo........',
    '........oooooo....oooooo........'
  ];

  // GUITAR: Playing burgundy ESP POTBELLY guitar diagonally (strumming Haruhikage!)
  var GUITAR_0 = [
    '................................',
    '..........oooooooooooo..........',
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
    '......ohdoooaaassssaaaoohNNNo...',
    '.......oooccccurruccccooNnNo....',
    '.........ocuucrrrrccuooNNnNo....',
    '......ooooocuuucrrcuoNNnNo......',
    '....ooggGGoouuuuuuoNNnssso......',
    '...oggggMMgGggggooNNnnooo.......',
    '...ogggsssgGgggggNNno...........',
    '...oGGssagGGGGGGGGGo............',
    '....ooGggGGGGGGGGGoo............',
    '......oooooooooooo..............',
    '........oqQqQqQqQqQqQqQo........',
    '........oqQqQo....oqQqQo........',
    '........oQQQQo....oQQQQo........',
    '.........oaaso....oaaso.........',
    '.........ossso....okkko.........',
    '.........ossso....okKko.........',
    '.........ossso....oKkKo.........',
    '.........okkko....okkko.........',
    '........offffo....offffo........',
    '........oFFFFo....oFFFFo........',
    '........oooooo....oooooo........'
  ];

  var GUITAR_1 = [
    '................................',
    '..........oooooooooooo..........',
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
    '......ohdoooaaassssaaaoohNNNo...',
    '.......oooccccurruccccooNnNo....',
    '.........ocuucrrrrccuooNNnNo....',
    '......ooooocuuucrrcuoNNnNo......',
    '....ooggGGoouuuuuuoNNnssso......',
    '...ogggMMggGggggooNNnnooo.......',
    '...oggggaagGgggggNNno...........',
    '...oGGsssgGGGGGGGGGo............',
    '....ooGssGGGGGGGGGoo............',
    '......oooooooooooo..............',
    '........oqQqQqQqQqQqQqQo........',
    '........oqQqQo....oqQqQo........',
    '........oQQQQo....oQQQQo........',
    '.........oaaso....oaaso.........',
    '.........ossso....okkko.........',
    '.........ossso....okKko.........',
    '.........ossso....oKkKo.........',
    '.........okkko....okkko.........',
    '........offffo....offffo........',
    '........oFFFFo....oFFFFo........',
    '........oooooo....oooooo........'
  ];

  // PARFAIT: Happily eating a Matcha Parfait in front of her
  var PARFAIT_0 = [
    '................................',
    '..........oooooooooooo..........',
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
    '......ohdoooaaassssaaaooovzo....',
    '.......oooccccurruccccoovvVvo...',
    '.........ocuucrrrrccucoovVVvo...',
    '.........ocuuucrrcuuuooWWWWWo...',
    '........osccuuuuuuuuussoWWvWo...',
    '........oaccuuuuuuuuuaaooWWWo...',
    '.........ouuuuuuuuuuuoo..ooo....',
    '.........ouuuuuuuuuuuuo.........',
    '.........oqqqqqqqqqqqqo.........',
    '........oqQqQqQqQqQqQqQo........',
    '........oqQqQqQqQqQqQqQo........',
    '........oqQqQo....oqQqQo........',
    '........oQQQQo....oQQQQo........',
    '.........oaaso....oaaso.........',
    '.........ossso....okkko.........',
    '.........ossso....okKko.........',
    '.........ossso....oKkKo.........',
    '.........okkko....okkko.........',
    '........offffo....offffo........',
    '........oFFFFo....oFFFFo........',
    '........oooooo....oooooo........'
  ];

  var PARFAIT_1 = [
    '................................',
    '..........oooooooooooo..........',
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
    '......ohdoooaaassssaaaooodho....',
    '.......oooccccurruccccooovzo....',
    '.........ocuucrrrrccuco..ovvVvo.',
    '.........ocuuucrrcuuuuco.ovVVvo.',
    '........osccuuuuuuuuusso.oWWWWWo',
    '........oaccuuuuuuuuuusssoWWvWo.',
    '.........ouuuuuuuuuuuuaaooWWWo..',
    '.........ouuuuuuuuuuuuo...ooo...',
    '.........oqqqqqqqqqqqqo.........',
    '........oqQqQqQqQqQqQqQo........',
    '........oqQqQqQqQqQqQqQo........',
    '........oqQqQo....oqQqQo........',
    '........oQQQQo....oQQQQo........',
    '.........oaaso....oaaso.........',
    '.........ossso....okkko.........',
    '.........ossso....okKko.........',
    '.........ossso....oKkKo.........',
    '.........okkko....okkko.........',
    '........offffo....offffo........',
    '........oFFFFo....oFFFFo........',
    '........oooooo....oooooo........'
  ];

  // LEAVE: Casual bored turn-away ("沒意思")
  var LEAVE_0 = [
    '................................',
    '..........oooooooooooo..........',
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
    '.......oooccucuuuuccucooo.......',
    '.........occcuuuuuuccco.........',
    '.........occcuuuuuuccco.........',
    '.........occcuuuuuuccco.........',
    '.........occcuuuuuuccco.........',
    '.........ouuuuuuuuuuuuo.........',
    '.........ouuuuuuuuuuuuo.........',
    '.........oqqqqqqqqqqqqo.........',
    '........oqQqQqQqQqQqQqQo........',
    '........oqQqQqQqQqQqQqQo........',
    '........oqQqQo....oqQqQo........',
    '........oQQQQo....oQQQQo........',
    '.........oaaso....oaaso.........',
    '.........ossso....okkko.........',
    '.........ossso....okKko.........',
    '.........ossso....oKkKo.........',
    '.........okkko....okkko.........',
    '........offffo....offffo........',
    '........oFFFFo....oFFFFo........',
    '........oooooo....oooooo........'
  ];

  var LEAVE_1 = LEAVE_0.slice();
  LEAVE_1[16] = '......oHooccucuuuuccucooHo......';

  // 12x7 Expression Overlays — Heterochromia: Viewer LEFT = gold (Y/y), Viewer RIGHT = blue (E/e)
  var EXPRESSIONS = {
    cat: [
      '............',
      '..dd....dd..',
      '.LLL....LLL.',
      '.wYy....eEw.',
      '.wyy....eew.',
      '............',
      '....pppp....'
    ],
    sparkle: [
      '............',
      '..dd....dd..',
      '.LLL....LLL.',
      '.wYw....wEw.',
      '.wyy....eew.',
      'p..........p',
      '....mmmm....'
    ],
    munch: [
      '............',
      '..dd....dd..',
      '.LL......LL.',
      '.L.L....L.L.',
      '............',
      'p..........p',
      '....mmmm....'
    ],
    bored: [
      '............',
      '..dd....dd..',
      '.LLL....LLL.',
      '.LLy....eLL.',
      '.wyy....eew.',
      '............',
      '.....aa.....'
    ],
    play: [
      '............',
      '..d......d..',
      '.LLL....LLL.',
      '.wYy....eEw.',
      '.wyy....eew.',
      '............',
      '....pppp....'
    ]
  };

  root.Characters.raana = {
    id: 'raana',
    name: '要樂奈',
    subtitle: 'Kaname Raana · 野貓吉他手 (異色瞳)',
    imageColor: '#78e06c', // Bright matcha/lime-green representative color
    tagBg: '#234a28',
    width: 32,
    height: 36,
    defaultPalette: 'casual',
    paletteLabels: {
      casual: '野貓私服 (短褲＋不對稱靴襪)',
      school: '花咲川國中制服'
    },
    palettes: {
      casual: makePalette({
        'u': '#f5f7fb', // loose white tee
        'U': '#d2dae8',
        'c': '#406080', // steel-blue asymmetric vest
        'C': '#2c445e',
        'r': '#406080',
        'R': '#2c445e',
        'q': '#2b3040', // dark shorts
        'Q': '#1c1f2b',
        'k': '#262936', // right leg tall fishnet/sock boot
        'K': '#4e556b',
        'f': '#262936', // short boots
        'F': '#14161f'
      }),
      school: makePalette({
        'u': '#f5f7fb', // white blouse
        'U': '#d2dae8',
        'c': '#2a3759', // Hanasakigawa navy blazer
        'C': '#1b243d',
        'r': '#c94052', // crimson middle-school ribbon
        'R': '#962838',
        'q': '#2a3759', // navy pleated skirt
        'Q': '#1b243d',
        'k': '#262936',
        'K': '#181a24',
        'f': '#2c303d',
        'F': '#14161f'
      })
    },
    animations: {
      idle: {
        label: '野貓發呆',
        fps: 2,
        frames: [
          { grid: IDLE_0, headOffset: { x: 10, y: 8 } },
          { grid: IDLE_1, headOffset: { x: 10, y: 8 } }
        ]
      },
      walk: {
        label: '隨性閒晃',
        fps: 5,
        frames: [
          { grid: WALK_0, headOffset: { x: 10, y: 8 } },
          { grid: WALK_1, headOffset: { x: 10, y: 8 } },
          { grid: WALK_2, headOffset: { x: 10, y: 8 } },
          { grid: WALK_3, headOffset: { x: 10, y: 8 } }
        ]
      },
      talk: {
        label: '簡短貓語',
        fps: 3,
        frames: [
          { grid: TALK_0, headOffset: { x: 10, y: 8 } },
          { grid: TALK_1, headOffset: { x: 10, y: 8 } }
        ]
      },
      guitar: {
        label: '現場彈春日影',
        fps: 5,
        frames: [
          { grid: GUITAR_0, headOffset: { x: 10, y: 8 } },
          { grid: GUITAR_1, headOffset: { x: 10, y: 8 } }
        ]
      },
      parfait: {
        label: '吃抹茶芭菲',
        fps: 3,
        frames: [
          { grid: PARFAIT_0, headOffset: { x: 10, y: 8 } },
          { grid: PARFAIT_1, headOffset: { x: 10, y: 8 } }
        ]
      },
      leave: {
        label: '沒興趣轉身走',
        fps: 2,
        frames: [
          { grid: LEAVE_0, headOffset: { x: 10, y: 8 } },
          { grid: LEAVE_1, headOffset: { x: 10, y: 8 } }
        ]
      }
    },
    expressions: EXPRESSIONS,
    expressionLabels: {
      cat: '野貓淡定',
      sparkle: '發現有趣的人',
      munch: '抹茶芭菲滿足',
      bored: '沒興趣放空',
      play: '專注彈吉他'
    },
    sampleLines: {
      idle: '「……有趣的女孩子，好多。」',
      walk: '「這裡，沒有抹茶芭菲嗎？」',
      talk: '「『為什麼要演奏春日影』……？因為很順手就彈了。」',
      guitar: '「♪～（突然坐在公園長椅上全力彈起〈春日影〉的前奏）」',
      parfait: '「……嗯，抹茶很好吃。（在旁邊淡定嗑芭菲看戲）」',
      leave: '「吵架不好玩。沒意思，我要回去了。」'
    }
  };
})(window);
