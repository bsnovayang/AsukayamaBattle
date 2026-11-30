(function (global) {
  'use strict';

  var root = global.Asukayama = global.Asukayama || {};

  var MODIFIERS = [
    {
      id: 'anon_stream',
      name: '千早愛音闖入開直播',
      icon: '📱',
      desc: '愛音舉手機衝進飛鳥山現場直播，右上角彈幕狂刷，名場面時湊過來比耶自拍！',
      chaosWeight: 26
    },
    {
      id: 'raana_guitar',
      name: '要樂奈路過彈春日影',
      icon: '🎸',
      desc: '野貓在旁邊嗑抹茶芭菲，吵到一半突然現場飆起 8-bit〈春日影〉！',
      chaosWeight: 26
    },
    {
      id: 'mutsumi_cucumber',
      name: '睦頭人覺醒：小黃瓜推銷',
      icon: '🥒',
      desc: '原本只說「我……」的睦突然覺醒，掏出小黃瓜對兩人進行真誠農產品推銷。',
      chaosWeight: 22
    },
    {
      id: 'role_swap',
      name: '靈魂互換：祥子跪求爽世',
      icon: '🔀',
      desc: '平行宇宙！換成祥子低頭哀求，黑化爽世冷酷無情進行正論處刑。',
      chaosWeight: 30
    },
    {
      id: 'gravity_kneel',
      name: '重力場下跪',
      icon: '💥',
      desc: '每次有人下跪就會引發強烈地震與衝擊波，直接把周圍所有人震飛到半空中！',
      chaosWeight: 28
    },
    {
      id: 'haruhikage_thunder',
      name: '講到「春日影」就劈雷',
      icon: '⛈️',
      desc: '飛鳥山瞬間暴雨！只要台詞出現「春日影」或「CRYCHIC」，天空必定精準落雷。',
      chaosWeight: 22
    },
    {
      id: 'variety_show',
      name: '深夜綜藝節目現場',
      icon: '🎪',
      desc: '頭頂打下七彩霓虹燈，每句胃痛台詞必配罐頭笑聲與滿場「草」。',
      chaosWeight: 20
    },
    {
      id: 'corporate_filter',
      name: '職場面試／離職腔濾鏡',
      icon: '💼',
      desc: '整場撕心裂肺的樂團決裂，全部自動翻譯成社畜 HR 離職面談術語。',
      chaosWeight: 24
    },
    {
      id: 'tomori_poem',
      name: '高松燈亂入朗誦詩歌',
      icon: '📓',
      desc: '燈抱著筆記本與創可貼走進廣場，突然朗誦超現實歌詞試圖治癒所有人。',
      chaosWeight: 24
    },
    {
      id: 'taki_backup',
      name: '椎名立希護駕開嗆',
      icon: '🥁',
      desc: '立希衝進現場替燈與爽世護航：「蛤？你這態度什麼意思！」一秒升級團體大亂鬥。',
      chaosWeight: 26
    }
  ];

  var LIVE_ACTIONS = [
    { id: 'force_kneel', label: '🙇 全員滑跪', chaosAdd: 22 },
    { id: 'cucumber_rain', label: '🥒 天降小黃瓜', chaosAdd: 18 },
    { id: 'tram_rush', label: '🚃 荒川線電車誤入', chaosAdd: 28 },
    { id: 'manual_lightning', label: '⚡ 導演手動劈雷', chaosAdd: 16 },
    { id: 'surprise_haruhikage', label: '🎸 突襲播春日影', chaosAdd: 20 },
    { id: 'mygo_assemble', label: '🌟 MyGO 全員集結', chaosAdd: 25 }
  ];

  var DANMAKU_POOL = [
    '爽世姐冷靜啊！！',
    '這裡是飛鳥山直播間嗎www',
    '為什麼要演奏春日影！',
    '愛音快關直播啦！！',
    '大祥老師開噴了太狠了吧',
    '睦頭人快說句話啊！！',
    '這就是一輩子的樂團嗎',
    'ANON TOKYO 獨家現場直擊☆',
    '前方高能預警！！！',
    '這可以免費看嗎？？',
    '草 現場氣氛也太窒息了吧',
    '燈皇開始念詩了！！',
    '立希衝上去了！別打架啊！',
    '這裡是 MyGO 全員見面會嗎'
  ];

  var ENDINGS = {
    canon: {
      id: 'canon',
      title: '🎬 正史：冰冷的飛鳥山',
      subtitle: 'CANONICAL ENDING · EPISODE 8',
      review: '從〈春日影〉的道歉一路走到跪地哀求，最後只換來一句「你這個人，滿腦子都只想著自己呢。」CRYCHIC 徹底結束了。'
    },
    incomprehensible: {
      id: 'incomprehensible',
      title: '🎬 情況已從糟糕變得徹底難以理解',
      subtitle: 'MAXIMUM CHAOS ENDING · #1',
      review: '原本胃痛到不行的修羅場，經過導演的層層魔改已經徹底崩壞成宇宙級迷因現場。連劇本都救不回來了！'
    },
    unplugged_live: {
      id: 'unplugged_live',
      title: '🎬 飛鳥山露天不插電 Live',
      subtitle: 'MYGO UNPLUGGED SPECIAL',
      review: '愛音的手機直播加上樂奈現場狂彈〈春日影〉，原本的談判直接在公園廣場變成 MyGO!!!!! 的遊擊路邊公演！'
    },
    cucumber_expo: {
      id: 'cucumber_expo',
      title: '🎬 飛鳥山小黃瓜產銷博覽會',
      subtitle: 'AGRICULTURAL PROMOTION CUT',
      review: '在天降小黃瓜與睦頭人的專業推銷下，原本的樂團恩怨順利轉型為「若葉農園」秋季新鮮蔬果說明會。'
    },
    physics_collapse: {
      id: 'physics_collapse',
      title: '🎬 物理意義上的重力場崩壞',
      subtitle: 'NEWTON LEFT THE CHAT',
      review: '下跪引爆的衝擊波搭配暴雨落雷與誤闖廣場的都電荒川線電車，飛鳥山公園的物理法則已在今夜徹底瓦解。'
    },
    variety_disaster: {
      id: 'variety_disaster',
      title: '🎬 週六深夜綜藝：整人飛鳥山',
      subtitle: 'VARIETY SHOW EDITION',
      review: '七彩霓虹燈加上魔性的罐頭笑聲，就算爽世哭得再慘、祥子罵得再狠，觀眾還是以為這是整人綜藝節目。'
    },
    role_reversal: {
      id: 'role_reversal',
      title: '🎬 平行宇宙：大祥老師的逆襲',
      subtitle: 'PARALLEL UNIVERSE CUT',
      review: '靈魂對調的飛鳥山！看著反過來低聲下氣的祥子與眼神黑化的爽世，「到底誰只想到自己」突然變成哲學難題。'
    },
    hr_exit_interview: {
      id: 'hr_exit_interview',
      title: '🎬 C專案離職面談紀錄片',
      subtitle: 'CORPORATE HR ARCHIVE',
      review: '經 HR 部門紀錄，豐川總監與長崎專員針對「C專案解散與跨組簡報越權案」完成離職面談，雙方未能達成留任共識。'
    },
    tram_accident: {
      id: 'tram_accident',
      title: '🎬 都電荒川線：飛鳥山強制終點站',
      subtitle: 'ARAKAWA LINE EXPRESS',
      review: '正當氣氛降到冰點時，都電荒川線電車鳴笛直接橫穿公園廣場，用物理撞擊幫所有人強制冷靜下來。'
    },
    poetry_therapy: {
      id: 'poetry_therapy',
      title: '🎬 飛鳥山心靈朗誦會',
      subtitle: 'TOMORI POETRY THERAPY',
      review: '高松燈翻開筆記本遞出創可貼，在夜色下朗誦迷子之詩，意外把沉重的修羅場淨化成詩歌朗讀會。'
    },
    taki_brawl: {
      id: 'taki_brawl',
      title: '🎬 飛鳥山團體辯論大亂鬥',
      subtitle: 'TAKI VS SAKIKO SHOWDOWN',
      review: '椎名立希一句「蛤？！」直接進場護駕開嗆，1v1 的胃痛談判當場變成全校聯合對質大會。'
    },
    mygo_reunion: {
      id: 'mygo_reunion',
      title: '🎬 隱藏結局：迷子全員・飛鳥山大合照',
      subtitle: 'TRUE MYGO!!!!! ENSEMBLE',
      review: '燈、愛音、樂奈、立希、爽世五人竟在飛鳥山齊聚！連祥子與睦都被捲進〈迷星叫〉的熱鬧大合照裡。'
    }
  };

  var STORAGE_KEY = 'asukayama_unlocked_endings_v1';

  function loadUnlockedEndings() {
    try {
      if (!global.localStorage) return [];
      var raw = global.localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveUnlockedEnding(endingId) {
    var list = loadUnlockedEndings();
    if (list.indexOf(endingId) === -1) {
      list.push(endingId);
      try {
        if (global.localStorage) {
          global.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
        }
      } catch (e) {}
    }
    return list;
  }

  function transformDialogue(speaker, text, activeMods) {
    if (!text) return '';
    var out = text;

    if (activeMods && activeMods.corporate_filter && speaker !== 'narrator') {
      var pairs = [
        [/《春日影》|春日影/g, '《未授權Q3簡報》'],
        [/CRYCHIC/g, 'C專案團隊'],
        [/樂隊是命運共同體/g, '跨部門專案是責任制共同體'],
        [/樂隊|樂團/g, '專案小組'],
        [/祥醬/g, '豐川總監'],
        [/睦醬/g, '若葉專員'],
        [/燈醬/g, '高松組長'],
        [/立希醬/g, '椎名工程師'],
        [/滿腦子都只想著自己/g, '嚴重缺乏團隊KPI意識'],
        [/背負他人的人生/g, '承擔全體員工的勞健保與年終'],
        [/什麼都願意做/g, '無條件配合公司加班與調派'],
        [/不要再和我扯上關係了/g, '請走正式離職與交接流程'],
        [/已經親手將她結束了/g, '已依規定辦理專案結案與裁撤'],
        [/分崩離析了/g, '組織重整完畢了'],
        [/這是最後通牒/g, '這是最終人事處分通知'],
        [/抱歉|對不起/g, '針對本次流程疏失致上歉意']
      ];
      for (var i = 0; i < pairs.length; i++) {
        out = out.replace(pairs[i][0], pairs[i][1]);
      }
    }

    return out;
  }

  function mapActorForSwap(actorId, activeMods) {
    if (!activeMods || !activeMods.role_swap) return actorId;
    if (actorId === 'soyo') return 'sakiko';
    if (actorId === 'sakiko') return 'soyo';
    return actorId;
  }

  var SOYO_TO_SAKIKO_ANIM = {
    idle: 'idle',
    walk: 'walk',
    talk: 'talk',
    plead: 'talk',
    kneel: 'turnaway',
    breakdown: 'turnaway'
  };
  var SOYO_TO_SAKIKO_EXPR = {
    gentle: 'cold',
    anxious: 'tearful',
    shock: 'shock',
    desperate: 'tearful',
    hollow: 'disgust'
  };

  var SAKIKO_TO_SOYO_ANIM = {
    idle: 'idle',
    walk: 'walk',
    talk: 'talk',
    accuse: 'plead',
    shakeoff: 'plead',
    turnaway: 'idle'
  };
  var SAKIKO_TO_SOYO_EXPR = {
    cold: 'gentle',
    glare: 'hollow',
    disgust: 'hollow',
    shock: 'shock',
    tearful: 'desperate'
  };

  function mapAnimAndExprForSwap(targetCharId, anim, expr) {
    if (targetCharId === 'sakiko') {
      return {
        anim: SOYO_TO_SAKIKO_ANIM[anim] || anim || 'idle',
        expr: SOYO_TO_SAKIKO_EXPR[expr] || expr || 'cold',
        isKneelCrouch: (anim === 'kneel' || anim === 'breakdown')
      };
    }
    if (targetCharId === 'soyo') {
      return {
        anim: SAKIKO_TO_SOYO_ANIM[anim] || anim || 'idle',
        expr: SAKIKO_TO_SOYO_EXPR[expr] || expr || 'gentle',
        isKneelCrouch: false
      };
    }
    return { anim: anim, expr: expr, isKneelCrouch: false };
  }

  function resolveEnding(tagsMap, pain, chaos) {
    var tags = tagsMap || {};
    var activeKeys = Object.keys(tags).filter(function (k) { return !!tags[k]; });

    if (activeKeys.length === 0 && chaos === 0) {
      return {
        ...ENDINGS.canon,
        painScore: pain,
        chaosScore: 0
      };
    }

    var chosen = null;
    var allFourMygo = !!(tags.anon_stream && tags.raana_guitar && tags.tomori_poem && tags.taki_backup);
    var pureMygoEnsemble = (tags.mygo_assemble || allFourMygo) && !tags.tram_rush && !tags.gravity_kneel && !tags.variety_show;

    if (pureMygoEnsemble) {
      chosen = ENDINGS.mygo_reunion;
    } else if (chaos >= 95 || activeKeys.length >= 5) {
      chosen = ENDINGS.incomprehensible;
    } else if (tags.anon_stream && tags.raana_guitar) {
      chosen = ENDINGS.unplugged_live;
    } else if (tags.mutsumi_cucumber && (tags.corporate_filter || tags.cucumber_rain)) {
      chosen = ENDINGS.cucumber_expo;
    } else if (tags.gravity_kneel && (tags.tram_rush || tags.haruhikage_thunder)) {
      chosen = ENDINGS.physics_collapse;
    } else if (tags.variety_show && (tags.anon_stream || tags.force_kneel)) {
      chosen = ENDINGS.variety_disaster;
    } else if (tags.tram_rush) {
      chosen = ENDINGS.tram_accident;
    } else if (tags.role_swap) {
      chosen = ENDINGS.role_reversal;
    } else if (tags.corporate_filter) {
      chosen = ENDINGS.hr_exit_interview;
    } else if (tags.mygo_assemble || allFourMygo) {
      chosen = ENDINGS.mygo_reunion;
    } else if (tags.taki_backup) {
      chosen = ENDINGS.taki_brawl;
    } else if (tags.tomori_poem) {
      chosen = ENDINGS.poetry_therapy;
    } else if (tags.anon_stream) {
      chosen = ENDINGS.variety_disaster;
    } else if (tags.raana_guitar || tags.surprise_haruhikage) {
      chosen = ENDINGS.unplugged_live;
    } else if (tags.mutsumi_cucumber || tags.cucumber_rain) {
      chosen = ENDINGS.cucumber_expo;
    } else if (tags.gravity_kneel || tags.haruhikage_thunder || tags.manual_lightning) {
      chosen = ENDINGS.physics_collapse;
    } else if (tags.variety_show || tags.force_kneel) {
      chosen = ENDINGS.variety_disaster;
    } else {
      chosen = ENDINGS.incomprehensible;
    }

    return {
      id: chosen.id,
      title: chosen.title,
      subtitle: chosen.subtitle,
      review: chosen.review,
      painScore: Math.max(0, Math.round(pain)),
      chaosScore: Math.min(100, Math.round(chaos))
    };
  }

  root.ChaosMods = {
    MODIFIERS: MODIFIERS,
    LIVE_ACTIONS: LIVE_ACTIONS,
    DANMAKU_POOL: DANMAKU_POOL,
    ENDINGS: ENDINGS,
    loadUnlockedEndings: loadUnlockedEndings,
    saveUnlockedEnding: saveUnlockedEnding,
    transformDialogue: transformDialogue,
    mapActorForSwap: mapActorForSwap,
    mapAnimAndExprForSwap: mapAnimAndExprForSwap,
    resolveEnding: resolveEnding
  };
})(window);
