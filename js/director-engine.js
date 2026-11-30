(function (global) {
  'use strict';

  var root = global.Asukayama = global.Asukayama || {};

  function resolvePoint(spec) {
    var Stage = root.Stage;
    if (spec.waypoint && Stage && Stage.WAYPOINTS[spec.waypoint]) {
      var wp = Stage.WAYPOINTS[spec.waypoint];
      return { x: wp.x, y: wp.y };
    }
    return { x: spec.x || 160, y: spec.y || 148 };
  }

  function createDirectorEngine(callbacks) {
    var cb = callbacks || {};
    var Chars = root.Characters;
    var Stage = root.Stage;
    var Audio = root.AudioEngine;
    var Chaos = root.ChaosMods;

    var script = null;
    var status = 'idle'; // 'idle' | 'playing' | 'paused' | 'ended'
    var stepIndex = 0;
    var interruptQueue = [];

    var currentActId = 'act1';
    var currentActLabel = '第一幕：飛鳥山的夜晚';
    var mood = 'twilight';
    var pain = 0;
    var chaos = 0;
    var speed = 1;
    var autoAdvance = true;
    var cameraOverride = 'auto'; // 'auto' | 'full' | 'soyo' | 'sakiko' | 'mutsumi'
    var uniformMode = 'ep8';     // 'ep8' | 'winter' | 'summer'
    var showOutline = true;
    var timeTick = 0;

    // Pre-shoot modifier toggles & runtime chaos tags
    var activeMods = {};
    var triggeredTags = {};
    var danmakuTimer = 0;
    var danmakuIdx = 0;
    var sayCount = 0;

    // Visual FX state passed to Stage.render
    var fxState = {
      rain: false,
      neonLights: false,
      lightningTimer: 0,
      lightningX: 200,
      shockwaves: [],
      cucumbers: [],
      tram: null,
      shouts: []
    };

    // Camera state in 320x180 world coordinates
    var cameraTarget = { zoom: 1, x: 160, y: 90 };
    var cameraCurrent = { zoom: 1, x: 160, y: 90 };

    // Theater FX
    var shakeMag = 0;
    var flashAlpha = 0;
    var vignetteAlpha = 0.25;
    var banner = null;
    var ending = null;

    // Step blocking state
    var waitTimer = 0;
    var waitingForActor = null;
    var dialogue = null;

    var actors = {};
    var actorOrder = ['soyo', 'sakiko', 'mutsumi', 'anon', 'raana', 'tomori', 'taki'];

    function emit(name, payload) {
      if (cb[name]) cb[name](payload);
    }

    function initActors() {
      actors = {};
      actorOrder.forEach(function (id) {
        var def = Chars[id];
        if (!def) return;
        actors[id] = {
          id: id,
          charDef: def,
          visible: (id === 'soyo' || id === 'sakiko' || id === 'mutsumi'),
          x: 160,
          y: 148,
          yOffset: 0,
          baseYOffset: 0,
          vy: 0,
          flipX: false,
          animation: 'idle',
          restAnimation: 'idle',
          frameIndex: 0,
          animTimer: 0,
          expression: Object.keys(def.expressions)[0],
          palette: def.defaultPalette,
          bubble: 'none',
          path: [],
          moveSpeed: 44,
          showOutline: showOutline,
          showFloorSpot: false
        };
      });
      applyUniformMode();
    }

    function applyUniformMode() {
      actorOrder.forEach(function (id) {
        var a = actors[id];
        if (!a) return;
        if (uniformMode === 'ep8') {
          if (id === 'raana') a.palette = 'casual';
          else if (id === 'sakiko' || id === 'anon' || id === 'tomori' || id === 'taki') a.palette = 'summer';
          else a.palette = 'winter';
        } else {
          if (id === 'raana') {
            a.palette = (uniformMode === 'winter') ? 'school' : 'casual';
          } else {
            a.palette = uniformMode;
          }
        }
        a.showOutline = showOutline;
      });
    }

    function computeBaseChaos() {
      if (!Chaos) return 0;
      var total = 0;
      Chaos.MODIFIERS.forEach(function (m) {
        if (activeMods[m.id]) total += m.chaosWeight;
      });
      return Math.min(100, total);
    }

    function resetFxAndTags() {
      fxState = {
        rain: !!activeMods.haruhikage_thunder,
        neonLights: !!activeMods.variety_show,
        lightningTimer: 0,
        lightningX: 200,
        shockwaves: [],
        cucumbers: [],
        tram: null,
        shouts: []
      };
      triggeredTags = {};
      Object.keys(activeMods).forEach(function (k) {
        if (activeMods[k]) triggeredTags[k] = true;
      });
      chaos = computeBaseChaos();
      danmakuTimer = 0;
      sayCount = 0;
      interruptQueue = [];
    }

    function setupGuestActorsForScene() {
      if (actors.anon) {
        actors.anon.visible = !!activeMods.anon_stream;
        if (actors.anon.visible) {
          actors.anon.x = 248;
          actors.anon.y = 158;
          actors.anon.flipX = true;
          actors.anon.animation = 'stream';
          actors.anon.restAnimation = 'stream';
          actors.anon.expression = 'cheerful';
          actors.anon.bubble = 'none';
          actors.anon.path = [];
        }
      }
      if (actors.raana) {
        actors.raana.visible = !!activeMods.raana_guitar;
        if (actors.raana.visible) {
          actors.raana.x = 108;
          actors.raana.y = 148;
          actors.raana.flipX = false;
          actors.raana.animation = 'parfait';
          actors.raana.restAnimation = 'parfait';
          actors.raana.expression = 'munch';
          actors.raana.bubble = 'none';
          actors.raana.path = [];
        }
      }
      if (actors.tomori) {
        actors.tomori.visible = !!activeMods.tomori_poem;
        if (actors.tomori.visible) {
          actors.tomori.x = 154;
          actors.tomori.y = 162;
          actors.tomori.flipX = false;
          actors.tomori.animation = 'notebook';
          actors.tomori.restAnimation = 'notebook';
          actors.tomori.expression = 'shy';
          actors.tomori.bubble = 'none';
          actors.tomori.path = [];
        }
      }
      if (actors.taki) {
        actors.taki.visible = !!activeMods.taki_backup;
        if (actors.taki.visible) {
          actors.taki.x = 258;
          actors.taki.y = 146;
          actors.taki.flipX = true;
          actors.taki.animation = 'idle';
          actors.taki.restAnimation = 'idle';
          actors.taki.expression = 'annoyed';
          actors.taki.bubble = 'none';
          actors.taki.path = [];
        }
      }
    }

    function applySetup(setup) {
      if (!setup) return;
      mood = setup.mood || 'twilight';
      if (typeof setup.pain === 'number') pain = setup.pain;
      if (setup.camera) {
        cameraTarget = { zoom: setup.camera.zoom || 1, x: setup.camera.x || 160, y: setup.camera.y || 90 };
        cameraCurrent = { zoom: cameraTarget.zoom, x: cameraTarget.x, y: cameraTarget.y };
      }
      if (setup.bgm && Audio) {
        Audio.setBgm(setup.bgm);
      }
      if (setup.actors) {
        Object.keys(setup.actors).forEach(function (origId) {
          var targetId = Chaos ? Chaos.mapActorForSwap(origId, activeMods) : origId;
          var cfg = setup.actors[origId];
          var a = actors[targetId];
          if (!a) return;
          var pt = resolvePoint(cfg);
          a.x = pt.x;
          a.y = pt.y;
          a.flipX = !!cfg.flipX;

          var mapped = (Chaos && activeMods.role_swap)
            ? Chaos.mapAnimAndExprForSwap(targetId, cfg.animation, cfg.expression)
            : { anim: cfg.animation, expr: cfg.expression, isKneelCrouch: false };

          a.animation = mapped.anim || 'idle';
          a.restAnimation = a.animation;
          a.baseYOffset = mapped.isKneelCrouch ? 6 : 0;
          a.yOffset = a.baseYOffset;
          a.expression = mapped.expr || a.expression;
          a.bubble = cfg.bubble || 'none';
          a.path = [];
          a.frameIndex = 0;
        });
      }
      setupGuestActorsForScene();
    }

    function loadScript(scriptDef) {
      script = scriptDef;
      initActors();
      resetFxAndTags();
      status = 'idle';
      stepIndex = 0;
      banner = null;
      ending = null;
      dialogue = null;
      waitTimer = 0;
      waitingForActor = null;
      shakeMag = 0;
      flashAlpha = 0;
      vignetteAlpha = 0.25;

      if (script && script.acts && script.acts.length > 0) {
        currentActId = script.acts[0].id;
        currentActLabel = script.acts[0].label;
        applySetup(script.acts[0].setup);
      }
      emit('onStateChange', getSnapshot());
    }

    function findActStepIndex(actId) {
      if (!script || !script.steps) return 0;
      for (var i = 0; i < script.steps.length; i++) {
        var st = script.steps[i];
        if (st.type === 'actBanner' && st.actId === actId) return i;
      }
      return 0;
    }

    function start() {
      if (!script) return;
      if (Audio) {
        Audio.unlock();
        Audio.playSfx('clapper');
      }
      loadScript(script);
      status = 'playing';
      processImmediateSteps();
      emit('onStateChange', getSnapshot());
    }

    function jumpToAct(actId) {
      if (!script) return;
      if (Audio) {
        Audio.unlock();
        Audio.playSfx('clapper');
      }
      var actObj = null;
      for (var i = 0; i < script.acts.length; i++) {
        if (script.acts[i].id === actId) {
          actObj = script.acts[i];
          break;
        }
      }
      if (!actObj) return;

      initActors();
      resetFxAndTags();
      banner = null;
      ending = null;
      dialogue = null;
      waitTimer = 0;
      waitingForActor = null;
      shakeMag = 0;
      flashAlpha = 0;
      vignetteAlpha = 0.25;

      currentActId = actObj.id;
      currentActLabel = actObj.label;
      applySetup(actObj.setup);

      stepIndex = findActStepIndex(actId);
      status = 'playing';
      emit('onActChange', { id: currentActId, label: currentActLabel });
      processImmediateSteps();
      emit('onStateChange', getSnapshot());
    }

    // ==================== CHAOS HELPERS ====================

    function addShout(text, x, y, color) {
      fxState.shouts.push({ text: text, x: x, y: y, color: color || '#ffd166', life: 1.4 });
    }

    function launchActor(a, vx, vy) {
      if (!a || !a.visible) return;
      a.vy = vy || -125;
      if (vx && Stage) {
        var target = Stage.clampToWalkable(a.x + vx, a.y);
        a.x = target.x;
        a.y = target.y;
      }
    }

    function triggerLightning(targetX) {
      fxState.lightningTimer = 0.42;
      fxState.lightningX = typeof targetX === 'number' ? targetX : (140 + Math.random() * 110);
      flashAlpha = Math.max(flashAlpha, 0.72);
      shakeMag = Math.max(shakeMag, 6);
      if (Audio) Audio.playSfx('thunder');
      chaos = Math.min(100, chaos + 8);
    }

    function triggerGravityKneel(sourceActor) {
      if (!sourceActor) return;
      fxState.shockwaves.push({ x: sourceActor.x, y: sourceActor.y, r: 8, alpha: 0.95 });
      shakeMag = Math.max(shakeMag, 9);
      if (Audio) Audio.playSfx('boing');
      addShout('重力場展開!!', sourceActor.x, sourceActor.y - 38, '#f5d873');
      actorOrder.forEach(function (id) {
        var a = actors[id];
        if (!a || !a.visible || a.id === sourceActor.id) return;
        var dir = a.x >= sourceActor.x ? 18 : -18;
        launchActor(a, dir, -120);
        addShout('嗚哇!!', a.x, a.y - 40, '#ff85a8');
      });
    }

    function spawnCucumbers(count) {
      for (var i = 0; i < (count || 20); i++) {
        fxState.cucumbers.push({
          x: 24 + Math.random() * 272,
          y: -10 - Math.random() * 70,
          vy: 45 + Math.random() * 55,
          groundY: 122 + Math.random() * 48
        });
      }
    }

    function pushInterruptsForBeat(step) {
      if (step.type === 'actBanner' && step.actId === 'act2' && activeMods.raana_guitar && actors.raana) {
        interruptQueue.push(
          { type: 'place', actor: 'raana', x: 116, y: 152, flipX: false, anim: 'guitar', expr: 'play', bubble: 'none', rawActor: true },
          { type: 'fx', sfx: 'guitar_strum', shake: 3 },
          { type: 'scene', bgm: 'haruhikage_8bit' },
          { type: 'say', speaker: 'raana', text: '「♪～（要樂奈突然走進廣場坐在噴泉旁，現場彈起 8-bit〈春日影〉！）」', rawSpeaker: true }
        );
      }

      if (step.type === 'actBanner' && step.actId === 'act2' && activeMods.taki_backup && actors.taki) {
        interruptQueue.push(
          { type: 'move', actor: 'taki', x: 242, y: 146, speed: 72, wait: true, rawActor: true },
          { type: 'fx', sfx: 'drum_fill', shake: 4 },
          { type: 'pose', actor: 'taki', flipX: true, anim: 'glare', expr: 'glare', bubble: 'anger', rawActor: true },
          { type: 'say', speaker: 'taki', text: '「喂、豐川祥子！你剛才說『隨你們喜歡』是什麼意思啊？！蛤？！」', rawSpeaker: true },
          { type: 'pose', actor: 'taki', flipX: true, anim: 'drumsticks', expr: 'annoyed', bubble: 'none', rawActor: true }
        );
      }

      if (step.type === 'actBanner' && step.actId === 'act3' && activeMods.anon_stream && actors.anon) {
        interruptQueue.push(
          { type: 'move', actor: 'anon', x: 218, y: 158, speed: 68, wait: true, rawActor: true },
          { type: 'pose', actor: 'anon', flipX: true, anim: 'selfie', expr: 'wink', bubble: 'none', rawActor: true },
          { type: 'say', speaker: 'anon', text: '「各位直播觀眾快看！！爽世跟小祥的氣氛突然進入最高潮啦☆ 趕快按讚訂閱！」', rawSpeaker: true },
          { type: 'pose', actor: 'anon', flipX: true, anim: 'stream', expr: 'cheerful', rawActor: true }
        );
      }

      if (step.type === 'actBanner' && step.actId === 'act3' && activeMods.tomori_poem && actors.tomori) {
        interruptQueue.push(
          { type: 'move', actor: 'tomori', x: 174, y: 162, speed: 60, wait: true, rawActor: true },
          { type: 'fx', sfx: 'poem_chime', shake: 0 },
          { type: 'pose', actor: 'tomori', flipX: false, anim: 'sing', expr: 'recite', bubble: 'none', rawActor: true },
          { type: 'say', speaker: 'tomori', text: '「……對不起，我不知道怎麼說才好……但是，就算迷路了，我也想跟大家一起前進……（遞出創可貼）」', rawSpeaker: true },
          { type: 'pose', actor: 'tomori', flipX: false, anim: 'bandaid', expr: 'earnest', bubble: 'none', rawActor: true }
        );
      }
    }

    function nextScriptStep() {
      if (interruptQueue.length > 0) {
        return interruptQueue.shift();
      }
      if (script && stepIndex < script.steps.length) {
        return script.steps[stepIndex++];
      }
      return null;
    }

    function processImmediateSteps() {
      while (status === 'playing') {
        var step = nextScriptStep();
        if (!step) return;

        if (step.type === 'actBanner') {
          currentActId = step.actId;
          for (var a = 0; a < script.acts.length; a++) {
            if (script.acts[a].id === step.actId) {
              currentActLabel = script.acts[a].label;
              break;
            }
          }
          banner = {
            title: step.title,
            subtitle: step.subtitle,
            timer: 0,
            duration: 1.45
          };
          emit('onActChange', { id: currentActId, label: currentActLabel });
          pushInterruptsForBeat(step);
          return;
        }

        if (step.type === 'scene') {
          if (step.mood) mood = step.mood;
          if (typeof step.pain === 'number') pain = step.pain;
          if (step.bgm && Audio) {
            var targetBgm = activeMods.raana_guitar && (currentActId === 'act2' || currentActId === 'act3')
              ? 'haruhikage_8bit'
              : step.bgm;
            Audio.setBgm(targetBgm);
          }
          continue;
        }

        if (step.type === 'camera') {
          cameraTarget = {
            zoom: step.zoom || 1,
            x: typeof step.x === 'number' ? step.x : 160,
            y: typeof step.y === 'number' ? step.y : 90
          };
          continue;
        }

        if (step.type === 'fx') {
          if (step.sfx && Audio) Audio.playSfx(step.sfx);
          if (typeof step.shake === 'number') shakeMag = Math.max(shakeMag, step.shake);
          if (typeof step.flash === 'number') flashAlpha = Math.max(flashAlpha, step.flash);
          if (typeof step.vignette === 'number') vignetteAlpha = step.vignette;
          continue;
        }

        if (step.type === 'place') {
          var placeId = step.rawActor ? step.actor : (Chaos ? Chaos.mapActorForSwap(step.actor, activeMods) : step.actor);
          var pa = actors[placeId];
          if (pa) {
            var pt = resolvePoint(step);
            pa.x = pt.x;
            pa.y = pt.y;
            if (typeof step.flipX === 'boolean') pa.flipX = step.flipX;
            var mappedP = (!step.rawActor && Chaos && activeMods.role_swap)
              ? Chaos.mapAnimAndExprForSwap(placeId, step.anim, step.expr)
              : { anim: step.anim, expr: step.expr, isKneelCrouch: false };
            if (mappedP.anim) {
              pa.animation = mappedP.anim;
              pa.restAnimation = mappedP.anim;
              pa.frameIndex = 0;
            }
            pa.baseYOffset = mappedP.isKneelCrouch ? 6 : 0;
            pa.yOffset = pa.baseYOffset;
            if (mappedP.expr) pa.expression = mappedP.expr;
            if (step.bubble) pa.bubble = step.bubble;
            pa.path = [];
          }
          continue;
        }

        if (step.type === 'pose') {
          var poseId = step.rawActor ? step.actor : (Chaos ? Chaos.mapActorForSwap(step.actor, activeMods) : step.actor);
          var po = actors[poseId];
          if (po) {
            if (typeof step.flipX === 'boolean') po.flipX = step.flipX;
            var mappedPo = (!step.rawActor && Chaos && activeMods.role_swap)
              ? Chaos.mapAnimAndExprForSwap(poseId, step.anim, step.expr)
              : { anim: step.anim, expr: step.expr, isKneelCrouch: false };

            if (mappedPo.anim) {
              po.animation = mappedPo.anim;
              po.restAnimation = mappedPo.anim;
              po.frameIndex = 0;
            }
            po.baseYOffset = mappedPo.isKneelCrouch ? 6 : 0;
            if (po.vy === 0) po.yOffset = po.baseYOffset;
            if (mappedPo.expr) po.expression = mappedPo.expr;
            if (step.bubble) po.bubble = step.bubble;

            if (activeMods.gravity_kneel && step.anim === 'kneel') {
              triggerGravityKneel(po);
            }
          }
          continue;
        }

        if (step.type === 'move') {
          var moveId = step.rawActor ? step.actor : (Chaos ? Chaos.mapActorForSwap(step.actor, activeMods) : step.actor);
          var ma = actors[moveId];
          if (ma && Stage) {
            var dest = resolvePoint(step);
            ma.path = Stage.planPath(ma.x, ma.y, dest.x, dest.y);
            ma.moveSpeed = step.speed || 44;
            if (ma.path.length > 0) {
              ma.animation = 'walk';
            }
            if (step.wait) {
              waitingForActor = ma.id;
              return;
            }
          }
          continue;
        }

        if (step.type === 'wait') {
          waitTimer = step.duration || 0.5;
          return;
        }

        if (step.type === 'say') {
          if (typeof step.pain === 'number') pain = step.pain;

          var rawSpeaker = step.speaker || 'narrator';
          var spId = (step.rawSpeaker || rawSpeaker === 'narrator')
            ? rawSpeaker
            : (Chaos ? Chaos.mapActorForSwap(rawSpeaker, activeMods) : rawSpeaker);

          var rawText = step.text || '';
          var finalText = rawText;

          // Mutsumi cucumber awakening override
          if (activeMods.mutsumi_cucumber && spId === 'mutsumi' && !step.rawSpeaker) {
            actors.mutsumi.animation = 'cucumber';
            actors.mutsumi.restAnimation = 'cucumber';
            actors.mutsumi.expression = 'poker';
            finalText = '「……比起這個，要吃小黃瓜嗎？我自己種的，很脆喔。」';
            addShout('買根小黃瓜吧!', actors.mutsumi.x, actors.mutsumi.y - 38, '#8cd49e');
          }

          // Haruhikage thunder check (before corporate filter renames it!)
          if (activeMods.haruhikage_thunder && (rawText.indexOf('春日影') !== -1 || rawText.indexOf('CRYCHIC') !== -1)) {
            var boltTarget = actors[spId] ? actors[spId].x : 196;
            triggerLightning(boltTarget);
          }

          // Corporate filter translation
          if (Chaos && !step.rawSpeaker) {
            finalText = Chaos.transformDialogue(spId, finalText, activeMods);
          }

          // Variety show laugh track on dramatic lines
          sayCount += 1;
          if (activeMods.variety_show && spId !== 'narrator' && pain >= 45 && sayCount % 2 === 1) {
            if (Audio) Audio.playSfx('laugh_track');
            if (actors.mutsumi) addShout('草www', actors.mutsumi.x, actors.mutsumi.y - 38, '#78e06c');
            if (actors.anon && actors.anon.visible) addShout('神回!!', actors.anon.x, actors.anon.y - 38, '#ff85a8');
          }

          var spChar = Chars[spId];
          dialogue = {
            speaker: spId,
            speakerName: spChar ? spChar.name : '旁白',
            tagBg: spChar ? (spChar.tagBg || '#2b4570') : '#242b42',
            tagColor: spChar ? (spChar.imageColor || '#eef5ff') : '#cfd8f0',
            text: finalText,
            shown: 0,
            charTimer: 0,
            done: false,
            autoTimer: 0
          };
          emit('onDialogue', dialogue);
          emit('onStateChange', getSnapshot());
          return;
        }

        if (step.type === 'ending') {
          if (typeof step.painScore === 'number') pain = step.painScore;
          var resolved = Chaos
            ? Chaos.resolveEnding(triggeredTags, pain, chaos)
            : {
                id: 'canon',
                title: step.title,
                subtitle: step.subtitle,
                painScore: pain,
                chaosScore: chaos,
                review: step.review
              };
          if (Chaos) Chaos.saveUnlockedEnding(resolved.id);
          ending = resolved;
          status = 'ended';
          emit('onEnding', ending);
          emit('onStateChange', getSnapshot());
          return;
        }
      }
    }

    function triggerLiveAction(actionId) {
      if (!Chaos) return;
      if (Audio) Audio.unlock();
      if (status === 'idle') {
        start();
      } else if (status === 'paused') {
        resume();
      }

      var actionMeta = null;
      for (var i = 0; i < Chaos.LIVE_ACTIONS.length; i++) {
        if (Chaos.LIVE_ACTIONS[i].id === actionId) {
          actionMeta = Chaos.LIVE_ACTIONS[i];
          break;
        }
      }
      if (!actionMeta) return;

      triggeredTags[actionId] = true;
      chaos = Math.min(100, chaos + actionMeta.chaosAdd);

      if (actionId === 'force_kneel') {
        if (Audio) Audio.playSfx('kneel');
        shakeMag = Math.max(shakeMag, 6);
        actorOrder.forEach(function (id) {
          var a = actors[id];
          if (!a || !a.visible) return;
          if (id === 'soyo') {
            a.animation = 'kneel';
            a.restAnimation = 'kneel';
            a.expression = 'desperate';
          } else {
            a.baseYOffset = 7;
            a.yOffset = 7;
          }
          addShout('對不起!', a.x, a.y - 36, a.charDef.imageColor);
        });
        if (activeMods.gravity_kneel && actors.soyo) {
          triggerGravityKneel(actors.soyo);
        }
      } else if (actionId === 'cucumber_rain') {
        if (Audio) Audio.playSfx('boing');
        spawnCucumbers(26);
        addShout('🥒 小黃瓜空投!', 160, 44, '#8cd49e');
        if (actors.mutsumi) {
          actors.mutsumi.animation = 'cucumber';
          actors.mutsumi.restAnimation = 'cucumber';
        }
      } else if (actionId === 'tram_rush') {
        if (Audio) Audio.playSfx('tram_horn');
        shakeMag = Math.max(shakeMag, 5);
        fxState.tram = { x: 336, y: 156, vx: -230, hitMap: {} };
        addShout('🚃 都電來了!!', 260, 120, '#ffd166');
      } else if (actionId === 'manual_lightning') {
        var targets = actorOrder.filter(function (id) { return actors[id] && actors[id].visible; });
        var pick = targets.length ? actors[targets[Math.floor(Math.random() * targets.length)]] : null;
        triggerLightning(pick ? pick.x : 196);
        if (pick) addShout('⚡ 天譴!', pick.x, pick.y - 40, '#a8dcff');
      } else if (actionId === 'surprise_haruhikage') {
        if (Audio) {
          Audio.playSfx('guitar_strum');
          Audio.setBgm('haruhikage_8bit');
        }
        if (actors.raana) {
          actors.raana.visible = true;
          actors.raana.x = 116;
          actors.raana.y = 152;
          actors.raana.flipX = false;
          actors.raana.animation = 'guitar';
          actors.raana.restAnimation = 'guitar';
          actors.raana.expression = 'play';
        }
        if (actors.soyo) {
          actors.soyo.expression = 'shock';
          actors.soyo.bubble = 'exclamation';
          addShout('為什麼演奏春日影?!', actors.soyo.x, actors.soyo.y - 40, '#f5d873');
        }
      } else if (actionId === 'mygo_assemble') {
        if (Audio) {
          Audio.playSfx('drum_fill');
          Audio.playSfx('guitar_strum');
          Audio.setBgm('haruhikage_8bit');
        }
        shakeMag = Math.max(shakeMag, 5);
        if (actors.raana) {
          actors.raana.visible = true;
          actors.raana.x = 116;
          actors.raana.y = 152;
          actors.raana.flipX = false;
          actors.raana.animation = 'guitar';
          actors.raana.restAnimation = 'guitar';
          actors.raana.expression = 'play';
          actors.raana.path = [];
        }
        if (actors.tomori) {
          actors.tomori.visible = true;
          actors.tomori.x = 164;
          actors.tomori.y = 162;
          actors.tomori.flipX = false;
          actors.tomori.animation = 'bandaid';
          actors.tomori.restAnimation = 'bandaid';
          actors.tomori.expression = 'earnest';
          actors.tomori.path = [];
          addShout('一輩子組樂團!', actors.tomori.x, actors.tomori.y - 40, '#77bbdd');
        }
        if (actors.anon) {
          actors.anon.visible = true;
          actors.anon.x = 248;
          actors.anon.y = 158;
          actors.anon.flipX = true;
          actors.anon.animation = 'selfie';
          actors.anon.restAnimation = 'selfie';
          actors.anon.expression = 'wink';
          actors.anon.path = [];
        }
        if (actors.taki) {
          actors.taki.visible = true;
          actors.taki.x = 262;
          actors.taki.y = 146;
          actors.taki.flipX = true;
          actors.taki.animation = 'drumsticks';
          actors.taki.restAnimation = 'drumsticks';
          actors.taki.expression = 'glare';
          actors.taki.path = [];
          addShout('蛤?! 別想逃!', actors.taki.x, actors.taki.y - 40, '#8b77e8');
        }
        addShout('MyGO!!!!! 集結!!', 196, 36, '#ffe066');
      }

      emit('onStateChange', getSnapshot());
    }

    function advance() {
      if (status !== 'playing') return;

      if (banner) {
        banner = null;
        processImmediateSteps();
        emit('onStateChange', getSnapshot());
        return;
      }

      if (dialogue) {
        if (!dialogue.done) {
          dialogue.shown = dialogue.text.length;
          dialogue.done = true;
          dialogue.autoTimer = 0;
          emit('onDialogue', dialogue);
          return;
        }
        dialogue = null;
        processImmediateSteps();
        emit('onStateChange', getSnapshot());
        return;
      }

      if (waitingForActor) {
        var wa = actors[waitingForActor];
        if (wa && wa.path && wa.path.length > 0) {
          var lastPt = wa.path[wa.path.length - 1];
          wa.x = lastPt.x;
          wa.y = lastPt.y;
          wa.path = [];
          wa.animation = wa.restAnimation || 'idle';
        }
        waitingForActor = null;
        processImmediateSteps();
        emit('onStateChange', getSnapshot());
        return;
      }

      if (waitTimer > 0) {
        waitTimer = 0;
        processImmediateSteps();
        emit('onStateChange', getSnapshot());
      }
    }

    function updateActors(dt) {
      actorOrder.forEach(function (id) {
        var a = actors[id];
        if (!a || !a.visible) return;

        // Vertical knockup physics (from gravity kneel or tram impact)
        if (a.vy !== 0 || a.yOffset !== a.baseYOffset) {
          a.yOffset += a.vy * dt;
          a.vy += 380 * dt;
          if (a.yOffset >= a.baseYOffset) {
            a.yOffset = a.baseYOffset;
            a.vy = 0;
          }
        }

        // Path movement
        if (a.path && a.path.length > 0) {
          var target = a.path[0];
          var dx = target.x - a.x;
          var dy = target.y - a.y;
          var dist = Math.hypot(dx, dy);
          var stepDist = a.moveSpeed * speed * dt;

          if (dist <= stepDist) {
            a.x = target.x;
            a.y = target.y;
            a.path.shift();
            if (a.path.length === 0) {
              a.animation = (a.restAnimation && a.restAnimation !== 'walk') ? a.restAnimation : 'idle';
              if (waitingForActor === id) {
                waitingForActor = null;
                processImmediateSteps();
              }
            }
          } else {
            a.x += (dx / dist) * stepDist;
            a.y += (dy / dist) * stepDist;
            if (Math.abs(dx) > 0.25) a.flipX = dx < 0;
            a.animation = 'walk';
          }
        }

        // Sprite animation frame clock
        var animDef = a.charDef.animations[a.animation] || a.charDef.animations.idle;
        a.animTimer += dt * speed;
        var interval = 1 / Math.max(1, animDef.fps);
        if (a.animTimer >= interval) {
          a.frameIndex = (a.frameIndex + 1) % animDef.frames.length;
          a.animTimer = 0;
        }
      });
    }

    function updateFx(dt) {
      if (fxState.lightningTimer > 0) {
        fxState.lightningTimer = Math.max(0, fxState.lightningTimer - dt);
      }

      // Shockwaves
      for (var s = fxState.shockwaves.length - 1; s >= 0; s--) {
        var sw = fxState.shockwaves[s];
        sw.r += 160 * dt;
        sw.alpha -= 1.4 * dt;
        if (sw.alpha <= 0) fxState.shockwaves.splice(s, 1);
      }

      // Cucumbers
      for (var c = fxState.cucumbers.length - 1; c >= 0; c--) {
        var cu = fxState.cucumbers[c];
        cu.y += cu.vy * dt;
        cu.vy += 120 * dt;
        if (cu.y >= cu.groundY) {
          cu.y = cu.groundY;
          cu.vy = -cu.vy * 0.35;
          if (Math.abs(cu.vy) < 12) cu.vy = 0;
        }
      }
      if (fxState.cucumbers.length > 48) {
        fxState.cucumbers.splice(0, fxState.cucumbers.length - 48);
      }

      // Shouts
      for (var sh = fxState.shouts.length - 1; sh >= 0; sh--) {
        fxState.shouts[sh].y -= 10 * dt;
        fxState.shouts[sh].life -= dt;
        if (fxState.shouts[sh].life <= 0) fxState.shouts.splice(sh, 1);
      }

      // Tokyo Sakura Tram sweeping across lower plaza
      if (fxState.tram) {
        var tr = fxState.tram;
        tr.x += tr.vx * dt;
        actorOrder.forEach(function (id) {
          var a = actors[id];
          if (!a || !a.visible || tr.hitMap[id]) return;
          if (a.y >= 134 && a.x >= tr.x && a.x <= tr.x + 86) {
            tr.hitMap[id] = true;
            launchActor(a, -14, -145);
            if (Audio) Audio.playSfx('boing');
            addShout('被電車撞飛!!', a.x, a.y - 42, '#ff6b6b');
          }
        });
        if (tr.x < -120) {
          fxState.tram = null;
        }
      }

      // Anon livestream danmaku ticker
      if (status === 'playing' && activeMods.anon_stream && Chaos) {
        danmakuTimer += dt * speed;
        if (danmakuTimer >= 1.5) {
          danmakuTimer = 0;
          var msg = Chaos.DANMAKU_POOL[danmakuIdx % Chaos.DANMAKU_POOL.length];
          danmakuIdx += 1;
          emit('onDanmaku', msg);
        }
      }
    }

    function update(dt) {
      var clampedDt = Math.min(0.08, Math.max(0, dt || 0));
      timeTick += clampedDt * 60;

      if (shakeMag > 0) shakeMag = Math.max(0, shakeMag - clampedDt * 14);
      if (flashAlpha > 0) flashAlpha = Math.max(0, flashAlpha - clampedDt * 1.8);

      var desiredCam = getDesiredCamera();
      var lerpRate = Math.min(1, clampedDt * 6.5);
      cameraCurrent.zoom += (desiredCam.zoom - cameraCurrent.zoom) * lerpRate;
      cameraCurrent.x += (desiredCam.x - cameraCurrent.x) * lerpRate;
      cameraCurrent.y += (desiredCam.y - cameraCurrent.y) * lerpRate;

      updateFx(clampedDt);

      if (status !== 'playing') {
        if (status === 'idle' || status === 'ended') {
          updateActors(clampedDt * 0.7);
        }
        return;
      }

      updateActors(clampedDt);

      if (banner) {
        banner.timer += clampedDt * speed;
        if (banner.timer >= banner.duration) {
          banner = null;
          processImmediateSteps();
          emit('onStateChange', getSnapshot());
        }
        return;
      }

      if (waitTimer > 0) {
        waitTimer -= clampedDt * speed;
        if (waitTimer <= 0) {
          waitTimer = 0;
          processImmediateSteps();
          emit('onStateChange', getSnapshot());
        }
        return;
      }

      if (dialogue) {
        if (!dialogue.done) {
          dialogue.charTimer += clampedDt * speed * 32;
          while (dialogue.charTimer >= 1 && dialogue.shown < dialogue.text.length) {
            dialogue.charTimer -= 1;
            dialogue.shown += 1;
            var chChar = dialogue.text.charAt(dialogue.shown - 1);
            if (Audio && chChar && '，。、…！？「」『』 '.indexOf(chChar) === -1) {
              Audio.playVoiceBlip(dialogue.speaker, pain >= 80 ? 'high' : 'normal');
            }
          }
          if (dialogue.shown >= dialogue.text.length) {
            dialogue.done = true;
            dialogue.autoTimer = Math.max(1.05, Math.min(2.7, 0.7 + dialogue.text.length * 0.042));
          }
          emit('onDialogue', dialogue);
        } else if (autoAdvance) {
          dialogue.autoTimer -= clampedDt * speed;
          if (dialogue.autoTimer <= 0) {
            dialogue = null;
            processImmediateSteps();
            emit('onStateChange', getSnapshot());
          }
        }
      }
    }

    function getDesiredCamera() {
      if (cameraOverride === 'full') {
        return { zoom: 1, x: 160, y: 90 };
      }
      if (actors[cameraOverride] && actors[cameraOverride].visible) {
        var targetActor = actors[cameraOverride];
        return { zoom: 1.65, x: targetActor.x, y: targetActor.y - 16 };
      }
      return cameraTarget;
    }

    function getCameraViewport() {
      var z = Math.max(1, cameraCurrent.zoom || 1);
      var sw = Math.round(Stage.WIDTH / z);
      var sh = Math.round(Stage.HEIGHT / z);
      var sx = Math.round(Math.max(0, Math.min(Stage.WIDTH - sw, cameraCurrent.x - sw / 2)));
      var sy = Math.round(Math.max(0, Math.min(Stage.HEIGHT - sh, cameraCurrent.y - sh / 2)));

      if (shakeMag > 0.1) {
        sx += Math.round((Math.random() - 0.5) * shakeMag);
        sy += Math.round((Math.random() - 0.5) * shakeMag);
      }
      return { sx: sx, sy: sy, sw: sw, sh: sh };
    }

    function renderWorld(worldCtx) {
      if (!Stage) return;
      var list = [];
      actorOrder.forEach(function (id) {
        if (actors[id] && actors[id].visible) list.push(actors[id]);
      });
      Stage.render(worldCtx, list, {
        timeTick: timeTick,
        mood: mood,
        fx: fxState
      });
    }

    function pause() {
      if (status === 'playing') {
        status = 'paused';
        emit('onStateChange', getSnapshot());
      }
    }

    function resume() {
      if (status === 'paused') {
        if (Audio) Audio.unlock();
        status = 'playing';
        emit('onStateChange', getSnapshot());
      }
    }

    function togglePause() {
      if (status === 'playing') pause();
      else if (status === 'paused') resume();
      else if (status === 'idle') start();
    }

    function setSpeed(mult) {
      speed = Math.max(0.5, Math.min(3, Number(mult) || 1));
      emit('onStateChange', getSnapshot());
    }

    function setAutoAdvance(val) {
      autoAdvance = !!val;
      emit('onStateChange', getSnapshot());
    }

    function setCameraOverride(mode) {
      cameraOverride = mode || 'auto';
      emit('onStateChange', getSnapshot());
    }

    function setUniformMode(mode) {
      uniformMode = mode || 'ep8';
      applyUniformMode();
      emit('onStateChange', getSnapshot());
    }

    function setShowOutline(val) {
      showOutline = !!val;
      applyUniformMode();
      emit('onStateChange', getSnapshot());
    }

    function setModifier(modId, enabled) {
      activeMods[modId] = !!enabled;
      if (enabled) triggeredTags[modId] = true;
      fxState.rain = !!activeMods.haruhikage_thunder;
      fxState.neonLights = !!activeMods.variety_show;
      setupGuestActorsForScene();
      chaos = computeBaseChaos();
      emit('onStateChange', getSnapshot());
    }

    function setAllModifiers(flag) {
      if (!Chaos) return;
      Chaos.MODIFIERS.forEach(function (m) {
        activeMods[m.id] = !!flag;
      });
      fxState.rain = !!activeMods.haruhikage_thunder;
      fxState.neonLights = !!activeMods.variety_show;
      setupGuestActorsForScene();
      resetFxAndTags();
      emit('onStateChange', getSnapshot());
    }

    function getModifiers() {
      return { ...activeMods };
    }

    function getSnapshot() {
      return {
        status: status,
        actId: currentActId,
        actLabel: currentActLabel,
        stepIndex: stepIndex,
        totalSteps: script ? script.steps.length : 0,
        mood: mood,
        pain: pain,
        chaos: chaos,
        speed: speed,
        autoAdvance: autoAdvance,
        cameraOverride: cameraOverride,
        uniformMode: uniformMode,
        showOutline: showOutline,
        activeMods: { ...activeMods },
        flashAlpha: flashAlpha,
        vignetteAlpha: vignetteAlpha,
        banner: banner,
        dialogue: dialogue,
        ending: ending,
        actors: actors
      };
    }

    return {
      loadScript: loadScript,
      start: start,
      jumpToAct: jumpToAct,
      pause: pause,
      resume: resume,
      togglePause: togglePause,
      advance: advance,
      update: update,
      renderWorld: renderWorld,
      getCameraViewport: getCameraViewport,
      setSpeed: setSpeed,
      setAutoAdvance: setAutoAdvance,
      setCameraOverride: setCameraOverride,
      setUniformMode: setUniformMode,
      setShowOutline: setShowOutline,
      setModifier: setModifier,
      setAllModifiers: setAllModifiers,
      getModifiers: getModifiers,
      triggerLiveAction: triggerLiveAction,
      getSnapshot: getSnapshot
    };
  }

  root.DirectorEngine = {
    create: createDirectorEngine
  };
})(window);
