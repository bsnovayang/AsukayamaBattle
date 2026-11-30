(function (global) {
  'use strict';

  var root = global.Asukayama = global.Asukayama || {};
  root.Characters = root.Characters || {};

  // Soft sel-out palette for Wakaba Mutsumi
  // Hair: Translucent pale silver-mint / ash-sage, sleek straight mid-long hair + blunt bangs
  // Eyes: Calm, stoic pale golden-yellow eyes
  var COMMON_PALETTE = {
    'o': '#5d7d67', // soft sage-mint outline (sel-out)
    'd': '#90b399', // soft ash-mint shadow & thin brows
    'h': '#c2dec7', // pale translucent silver-mint hair base
    'H': '#edf7ee', // bright soft hair highlight
    's': '#fff2eb', // porcelain skin
    'a': '#ebd0c7', // soft skin shadow
    'p': '#f2a5b0', // subtle blush / mouth
    'm': '#c96573', // small open mouth
    'L': '#4f5e56', // muted gray-green eyelashes
    'E': '#b89435', // warm gold eye shade
    'e': '#f2d974', // pale luminous gold iris
    'w': '#ffffff', // eye highlight / sclera
    'y': '#dec276', // Tsukinomori gold crest
    'v': '#3da35d', // fresh cucumber green
    'V': '#226b39', // cucumber shadow
    'Y': '#a8e6a3', // cucumber highlight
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
  // IDLE_0: Sleek straight mid-long hair falling down both sides to waist/upper-skirt level
  var IDLE_0 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhhhdhhhhhhdhhhhhhHo....',
    '....oHhddddddddddddddddddhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohddasssssssssssssaaddho....',
    '....ohddooaassssssssaaoohdho....',
    '...oHhdhhoooaassssaaooohhdHho...',
    '...oHhddhoocccnrrncccoohddHho...',
    '...ohdHhoouccCrrrrCccuoohdHho...',
    '...ohddhoouuCcrrrrrCyuuoohddho..', // wait check length: 3+6+14+6+2 = 31! Fix to 32 below
    '...oHhdhoouUuurrrruuyUoohdHho...',
    '...ohddhoouUuuassssauUoohddho...',
    '...ohddhooubbbbssssbbuoohddho...',
    '....ohdhoouUuuUuuuuUuuoohdho....',
    '....oHddoouUuuUuuUuuUuooddHo....',
    '.....oo.ouUuuUuuUuuUuuUo.oo.....',
    '......ouUuuUuuUuuUuuUuuUuo......',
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
  IDLE_0[18] = '...ohddhoouuCcrrrrrCyuoohddho...'; // 3 + 6 + 14 + 6 + 3 = 32

  // IDLE_1: Minimal quiet breathing & slight hair-tip motion
  var IDLE_1 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhhhdhhhhhhdhhhhhhHo....',
    '....oHhddddddddddddddddddhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohddasssssssssssssaaddho....',
    '....ohddooaassssssssaaoohdho....',
    '...oHhdhhoooaassssaaooohhdHho...',
    '...oHhddhoocccnrrncccoohddHho...',
    '...ohdHhoouccCrrrrCccuoohdHho...',
    '...ohddhoouuCcrrrrrCyuoohddho...',
    '...oHhdhoouUuurrrruuyUoohdHho...',
    '...ohddhoouUuuussssuuUoohddho...',
    '...ohddhooubbbbassabbuoohddho...',
    '....ohdhoouUuuUuuuuUuuoohdho....',
    '....oHddoouUuuUuuUuuUuooddHo....',
    '....ooo.ouUuuUuuUuuUuuUo.ooo....',
    '......ouUuuUuuUuuUuuUuuUuo......',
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

  // WALK: calm small-stepped 3/4 walk facing right, mid-long hair flowing behind & at right shoulder
  var WALK_0 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhhhdhhhhhhdhhhhhhHo....',
    '....oHhddddddddddddddddddhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssddhho....',
    '....ohdddssssssssssssssddhho....',
    '....ohdddssssssssssssssddhho....',
    '....ohddasssssssssssssaaddho....',
    '....ohddooaassssssssaaoohdo.....',
    '...oHhdhhoooaassssaaoohdHho.....',
    '...oHhddhooccnrrnccccohdho......',
    '...ohdHhoouucrrrrCccuuhdo.......',
    '...ohddhoouuurrrryuuuuuo........',
    '...oHhdhoauuurrrruuuussao.......',
    '...ohddhossuubbbbbbuoooo........',
    '...ohdhoooouUuuUuuUuuUo.........',
    '....ohdho.ouUuuUuuUuuUuo........',
    '....oHdo..ouUuuUuuUuuUuuo.......',
    '.....oo...ouUuuUuuUuuUuuo.......',
    '......oBBBBBBBBBBBBBBBBBo.......',
    '......oUuUuUuUuUuUuUuUuUo.......',
    '......oBBBBBBBBBBBBBBBBBo.......',
    '.......oDDDDDDDDDDDDDDDo........',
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
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhhhdhhhhhhdhhhhhhHo....',
    '....oHhddddddddddddddddddhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssddhho....',
    '....ohdddssssssssssssssddhho....',
    '....ohdddssssssssssssssddhho....',
    '....ohddasssssssssssssaaddho....',
    '....ohddooaassssssssaaoohdo.....',
    '...oHhdhhoooaassssaaoohdHho.....',
    '...oHhddhooccnrrnccccohdho......',
    '...ohdHhoouucrrrrCccuuhdo.......',
    '...ohddhoouuurrrryuuuuo.........',
    '...oHhdhoauuurrrruuuuUo.........',
    '...ohddhossuubbbbbbbUuo.........',
    '...ohdhoooouUuuUuuUuuo..........',
    '....ohdho.ouUuuUuuUuuUo.........',
    '....oHdo..ouUuuUuuUuuUuo........',
    '.....oo...ouUuuUuuUuuUuo........',
    '.......oBBBBBBBBBBBBBBBo........',
    '.......oUuUuUuUuUuUuUuUo........',
    '.......oBBBBBBBBBBBBBBBo........',
    '........oDDDDDDDDDDDDDo.........',
    '..........oaasooaaso............',
    '..........osssoossso............',
    '..........osssoossso............',
    '..........okkkookkko............',
    '..........okKkookKko............',
    '.........offffooffffo...........',
    '.........oFFFFooFFFFo...........',
    '................................'
  ];

  var WALK_2 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhhhdhhhhhhdhhhhhhHo....',
    '....oHhddddddddddddddddddhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssddhho....',
    '....ohdddssssssssssssssddhho....',
    '....ohdddssssssssssssssddhho....',
    '....ohddasssssssssssssaaddho....',
    '....ohddooaassssssssaaoohdo.....',
    '...oHhdhhoooaassssaaoohdHho.....',
    '...oHhddhooccnrrnccccohdho......',
    '...ohdHhoouucrrrrCccuuhdo.......',
    '...ohddhoouuurrrryuuuuuo........',
    '...oHhdhossuurrrruuuaao.........',
    '...ohddhossuubbbbbbuoooo........',
    '...ohdhoooouUuuUuuUuuUo.........',
    '....ohdho.ouUuuUuuUuuUuo........',
    '....oHdo..ouUuuUuuUuuUuuo.......',
    '.....oo...ouUuuUuuUuuUuuo.......',
    '......oBBBBBBBBBBBBBBBBBo.......',
    '......oUuUuUuUuUuUuUuUuUo.......',
    '......oBBBBBBBBBBBBBBBBBo.......',
    '.......oDDDDDDDDDDDDDDDo........',
    '.........oaaso....oaaso.........',
    '........ossso......ossso........',
    '........ossso......ossso........',
    '.......okkko........okkko.......',
    '.......okKko........okKko.......',
    '......offffo........offffo......',
    '......oFFFFo........oFFFFo......'
  ];

  var WALK_3 = WALK_1;

  // TALK: quiet minimal hand movement when speaking deadpan lines
  var TALK_0 = IDLE_0;
  var TALK_1 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhhhdhhhhhhdhhhhhhHo....',
    '....oHhddddddddddddddddddhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohddasssssssssssssaaddho....',
    '....ohddooaassssssssaaoohdho....',
    '...oHhdhhoooaassssaaooohhdHho...',
    '...oHhddhoocccnrrncccoohddHho...',
    '...ohdHhoouccCrrrrCccuoohdHho...',
    '...ohddhoouuCcrrrrrCysssohddho..',
    '...oHhdhoouUuurrrruuyassohdHho..',
    '...ohddhoouUuuassssauUoohddho...',
    '...ohddhooubbbbssssbbuoohddho...',
    '....ohdhoouUuuUuuuuUuuoohdho....',
    '....oHddoouUuuUuuUuuUuooddHo....',
    '.....oo.ouUuuUuuUuuUuuUo.oo.....',
    '......ouUuuUuuUuuUuuUuuUuo......',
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

  // PEEK: Watching silently from behind cover/trees, mid-long hair falling down back & shoulder
  var PEEK_0 = [
    '................................',
    '...........oooooooooooo.........',
    '.........ooHHhhhhhhhhHHoo.......',
    '........oHHhhhHHhhHHhhhHHo......',
    '.......oHhhhhhhhhhhhhhhhhHo.....',
    '......oHhhhhhhdhhhhdhhhhhhHo....',
    '.....oHhhhhhhdhhhhhhdhhhhhhHo...',
    '.....oHhddddddddddddddddddhHo...',
    '.....oHhdddssssssssssssdddhHo...',
    '.....oHhddssssssssssssssddhHo...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohddasssssssssssssaaddho...',
    '....ohdddooaassssssssaaoohdo....',
    '...oHhdhhoooaassssaaoohdHho.....',
    '...oHhddhooccnrrnccccohdho......',
    '...ohdHhoouucrrrrCccuuhdo.......',
    '...ohddhoouuuurrrryuuuuuo.......',
    '...oHhdhoouuuurrrruuuuuuso......',
    '...ohddhoouubbbbbbbbbussso......',
    '...ohdhoouUuuUuuUuuUuuooo.......',
    '....ohdhoouUuuUuuUuuUuuo........',
    '....oHddoouUuuUuuUuuUuuUo.......',
    '.....ooo.ouUuuUuuUuuUuuUo.......',
    '.....oBBBBBBBBBBBBBBBBBo........',
    '.....oUuUuUuUuUuUuUuUuUo........',
    '.....oBBBBBBBBBBBBBBBBBo........',
    '......oDDDDDDDDDDDDDDDo.........',
    '........oaaso....oaaso..........',
    '.......ossso......ossso.........',
    '.......ossso......ossso.........',
    '......okkko........okkko........',
    '......okKko........okKko........',
    '.....offffo........offffo.......',
    '.....oFFFFo........oFFFFo.......'
  ];

  var PEEK_1 = [
    '................................',
    '...........oooooooooooo.........',
    '.........ooHHhhhhhhhhHHoo.......',
    '........oHHhhhHHhhHHhhhHHo......',
    '.......oHhhhhhhhhhhhhhhhhHo.....',
    '......oHhhhhhhdhhhhdhhhhhhHo....',
    '.....oHhhhhhhdhhhhhhdhhhhhhHo...',
    '.....oHhddddddddddddddddddhHo...',
    '.....oHhdddssssssssssssdddhHo...',
    '.....oHhddssssssssssssssddhHo...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohdddssssssssssssssddhho...',
    '.....ohddasssssssssssssaaddho...',
    '....ohdddooaassssssssaaoohdo....',
    '...oHhdhhoooaassssaaoohdHho.....',
    '...oHhddhooccnrrnccccohdho......',
    '...ohdHhoouucrrrrCccuuhdo.......',
    '...ohddhoouuuurrrryuuuuuo.......',
    '...oHhdhoouuuurrrruuuuuuso......',
    '...ohddhoouubbbbbbbbbuaao.......',
    '...ohdhoouUuuUuuUuuUuuooo.......',
    '....ohdhoouUuuUuuUuuUuuo........',
    '....oHddoouUuuUuuUuuUuuUo.......',
    '.....ooo.ouUuuUuuUuuUuuUo.......',
    '.....oBBBBBBBBBBBBBBBBBo........',
    '.....oUuUuUuUuUuUuUuUuUo........',
    '.....oBBBBBBBBBBBBBBBBBo........',
    '......oDDDDDDDDDDDDDDDo.........',
    '........oaaso....oaaso..........',
    '.......ossso......ossso.........',
    '.......ossso......ossso.........',
    '......okkko........okkko........',
    '......okKko........okKko........',
    '.....offffo........offffo.......',
    '.....oFFFFo........oFFFFo.......'
  ];

  // LOOKDOWN: Head lowered 1-2px in quiet helplessness, mid-long hair draping down both sides
  var LOOKDOWN_0 = [
    '................................',
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhhhdhhhhhhdhhhhhhHo....',
    '....oHhddddddddddddddddddhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohddasssssssssssssaaddho....',
    '....ohddooaassssssssaaoohdho....',
    '...oHhdhhoooaassssaaooohhdHho...',
    '...oHhddhoocccnrrncccoohddHho...',
    '...ohdHhoouccCrrrrCccuoohdHho...',
    '...ohddhoouuCcrrrrrCyuoohddho...',
    '...oHhdhoouUuurrrruuyUoohdHho...',
    '...ohddhoouUuuassssauUoohddho...',
    '...ohddhooubbbbssssbbuoohddho...',
    '....ohdhoouUuuUuuUuuUuoohdho....',
    '....oHddoouUuuUuuUuuUuooddHo....',
    '.....oo.ouUuuUuuUuuUuuUo.oo.....',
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

  var LOOKDOWN_1 = [
    '................................',
    '................................',
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhhhdhhhhhhdhhhhhhHo....',
    '....oHhddddddddddddddddddhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohdddssssssssssssssdddho....',
    '....ohddasssssssssssssaaddho....',
    '....ohddooaassssssssaaoohdho....',
    '...oHhdhhoooaassssaaooohhdHho...',
    '...oHhddhoocccnrrncccoohddHho...',
    '...ohdHhoouccCrrrrCccuoohdHho...',
    '...ohddhoouuCcrrrrrCyuoohddho...',
    '...oHhdhoouUuurrrruuyUoohdHho...',
    '...ohddhoouUuuassssauUoohddho...',
    '...ohddhooubbbbssssbbuoohddho...',
    '....ohdhoouUuuUuuUuuUuoohdho....',
    '.....oo.ouUuuUuuUuuUuuUo.oo.....',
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

  // CUCUMBER: Silently offering a fresh green cucumber held forward with both hands
  var CUCUMBER_0 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhhhdhhhhhhdhhhhhhHo....',
    '....oHhddddddddddddddddddhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssddhho....',
    '....ohdddssssssssssssssddhho....',
    '....ohdddssssssssssssssddhho....',
    '....ohddasssssssssssssaaddho....',
    '....ohddooaassssssssaaoohdo.....',
    '...oHhdhhoooaassssaaoohdHho.....',
    '...oHhddhooccnrrnccccohdho......',
    '...ohdHhoouucrrrrCccuuhdo.......',
    '...ohddhoouuurrrryuuuuuuooo.....',
    '...oHhdhoouuurrrruuuuuuuvvvo....',
    '...ohddhoouubbbbbbbbbussYvvVo...',
    '...ohdhoouUuuUuuUuuUussvvYVVo...',
    '....ohdhoouUuuUuuUuuooovVVVo....',
    '....oHddoouUuuUuuUuuuo.oooo.....',
    '.....oo.ouUuuUuuUuuUuo..........',
    '.....oBBBBBBBBBBBBBBBo..........',
    '.....oUuUuUuUuUuUuUuUo..........',
    '.....oBBBBBBBBBBBBBBBo..........',
    '......oDDDDDDDDDDDDDo...........',
    '........oaaso...oaaso...........',
    '........ossso...ossso...........',
    '........ossso...ossso...........',
    '........okkko...okkko...........',
    '........okKko...okKko...........',
    '.......offffo...offffo..........',
    '.......oFFFFo...oFFFFo..........'
  ];

  var CUCUMBER_1 = [
    '................................',
    '..........oooooooooooo..........',
    '........ooHHhhhhhhhhHHoo........',
    '.......oHHhhhHHhhHHhhhHHo.......',
    '......oHhhhhhhhhhhhhhhhhHo......',
    '.....oHhhhhhhdhhhhdhhhhhhHo.....',
    '....oHhhhhhhdhhhhhhdhhhhhhHo....',
    '....oHhddddddddddddddddddhHo....',
    '....oHhdddssssssssssssdddhHo....',
    '....oHhddssssssssssssssddhHo....',
    '....ohdddssssssssssssssddhho....',
    '....ohdddssssssssssssssddhho....',
    '....ohdddssssssssssssssddhho....',
    '....ohddasssssssssssssaaddho....',
    '....ohddooaassssssssaaoohdo.....',
    '...oHhdhhoooaassssaaoohdHho.....',
    '...oHhddhooccnrrnccccohdho......',
    '...ohdHhoouucrrrrCccuuhdo.......',
    '...ohddhoouuurrrryuuuuuuooo.....',
    '...oHhdhoouuurrrruuuuuuuvvvVo...',
    '...ohddhoouubbbbbbbbbussYvvVVo..',
    '...ohdhoouUuuUuuUuuUussvvYVVVo..',
    '....ohdhoouUuuUuuUuuooovVVVVo...',
    '....oHddoouUuuUuuUuuuo..oooo....',
    '.....oo.ouUuuUuuUuuUuo..........',
    '.....oBBBBBBBBBBBBBBBo..........',
    '.....oUuUuUuUuUuUuUuUo..........',
    '.....oBBBBBBBBBBBBBBBo..........',
    '......oDDDDDDDDDDDDDo...........',
    '........oaaso...oaaso...........',
    '........ossso...ossso...........',
    '........ossso...ossso...........',
    '........okkko...okkko...........',
    '........okKko...okKko...........',
    '.......offffo...offffo..........',
    '.......oFFFFo...oFFFFo..........'
  ];

  // 12x7 Expression Overlays (soft 'd' eyebrows separated from crisp 'L' lashes so poker looks serenely deadpan)
  var EXPRESSIONS = {
    poker: [
      '............',
      '..dd....dd..',
      '.LLL....LLL.',
      '.wEe....eEw.',
      '.wee....eew.',
      '............',
      '.....aa.....'
    ],
    troubled: [
      '............',
      '...d....d...',
      '.LL......LL.',
      '.wEe....eEw.',
      '.wee....eew.',
      '............',
      '.....aa.....'
    ],
    blank: [
      '............',
      '..dd....dd..',
      '.www....www.',
      '.wEe....eEw.',
      '.wee....eew.',
      '............',
      '.....a......'
    ],
    guilty: [
      '............',
      '...d....d...',
      '.LLL....LLL.',
      '.LLe....eLL.',
      '.wEe....eEw.',
      '............',
      '....aaaa....'
    ],
    shock: [
      '............',
      '..d......d..',
      '.www....www.',
      '.wEw....wEw.',
      '.www....www.',
      '............',
      '.....mm.....'
    ]
  };

  root.Characters.mutsumi = {
    id: 'mutsumi',
    name: '若葉睦',
    subtitle: 'Wakaba Mutsumi · 月之森女子學園',
    imageColor: '#8cd49e', // Soft mint-sage green representative color
    tagBg: '#274536',
    width: 32,
    height: 36,
    defaultPalette: 'winter',
    paletteLabels: {
      winter: '冬季藏青水手服 (月之森)',
      summer: '夏季白色連衣裙 (月之森)'
    },
    palettes: {
      winter: makePalette({
        'u': '#334d5e', // Tsukinomori petrol-navy sailor uniform
        'U': '#233745',
        'D': '#192733',
        'c': '#f7f9fc', // crisp white sailor collar
        'C': '#d8e0ed',
        'n': '#2b4252',
        'r': '#a3a8bf', // gray-lavender neckerchief
        'R': '#7a809c',
        'b': '#233745',
        'B': '#f2f5fa', // twin white skirt hem stripes
        'k': '#2f3242',
        'K': '#1f212e'
      }),
      summer: makePalette({
        'u': '#f6f8fc', // white sailor one-piece
        'U': '#d5ddeb',
        'D': '#8e9bb5',
        'c': '#f6f8fc',
        'C': '#d5ddeb',
        'n': '#2b4252',
        'r': '#2b2e3d', // black cord ribbon
        'R': '#191b26',
        'b': '#a8b2c4', // light gray waist belt
        'B': '#e3e8f2',
        'k': '#f0f3fa',
        'K': '#cad3e6'
      })
    },
    animations: {
      idle: {
        label: '睦頭人靜立',
        fps: 2,
        frames: [
          { grid: IDLE_0, headOffset: { x: 10, y: 8 } },
          { grid: IDLE_1, headOffset: { x: 10, y: 8 } }
        ]
      },
      walk: {
        label: '安靜跟隨',
        fps: 5,
        frames: [
          { grid: WALK_0, headOffset: { x: 10, y: 8 } },
          { grid: WALK_1, headOffset: { x: 10, y: 7 } },
          { grid: WALK_2, headOffset: { x: 10, y: 8 } },
          { grid: WALK_3, headOffset: { x: 10, y: 7 } }
        ]
      },
      talk: {
        label: '簡短開口',
        fps: 3,
        frames: [
          { grid: TALK_0, headOffset: { x: 10, y: 8 } },
          { grid: TALK_1, headOffset: { x: 10, y: 8 } }
        ]
      },
      peek: {
        label: '樹後旁觀',
        fps: 2,
        frames: [
          { grid: PEEK_0, headOffset: { x: 11, y: 8 } },
          { grid: PEEK_1, headOffset: { x: 11, y: 8 } }
        ]
      },
      lookdown: {
        label: '沉默低頭',
        fps: 2,
        frames: [
          { grid: LOOKDOWN_0, headOffset: { x: 10, y: 9 } },
          { grid: LOOKDOWN_1, headOffset: { x: 10, y: 10 } }
        ]
      },
      cucumber: {
        label: '遞出小黃瓜',
        fps: 4,
        frames: [
          { grid: CUCUMBER_0, headOffset: { x: 10, y: 8 } },
          { grid: CUCUMBER_1, headOffset: { x: 10, y: 8 } }
        ]
      }
    },
    expressions: EXPRESSIONS,
    expressionLabels: {
      poker: '面無表情',
      troubled: '默默擔憂',
      blank: '眼神放空',
      guilty: '愧疚低落',
      shock: '微震驚'
    },
    sampleLines: {
      idle: '「…………」',
      walk: '「……爽世，這邊。」',
      talk: '「……對不起。我只是……」',
      peek: '「（在樹後默默看著兩人的修羅場……）」',
      lookdown: '「……我什麼都做不到……」',
      cucumber: '「……要吃小黃瓜嗎？我自己種的。」'
    }
  };
})(window);
