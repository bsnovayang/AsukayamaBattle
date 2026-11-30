(function (global) {
  'use strict';

  var root = global.Asukayama = global.Asukayama || {};

  var ctx = null;
  var masterGain = null;
  var bgmGain = null;
  var sfxGain = null;

  var isMuted = false;
  var volume = 0.55;
  var currentBgm = 'silence';
  var bgmTimer = null;
  var bgmStep = 0;
  var lastBlipAt = 0;

  function ensureContext() {
    if (ctx) return ctx;
    var AudioCtx = global.AudioContext || global.webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      bgmGain = ctx.createGain();
      sfxGain = ctx.createGain();

      masterGain.gain.value = isMuted ? 0 : volume;
      bgmGain.gain.value = 0.28;
      sfxGain.gain.value = 0.65;

      bgmGain.connect(masterGain);
      sfxGain.connect(masterGain);
      masterGain.connect(ctx.destination);
      return ctx;
    } catch (e) {
      return null;
    }
  }

  function unlock() {
    var c = ensureContext();
    if (!c) return false;
    if (c.state === 'suspended' && typeof c.resume === 'function') {
      try {
        c.resume();
      } catch (e) {}
    }
    return true;
  }

  function syncGain() {
    if (!masterGain || !ctx) return;
    masterGain.gain.setTargetAtTime(isMuted ? 0 : volume, ctx.currentTime, 0.02);
  }

  function setMuted(muted) {
    isMuted = !!muted;
    syncGain();
  }

  function setVolume(vol) {
    volume = Math.max(0, Math.min(1, Number(vol) || 0));
    syncGain();
  }

  function playTone(freq, duration, type, gainVal, targetBus, slideToFreq) {
    var c = ensureContext();
    if (!c || isMuted) return;
    if (c.state === 'suspended') return;

    var now = c.currentTime;
    var osc = c.createOscillator();
    var g = c.createGain();

    osc.type = type || 'square';
    osc.frequency.setValueAtTime(freq, now);
    if (slideToFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideToFreq), now + duration);
    }

    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(gainVal || 0.15, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(g);
    g.connect(targetBus || sfxGain);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playNoise(duration, filterFreq, gainVal) {
    var c = ensureContext();
    if (!c || isMuted || c.state === 'suspended') return;

    var sampleRate = c.sampleRate;
    var length = Math.max(1, Math.floor(sampleRate * duration));
    var buffer = c.createBuffer(1, length, sampleRate);
    var data = buffer.getChannelData(0);
    for (var i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    var src = c.createBufferSource();
    src.buffer = buffer;

    var filter = c.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = filterFreq || 900;

    var g = c.createGain();
    var now = c.currentTime;
    g.gain.setValueAtTime(gainVal || 0.25, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + duration);

    src.connect(filter);
    filter.connect(g);
    g.connect(sfxGain);

    src.start(now);
    src.stop(now + duration + 0.02);
  }

  function playVoiceBlip(charId, intensity) {
    var nowMs = Date.now();
    if (nowMs - lastBlipAt < 46) return;
    lastBlipAt = nowMs;

    var jitter = (Math.random() - 0.5) * 32;
    var scale = intensity === 'high' ? 1.12 : (intensity === 'low' ? 0.9 : 1);

    if (charId === 'soyo') {
      playTone((540 + jitter) * scale, 0.055, 'triangle', 0.16, sfxGain);
    } else if (charId === 'sakiko') {
      playTone((460 + jitter * 0.7) * scale, 0.048, 'square', 0.09, sfxGain);
    } else if (charId === 'mutsumi') {
      playTone((330 + jitter * 0.4) * scale, 0.06, 'sine', 0.14, sfxGain);
    } else if (charId === 'anon') {
      playTone((650 + jitter * 1.1) * scale, 0.045, 'triangle', 0.17, sfxGain);
    } else if (charId === 'raana') {
      playTone((585 + jitter * 0.8) * scale, 0.045, 'triangle', 0.15, sfxGain);
    } else if (charId === 'tomori') {
      playTone((495 + jitter * 0.6) * scale, 0.055, 'sine', 0.16, sfxGain);
    } else if (charId === 'taki') {
      playTone((390 + jitter * 0.7) * scale, 0.045, 'square', 0.10, sfxGain);
    } else {
      playTone(250 + jitter * 0.3, 0.035, 'triangle', 0.08, sfxGain);
    }
  }

  function playSfx(type) {
    if (!ensureContext() || isMuted) return;
    if (type === 'clapper') {
      playNoise(0.045, 2200, 0.4);
      playTone(880, 0.04, 'square', 0.14, sfxGain, 320);
    } else if (type === 'shock') {
      playTone(130, 0.32, 'sawtooth', 0.22, sfxGain, 55);
      playTone(587, 0.18, 'square', 0.1, sfxGain, 554);
    } else if (type === 'kneel') {
      playNoise(0.08, 280, 0.5);
      playTone(110, 0.28, 'triangle', 0.26, sfxGain, 45);
      setTimeout(function () {
        playTone(440, 0.45, 'sine', 0.12, sfxGain, 415);
      }, 90);
    } else if (type === 'shakeoff') {
      playNoise(0.11, 1500, 0.35);
      playTone(360, 0.09, 'sawtooth', 0.14, sfxGain, 140);
    } else if (type === 'footstep') {
      playNoise(0.025, 650, 0.12);
    } else if (type === 'guitar_strum') {
      var chord = [330, 415, 494, 659];
      chord.forEach(function (freq, idx) {
        setTimeout(function () {
          playTone(freq, 0.22, 'sawtooth', 0.09, sfxGain);
        }, idx * 28);
      });
    } else if (type === 'thunder') {
      playNoise(0.45, 220, 0.55);
      playTone(180, 0.35, 'sawtooth', 0.2, sfxGain, 42);
      setTimeout(function () {
        playNoise(0.22, 1600, 0.3);
      }, 60);
    } else if (type === 'tram_horn') {
      playTone(440, 0.14, 'square', 0.14, sfxGain);
      playTone(554, 0.14, 'square', 0.11, sfxGain);
      setTimeout(function () {
        playTone(440, 0.22, 'square', 0.14, sfxGain);
        playTone(554, 0.22, 'square', 0.11, sfxGain);
      }, 170);
      setTimeout(function () {
        playTone(1318, 0.12, 'sine', 0.16, sfxGain);
      }, 40);
    } else if (type === 'laugh_track') {
      playNoise(0.55, 1100, 0.24);
      [523, 659, 587, 784].forEach(function (f, i) {
        setTimeout(function () {
          playTone(f, 0.08, 'triangle', 0.12, sfxGain);
        }, i * 75);
      });
    } else if (type === 'boing') {
      playTone(190, 0.22, 'triangle', 0.22, sfxGain, 640);
    } else if (type === 'drum_fill') {
      [220, 165, 120].forEach(function (f, i) {
        setTimeout(function () {
          playNoise(0.045, 1400 - i * 250, 0.32);
          playTone(f, 0.09, 'triangle', 0.2, sfxGain, f * 0.65);
        }, i * 85);
      });
    } else if (type === 'poem_chime') {
      [523, 659, 784].forEach(function (f, i) {
        setTimeout(function () {
          playTone(f, 0.24, 'sine', 0.14, sfxGain);
        }, i * 110);
      });
    }
  }

  // Procedural 8-bit chiptune patterns (MIDI note numbers; 0 = rest)
  function midiToFreq(m) {
    return 440 * Math.pow(2, (m - 69) / 12);
  }

  var BGM_PATTERNS = {
    ambient_night: {
      tempoMs: 420,
      lead: [64, 0, 67, 0, 71, 0, 69, 0, 64, 0, 62, 0, 60, 0, 59, 0],
      bass: [40, 0, 40, 0, 43, 0, 43, 0, 45, 0, 45, 0, 43, 0, 38, 0],
      leadType: 'sine',
      leadGain: 0.12
    },
    tension: {
      tempoMs: 280,
      lead: [64, 67, 71, 64, 72, 71, 69, 67, 64, 67, 71, 74, 72, 71, 69, 66],
      bass: [40, 40, 47, 40, 48, 48, 45, 45, 40, 40, 47, 40, 43, 43, 42, 42],
      leadType: 'triangle',
      leadGain: 0.14
    },
    climax_grief: {
      // Sparse melancholic motif inspired by sad descending piano/music-box progressions
      tempoMs: 360,
      lead: [76, 0, 74, 71, 69, 0, 67, 0, 64, 67, 69, 71, 69, 0, 66, 0],
      bass: [45, 52, 57, 52, 43, 50, 55, 50, 41, 48, 53, 48, 40, 47, 52, 47],
      leadType: 'triangle',
      leadGain: 0.16
    },
    haruhikage_8bit: {
      // Bright upbeat 8-bit chiptune guitar jam for Raana hijacking the scene
      tempoMs: 185,
      lead: [72, 74, 76, 79, 76, 74, 72, 74, 76, 79, 81, 79, 76, 74, 72, 0],
      bass: [48, 48, 55, 55, 57, 57, 53, 53, 48, 48, 55, 55, 52, 52, 55, 55],
      leadType: 'square',
      leadGain: 0.09
    }
  };

  function tickBgm() {
    var pat = BGM_PATTERNS[currentBgm];
    if (!pat) return;
    var idx = bgmStep % pat.lead.length;
    var leadNote = pat.lead[idx];
    var bassNote = pat.bass[idx];

    if (leadNote > 0) {
      playTone(midiToFreq(leadNote), pat.tempoMs / 1000 * 0.85, pat.leadType, pat.leadGain, bgmGain);
    }
    if (bassNote > 0) {
      playTone(midiToFreq(bassNote), pat.tempoMs / 1000 * 0.9, 'sine', 0.12, bgmGain);
    }
    bgmStep += 1;
  }

  function setBgm(track) {
    var next = track || 'silence';
    if (next === currentBgm && bgmTimer) return;
    currentBgm = next;
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
    bgmStep = 0;
    var pat = BGM_PATTERNS[currentBgm];
    if (!pat) return;
    if (ensureContext()) {
      tickBgm();
      bgmTimer = setInterval(tickBgm, pat.tempoMs);
    }
  }

  function getState() {
    return {
      muted: isMuted,
      volume: volume,
      bgm: currentBgm,
      supported: !!(global.AudioContext || global.webkitAudioContext)
    };
  }

  root.AudioEngine = {
    unlock: unlock,
    setMuted: setMuted,
    setVolume: setVolume,
    playVoiceBlip: playVoiceBlip,
    playSfx: playSfx,
    setBgm: setBgm,
    getState: getState
  };
})(window);
