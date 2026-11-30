(function (global) {
  'use strict';

  var root = global.Asukayama = global.Asukayama || {};
  root.Characters = root.Characters || {};

  // Soft sel-out palette for Togawa Sakiko
  // Hair: Icy periwinkle-blue with curled twin princess ringlets & full straight-across bangs
  // Eyes: Proud golden-amber eyes with cool slate lashes
  var COMMON_PALETTE = {
    'o': '#3b5382', // soft slate-blue outline (sel-out)
    'd': '#6185bd', // hair shadow
    'h': '#92b6e6', // icy periwinkle hair base
    'H': '#dce9fc', // bright hair highlight
    's': '#fff2eb', // porcelain skin
    'a': '#ebd0c7', // soft skin shadow
    'p': '#f2a5b0', // subtle blush / lip
    'm': '#c96573', // stern/open mouth
    'L': '#3a496e', // cool dark slate lashes / brows
    'E': '#b57822', // deep amber eye shade
    'e': '#f5c754', // golden-amber iris
    'w': '#ffffff', // eye catchlight / sclera
    't': '#9be0ff', // tear highlight
    'T': '#4ba3e8', // tear drop
    'c': '#f7f9fc', // crisp white collar / lapel / piping
    'C': '#dce3f0', // white collar shadow
    'n': '#2d4059', // dark lapel accent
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
  // IDLE_0: Composed aristocratic stance, arms folded, full straight bangs, twin curled ringlets
  var IDLE_0 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhdhhhdhhdhhhdhhhhHo....',
    '....oHhhddhddhddddhddhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '...oHhdddssssssssssssssdddHho...',
    '...oHhdddssssssssssssssdddHho...',
    '...ohdddassssssssssssssadddho...',
    '...ohdddooaassssssssaaoohddho...',
    '..oHhdhhoooaaassssaaaooohhdHho..',
    '..oHhddhooucccnrrncccuoohddHho..',
    '..ohdHhhoouuCccrrRccCuuoohhhdho.',
    '..ohdhhhoouuUccrrccUuuooohhhdho.',
    '..oHhdhhoouUassssaaUuuoohhdHho..',
    '..ohdhhhoouUuuuuuuuUuuoohhhdho..',
    '..ohdddhoouccccccccccuoohdddho..',
    '...oHhdhoooqQqQqQqQqQooohdHho...',
    '..oHhdhooqQqQqQqQqQqQqQoohdHho..',
    '..ohddhooqQBBBBBBBBBBQqoohddho..',
    '...ohdhooqQqQqQqQqQqQqQoohdho...',
    '....ooo.oqQqQqQqQqQqQqQo.ooo....',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '.......oqQqQqQqQqQqQqQqQo.......',
    '........oQQQQQQQQQQQQQQo........',
    '..........oaaso..osaao..........',
    '..........okkko..okkko..........',
    '..........okkko..okkko..........',
    '..........okKko..okKko..........',
    '.........offffo..offffo.........',
    '.........oFFFFo..oFFFFo.........'
  ];

  // Wait: verify IDLE_0 row 17 & 18 length!
  // '..ohdHhhoouuCccrrRccCuuoohhhdho.' = 2+7+14+7+2? Wait:
  // '..' (2) + 'ohdHhho' (7) + 'ouuCccrrRccCuuo' (15!) + 'ohhhdho' (7) + '.' (1) = 32!
  // Let's keep them symmetrically 2 + 7 + 14 + 7 + 2 = 32!
  IDLE_0[17] = '..ohdHhhoouuCccrRccCuuoohhhdho..'; // 2+7+13+8+2? Count: 2 + 7 + 14(ouuCccrrRccCuo) + 7(ohhhdho) + 2 = 32!
  IDLE_0[17] = '..ohdHhhoouuCccrrRccCuoohhhdho..';
  IDLE_0[18] = '..ohdhhhoouuUccrrccUuuoohhhdho..';

  var IDLE_1 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhdhhhdhhdhhhdhhhhHo....',
    '....oHhhddhddhddddhddhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '...oHhdddssssssssssssssdddHho...',
    '...oHhdddssssssssssssssdddHho...',
    '...ohdddassssssssssssssadddho...',
    '...ohdddooaassssssssaaoohddho...',
    '..oHhdhhoooaaassssaaaooohhdHho..',
    '..oHhddhooucccnrrncccuoohddHho..',
    '..ohdHhhoouuCccrrRccCuoohhhdho..',
    '..ohdhhhoouuUccrrccUuuoohhhdho..',
    '..oHhdhhoouUassssaaUuuoohhdHho..',
    '..ohdhhhoouUuuuuuuuUuuoohhhdho..',
    '..ohdddhoouccccccccccuoohdddho..',
    '...oHhdhoooqQqQqQqQqQooohdHho...',
    '..oHhdhooqQqQqQqQqQqQqQoohdHho..',
    '.oohddhooqQBBBBBBBBBBQqoohddhoo.',
    '..oohdhooqQqQqQqQqQqQqQoohdhoo..',
    '...oooo.oqQqQqQqQqQqQqQo.oooo...',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '.......oqQqQqQqQqQqQqQqQo.......',
    '........oQQQQQQQQQQQQQQo........',
    '..........oaaso..osaao..........',
    '..........okkko..okkko..........',
    '..........okkko..okkko..........',
    '..........okKko..okKko..........',
    '.........offffo..offffo.........',
    '.........oFFFFo..oFFFFo.........'
  ];

  // WALK: crisp stride facing right, skirt centered cleanly under hips
  var WALK_0 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhdhhhdhhdhhhdhhhhHo....',
    '....oHhhddhddhddddhddhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssddhho....',
    '...oHhdddssssssssssssssdddHho...',
    '...oHhdddssssssssssssssdddHho...',
    '...ohdddassssssssssssssadddho...',
    '...ohdddooaassssssssaaoohddo....',
    '..oHhdhhoooaaassssaaaooohdo.....',
    '..oHhddhooccnrrnccccoohdo.......',
    '..ohdHhhoouuCrrrRccCuuuo........',
    '..ohdhhhoouuUrrccUuuuuuo........',
    '..oHhdhhoauUurrccUuuussa........',
    '..ohdhhhossuccccccccccoo........',
    '.oHhdhhhooqQqQqQqQqQqQo.........',
    '.ohddhhooqQqQqQqQqQqQqQo........',
    '..ohdho.oqQBBBBBBBBBBQqo........',
    '...oho..oqQqQqQqQqQqQqQo........',
    '...oo..oBBBBBBBBBBBBBBBBo.......',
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
    '....oHhhhhdhhhdhhdhhhdhhhhHo....',
    '....oHhhddhddhddddhddhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssddhho....',
    '...oHhdddssssssssssssssdddHho...',
    '...oHhdddssssssssssssssdddHho...',
    '...ohdddassssssssssssssadddho...',
    '...ohdddooaassssssssaaoohddo....',
    '..oHhdhhoooaaassssaaaooohdo.....',
    '..oHhddhooccnrrnccccoohdo.......',
    '..ohdHhhoouuCrrrRccCuuo.........',
    '..ohdhhhoouuUrrccUuuuuo.........',
    '..oHhdhhoauUurrccUuuUUo.........',
    '..ohdhhhossuccccccccccUo........',
    '.oHhdhhhooqQqQqQqQqQqo..........',
    '.ohddhhooqQqQqQqQqQqQqo.........',
    '..ohdho.oqQBBBBBBBBBBqo.........',
    '...oho..oqQqQqQqQqQqQqo.........',
    '...oo...oBBBBBBBBBBBBBBo........',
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
    '....oHhhhhdhhhdhhdhhhdhhhhHo....',
    '....oHhhddhddhddddhddhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssddhho....',
    '...oHhdddssssssssssssssdddHho...',
    '...oHhdddssssssssssssssdddHho...',
    '...ohdddassssssssssssssadddho...',
    '...ohdddooaassssssssaaoohddo....',
    '..oHhdhhoooaaassssaaaooohdo.....',
    '..oHhddhooccnrrnccccoohdo.......',
    '..ohdHhhoouuCrrrRccCuuuo........',
    '..ohdhhhoouuUrrccUuuuuuo........',
    '..oHhdhhossuUrrccUuuuaao........',
    '..ohdhhhossuccccccccccoo........',
    '.oHhdhhhooqQqQqQqQqQqQo.........',
    '.ohddhhooqQqQqQqQqQqQqQo........',
    '..ohdho.oqQBBBBBBBBBBQqo........',
    '...oho..oqQqQqQqQqQqQqQo........',
    '...oo..oBBBBBBBBBBBBBBBBo.......',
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

  // TALK: composed cold speaking stance with subtle hand gesture
  var TALK_0 = IDLE_0;
  var TALK_1 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhdhhhdhhdhhhdhhhhHo....',
    '....oHhhddhddhddddhddhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '...oHhdddssssssssssssssdddHho...',
    '...oHhdddssssssssssssssdddHho...',
    '...ohdddassssssssssssssadddho...',
    '...ohdddooaassssssssaaoohddho...',
    '..oHhdhhoooaaassssaaaooohhdHho..',
    '..oHhddhooucccnrrncccuoohddHho..',
    '..ohdHhhoouuCccrrRccCuoohhhdho..',
    '..ohdhhhoouuUccrrccUsssohhhdho..',
    '..oHhdhhoouUassssaaUassohhdHho..',
    '..ohdhhhoouUuuuuuuuUuuoohhhdho..',
    '..ohdddhoouccccccccccuoohdddho..',
    '...oHhdhoooqQqQqQqQqQooohdHho...',
    '..oHhdhooqQqQqQqQqQqQqQoohdHho..',
    '..ohddhooqQBBBBBBBBBBQqoohddho..',
    '...ohdhooqQqQqQqQqQqQqQoohdho...',
    '....ooo.oqQqQqQqQqQqQqQo.ooo....',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '.......oqQqQqQqQqQqQqQqQo.......',
    '........oQQQQQQQQQQQQQQo........',
    '..........oaaso..osaao..........',
    '..........okkko..okkko..........',
    '..........okkko..okkko..........',
    '..........okKko..okKko..........',
    '.........offffo..offffo.........',
    '.........oFFFFo..oFFFFo.........'
  ];

  // ACCUSE: "You only ever think about yourself!" — firm forward pointing lunge, skirt & back leg anchored left
  var ACCUSE_0 = [
    '................................',
    '...........oooooooooooo.........',
    '.........ooHHhhhhhhhhHHoo.......',
    '........oHHhhhHHhhHHhhhHHo......',
    '.......oHhhhhhhhhhhhhhhhhHo.....',
    '......oHhhhhhhdhhhhdhhhhhhHo....',
    '.....oHhhhhdhhhdhhdhhhdhhhhHo...',
    '.....oHhhddhddhddddhddhddhhHo...',
    '.....oHhdddssssssssssssdddhHo...',
    '.....oHhddssssssssssssssddhHo...',
    '.....ohdddssssssssssssssddhho...',
    '....oHhdddssssssssssssssdddHho..',
    '....oHhdddssssssssssssssdddHho..',
    '....ohdddassssssssssssssadddho..',
    '....ohdddooaassssssssaaoohddo...',
    '...oHhdhhoooaaassssaaaooohdo....',
    '...oHhddhooccnrrnccccoohdo......',
    '..ohdHhhoouuCrrrRccCuuuuuoooooo.',
    '..ohdhhhoouuUrrccUuuuuuuusssssso',
    '..oHhdhhoouUurrccUuuuuuuuaoooooo',
    '..ohdhhhoouccccccccccooo........',
    '.oHhdhhooqQqQqQqQqQqQo..........',
    '.ohddhhooqQqQqQqQqQqQqo.........',
    '..ohdho.oqQqQqQqQqQqQqQo........',
    '..oho..oQBBBBBBBBBBBBBBo........',
    '...o..oqQqQqQqQqQqQqQqQqo.......',
    '......oBBBBBBBBBBBBBBBBBo.......',
    '......oqQqQqQqQqQqQqQqQqo.......',
    '.......oQQQQQQQQQQQQQQQo........',
    '........oaaso....oaaso..........',
    '.......okkko......okkko.........',
    '.......okkko......okkko.........',
    '......okkko........okkko........',
    '......okKko........okKko........',
    '.....offffo........offffo.......',
    '.....oFFFFo........oFFFFo.......'
  ];

  var ACCUSE_1 = [
    '................................',
    '...........oooooooooooo.........',
    '.........ooHHhhhhhhhhHHoo.......',
    '........oHHhhhHHhhHHhhhHHo......',
    '.......oHhhhhhhhhhhhhhhhhHo.....',
    '......oHhhhhhhdhhhhdhhhhhhHo....',
    '.....oHhhhhdhhhdhhdhhhdhhhhHo...',
    '.....oHhhddhddhddddhddhddhhHo...',
    '.....oHhdddssssssssssssdddhHo...',
    '.....oHhddssssssssssssssddhHo...',
    '.....ohdddssssssssssssssddhho...',
    '....oHhdddssssssssssssssdddHho..',
    '....oHhdddssssssssssssssdddHho..',
    '....ohdddassssssssssssssadddho..',
    '....ohdddooaassssssssaaoohddo...',
    '...oHhdhhoooaaassssaaaooohdo....',
    '...oHhddhooccnrrnccccoohdo......',
    '..ohdHhhoouuCrrrRccCuuuuooooo...',
    '..ohdhhhoouuUrrccUuuuuuusssssso.',
    '..oHhdhhoouUurrccUuuuuuuaoooooo.',
    '..ohdhhhoouccccccccccooo........',
    '.oHhdhhooqQqQqQqQqQqQo..........',
    '.ohddhhooqQqQqQqQqQqQqo.........',
    '..ohdho.oqQqQqQqQqQqQqQo........',
    '..oho..oQBBBBBBBBBBBBBBo........',
    '...o..oqQqQqQqQqQqQqQqQqo.......',
    '......oBBBBBBBBBBBBBBBBBo.......',
    '......oqQqQqQqQqQqQqQqQqo.......',
    '.......oQQQQQQQQQQQQQQQo........',
    '........oaaso....oaaso..........',
    '.......okkko......okkko.........',
    '.......okkko......okkko.........',
    '......okkko........okkko........',
    '......okKko........okKko........',
    '.....offffo........offffo.......',
    '.....oFFFFo........oFFFFo.......'
  ];

  // SHAKEOFF: sharply flinging off Soyo's hand, curled hair whipping back
  var SHAKEOFF_0 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhdhhhdhhdhhhdhhhhHo....',
    '....oHhhddhddhddddhddhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssddhho....',
    '...oHhdddssssssssssssssdddHho...',
    '...oHhdddssssssssssssssdddHho...',
    '...ohdddassssssssssssssadddho...',
    '...ohdddooaassssssssaaoohddo....',
    '..oHhdhhoooaaassssaaaooohdo.....',
    '.oHhdhhooccnrrnccccoooohdo......',
    '.ohdhhhoouuCrrrRccCuuuoooo......',
    '.ohdhhhoouuUrrccUuuuuuuusso.....',
    '.oHhdhhoouUurrccUuuuuuuussao....',
    '.ohddhhoouccccccccccooouuooo....',
    '.ohdhooooqQqQqQqQqQqQo.osssso...',
    '.ooho...oqQqQqQqQqQqQqo.oooo....',
    '........oqQBBBBBBBBBBQqo........',
    '........oqQqQqQqQqQqQqQo........',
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

  var SHAKEOFF_1 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhdhhhdhhdhhhdhhhhHo....',
    '....oHhhddhddhddddhddhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssddhho....',
    '...oHhdddssssssssssssssdddHho...',
    '...oHhdddssssssssssssssdddHho...',
    '...ohdddassssssssssssssadddho...',
    '...ohdddooaassssssssaaoohddo....',
    '..oHhdhhoooaaassssaaaooohdo.....',
    '.oHhdhhooccnrrnccccoooohdo......',
    '.ohdhhhoouuCrrrRccCuuuo.........',
    '.ohdhhhoouuUrrccUuuuuuo.........',
    '.oHhdhhoouUurrccUuuuuuoo........',
    '.ohddhhoouccccccccccuuuo........',
    '.ohdhooooqQqQqQqQqQqQusso.......',
    '.ooho...oqQqQqQqQqQqQoao........',
    '........oqQBBBBBBBBBBQqo........',
    '........oqQqQqQqQqQqQqQo........',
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

  // TURNAWAY: Cold over-the-shoulder glance before departing
  var TURNAWAY_0 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhdhhhdhhdhhhdhhhhHo....',
    '....oHhhddhddhddddhddhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssddhho....',
    '...oHhdddssssssssssssssdddHho...',
    '...oHhdddssssssssssssssdddHho...',
    '...ohdddassssssssssssssadddho...',
    '...ohdddooaassssssssaaoohddho...',
    '..oHhdhhoooaaassssaaaooohhdHho..',
    '..oHhddhoouuUccccccUuuoohddHho..',
    '..ohdHhhoouuUuuuuuuUuuoohhhdho..',
    '..ohdhhhoouuUuuuuuuUuuoohhhdho..',
    '..oHhdhhoouUuuuuuuuuUuoohhdHho..',
    '..ohdhhhoouUuuuuuuuuUuoohhhdho..',
    '..ohdddhoouccccccccccuoohdddho..',
    '...oHhdhoooqQqQqQqQqQooohdHho...',
    '..oHhdhooqQqQqQqQqQqQqQoohdHho..',
    '..ohddhooqQBBBBBBBBBBQqoohddho..',
    '...ohdhooqQqQqQqQqQqQqQoohdho...',
    '....ooo.oqQqQqQqQqQqQqQo.ooo....',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '.......oqQqQqQqQqQqQqQqQo.......',
    '........oQQQQQQQQQQQQQQo........',
    '..........oaaso..osaao..........',
    '..........okkko..okkko..........',
    '..........okkko..okkko..........',
    '..........okKko..okKko..........',
    '.........offffo..offffo.........',
    '.........oFFFFo..oFFFFo.........'
  ];

  var TURNAWAY_1 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhdhhhdhhdhhhdhhhhHo....',
    '....oHhhddhddhddddhddhddhhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssddhho....',
    '...oHhdddssssssssssssssdddHho...',
    '...oHhdddssssssssssssssdddHho...',
    '...ohdddassssssssssssssadddho...',
    '...ohdddooaassssssssaaoohddho...',
    '..oHhdhhoooaaassssaaaooohhdHho..',
    '..oHhddhoouuUccccccUuuoohddHho..',
    '..ohdHhhoouuUuuuuuuUuuoohhhdho..',
    '..ohdhhhoouuUuuuuuuUuuoohhhdho..',
    '..oHhdhhoouUuuuuuuuuUuoohhdHho..',
    '..ohdhhhoouUuuuuuuuuUuoohhhdho..',
    '..ohdddhoouccccccccccuoohdddho..',
    '...oHhdhoooqQqQqQqQqQooohdHho...',
    '..oHhdhooqQqQqQqQqQqQqQoohdHho..',
    '.oohddhooqQBBBBBBBBBBQqoohddhoo.',
    '..oohdhooqQqQqQqQqQqQqQoohdhoo..',
    '...oooo.oqQqQqQqQqQqQqQo.oooo...',
    '.......oBBBBBBBBBBBBBBBBo.......',
    '.......oqQqQqQqQqQqQqQqQo.......',
    '........oQQQQQQQQQQQQQQo........',
    '..........oaaso..osaao..........',
    '..........okkko..okkko..........',
    '..........okkko..okkko..........',
    '..........okKko..okKko..........',
    '.........offffo..offffo.........',
    '.........oFFFFo..oFFFFo.........'
  ];

  // 12x7 Expression Overlays (no floating 1px gray forehead bar!)
  var EXPRESSIONS = {
    cold: [
      '............',
      '.LL......LL.',
      '.LLL....LLL.',
      '.wEe....eEw.',
      '.wee....eew.',
      '............',
      '.....aa.....'
    ],
    glare: [
      '............',
      '.L........L.',
      '..LL....LL..',
      '.wEe....eEw.',
      '.wee....eew.',
      '............',
      '....mmmm....'
    ],
    disgust: [
      '............',
      '.LL......LL.',
      '.LL......LL.',
      '.LLw....wLL.',
      '.wEe....eEw.',
      '............',
      '....aaaa....'
    ],
    shock: [
      '............',
      '..L......L..',
      '.www....www.',
      '.wEw....wEw.',
      '.www....www.',
      '............',
      '.....mm.....'
    ],
    tearful: [
      '............',
      '..L......L..',
      '.LL......LL.',
      '.wEe....eEw.',
      '.tTe....eTt.',
      '.TT......TT.',
      '....aaaa....'
    ]
  };

  root.Characters.sakiko = {
    id: 'sakiko',
    name: '豐川祥子',
    subtitle: 'Togawa Sakiko · 羽丘女子學園 (高一)',
    imageColor: '#7ab3ff', // Icy royal-blue representative color
    tagBg: '#273a5e',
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
        'R': '#1d5445', // tie shadow
        'q': '#2d6654', // dark emerald plaid skirt
        'Q': '#1c4538', // skirt pleat shadow
        'B': '#6eb399', // plaid horizontal stripe
        'k': '#263633', // dark charcoal-green knee-high socks
        'K': '#172120'
      }),
      summer: makePalette({
        'u': '#ece2cf', // light cream-beige knit vest
        'U': '#cfc1a7', // vest shadow
        'r': '#3d9978', // fresh green summer tie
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
        label: '冷傲站姿',
        fps: 2,
        frames: [
          { grid: IDLE_0, headOffset: { x: 10, y: 8 } },
          { grid: IDLE_1, headOffset: { x: 10, y: 8 } }
        ]
      },
      walk: {
        label: '快步離去',
        fps: 6,
        frames: [
          { grid: WALK_0, headOffset: { x: 10, y: 8 } },
          { grid: WALK_1, headOffset: { x: 10, y: 7 } },
          { grid: WALK_2, headOffset: { x: 10, y: 8 } },
          { grid: WALK_3, headOffset: { x: 10, y: 7 } }
        ]
      },
      talk: {
        label: '冷酷正論',
        fps: 4,
        frames: [
          { grid: TALK_0, headOffset: { x: 10, y: 8 } },
          { grid: TALK_1, headOffset: { x: 10, y: 8 } }
        ]
      },
      accuse: {
        label: '正論痛擊',
        fps: 4,
        frames: [
          { grid: ACCUSE_0, headOffset: { x: 11, y: 8 } },
          { grid: ACCUSE_1, headOffset: { x: 11, y: 8 } }
        ]
      },
      shakeoff: {
        label: '甩開手',
        fps: 5,
        frames: [
          { grid: SHAKEOFF_0, headOffset: { x: 10, y: 8 } },
          { grid: SHAKEOFF_1, headOffset: { x: 10, y: 8 } }
        ]
      },
      turnaway: {
        label: '冷漠轉身',
        fps: 2,
        frames: [
          { grid: TURNAWAY_0, headOffset: { x: 10, y: 8 } },
          { grid: TURNAWAY_1, headOffset: { x: 10, y: 8 } }
        ]
      }
    },
    expressions: EXPRESSIONS,
    expressionLabels: {
      cold: '冷漠高傲',
      glare: '嚴厲正論',
      disgust: '嫌棄冰冷',
      shock: '動搖震驚',
      tearful: '強忍淚水'
    },
    sampleLines: {
      idle: '「……你有什麼事嗎？我記得我已經說得很清楚了。」',
      walk: '「這是最後的警告，今後不要再和我扯上關係了。」',
      talk: '「真是會虛情假意呢。CRYCHIC 已經毀了，絕對不可能再復活了。」',
      accuse: '「你這個人，滿腦子都只想到自己呢。」',
      shakeoff: '「放手！『什麼都願意做』就是這麼沉重的話，做不來的事就別輕易說出口！」',
      turnaway: '「想演奏是你們的自由，你們就請便吧。到此為止了。」'
    }
  };
})(window);
