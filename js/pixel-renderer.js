(function (global) {
  'use strict';

  var root = global.Asukayama = global.Asukayama || {};

  var BUBBLE_PALETTE = {
    'O': '#1b1d2e', // outline
    'W': '#f8f9fc', // white fill
    'G': '#c9d1e4', // inner shade
    'B': '#3e5478', // dark dot / outline accent
    'R': '#e84855', // red exclamation / anger / broken heart
    'r': '#a62639', // dark red shade
    'C': '#6ec6ff', // sweat light blue
    'c': '#3182ce', // sweat mid blue
    'Y': '#ffd166'  // highlight
  };

  var BUBBLE_GRIDS = {
    dots: [
      '..OOOOOOOOO..',
      '.OWWWWWWWWWO.',
      'OWWWWWWWWWWWO',
      'OWBWWWBWWWBWO',
      'OWWWWWWWWWWWO',
      'OWGGGGGGGGGWO',
      '.OOOOOOOOOOO.',
      '...OOO.......',
      '..OO.........',
      '.............'
    ],
    exclamation: [
      '..OOOOOOOOO..',
      '.OWWWWWWWWWO.',
      'OWWWWWRRWWWWO',
      'OWWWWWRRWWWWO',
      'OWWWWWRRWWWWO',
      'OWWWWWWWWWWWO',
      'OWWWWWRRWWWWO',
      'OWGGGGGGGGGW0'.replace('0', 'O'),
      '.OOOOOOOOOOO.',
      '...OO........'
    ],
    sweat: [
      '.....OO......',
      '....OCCO.....',
      '...OCWWCO....',
      '..OCWCCCCO...',
      '..OCCCCCCCO..',
      '.OCCCCCCCCCO.',
      '.OCCCCCcCCCO.',
      '..OCCCcccCO..',
      '...OcccccO...',
      '....OOOOO....'
    ],
    anger: [
      '.OO.......OO.',
      'ORRO.....ORRO',
      '.ORRO...ORRO.',
      '..OR.....RO..',
      '.............',
      '..OR.....RO..',
      '.ORRO...ORRO.',
      'ORRO.....ORRO',
      '.OO.......OO.',
      '.............'
    ],
    broken: [
      '..OOO...OOO..',
      '.ORWRO.ORRRO.',
      'ORWWRROORRrRO',
      'ORRRRROORrrRO',
      'ORRRRROOrRrRO',
      '.ORRRRORrrRO.',
      '..ORRRROrRO..',
      '...ORROrRO...',
      '....ORrRO....',
      '.....OOO.....'
    ]
  };
  BUBBLE_GRIDS.exclamation[7] = 'OWGGGGGGGGGWO';

  function drawGrid(ctx, grid, palette, x, y, scale, flipX) {
    if (!grid || !grid.length || !palette) return;
    ctx.save();
    ctx.imageSmoothingEnabled = false;

    var height = grid.length;
    var width = grid[0].length;
    var s = scale || 1;

    for (var row = 0; row < height; row++) {
      var line = grid[row];
      for (var col = 0; col < line.length; col++) {
        var ch = line.charAt(col);
        if (ch === '.' || ch === ' ') continue;
        var color = palette[ch];
        if (!color) continue;
        var drawCol = flipX ? (width - 1 - col) : col;
        ctx.fillStyle = color;
        ctx.fillRect(
          Math.round(x + drawCol * s),
          Math.round(y + row * s),
          s,
          s
        );
      }
    }

    ctx.restore();
  }

  function drawShadow(ctx, cx, cy, rx, ry, alpha) {
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    var a = typeof alpha === 'number' ? alpha : 0.35;
    ctx.fillStyle = 'rgba(8, 10, 22, ' + a + ')';

    var step = Math.max(2, Math.round(rx / 8));
    for (var py = -ry; py <= ry; py += step) {
      var normY = py / ry;
      var halfW = Math.round(rx * Math.sqrt(Math.max(0, 1 - normY * normY)));
      var snappedW = Math.round(halfW / step) * step;
      if (snappedW > 0) {
        ctx.fillRect(Math.round(cx - snappedW), Math.round(cy + py), snappedW * 2, step);
      }
    }
    ctx.restore();
  }

  function drawFloorSpot(ctx, cx, cy, rx, ry, color, alpha) {
    if (!color) return;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.globalAlpha = typeof alpha === 'number' ? alpha : 0.45;
    ctx.fillStyle = color;

    var step = Math.max(2, Math.round(rx / 10));
    for (var py = -ry; py <= ry; py += step) {
      var normY = py / ry;
      var halfW = Math.round(rx * Math.sqrt(Math.max(0, 1 - normY * normY)));
      var snappedW = Math.round(halfW / step) * step;
      if (snappedW > 0) {
        ctx.fillRect(Math.round(cx - snappedW), Math.round(cy + py), snappedW * 2, step);
      }
    }
    ctx.restore();
  }

  function drawBubble(ctx, bubbleType, cx, topY, scale, frameTick) {
    if (!bubbleType || bubbleType === 'none') return;
    var grid = BUBBLE_GRIDS[bubbleType];
    if (!grid) return;

    var s = Math.max(2, Math.round((scale || 4) * 0.65));
    var w = grid[0].length * s;
    var h = grid.length * s;
    var tick = frameTick || 0;
    var bob = Math.round(Math.sin(tick * 0.18) * s * 0.8);

    var bx = Math.round(cx - w / 2);
    var by = Math.round(topY - h - s * 2 + bob);

    drawGrid(ctx, grid, BUBBLE_PALETTE, bx, by, s, false);
  }

  function drawCharacter(ctx, charDef, options) {
    if (!charDef) return;
    var opts = options || {};
    var animName = opts.animation || 'idle';
    var anim = charDef.animations[animName] || charDef.animations.idle;
    var frames = anim.frames;
    var frameIdx = ((opts.frameIndex || 0) % frames.length + frames.length) % frames.length;
    var frame = frames[frameIdx];

    var paletteName = opts.palette || charDef.defaultPalette || 'winter';
    var palette = charDef.palettes[paletteName] || charDef.palettes[charDef.defaultPalette];

    var W = charDef.width;
    var H = charDef.height;
    var scale = opts.scale || 4;
    var x = opts.x || 0;
    var y = opts.y || 0;
    var flipX = !!opts.flipX;
    var outlineColor = opts.outlineColor || null;

    // Composite frame grid + expression overlay into an in-memory W x H color buffer
    var buffer = new Array(H);
    for (var r = 0; r < H; r++) {
      var rowArr = new Array(W);
      var line = frame.grid[r];
      for (var c = 0; c < W; c++) {
        var ch = line.charAt(c);
        if (ch === '.' || ch === ' ') {
          rowArr[c] = null;
        } else {
          var drawCol = flipX ? (W - 1 - c) : c;
          // Store unflipped first, handle flipX via target column
          rowArr[c] = palette[ch] || null;
        }
      }
      buffer[r] = rowArr;
    }

    // Apply expression overlay in unflipped coordinates, then flip whole buffer if needed
    if (opts.expression && charDef.expressions && charDef.expressions[opts.expression] && frame.headOffset) {
      var exprGrid = charDef.expressions[opts.expression];
      var eh = exprGrid.length;
      var ew = eh > 0 ? exprGrid[0].length : 0;
      var hx = frame.headOffset.x;
      var hy = frame.headOffset.y;

      for (var er = 0; er < eh; er++) {
        var tr = hy + er;
        if (tr < 0 || tr >= H) continue;
        var eLine = exprGrid[er];
        for (var ec = 0; ec < ew; ec++) {
          var ech = eLine.charAt(ec);
          if (ech === '.' || ech === ' ') continue;
          var tc = hx + ec;
          if (tc < 0 || tc >= W) continue;
          if (palette[ech]) {
            buffer[tr][tc] = palette[ech];
          }
        }
      }
    }

    // Build final display buffer (accounting for flipX)
    var finalBuf = buffer;
    if (flipX) {
      finalBuf = new Array(H);
      for (var fr = 0; fr < H; fr++) {
        var fRow = new Array(W);
        for (var fc = 0; fc < W; fc++) {
          fRow[fc] = buffer[fr][W - 1 - fc];
        }
        finalBuf[fr] = fRow;
      }
    }

    ctx.save();
    ctx.imageSmoothingEnabled = false;

    // Optional 1px image-color silhouette rim outline (including 1px outer margin -1..W, -1..H)
    if (outlineColor) {
      ctx.fillStyle = outlineColor;
      for (var orow = -1; orow <= H; orow++) {
        for (var ocol = -1; ocol <= W; ocol++) {
          var isFilled = (orow >= 0 && orow < H && ocol >= 0 && ocol < W && finalBuf[orow][ocol] !== null);
          if (isFilled) continue;

          var hasNeighbor =
            (orow - 1 >= 0 && orow - 1 < H && ocol >= 0 && ocol < W && finalBuf[orow - 1][ocol] !== null) ||
            (orow + 1 >= 0 && orow + 1 < H && ocol >= 0 && ocol < W && finalBuf[orow + 1][ocol] !== null) ||
            (orow >= 0 && orow < H && ocol - 1 >= 0 && ocol - 1 < W && finalBuf[orow][ocol - 1] !== null) ||
            (orow >= 0 && orow < H && ocol + 1 >= 0 && ocol + 1 < W && finalBuf[orow][ocol + 1] !== null);

          if (hasNeighbor) {
            ctx.fillRect(
              Math.round(x + ocol * scale),
              Math.round(y + orow * scale),
              scale,
              scale
            );
          }
        }
      }
    }

    // Draw filled sprite pixels
    for (var dr = 0; dr < H; dr++) {
      for (var dc = 0; dc < W; dc++) {
        var colColor = finalBuf[dr][dc];
        if (!colColor) continue;
        ctx.fillStyle = colColor;
        ctx.fillRect(
          Math.round(x + dc * scale),
          Math.round(y + dr * scale),
          scale,
          scale
        );
      }
    }

    ctx.restore();
  }

  function validateCharacter(charDef) {
    var errors = [];
    if (!charDef) {
      return { valid: false, errors: ['Character definition is null or undefined.'] };
    }

    var w = charDef.width;
    var h = charDef.height;
    var paletteNames = Object.keys(charDef.palettes || {});
    if (!paletteNames.length) {
      errors.push('No palettes defined.');
    }

    var animNames = Object.keys(charDef.animations || {});
    if (!animNames.length) {
      errors.push('No animations defined.');
    }

    function checkSymbols(grid, contextLabel) {
      for (var r = 0; r < grid.length; r++) {
        var row = grid[r];
        for (var c = 0; c < row.length; c++) {
          var ch = row.charAt(c);
          if (ch === '.' || ch === ' ') continue;
          for (var p = 0; p < paletteNames.length; p++) {
            var pName = paletteNames[p];
            if (!charDef.palettes[pName][ch]) {
              errors.push(contextLabel + ' row ' + r + ' col ' + c + ': symbol "' + ch + '" missing in palette "' + pName + '".');
            }
          }
        }
      }
    }

    var exprNames = Object.keys(charDef.expressions || {});
    var maxExprW = 0;
    var maxExprH = 0;
    for (var e = 0; e < exprNames.length; e++) {
      var eName = exprNames[e];
      var eGrid = charDef.expressions[eName];
      if (!eGrid || !eGrid.length) continue;
      var ew = eGrid[0].length;
      if (ew > maxExprW) maxExprW = ew;
      if (eGrid.length > maxExprH) maxExprH = eGrid.length;
      for (var er = 0; er < eGrid.length; er++) {
        if (eGrid[er].length !== ew) {
          errors.push('Expression "' + eName + '" row ' + er + ': inconsistent width ' + eGrid[er].length + ' (expected ' + ew + ').');
        }
      }
      checkSymbols(eGrid, 'Expression "' + eName + '"');
    }

    for (var i = 0; i < animNames.length; i++) {
      var aName = animNames[i];
      var anim = charDef.animations[aName];
      if (!anim.frames || !anim.frames.length) {
        errors.push('Animation "' + aName + '" has no frames.');
        continue;
      }
      for (var f = 0; f < anim.frames.length; f++) {
        var frame = anim.frames[f];
        var label = 'Animation "' + aName + '" frame ' + f;
        if (!frame.grid || frame.grid.length !== h) {
          errors.push(label + ': expected height ' + h + ', got ' + (frame.grid ? frame.grid.length : 0) + '.');
          continue;
        }
        for (var r = 0; r < h; r++) {
          if (frame.grid[r].length !== w) {
            errors.push(label + ' row ' + r + ': expected width ' + w + ', got ' + frame.grid[r].length + '.');
          }
        }
        if (!frame.headOffset || typeof frame.headOffset.x !== 'number' || typeof frame.headOffset.y !== 'number') {
          errors.push(label + ': missing valid headOffset { x, y }.');
        } else if (maxExprW > 0 && maxExprH > 0) {
          if (
            frame.headOffset.x < 0 ||
            frame.headOffset.x + maxExprW > w ||
            frame.headOffset.y < 0 ||
            frame.headOffset.y + maxExprH > h
          ) {
            errors.push(label + ': headOffset (' + frame.headOffset.x + ',' + frame.headOffset.y + ') puts ' + maxExprW + 'x' + maxExprH + ' expression out of ' + w + 'x' + h + ' bounds.');
          }
        }
        checkSymbols(frame.grid, label);
      }
    }

    return {
      valid: errors.length === 0,
      errors: errors
    };
  }

  root.PixelRenderer = {
    BUBBLE_PALETTE: BUBBLE_PALETTE,
    BUBBLE_GRIDS: BUBBLE_GRIDS,
    drawGrid: drawGrid,
    drawShadow: drawShadow,
    drawFloorSpot: drawFloorSpot,
    drawBubble: drawBubble,
    drawCharacter: drawCharacter,
    validateCharacter: validateCharacter
  };
})(window);
