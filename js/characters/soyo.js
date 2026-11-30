(function (global) {
  'use strict';

  var root = global.Asukayama = global.Asukayama || {};
  root.Characters = root.Characters || {};

  // Soft sel-out palette derived from Official Standing Art (Image 1) + Chibi Pixel Art (Image 2)
  // Hair: Dusty rose-taupe / milk-tea brown with soft mauve-brown outline (no harsh black)
  // Eyes: Droopy periwinkle/sky blue eyes with warm brown lashes
  var COMMON_PALETTE = {
    'o': '#7a534b', // soft mauve-brown hair/skin outline
    'd': '#a87b6c', // hair shadow
    'h': '#cca08e', // dusty milk-tea hair base
    'H': '#e8cabd', // soft hair highlight
    's': '#fff1e8', // pale porcelain skin
    'a': '#edd0c4', // soft peach skin shadow
    'p': '#f5a8b2', // cheek blush / soft lip
    'm': '#d16b78', // open mouth
    'g': '#aeb5cf', // forehead gloom shadow
    'G': '#6c7596', // deep upper-face gloom
    'L': '#6b4d4a', // warm-brown eyelash / eyebrow
    'E': '#3b6399', // periwinkle iris shadow
    'e': '#72a8e3', // sky blue iris
    'w': '#ffffff', // eye catchlight / sclera
    't': '#9be0ff', // tear highlight
    'T': '#4ba3e8', // tear drop
    'y': '#dec276', // Tsukinomori gold chest crest
    'f': '#7d523d', // brown loafer
    'F': '#4d3023'  // loafer sole / dark shade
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
  // IDLE_0: Signature Image 1 pose — right hand over chest/neckerchief, wavy hair flaring out
  var IDLE_0 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhddddhhhhhhHo......',
    '.....oHhhhhhhddssddhhhhhhHo.....',
    '....oHhhhhhdddssssdddhhhhhHo....',
    '....oHhhhdddssssssssdddhhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohddasssssssssssssaaddho....',
    '....ohddooaassssssssaaoohdho....',
    '....ohddhoooaassssaaooohddho....',
    '...ohdHhoocccnrrrncccoohHdho....',
    '...ohdhhhouccCrrrrCccuohhhdho...',
    '..ohdHhhhossssrryrCuuuohhhHdho..',
    '..ohdhhdhossssarryuuuuohdhhdho..',
    '..ohdhhhoouuuurrrruuuuoohhhdho..',
    '.oHhdhhhoobbbbbbbbbbbboohhhdhHo.',
    '.ohdhhhoouUuuUuuuuUuuUuoohhhdho.',
    '.ohddhoouUuuUuuUuuUuuUuUuoohddo.',
    '..ohdhoouUuuUuuUuuUuuUuUuoohdo..',
    '...oooouUuuUuuUuuUuuUuuUuuooo...',
    '.....oBBBBBBBBBBBBBBBBBBBBo.....',
    '.....oUuUuUuUuUuUuUuUuUuUuo.....',
    '.....oBBBBBBBBBBBBBBBBBBBBo.....',
    '......oDDDDDDDDDDDDDDDDDDo......',
    '..........oaaso..osaao..........',
    '..........ossso..ossso..........',
    '..........okkko..okkko..........',
    '..........okKko..okKko..........',
    '.........offffo..offffo.........',
    '.........oFFFFo..oFFFFo.........'
  ];

  // IDLE_1: Gentle breathing & subtle hair-tip sway
  var IDLE_1 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhddddhhhhhhHo......',
    '.....oHhhhhhhddssddhhhhhhHo.....',
    '....oHhhhhhdddssssdddhhhhhHo....',
    '....oHhhhdddssssssssdddhhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohddasssssssssssssaaddho....',
    '....ohddooaassssssssaaoohdho....',
    '....ohddhoooaassssaaooohddho....',
    '...ohdHhoocccnrrrncccoohHdho....',
    '...ohdhhhouccCrrrrCccuohhhdho...',
    '..ohdHhhhossssrryrCuuuohhhHdho..',
    '..ohdhhdhossssarryuuuuohdhhdho..',
    '..ohdhhhoouuuurrrruuuuoohhhdho..',
    '.oHhdhhhoobbbbbbbbbbbboohhhdhHo.',
    '.ohdhhhoouUuuUuuuuUuuUuoohhhdho.',
    '.ohddhoouUuuUuuUuuUuuUuUuoohddo.',
    '.oohdhoouUuuUuuUuuUuuUuUuoohdoo.',
    '..ooooouUuuUuuUuuUuuUuuUuuoooo..',
    '.....oBBBBBBBBBBBBBBBBBBBBo.....',
    '.....oUuUuUuUuUuUuUuUuUuUuo.....',
    '.....oBBBBBBBBBBBBBBBBBBBBo.....',
    '......oDDDDDDDDDDDDDDDDDDo......',
    '..........oaaso..osaao..........',
    '..........ossso..ossso..........',
    '..........okkko..okkko..........',
    '..........okKko..okKko..........',
    '.........offffo..offffo.........',
    '.........oFFFFo..oFFFFo.........'
  ];

  // WALK cycle (3/4 facing right; flipX flips cleanly left)
  var WALK_0 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhddddhhhhhhHo......',
    '.....oHhhhhhhddssddhhhhhhHo.....',
    '....oHhhhhhdddssssdddhhhhhHo....',
    '....oHhhhdddssssssssdddhhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssddhho....',
    '....ohdddssssssssssssssddhho....',
    '....ohdddssssssssssssssddhho....',
    '....ohddasssssssssssssaaddho....',
    '....ohddooaassssssssaaoohdo.....',
    '....ohddhoooaassssaaooohdo......',
    '...ohdHhooccnrrnccccoohdo.......',
    '...ohdhhhouucrrrrCccuuuo........',
    '..ohdHhhhoouurrrryuuuuuo........',
    '..ohdhhdhoauurrrruuuussa........',
    '..ohdhhhoossuubbbbbbuooo........',
    '.oHhdhhhoouUuuUuuUuuUuo.........',
    '.ohdhhhoouUuuUuuUuuUuuUo........',
    '.ohddho.ouUuuUuuUuuUuuUoo.......',
    '..ohdo..oUuuUuuUuuUuuUuuo.......',
    '...oo..oBBBBBBBBBBBBBBBBo.......',
    '.......oUuUuUuUuUuUuUuUuo.......',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '........oDDDDDDDDDDDDDDo........',
    '.........oaaso....oaaso.........',
    '........ossso......ossso........',
    '........ossso......ossso........',
    '.......okkko........okkko.......',
    '.......okKko........okKko.......',
    '......offffo........offffo......',
    '......oFFFFo........oFFFFo......'
  ];

  var WALK_1 = [
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhddddhhhhhhHo......',
    '.....oHhhhhhhddssddhhhhhhHo.....',
    '....oHhhhhhdddssssdddhhhhhHo....',
    '....oHhhhdddssssssssdddhhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssddhho....',
    '....ohdddssssssssssssssddhho....',
    '....ohdddssssssssssssssddhho....',
    '....ohddasssssssssssssaaddho....',
    '....ohddooaassssssssaaoohdo.....',
    '....ohddhoooaassssaaooohdo......',
    '...ohdHhooccnrrnccccoohdo.......',
    '...ohdhhhouucrrrrCccuuo.........',
    '..ohdHhhhoouurrrryuuuuo.........',
    '..ohdhhdhoauurrrruuuuUo.........',
    '..ohdhhhoossuubbbbbbbUo.........',
    '.oHhdhhhoouUuuUuuUuuUo..........',
    '.ohdhhhoouUuuUuuUuuUuuo.........',
    '.ohddho.ouUuuUuuUuuUuuUo........',
    '..ohdo..oUuuUuuUuuUuuUuo........',
    '...oo...oBBBBBBBBBBBBBBo........',
    '........oUuUuUuUuUuUuUuo........',
    '........oBBBBBBBBBBBBBBo........',
    '.........oDDDDDDDDDDDDo.........',
    '...........oaasooaaso...........',
    '...........osssoossso...........',
    '...........osssoossso...........',
    '...........okkkookkko...........',
    '...........okKkookKko...........',
    '..........offffooffffo..........',
    '..........oFFFFooFFFFo..........',
    '................................'
  ];

  var WALK_2 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhddddhhhhhhHo......',
    '.....oHhhhhhhddssddhhhhhhHo.....',
    '....oHhhhhhdddssssdddhhhhhHo....',
    '....oHhhhdddssssssssdddhhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssddhho....',
    '....ohdddssssssssssssssddhho....',
    '....ohdddssssssssssssssddhho....',
    '....ohddasssssssssssssaaddho....',
    '....ohddooaassssssssaaoohdo.....',
    '....ohddhoooaassssaaooohdo......',
    '...ohdHhooccnrrnccccoohdo.......',
    '...ohdhhhouucrrrrCccuuuo........',
    '..ohdHhhhoouurrrryuuuuuo........',
    '..ohdhhdhossuurrrruuuaao........',
    '..ohdhhhoossuubbbbbbuooo........',
    '.oHhdhhhoouUuuUuuUuuUuo.........',
    '.ohdhhhoouUuuUuuUuuUuuUo........',
    '.ohddho.ouUuuUuuUuuUuuUoo.......',
    '..ohdo..oUuuUuuUuuUuuUuuo.......',
    '...oo..oBBBBBBBBBBBBBBBBo.......',
    '.......oUuUuUuUuUuUuUuUuo.......',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '........oDDDDDDDDDDDDDDo........',
    '.........oaaso....oaaso.........',
    '........ossso......ossso........',
    '........ossso......ossso........',
    '.......okkko........okkko.......',
    '.......okKko........okKko.......',
    '......offffo........offffo......',
    '......oFFFFo........oFFFFo......'
  ];

  var WALK_3 = WALK_1;

  // TALK: gentle persuasive hand gesture
  var TALK_0 = IDLE_0;
  var TALK_1 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhddddhhhhhhHo......',
    '.....oHhhhhhhddssddhhhhhhHo.....',
    '....oHhhhhhdddssssdddhhhhhHo....',
    '....oHhhhdddssssssssdddhhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohddasssssssssssssaaddho....',
    '....ohddooaassssssssaaoohdho....',
    '....ohddhoooaassssaaooohddho....',
    '...ohdHhoocccnrrrncccoohHdho....',
    '...ohdhhhouccCrrrrCccuohhhdho...',
    '..ohdHhhhouuCrrrryCusssohhHdho..',
    '..ohdhhdhouuurrrryuasssohdhhdho.',
    '..ohdhhhoouuuurrrruuuuoohhhdho..',
    '.oHhdhhhoobbbbbbbbbbbboohhhdhHo.',
    '.ohdhhhoouUuuUuuuuUuuUuoohhhdho.',
    '.ohddhoouUuuUuuUuuUuuUuUuoohddo.',
    '..ohdhoouUuuUuuUuuUuuUuUuoohdo..',
    '...oooouUuuUuuUuuUuuUuuUuuooo...',
    '.....oBBBBBBBBBBBBBBBBBBBBo.....',
    '.....oUuUuUuUuUuUuUuUuUuUuo.....',
    '.....oBBBBBBBBBBBBBBBBBBBBo.....',
    '......oDDDDDDDDDDDDDDDDDDo......',
    '..........oaaso..osaao..........',
    '..........ossso..ossso..........',
    '..........okkko..okkko..........',
    '..........okKko..okKko..........',
    '.........offffo..offffo.........',
    '.........oFFFFo..oFFFFo.........'
  ];

  // PLEAD: leaning forward right, both arms outstretched reaching for Sakiko, lower body trailing behind left
  var PLEAD_0 = [
    '................................',
    '...........oooooooooooo.........',
    '.........ooHHhhhhhhhhHHoo.......',
    '........oHHhhhHHhhHHhhhHHo......',
    '.......oHhhhhhhddddhhhhhhHo.....',
    '......oHhhhhhhddssddhhhhhhHo....',
    '.....oHhhhhhdddssssdddhhhhhHo...',
    '.....oHhhhdddssssssssdddhhhHo...',
    '.....oHhdddssssssssssssdddhHo...',
    '.....oHhddssssssssssssssddhHo...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohddasssssssssssssaaddho...',
    '.....ohddooaassssssssaaoohdo....',
    '....ohddhoooaassssaaooohdo......',
    '...ohdHhoocccnrrnccccoohdo......',
    '..ohdhhhoouucrrrrCccuuuuuoooooo.',
    '.ohdHhhhoouuurrrryuuuuuussssssso',
    '.ohdhhdhoouuurrrruuuuuuuaooooooo',
    '.ohdhhhoouubbbbbbbbbuooo........',
    '.oHhdhhoouUuuUuuUuuUuuo.........',
    '.ohdhhhoouUuuUuuUuuUuuUo........',
    '..ohdhoouUuuUuuUuuUuuUuUo.......',
    '..ohdo.oUuuUuuUuuUuuUuuUo.......',
    '...oo.oBBBBBBBBBBBBBBBBBo.......',
    '......oUuUuUuUuUuUuUuUuUo.......',
    '......oBBBBBBBBBBBBBBBBBo.......',
    '.......oDDDDDDDDDDDDDDDo........',
    '........oaaso....oaaso..........',
    '.......ossso......ossso.........',
    '.......ossso......ossso.........',
    '......okkko........okkko........',
    '......okKko........okKko........',
    '.....offffo........offffo.......',
    '.....oFFFFo........oFFFFo.......'
  ];

  var PLEAD_1 = [
    '................................',
    '...........oooooooooooo.........',
    '.........ooHHhhhhhhhhHHoo.......',
    '........oHHhhhHHhhHHhhhHHo......',
    '.......oHhhhhhhddddhhhhhhHo.....',
    '......oHhhhhhhddssddhhhhhhHo....',
    '.....oHhhhhhdddssssdddhhhhhHo...',
    '.....oHhhhdddssssssssdddhhhHo...',
    '.....oHhdddssssssssssssdddhHo...',
    '.....oHhddssssssssssssssddhHo...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohddasssssssssssssaaddho...',
    '.....ohddooaassssssssaaoohdo....',
    '....ohddhoooaassssaaooohdo......',
    '...ohdHhoocccnrrnccccoohdo......',
    '..ohdhhhoouucrrrrCccuuuuoooo....',
    '.ohdHhhhoouuurrrryuuuuuusssssso.',
    '.ohdhhdhoouuurrrruuuuuuuaoooooo.',
    '.ohdhhhoouubbbbbbbbbuooo........',
    '.oHhdhhoouUuuUuuUuuUuuo.........',
    '.ohdhhhoouUuuUuuUuuUuuUo........',
    '..ohdhoouUuuUuuUuuUuuUuUo.......',
    '..ohdo.oUuuUuuUuuUuuUuuUo.......',
    '...oo.oBBBBBBBBBBBBBBBBBo.......',
    '......oUuUuUuUuUuUuUuUuUo.......',
    '......oBBBBBBBBBBBBBBBBBo.......',
    '.......oDDDDDDDDDDDDDDDo........',
    '........oaaso....oaaso..........',
    '.......ossso......ossso.........',
    '.......ossso......ossso.........',
    '......okkko........okkko........',
    '......okKko........okKko........',
    '.....offffo........offffo.......',
    '.....oFFFFo........oFFFFo.......'
  ];

  // KNEEL: Iconic Asukayama Park kneeling pose!
  // Anchored to row 35, head lower (rows 9..23), hands reaching upward desperately, wavy hair draping down
  var KNEEL_0 = [
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '...........oooooooooooo.........',
    '.........ooHHhhhhhhhhHHoo.......',
    '........oHHhhhHHhhHHhhhHHo......',
    '.......oHhhhhhhddddhhhhhhHo.....',
    '......oHhhhhhhddssddhhhhhhHo....',
    '.....oHhhhhhdddssssdddhhhhhHo...',
    '.....oHhhhdddssssssssdddhhhHo...',
    '.....oHhdddssssssssssssdddhHo...',
    '.....oHhddssssssssssssssddhHo...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohddasssssssssssssaaddho...',
    '....ohdddooaassssssssaaoohdo....',
    '...ohdHhhoooaassssaaooohdo......',
    '..ohdhhdhooccnrrnccccoohdo......',
    '..ohdhhhoouucrrrrCccuuuuoooo....',
    '.ohdHhhhoouuurrrryuuuuuussssssso',
    '.ohdhhdhoouuurrrruuuuuuuaooooooo',
    '.ohdhhhooouubbbbbbbbbbuooo......',
    '.ohddhhoouUuuUuuUuuUuuUuuoo.....',
    '.ohdhoooBBBBBBBBBBBBBBBBBBBo....',
    '..ooooouUuUuUuUuUuUuUuUuUuUo....',
    '...ooBBBBBBBBBBBBBBBBBBBBBBBo...',
    '...offffoookkkkkkkkkkssssssso...',
    '...oFFFFoookkkkkkkkKKssssssso...',
    '....oooo.oooooooooooooooooooo...'
  ];

  var KNEEL_1 = [
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '...........oooooooooooo.........',
    '.........ooHHhhhhhhhhHHoo.......',
    '........oHHhhhHHhhHHhhhHHo......',
    '.......oHhhhhhhddddhhhhhhHo.....',
    '......oHhhhhhhddssddhhhhhhHo....',
    '.....oHhhhhhdddssssdddhhhhhHo...',
    '.....oHhhhdddssssssssdddhhhHo...',
    '.....oHhdddssssssssssssdddhHo...',
    '.....oHhddssssssssssssssddhHo...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohddasssssssssssssaaddho...',
    '....ohdddooaassssssssaaoohdo....',
    '...ohdHhhoooaassssaaooohdo......',
    '..ohdhhdhooccnrrnccccoohdo......',
    '..ohdhhhoouucrrrrCccuuuuooooo...',
    '.ohdHhhhoouuurrrryuuuuuusssssso.',
    '.ohdhhdhoouuurrrruuuuuuuaoooooo.',
    '.ohdhhhooouubbbbbbbbbbuooo......',
    '.ohddhhoouUuuUuuUuuUuuUuuoo.....',
    '.ohdhoooBBBBBBBBBBBBBBBBBBBo....',
    '...ooBBBBBBBBBBBBBBBBBBBBBBBo...',
    '...offffoookkkkkkkkkkssssssso...',
    '...oFFFFoookkkkkkkkKKssssssso...',
    '....oooo.oooooooooooooooooooo...'
  ];

  // BREAKDOWN: Kneeling hunched even lower, hands raised near face, shoulders trembling
  var BREAKDOWN_0 = [
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '...........oooooooooooo.........',
    '.........ooHHhhhhhhhhHHoo.......',
    '........oHHhhhHHhhHHhhhHHo......',
    '.......oHhhhhhhddddhhhhhhHo.....',
    '......oHhhhhhhddssddhhhhhhHo....',
    '.....oHhhhhhdddssssdddhhhhhHo...',
    '.....oHhhhdddssssssssdddhhhHo...',
    '.....oHhdddssssssssssssdddhHo...',
    '.....oHhddssssssssssssssddhHo...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohddasssssssssssssaaddho...',
    '....ohdddooaassssssssaaoohdo....',
    '...ohdHhhoooaassssaaaoohdo......',
    '..ohdhhdhooccnrrncccssssso......',
    '.ohdHhhhoouucrrrrCccssssao......',
    '.ohdhhdhoouuurrrryuuuuoooo......',
    '.ohdhhhooouubbbbbbbbbbo.........',
    '.ohddhhoouUuuUuuUuuUuuUoo.......',
    '.ohdhoooBBBBBBBBBBBBBBBBBBo.....',
    '...ooBBBBBBBBBBBBBBBBBBBBBBBo...',
    '...offffoookkkkkkkkkkssssssso...',
    '...oFFFFoookkkkkkkkKKssssssso...',
    '....oooo.oooooooooooooooooooo...'
  ];

  var BREAKDOWN_1 = [
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
    '...........oooooooooooo.........',
    '.........ooHHhhhhhhhhHHoo.......',
    '........oHHhhhHHhhHHhhhHHo......',
    '.......oHhhhhhhddddhhhhhhHo.....',
    '......oHhhhhhhddssddhhhhhhHo....',
    '.....oHhhhhhdddssssdddhhhhhHo...',
    '.....oHhhhdddssssssssdddhhhHo...',
    '.....oHhdddssssssssssssdddhHo...',
    '.....oHhddssssssssssssssddhHo...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohddasssssssssssssaaddho...',
    '....ohdddooaassssssssaaoohdo....',
    '...ohdHhhoooaassssaaaoohdo......',
    '..ohdhhdhooccnrrncccsssso.......',
    '.ohdHhhhoouucrrrrCccsssao.......',
    '.ohdhhdhoouuurrrryuuuuooo.......',
    '.ohdhhhooouubbbbbbbbbbo.........',
    '.ohddhhoouUuuUuuUuuUuuUoo.......',
    '...ooBBBBBBBBBBBBBBBBBBBBBBBo...',
    '...offffoookkkkkkkkkkssssssso...',
    '...oFFFFoookkkkkkkkKKssssssso...',
    '....oooo.oooooooooooooooooooo...'
  ];

  // 12x7 Expression Overlays (placed at frame.headOffset so every pixel lands on inner face skin!)
  var EXPRESSIONS = {
    gentle: [
      '............',
      '..LL....LL..',
      '.LLL....LLL.',
      '.wEe....eEw.',
      '.wee....eew.',
      'p..........p',
      '.....pp.....'
    ],
    anxious: [
      '............',
      '...L....L...',
      '.LL......LL.',
      '.wEe....eEw.',
      '.wee....eew.',
      'p..........p',
      '.....aa.....'
    ],
    shock: [
      '............',
      '.LL......LL.',
      '.www....www.',
      '.wEw....wEw.',
      '.www....www.',
      '............',
      '.....mm.....'
    ],
    desperate: [
      '............',
      '...L....L...',
      '.LL......LL.',
      '.wEe....eEw.',
      '.tTe....eTt.',
      '.TT......TT.',
      '....mmmm....'
    ],
    hollow: [
      '..GGGGGGGG..',
      'gggggggggggg',
      '.GG......GG.',
      '.GEG....GEG.',
      '.ggg....ggg.',
      '............',
      '.....aa.....'
    ]
  };

  root.Characters.soyo = {
    id: 'soyo',
    name: '長崎爽世',
    subtitle: 'Nagasaki Soyo · 月之森女子學園',
    imageColor: '#f5d873', // Golden-yellow image color from Image 2
    tagBg: '#334d5e',
    width: 32,
    height: 36,
    defaultPalette: 'winter',
    paletteLabels: {
      winter: '冬季藏青水手服 (官方立繪)',
      summer: '夏季白色連衣裙'
    },
    palettes: {
      winter: makePalette({
        'u': '#334d5e', // muted petrol/teal-navy sailor top & skirt (Image 1)
        'U': '#233745', // sailor fold shadow
        'D': '#192733', // deep skirt bottom edge
        'c': '#f7f9fc', // crisp white sailor collar
        'C': '#d8e0ed', // collar shade
        'n': '#2b4252', // navy collar stripe
        'r': '#a3a8bf', // gray-lavender neckerchief
        'R': '#7a809c', // neckerchief shade
        'b': '#233745', // waist shadow
        'B': '#f2f5fa', // twin white skirt hem stripes
        'k': '#2f3242', // dark charcoal knee-high socks
        'K': '#1f212e'
      }),
      summer: makePalette({
        'u': '#f6f8fc', // white sailor one-piece
        'U': '#d5ddeb', // white shade
        'D': '#8e9bb5', // skirt edge shadow
        'c': '#f6f8fc', // white collar
        'C': '#d5ddeb',
        'n': '#2b4252', // navy collar line
        'r': '#2b2e3d', // black cord ribbon
        'R': '#191b26',
        'b': '#a8b2c4', // light gray waist belt
        'B': '#e3e8f2', // subtle hem fold
        'k': '#f0f3fa', // white socks
        'K': '#cad3e6'
      })
    },
    animations: {
      idle: {
        label: '待機',
        fps: 2,
        frames: [
          { grid: IDLE_0, headOffset: { x: 10, y: 8 } },
          { grid: IDLE_1, headOffset: { x: 10, y: 8 } }
        ]
      },
      walk: {
        label: '走路',
        fps: 6,
        frames: [
          { grid: WALK_0, headOffset: { x: 10, y: 8 } },
          { grid: WALK_1, headOffset: { x: 10, y: 7 } },
          { grid: WALK_2, headOffset: { x: 10, y: 8 } },
          { grid: WALK_3, headOffset: { x: 10, y: 7 } }
        ]
      },
      talk: {
        label: '說話',
        fps: 4,
        frames: [
          { grid: TALK_0, headOffset: { x: 10, y: 8 } },
          { grid: TALK_1, headOffset: { x: 10, y: 8 } }
        ]
      },
      plead: {
        label: '伸手挽留',
        fps: 5,
        frames: [
          { grid: PLEAD_0, headOffset: { x: 11, y: 8 } },
          { grid: PLEAD_1, headOffset: { x: 11, y: 8 } }
        ]
      },
      kneel: {
        label: '飛鳥山下跪',
        fps: 5,
        frames: [
          { grid: KNEEL_0, headOffset: { x: 11, y: 16 } },
          { grid: KNEEL_1, headOffset: { x: 11, y: 17 } }
        ]
      },
      breakdown: {
        label: '崩潰痛哭',
        fps: 5,
        frames: [
          { grid: BREAKDOWN_0, headOffset: { x: 11, y: 18 } },
          { grid: BREAKDOWN_1, headOffset: { x: 11, y: 19 } }
        ]
      }
    },
    expressions: EXPRESSIONS,
    expressionLabels: {
      gentle: '溫柔假面',
      anxious: '焦急',
      shock: '瞳孔地震',
      desperate: '崩潰哭泣',
      hollow: '失魂落魄'
    },
    sampleLines: {
      idle: '「小祥……妳願意出來見我，真是太好了。」',
      walk: '「一定要趕上……不能就這樣讓 CRYCHIC 結束。」',
      talk: '「演奏《春日影》並不是我的本意，小燈和小希其實也都很想大家……」',
      plead: '「等一下！先別走，小祥！」',
      kneel: '「要怎麼才能回來？只要是我能做的，我什麼都願意做！」',
      breakdown: '「……為什麼……明明只要回到過去就好了……」'
    }
  };
})(window);
