(function (global) {
  'use strict';

  var root = global.Asukayama = global.Asukayama || {};
  root.Scripts = root.Scripts || {};

  // Canonical Episode 8 ("どうして") Asukayama Park confrontation — Full Verbatim Script
  // Uses Stage.WAYPOINTS across upper_terrace, right_stairs, left_slope, and lower_plaza
  var CANON_SCRIPT = {
    id: 'canon',
    title: '正史：飛鳥山之戰',
    subtitle: '動畫第 8 話《どうして》完整正史台詞還原',
    acts: [
      {
        id: 'act1',
        label: '第一幕：飛鳥山的夜晚',
        shortLabel: '第一幕',
        setup: {
          mood: 'twilight',
          bgm: 'ambient_night',
          pain: 10,
          chaos: 0,
          camera: { zoom: 1, x: 160, y: 90 },
          actors: {
            sakiko: { waypoint: 'upper_right_lamp', flipX: false, animation: 'idle', expression: 'cold', bubble: 'none' },
            soyo: { waypoint: 'upper_pavilion', flipX: false, animation: 'idle', expression: 'anxious', bubble: 'none' },
            mutsumi: { x: 64, y: 85, flipX: false, animation: 'idle', expression: 'poker', bubble: 'none' }
          }
        }
      },
      {
        id: 'act2',
        label: '第二幕：命運共同體與沉默的睦',
        shortLabel: '第二幕',
        setup: {
          mood: 'twilight',
          bgm: 'tension',
          pain: 38,
          chaos: 0,
          camera: { zoom: 1.35, x: 204, y: 126 },
          actors: {
            sakiko: { x: 230, y: 148, flipX: true, animation: 'idle', expression: 'cold', bubble: 'none' },
            soyo: { x: 196, y: 152, flipX: false, animation: 'idle', expression: 'anxious', bubble: 'none' },
            mutsumi: { x: 138, y: 142, flipX: false, animation: 'peek', expression: 'troubled', bubble: 'dots' }
          }
        }
      },
      {
        id: 'act3',
        label: '第三幕：追逐與驚天一跪',
        shortLabel: '第三幕：驚天一跪',
        setup: {
          mood: 'twilight',
          bgm: 'tension',
          pain: 72,
          chaos: 0,
          camera: { zoom: 1.4, x: 194, y: 130 },
          actors: {
            sakiko: { x: 230, y: 148, flipX: true, animation: 'turnaway', expression: 'cold', bubble: 'none' },
            soyo: { x: 196, y: 152, flipX: false, animation: 'plead', expression: 'desperate', bubble: 'none' },
            mutsumi: { x: 138, y: 142, flipX: false, animation: 'peek', expression: 'troubled', bubble: 'dots' }
          }
        }
      },
      {
        id: 'act4',
        label: '第四幕：正論處刑與決裂',
        shortLabel: '第四幕：正論處刑',
        setup: {
          mood: 'midnight',
          bgm: 'climax_grief',
          pain: 88,
          chaos: 0,
          camera: { zoom: 1.65, x: 184, y: 134 },
          actors: {
            sakiko: { x: 172, y: 154, flipX: false, animation: 'idle', expression: 'glare', bubble: 'none' },
            soyo: { x: 188, y: 154, flipX: true, animation: 'kneel', expression: 'desperate', bubble: 'sweat' },
            mutsumi: { x: 138, y: 142, flipX: false, animation: 'lookdown', expression: 'guilty', bubble: 'dots' }
          }
        }
      }
    ],

    steps: [
      // ==================== ACT 1 ====================
      { type: 'actBanner', actId: 'act1', title: '第一幕', subtitle: '飛鳥山的夜晚' },
      { type: 'scene', mood: 'twilight', bgm: 'ambient_night', pain: 10, chaos: 0 },
      { type: 'camera', zoom: 1, x: 160, y: 90 },
      { type: 'place', actor: 'sakiko', waypoint: 'upper_right_lamp', flipX: false, anim: 'idle', expr: 'cold', bubble: 'none' },
      { type: 'place', actor: 'soyo', waypoint: 'upper_pavilion', flipX: false, anim: 'idle', expr: 'anxious', bubble: 'none' },
      { type: 'place', actor: 'mutsumi', x: 64, y: 85, flipX: false, anim: 'idle', expr: 'poker', bubble: 'none' },
      { type: 'say', speaker: 'narrator', text: '《春日影》風波的隔日傍晚，飛鳥山公園被暮色與路燈光影籠罩……' },

      // Sakiko descends right stone stairs; Mutsumi & Soyo descend left slope
      { type: 'move', actor: 'sakiko', x: 230, y: 148, speed: 46, wait: false },
      { type: 'move', actor: 'mutsumi', x: 138, y: 142, speed: 40, wait: false },
      { type: 'move', actor: 'soyo', x: 196, y: 152, speed: 42, wait: true },
      { type: 'pose', actor: 'sakiko', flipX: true, anim: 'idle', expr: 'cold', bubble: 'none' },
      { type: 'pose', actor: 'soyo', flipX: false, anim: 'talk', expr: 'gentle', bubble: 'none' },
      { type: 'pose', actor: 'mutsumi', flipX: false, anim: 'peek', expr: 'poker', bubble: 'dots' },

      { type: 'camera', zoom: 1.35, x: 204, y: 126 },
      { type: 'say', speaker: 'soyo', text: '「祥醬，謝謝你今天願意來見我。請不要生睦醬的氣，是我硬是拜託她想來祥醬的家的。」', pain: 14 },
      { type: 'pose', actor: 'soyo', anim: 'talk', expr: 'anxious', bubble: 'sweat' },
      { type: 'say', speaker: 'soyo', text: '「抱歉，無論怎樣都想當面道歉。真的沒打算演奏《春日影》的，那天預定的只有1首曲子，我也沒想演奏的。」', pain: 18 },
      { type: 'say', speaker: 'soyo', text: '「但是，演奏都已經開始了，實在沒有辦法。抱歉，一定傷害到祥醬你了吧。」', pain: 22 },
      { type: 'say', speaker: 'soyo', text: '「我想你不原諒也是當然的。擅自演奏了我們重要的曲子，真的很抱歉。」', pain: 26 },

      { type: 'pose', actor: 'sakiko', flipX: true, anim: 'turnaway', expr: 'disgust', bubble: 'none' },
      { type: 'say', speaker: 'sakiko', text: '「裝作一副為了別人的樣子啊。想演奏是你們的自由，隨你們喜歡。」', pain: 30 },

      { type: 'pose', actor: 'soyo', anim: 'idle', expr: 'anxious', bubble: 'none' },
      { type: 'say', speaker: 'soyo', text: '「但是，《春日影》是CRYCHIC重要的……」', pain: 33 },

      { type: 'pose', actor: 'sakiko', flipX: true, anim: 'idle', expr: 'cold', bubble: 'none' },
      { type: 'say', speaker: 'sakiko', text: '「直到現在還執迷於過去，真讓人看不下去。差不多，你也該忘記了吧。」', pain: 38 },

      // ==================== ACT 2 ====================
      { type: 'actBanner', actId: 'act2', title: '第二幕', subtitle: '命運共同體與沉默的睦' },
      { type: 'scene', mood: 'twilight', bgm: 'tension', pain: 42, chaos: 0 },
      { type: 'camera', zoom: 1.35, x: 204, y: 126 },
      { type: 'pose', actor: 'soyo', flipX: false, anim: 'talk', expr: 'anxious', bubble: 'none' },
      { type: 'say', speaker: 'soyo', text: '「為什麼？為什麼要說忘記這種話呢？我們，以前感情明明那麼好。」', pain: 45 },
      { type: 'say', speaker: 'soyo', text: '「每天都開心，大家在一起，現在卻各奔東西也太奇怪了吧。『樂隊是命運共同體』，這麼說的人不正是祥醬嗎？」', pain: 49 },

      { type: 'pose', actor: 'sakiko', flipX: true, anim: 'idle', expr: 'cold', bubble: 'none' },
      { type: 'say', speaker: 'sakiko', text: '「命運……？那麼，那個樂隊算什麼？」', pain: 52 },

      { type: 'pose', actor: 'soyo', anim: 'plead', expr: 'shock', bubble: 'exclamation' },
      { type: 'say', speaker: 'soyo', text: '「不是的！」', pain: 55 },

      { type: 'fx', sfx: 'shock', shake: 4, flash: 0.22 },
      { type: 'pose', actor: 'sakiko', flipX: true, anim: 'accuse', expr: 'glare', bubble: 'anger' },
      { type: 'say', speaker: 'sakiko', text: '「哪裡不是？言語和行動相互矛盾，CRYCHIC已經分崩離析了，絕對不可能復活。」', pain: 59 },

      { type: 'pose', actor: 'soyo', flipX: false, anim: 'talk', expr: 'desperate', bubble: 'sweat' },
      { type: 'say', speaker: 'soyo', text: '「為什麼？拜託了，我想讓CRYCHIC重新開始。想回去我們那時候的快樂時光。」', pain: 62 },
      { type: 'say', speaker: 'soyo', text: '「燈醬和立希醬也是這麼期望的，我也打算找睦醬和祥醬回來的。」', pain: 65 },

      // Pan slightly left to include Mutsumi
      { type: 'camera', zoom: 1.4, x: 184, y: 126 },
      { type: 'pose', actor: 'sakiko', flipX: true, anim: 'idle', expr: 'cold', bubble: 'none' },
      { type: 'say', speaker: 'sakiko', text: '「是這樣一回事嗎？」', pain: 66 },

      { type: 'pose', actor: 'mutsumi', flipX: false, anim: 'talk', expr: 'guilty', bubble: 'dots' },
      { type: 'say', speaker: 'mutsumi', text: '「我……」', pain: 68 },

      // Soyo turns head left toward Mutsumi in shock
      { type: 'fx', sfx: 'shock', shake: 3 },
      { type: 'pose', actor: 'soyo', flipX: true, anim: 'idle', expr: 'shock', bubble: 'exclamation' },
      { type: 'say', speaker: 'narrator', text: '（爽世扭過頭看著睦，神情震驚）' },

      { type: 'pose', actor: 'soyo', flipX: false, anim: 'talk', expr: 'desperate', bubble: 'sweat' },
      { type: 'say', speaker: 'soyo', text: '「為什麼，只有我這麼想嗎？但是，發起CRYCHIC的是祥醬啊。」', pain: 70 },

      { type: 'pose', actor: 'sakiko', flipX: true, anim: 'turnaway', expr: 'cold', bubble: 'none' },
      { type: 'say', speaker: 'sakiko', text: '「正因如此，我已經親手將她結束了。」', pain: 72 },

      { type: 'pose', actor: 'soyo', flipX: false, anim: 'plead', expr: 'desperate', bubble: 'none' },
      { type: 'say', speaker: 'soyo', text: '「沒有結束！我一直為了CRYCHIC努力著。」', pain: 74 },

      { type: 'pose', actor: 'sakiko', flipX: true, anim: 'idle', expr: 'disgust', bubble: 'none' },
      { type: 'say', speaker: 'sakiko', text: '「誰也沒有求你那樣做。這是最後通牒，從現在開始，不要再和我扯上關係了。」', pain: 76 },

      // ==================== ACT 3 ====================
      { type: 'actBanner', actId: 'act3', title: '第三幕', subtitle: '追逐與驚天一跪' },
      { type: 'scene', mood: 'twilight', bgm: 'tension', pain: 78, chaos: 0 },
      { type: 'camera', zoom: 1.4, x: 194, y: 130 },

      // Sakiko walks right past Soyo toward the left exit
      { type: 'move', actor: 'sakiko', x: 172, y: 154, speed: 44, wait: true },
      { type: 'pose', actor: 'sakiko', flipX: true, anim: 'turnaway', expr: 'cold', bubble: 'none' },
      { type: 'say', speaker: 'narrator', text: '（祥子離開現場，經過了爽世的身邊）' },

      // Soyo turns around facing Sakiko's retreating back
      { type: 'pose', actor: 'soyo', flipX: true, anim: 'plead', expr: 'desperate', bubble: 'exclamation' },
      { type: 'say', speaker: 'narrator', text: '（爽世轉過頭，對著背對自己的祥子）' },
      { type: 'say', speaker: 'soyo', text: '「等等，不要走！」', pain: 80 },
      { type: 'say', speaker: 'soyo', text: '「不是的！我，真的對大家很重視，最喜歡了。不要！」', pain: 82 },

      // Soyo chases up beside Sakiko and grabs her right hand
      { type: 'move', actor: 'soyo', x: 188, y: 154, speed: 62, wait: true },
      { type: 'pose', actor: 'soyo', flipX: true, anim: 'plead', expr: 'desperate', bubble: 'sweat' },
      { type: 'say', speaker: 'narrator', text: '（爽世追上去抱住了祥子的右手）' },
      { type: 'say', speaker: 'soyo', text: '「拜託了！（歐內蓋！）要是沒有祥醬你們的話，我……（瓦塔西）」', pain: 85 },

      { type: 'pose', actor: 'sakiko', flipX: false, anim: 'idle', expr: 'cold', bubble: 'none' },
      { type: 'say', speaker: 'sakiko', text: '「放開。」', pain: 87 },

      // Iconic Kneel
      { type: 'scene', mood: 'twilight', bgm: 'climax_grief', pain: 90, chaos: 0 },
      { type: 'camera', zoom: 1.65, x: 184, y: 134 },
      { type: 'fx', sfx: 'kneel', shake: 6, flash: 0.4, vignette: 0.65 },
      { type: 'pose', actor: 'soyo', flipX: true, anim: 'kneel', expr: 'desperate', bubble: 'sweat' },
      { type: 'say', speaker: 'narrator', text: '（爽世跪在地上，繼續曳著祥子的手）' },
      { type: 'say', speaker: 'soyo', text: '「要怎麼做才能回來？只要是我能做的，我什麼都願意做！」', pain: 92 },
      { type: 'pose', actor: 'mutsumi', anim: 'peek', expr: 'shock', bubble: 'exclamation' },
      { type: 'wait', duration: 0.7 },

      // ==================== ACT 4 ====================
      { type: 'actBanner', actId: 'act4', title: '第四幕', subtitle: '正論處刑與決裂' },
      { type: 'scene', mood: 'midnight', bgm: 'climax_grief', pain: 94, chaos: 0 },
      { type: 'camera', zoom: 1.65, x: 184, y: 134 },

      { type: 'pose', actor: 'sakiko', flipX: false, anim: 'accuse', expr: 'glare', bubble: 'anger' },
      { type: 'say', speaker: 'sakiko', text: '「你是抱著多大的覺悟說出這種話的？區區一介學生，有辦法背負他人的人生嗎？」', pain: 95 },
      { type: 'say', speaker: 'sakiko', text: '「『什麼都願意做』就是這麼沉重的話，做不到的事情就不要說出口。」', pain: 97 },

      { type: 'pose', actor: 'soyo', flipX: true, anim: 'kneel', expr: 'desperate', bubble: 'sweat' },
      { type: 'say', speaker: 'soyo', text: '「但是，我真的……」', pain: 98 },

      // Sakiko flings off Soyo's hand
      { type: 'fx', sfx: 'shakeoff', shake: 5, flash: 0.28, vignette: 0.62 },
      { type: 'pose', actor: 'sakiko', flipX: false, anim: 'shakeoff', expr: 'disgust', bubble: 'none' },
      { type: 'move', actor: 'soyo', x: 198, y: 154, speed: 55, wait: false },
      { type: 'pose', actor: 'soyo', flipX: true, anim: 'kneel', expr: 'shock', bubble: 'broken' },
      { type: 'say', speaker: 'narrator', text: '（祥子甩開爽世的手）' },

      // Fatal Line
      { type: 'scene', mood: 'midnight', bgm: 'silence', pain: 100, chaos: 0 },
      { type: 'fx', sfx: 'shock', shake: 4, vignette: 0.72 },
      { type: 'pose', actor: 'sakiko', flipX: false, anim: 'talk', expr: 'disgust', bubble: 'none' },
      { type: 'say', speaker: 'sakiko', text: '「你這個人，滿腦子都只想著自己呢。」', pain: 100 },

      { type: 'pose', actor: 'soyo', flipX: true, anim: 'kneel', expr: 'hollow', bubble: 'broken' },
      { type: 'say', speaker: 'soyo', text: '「誒……？」', pain: 100 },

      // Sakiko departs up the left slope and across upper terrace behind the stone wall
      { type: 'pose', actor: 'soyo', flipX: true, anim: 'breakdown', expr: 'hollow', bubble: 'broken' },
      { type: 'pose', actor: 'mutsumi', flipX: false, anim: 'lookdown', expr: 'guilty', bubble: 'dots' },
      { type: 'camera', zoom: 1, x: 160, y: 90 },
      { type: 'fx', vignette: 0.42 },
      { type: 'move', actor: 'sakiko', waypoint: 'upper_pavilion', speed: 46, wait: true },
      { type: 'pose', actor: 'sakiko', flipX: true, anim: 'turnaway', expr: 'cold', bubble: 'none' },
      { type: 'say', speaker: 'narrator', text: '（祥子走離鏡頭，留下暗淡夜光中站著的睦、以及跪下的爽世）' },
      { type: 'wait', duration: 0.5 },

      {
        type: 'ending',
        title: '🎬 正史：冰冷的飛鳥山',
        subtitle: 'CANONICAL ENDING · EPISODE 8',
        painScore: 100,
        chaosScore: 0,
        review: '從〈春日影〉的道歉一路走到跪地哀求，最後只換來一句「你這個人，滿腦子都只想著自己呢。」CRYCHIC 徹底結束了。'
      }
    ]
  };

  root.Scripts.canon = CANON_SCRIPT;
})(window);
