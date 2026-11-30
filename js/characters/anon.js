(function (global) {
  'use strict';

  var root = global.Asukayama = global.Asukayama || {};
  root.Characters = root.Characters || {};

  // Soft sel-out palette for Chihaya Anon
  // Hair: Pastel sakura-strawberry pink, long straight hair + soft slightly side-parted bangs
  // Eyes: Cool steel-gray / pale blue-gray eyes
  var COMMON_PALETTE = {
    'o': '#a85873', // soft rose-mauve outline (sel-out)
    'd': '#db86a0', // pink hair shadow & soft brows
    'h': '#f7b2c7', // sakura pink hair base
    'H': '#ffe8ef', // luminous pastel pink highlight
    's': '#fff1ea', // fair skin
    'a': '#eccdc4', // soft skin shadow
    'p': '#ff8fa3', // lively rosy blush / happy smile
    'm': '#d95b72', // cheerful open mouth
    'L': '#6b4759', // soft rose-brown eyelashes
    'E': '#4a5c73', // steel-gray upper iris
    'e': '#8fa9c4', // pale blue-gray lower iris
    'w': '#ffffff', // sparkling eye catchlight
    't': '#8cd9ff', // sweat drop highlight
    'T': '#4ba3e8', // sweat drop shade
    'c': '#f7f9fc', // crisp white collar / lapel / piping
    'C': '#dce3f0', // white collar shadow
    'n': '#2d4059', // dark lapel accent
    'P': '#252a3b', // smartphone body
    'S': '#7be3ff', // glowing livestream screen
    'W': '#ffffff', // screen glint
    'z': '#ff4d6d', // blinking REC red dot
    'f': '#2c303d', // black school loafers
    'F': '#161821'  // loafer sole / dark shade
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
  // IDLE_0: Confident "Anon Tokyo" stance, long straight pink hair falling down both sides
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
    '....ohddooaassssssssaaoohdho....',
    '...oHhdhhoooaassssaaooohhdHho...',
    '...oHhddhoocccnrrncccoohddHho...',
    '...ohdHhoouuCccrrRccCuuoohdHho..',
    '...ohddhoouuUccrrccUuuoohddho...',
    '...oHhdhoossuuuuuuuussoohdHho...',
    '...ohddhooaauuuuuuuuaaoohddho...',
    '...ohddhoouccccccccccuoohddho...',
    '....ohdhoooqQqQqQqQqQooohdho....',
    '....oHddooqQqQqQqQqQqQooddHo....',
    '.....oo.ooqQBBBBBBBBBBQqo.oo....',
    '......ooqQqQqQqQqQqQqQqQqoo.....',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '.......oqQqQqQqQqQqQqQqQo.......',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '........oQQQQQQQQQQQQQQo........',
    '..........oaaso..osaao..........',
    '..........okkko..okkko..........',
    '..........okkko..okkko..........',
    '..........okKko..okKko..........',
    '.........offffo..offffo.........',
    '.........oFFFFo..oFFFFo.........'
  ];
  // Check row 17 & 24 & 25 length cleanly:
  IDLE_0[17] = '...ohdHhoouuCccrrRccCuoohdHho...'; // 3 + 6 + 14 + 6 + 3 = 32
  IDLE_0[18] = '...ohddhoouuUccrrccUuuoohddho...'; // 3 + 6 + 14 + 6 + 3 = 32
  IDLE_0[19] = '...oHhdhoossuuuuuuuussoohdHho...'; // 3 + 6 + 14 + 6 + 3 = 32
  IDLE_0[20] = '...ohddhooaauuuuuuuuaaoohddho...'; // 3 + 6 + 14 + 6 + 3 = 32
  IDLE_0[21] = '...ohddhoouccccccccccuoohddho...'; // 3 + 6 + 14 + 6 + 3 = 32
  IDLE_0[24] = '.....oo.oqQBBBBBBBBBBQqo.oo.....'; // 5 + 2 + 1 + 16 + 1 + 2 + 5 = 32
  IDLE_0[25] = '......ooqQqQqQqQqQqQqQqQoo......'; // 6 + 2 + 16 + 2 + 6 = 32

  // IDLE_1: Bouncy cheerful breathing & subtle hair-tip sway
  var IDLE_1 = [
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
    '....ohddooaassssssssaaoohdho....',
    '...oHhdhhoooaassssaaooohhdHho...',
    '...oHhddhoocccnrrncccoohddHho...',
    '...ohdHhoouuCccrrRccCuoohdHho...',
    '...ohddhoouuUccrrccUuuoohddho...',
    '...oHhdhoossuuuuuuuussoohdHho...',
    '...ohddhoossuuuuuuuussoohddho...',
    '...ohddhoouccccccccccuoohddho...',
    '....ohdhoooqQqQqQqQqQooohdho....',
    '....oHddooqQqQqQqQqQqQooddHo....',
    '....ooo.oqQBBBBBBBBBBQqo.ooo....',
    '......ooqQqQqQqQqQqQqQqQoo......',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '.......oqQqQqQqQqQqQqQqQo.......',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '........oQQQQQQQQQQQQQQo........',
    '..........oaaso..osaao..........',
    '..........okkko..okkko..........',
    '..........okkko..okkko..........',
    '..........okKko..okKko..........',
    '.........offffo..offffo.........',
    '.........oFFFFo..oFFFFo.........'
  ];

  // WALK: lively 3/4 walk facing right, pink hair flowing behind, skirt centered under hips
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
    '....ohdddssssssssssssssddhho....',
    '....ohdddssssssssssssssddhho....',
    '....ohdddssssssssssssssddhho....',
    '....ohddasssssssssssssaaddho....',
    '....ohddooaassssssssaaoohdo.....',
    '...oHhdhhoooaassssaaoohdHho.....',
    '...oHhddhooccnrrnccccohdho......',
    '...ohdHhoouuCrrrRccCuuhdo.......',
    '...ohddhoouuUrrccUuuuuuo........',
    '...oHhdhoauUurrccUuuussao.......',
    '...ohddhossuccccccccccoo........',
    '...ohdhoooqQqQqQqQqQqQo.........',
    '....ohdhooqQqQqQqQqQqQqo........',
    '....oHdo.oqQBBBBBBBBBBQqo.......',
    '.....oo..oqQqQqQqQqQqQqQo.......',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '.......oqQqQqQqQqQqQqQqQo.......',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '........oQQQQQQQQQQQQQQo........',
    '.........oaaso....oaaso.........',
    '........okkko......okkko........',
    '........okkko......okkko........',
    '.......okkko........okkko.......',
    '.......okKko........okKko.......',
    '......offffo........offffo......',
    '......oFFFFo........oFFFFo......'
  ];

  var WALK_1 = [
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhdhhhdhhdhhdhhhhhHo....',
    '....oHhhddhhddhhhhddhhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssddhho....',
    '....ohdddssssssssssssssddhho....',
    '....ohdddssssssssssssssddhho....',
    '....ohddasssssssssssssaaddho....',
    '....ohddooaassssssssaaoohdo.....',
    '...oHhdhhoooaassssaaoohdHho.....',
    '...oHhddhooccnrrnccccohdho......',
    '...ohdHhoouuCrrrRccCuuhdo.......',
    '...ohddhoouuUrrccUuuuuo.........',
    '...oHhdhoauUurrccUuuUUo.........',
    '...ohddhossuccccccccccUo........',
    '...ohdhoooqQqQqQqQqQqo..........',
    '....ohdhooqQqQqQqQqQqQqo........',
    '....oHdo.oqQBBBBBBBBBBqo........',
    '.....oo..oqQqQqQqQqQqQqo........',
    '........oBBBBBBBBBBBBBBo........',
    '........oqQqQqQqQqQqQqQo........',
    '........oBBBBBBBBBBBBBBo........',
    '.........oQQQQQQQQQQQQo.........',
    '...........oaasooaaso...........',
    '...........okkkoookko...........',
    '...........okkkoookko...........',
    '...........okkkoookko...........',
    '...........okKkoookKo...........',
    '..........offffooffffo..........',
    '..........oFFFFooFFFFo..........',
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
    '....ohdddssssssssssssssddhho....',
    '....ohdddssssssssssssssddhho....',
    '....ohdddssssssssssssssddhho....',
    '....ohddasssssssssssssaaddho....',
    '....ohddooaassssssssaaoohdo.....',
    '...oHhdhhoooaassssaaoohdHho.....',
    '...oHhddhooccnrrnccccohdho......',
    '...ohdHhoouuCrrrRccCuuhdo.......',
    '...ohddhoouuUrrccUuuuuuo........',
    '...oHhdhossuUrrccUuuuaao........',
    '...ohddhossuccccccccccoo........',
    '...ohdhoooqQqQqQqQqQqQo.........',
    '....ohdhooqQqQqQqQqQqQqo........',
    '....oHdo.oqQBBBBBBBBBBQqo.......',
    '.....oo..oqQqQqQqQqQqQqQo.......',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '.......oqQqQqQqQqQqQqQqQo.......',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '........oQQQQQQQQQQQQQQo........',
    '.........oaaso....oaaso.........',
    '........okkko......okkko........',
    '........okkko......okkko........',
    '.......okkko........okkko.......',
    '.......okKko........okKko.......',
    '......offffo........offffo......',
    '......oFFFFo........oFFFFo......'
  ];

  var WALK_3 = WALK_1;

  // TALK: enthusiastic talking hand wave
  var TALK_0 = IDLE_0;
  var TALK_1 = [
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
    '....ohddooaassssssssaaoohdho....',
    '...oHhdhhoooaassssaaooohhdHho...',
    '...oHhddhoocccnrrncccoohddHho...',
    '...ohdHhoouuCccrrRccCuoohdHho...',
    '...ohddhoouuUccrrccUsssohhdho...',
    '...oHhdhoossuuuuuuuasssohdHho...',
    '...ohddhooaauuuuuuuuuooohddho...',
    '...ohddhoouccccccccccuoohddho...',
    '....ohdhoooqQqQqQqQqQooohdho....',
    '....oHddooqQqQqQqQqQqQooddHo....',
    '.....oo.oqQBBBBBBBBBBQqo.oo.....',
    '......ooqQqQqQqQqQqQqQqQoo......',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '.......oqQqQqQqQqQqQqQqQo.......',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '........oQQQQQQQQQQQQQQo........',
    '..........oaaso..osaao..........',
    '..........okkko..okkko..........',
    '..........okkko..okkko..........',
    '..........okKko..okKko..........',
    '.........offffo..offffo.........',
    '.........oFFFFo..oFFFFo.........'
  ];

  // STREAM: Holding up glowing smartphone filming live (red REC dot blinks between frames)
  var STREAM_0 = [
    '................................',
    '...........oooooooooooo.........',
    '.........ooHHhhhhhhhhHHoo.......',
    '........oHHhhhHHhhHHhhhHHo......',
    '.......oHhhhhhhhhhhhhhhhhHo.....',
    '......oHhhhhhhdhhhhdhhhhhhHo....',
    '.....oHhhhhdhhhdhhdhhdhhhhhHo...',
    '.....oHhhddhhddhhhhddhhddhhHo...',
    '.....oHhdddssssssssssssdddhHo...',
    '.....oHhddssssssssssssssddhHo...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohddasssssssssssssaaddho...',
    '....ohddooaassssssssaaoohdo.PPPP',
    '...oHhdhhoooaassssaaoohdHho.PWSz',
    '...oHhddhooccnrrnccccohdho..PSSS',
    '...ohdHhoouuCrrrRccCuuhdo...PSSS',
    '...ohddhoouuUrrccUuuuuuuusssoPPP',
    '...oHhdhoouUurrccUuuuuuuuaao....',
    '...ohddhoouccccccccccooo........',
    '...ohdhoooqQqQqQqQqQo...........',
    '....ohdhooqQqQqQqQqQqo..........',
    '....oHdo.oqQBBBBBBBBBBQqo.......',
    '.....oo..oqQqQqQqQqQqQqQo.......',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '.......oqQqQqQqQqQqQqQqQo.......',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '........oQQQQQQQQQQQQQQo........',
    '.........oaaso....oaaso.........',
    '........okkko......okkko........',
    '........okkko......okkko........',
    '.......okkko........okkko.......',
    '.......okKko........okKko.......',
    '......offffo........offffo......',
    '......oFFFFo........oFFFFo......'
  ];

  var STREAM_1 = [
    '................................',
    '...........oooooooooooo.........',
    '.........ooHHhhhhhhhhHHoo.......',
    '........oHHhhhHHhhHHhhhHHo......',
    '.......oHhhhhhhhhhhhhhhhhHo.....',
    '......oHhhhhhhdhhhhdhhhhhhHo....',
    '.....oHhhhhdhhhdhhdhhdhhhhhHo...',
    '.....oHhhddhhddhhhhddhhddhhHo...',
    '.....oHhdddssssssssssssdddhHo...',
    '.....oHhddssssssssssssssddhHo...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohddasssssssssssssaaddho...',
    '....ohddooaassssssssaaoohdo.PPPP',
    '...oHhdhhoooaassssaaoohdHho.PWSS',
    '...oHhddhooccnrrnccccohdho..PSWS',
    '...ohdHhoouuCrrrRccCuuhdo...PSSS',
    '...ohddhoouuUrrccUuuuuuuusssoPPP',
    '...oHhdhoouUurrccUuuuuuuuaao....',
    '...ohddhoouccccccccccooo........',
    '...ohdhoooqQqQqQqQqQo...........',
    '....ohdhooqQqQqQqQqQqo..........',
    '....oHdo.oqQBBBBBBBBBBQqo.......',
    '.....oo..oqQqQqQqQqQqQqQo.......',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '.......oqQqQqQqQqQqQqQqQo.......',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '........oQQQQQQQQQQQQQQo........',
    '.........oaaso....oaaso.........',
    '........okkko......okkko........',
    '........okkko......okkko........',
    '.......okkko........okkko.......',
    '.......okKko........okKko.......',
    '......offffo........offffo......',
    '......oFFFFo........oFFFFo......'
  ];

  // SELFIE: Holding phone & waving / peace-sign pose
  var SELFIE_0 = [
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
    '....ohdddssssssssssssssdddho.sso',
    '....ohddasssssssssssssaaddho.sao',
    '....ohddooaassssssssaaoohdhossuo',
    '...oHhdhhoooaassssaaooohhdHhuuo.',
    '..PPPPddhoocccnrrncccoohddHhuo..',
    '..PWSzhhoouuCccrrRccCuoohdHho...',
    '..PSSSdhoouuUccrrccUuuoohddho...',
    '..PPPPsssoouuuuuuuuuuuoohdHho...',
    '...ohdhaoouuuuuuuuuuuuoohddho...',
    '...ohddhoouccccccccccuoohddho...',
    '....ohdhoooqQqQqQqQqQooohdho....',
    '....oHddooqQqQqQqQqQqQooddHo....',
    '.....oo.oqQBBBBBBBBBBQqo.oo.....',
    '......ooqQqQqQqQqQqQqQqQoo......',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '.......oqQqQqQqQqQqQqQqQo.......',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '........oQQQQQQQQQQQQQQo........',
    '..........oaaso..osaao..........',
    '..........okkko..okkko..........',
    '..........okkko..okkko..........',
    '..........okKko..okKko..........',
    '.........offffo..offffo.........',
    '.........oFFFFo..oFFFFo.........'
  ];

  var SELFIE_1 = [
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
    '....ohdddssssssssssssssdddho.sso',
    '....ohdddssssssssssssssdddho.sao',
    '....ohddasssssssssssssaaddhossuo',
    '....ohddooaassssssssaaoohdhhuuo.',
    '...oHhdhhoooaassssaaooohhdHhuo..',
    '..PPPPddhoocccnrrncccoohddHho...',
    '..PWSShhoouuCccrrRccCuoohdHho...',
    '..PSSWdhoouuUccrrccUuuoohddho...',
    '..PPPPsssoouuuuuuuuuuuoohdHho...',
    '...ohdhaoouuuuuuuuuuuuoohddho...',
    '...ohddhoouccccccccccuoohddho...',
    '....ohdhoooqQqQqQqQqQooohdho....',
    '....oHddooqQqQqQqQqQqQooddHo....',
    '.....oo.oqQBBBBBBBBBBQqo.oo.....',
    '......ooqQqQqQqQqQqQqQqQoo......',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '.......oqQqQqQqQqQqQqQqQo.......',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '........oQQQQQQQQQQQQQQo........',
    '..........oaaso..osaao..........',
    '..........okkko..okkko..........',
    '..........okkko..okkko..........',
    '..........okKko..okKko..........',
    '.........offffo..offffo.........',
    '.........oFFFFo..oFFFFo.........'
  ];

  // PANIC: Both hands thrown up beside her head when caught in Soyo-Sakiko crossfire
  var PANIC_0 = [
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
    '.uuoohddooaassssssssaaoohdhoouu.',
    '.uuoHhdhhoooaassssaaooohhdHhouu.',
    '.uuoHhddhoocccnrrncccoohddHhouu.',
    '..oohdHhoouuCccrrRccCuoohdHhooo.',
    '...ohddhoouuUccrrccUuuoohddho...',
    '...oHhdhoouUuuuuuuuuUuoohdHho...',
    '...ohddhoouUuuuuuuuuUuoohddho...',
    '...ohddhoouccccccccccuoohddho...',
    '....ohdhoooqQqQqQqQqQooohdho....',
    '....oHddooqQqQqQqQqQqQooddHo....',
    '.....oo.oqQBBBBBBBBBBQqo.oo.....',
    '......ooqQqQqQqQqQqQqQqQoo......',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '.......oqQqQqQqQqQqQqQqQo.......',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '........oQQQQQQQQQQQQQQo........',
    '..........oaaso..osaao..........',
    '..........okkko..okkko..........',
    '..........okkko..okkko..........',
    '..........okKko..okKko..........',
    '.........offffo..offffo.........',
    '.........oFFFFo..oFFFFo.........'
  ];

  var PANIC_1 = [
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
    '.ssoohdddssssssssssssssdddhooss.',
    '.saoohdddssssssssssssssdddhooao.',
    '.uuoohddasssssssssssssaaddhoouu.',
    '.uuoohddooaassssssssaaoohdhoouu.',
    '..ooHhdhhoooaassssaaooohhdHhooo.',
    '...oHhddhoocccnrrncccoohddHho...',
    '...ohdHhoouuCccrrRccCuoohdHho...',
    '...ohddhoouuUccrrccUuuoohddho...',
    '...oHhdhoouUuuuuuuuuUuoohdHho...',
    '...ohddhoouUuuuuuuuuUuoohddho...',
    '...ohddhoouccccccccccuoohddho...',
    '....ohdhoooqQqQqQqQqQooohdho....',
    '....oHddooqQqQqQqQqQqQooddHo....',
    '....ooo.oqQBBBBBBBBBBQqo.ooo....',
    '......ooqQqQqQqQqQqQqQqQoo......',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '.......oqQqQqQqQqQqQqQqQo.......',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '........oQQQQQQQQQQQQQQo........',
    '..........oaaso..osaao..........',
    '..........okkko..okkko..........',
    '..........okkko..okkko..........',
    '..........okKko..okKko..........',
    '.........offffo..offffo.........',
    '.........oFFFFo..oFFFFo.........'
  ];

  // 12x7 Expression Overlays (soft 'd' eyebrows separated from 'L' lashes)
  var EXPRESSIONS = {
    cheerful: [
      '............',
      '..dd....dd..',
      '.LLL....LLL.',
      '.wEe....eEw.',
      '.wee....eew.',
      'p..........p',
      '....mmmm....'
    ],
    wink: [
      '............',
      '..dd....dd..',
      '.LL......LLL',
      '.L.L....eEw.',
      '........eew.',
      'p..........p',
      '....mmmm....'
    ],
    smug: [
      '............',
      '..dd....dd..',
      '.LLL....LLL.',
      '.wEe....eEw.',
      '.wee....eew.',
      'p..........p',
      '....ppp.....'
    ],
    sweat: [
      '............',
      '...d....d...',
      '.LL......LL.',
      '.wEe....eEw.',
      '.wee....eew.',
      '.tT........p',
      '.....pp.....'
    ],
    panic: [
      '............',
      '..d......d..',
      '.www....www.',
      '.wEw....wEw.',
      '.www....www.',
      '............',
      '....mmmm....'
    ]
  };

  root.Characters.anon = {
    id: 'anon',
    name: '千早愛音',
    subtitle: 'Chihaya Anon · 羽丘女子學園 (高一A組)',
    imageColor: '#ff85a8', // Bright sakura-pink representative color
    tagBg: '#5e2940',
    width: 32,
    height: 36,
    defaultPalette: 'winter',
    paletteLabels: {
      winter: '羽丘冬季西裝 (灰外套＋綠格裙)',
      summer: '羽丘夏季制服 (米背心＋綠格裙)'
    },
    palettes: {
      winter: makePalette({
        'u': '#cfd7e6', // light cool-gray blazer
        'U': '#a2aec4', // blazer shadow
        'r': '#2e7d67', // emerald-green striped tie (1st year)
        'R': '#1d5445',
        'q': '#2d6654', // dark green plaid skirt
        'Q': '#1c4538',
        'B': '#6eb399', // plaid horizontal stripe
        'k': '#263633',
        'K': '#172120'
      }),
      summer: makePalette({
        'u': '#ece2cf', // cream-beige knit vest
        'U': '#cfc1a7',
        'r': '#3d9978', // fresh green tie
        'R': '#266951',
        'q': '#3e8068', // lighter green plaid skirt
        'Q': '#285948',
        'B': '#97d4bc',
        'k': '#263633',
        'K': '#172120'
      })
    },
    animations: {
      idle: {
        label: '自信站姿',
        fps: 2,
        frames: [
          { grid: IDLE_0, headOffset: { x: 10, y: 8 } },
          { grid: IDLE_1, headOffset: { x: 10, y: 8 } }
        ]
      },
      walk: {
        label: '蹦跳路過',
        fps: 6,
        frames: [
          { grid: WALK_0, headOffset: { x: 10, y: 8 } },
          { grid: WALK_1, headOffset: { x: 10, y: 7 } },
          { grid: WALK_2, headOffset: { x: 10, y: 8 } },
          { grid: WALK_3, headOffset: { x: 10, y: 7 } }
        ]
      },
      talk: {
        label: '熱情搭話',
        fps: 4,
        frames: [
          { grid: TALK_0, headOffset: { x: 10, y: 8 } },
          { grid: TALK_1, headOffset: { x: 10, y: 8 } }
        ]
      },
      stream: {
        label: '舉手機開直播',
        fps: 4,
        frames: [
          { grid: STREAM_0, headOffset: { x: 11, y: 8 } },
          { grid: STREAM_1, headOffset: { x: 11, y: 8 } }
        ]
      },
      selfie: {
        label: '比耶自拍',
        fps: 4,
        frames: [
          { grid: SELFIE_0, headOffset: { x: 10, y: 8 } },
          { grid: SELFIE_1, headOffset: { x: 10, y: 8 } }
        ]
      },
      panic: {
        label: '慌張狀況外',
        fps: 6,
        frames: [
          { grid: PANIC_0, headOffset: { x: 10, y: 8 } },
          { grid: PANIC_1, headOffset: { x: 10, y: 8 } }
        ]
      }
    },
    expressions: EXPRESSIONS,
    expressionLabels: {
      cheerful: '開朗自信',
      wink: '比耶眨眼',
      smug: '得意洋洋',
      sweat: '尷尬冷汗',
      panic: '驚恐狀況外'
    },
    sampleLines: {
      idle: '「哈囉！我是羽丘的千早愛音～大家晚上好！」',
      walk: '「咦？爽世同學跟小祥同學怎麼在公園聚集……去湊個熱鬧好了！」',
      talk: '「等一下等一下，氣氛這麼僵硬不太好吧？我們 MyGO 才剛起步耶！」',
      stream: '「大家好～今天帶大家直擊現場！『ANON TOKYO 特別企劃：團員深度溝通』！」',
      selfie: '「耶～記得按讚訂閱加開啟小鈴鐺喔☆」',
      panic: '「咦咦咦？！為什麼爽世突然跪下去了？！我該關直播嗎？！」'
    }
  };
})(window);
