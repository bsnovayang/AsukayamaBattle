(function (global) {
  'use strict';

  var root = global.Asukayama = global.Asukayama || {};

  var WIDTH = 320;
  var HEIGHT = 180;

  // Walkable Zones & Obstacles in 320x180 logical world coordinates (foot anchor (x, y))
  var UPPER_BOUNDS = { minX: 48, maxX: 266, minY: 80, maxY: 88 };
  var STAIRS_BOUNDS = { minX: 252, maxX: 286, minY: 84, maxY: 125 };
  var LOWER_BOUNDS = { minX: 14, maxX: 304, minY: 116, maxY: 173 };

  // Solid props in lower plaza (foot collision boxes)
  var OBSTACLES = [
    { id: 'fountain', minX: 76, maxX: 136, minY: 114, maxY: 136 },
    { id: 'bench', minX: 14, maxX: 43, minY: 126, maxY: 135 },
    { id: 'drinking_fountain', minX: 14, maxX: 26, minY: 151, maxY: 160 },
    { id: 'boulder_mid', minX: 144, maxX: 162, minY: 114, maxY: 122 },
    { id: 'boulder_right', minX: 294, maxX: 312, minY: 124, maxY: 136 },
    { id: 'lamp_post', minX: 233, maxX: 241, minY: 158, maxY: 164 }
  ];

  // Named staging waypoints
  var WAYPOINTS = {
    upper_pavilion: { x: 56, y: 85, label: '上層涼亭前' },
    upper_left_lamp: { x: 118, y: 85, label: '上層步道（左）' },
    upper_center: { x: 176, y: 85, label: '上層步道（中央）' },
    upper_right_lamp: { x: 224, y: 85, label: '上層步道（右）' },
    stairs_top: { x: 268, y: 86, label: '石階頂端' },
    stairs_mid: { x: 268, y: 105, label: '右側石階中段' },
    stairs_bottom: { x: 268, y: 124, label: '石階底部' },
    slope_top: { x: 58, y: 85, label: '左側緩坡頂端' },
    slope_mid: { x: 60, y: 104, label: '左側緩坡中段' },
    slope_bottom: { x: 64, y: 122, label: '左側緩坡底部' },
    fountain_front: { x: 106, y: 146, label: '噴水池前' },
    fountain_right: { x: 146, y: 138, label: '噴水池旁' },
    bench_front: { x: 30, y: 142, label: '石椅前' },
    tree_shadow: { x: 48, y: 134, label: '樹影石塊旁' },
    plaza_center: { x: 174, y: 148, label: '廣場中央' },
    spotlight_left: { x: 204, y: 152, label: '路燈光圈（左）' },
    spotlight_right: { x: 230, y: 148, label: '路燈光圈（右）' },
    plaza_right: { x: 274, y: 152, label: '廣場右側' }
  };

  function getSlopeRange(y) {
    var t = (y - 84) / (122 - 84);
    if (t < 0) t = 0;
    if (t > 1) t = 1;
    return {
      minX: 48 + t * 8,
      maxX: 68 + t * 8
    };
  }

  function inBox(x, y, box) {
    return x >= box.minX && x <= box.maxX && y >= box.minY && y <= box.maxY;
  }

  function inSlope(x, y) {
    if (y < 84 || y > 122) return false;
    var r = getSlopeRange(y);
    return x >= r.minX && x <= r.maxX;
  }

  function hitsObstacle(x, y) {
    for (var i = 0; i < OBSTACLES.length; i++) {
      if (inBox(x, y, OBSTACLES[i])) return true;
    }
    return false;
  }

  function isWalkable(x, y) {
    if (x < 0 || x >= WIDTH || y < 0 || y >= HEIGHT) return false;
    if (inBox(x, y, UPPER_BOUNDS)) return true;
    if (inBox(x, y, STAIRS_BOUNDS)) return true;
    if (inSlope(x, y)) return true;
    if (inBox(x, y, LOWER_BOUNDS) && !hitsObstacle(x, y)) return true;
    return false;
  }

  function getZone(x, y) {
    if (inBox(x, y, UPPER_BOUNDS) && y <= 87) return 'upper_terrace';
    if (inBox(x, y, STAIRS_BOUNDS) && y < 121) return 'right_stairs';
    if (inSlope(x, y) && y < 118) return 'left_slope';
    if (inBox(x, y, LOWER_BOUNDS)) return 'lower_plaza';
    return 'out_of_bounds';
  }

  function getZoneLabel(zoneId) {
    var map = {
      upper_terrace: '上層步道（石牆後方）',
      right_stairs: '右側石階',
      left_slope: '左側緩坡',
      lower_plaza: '下層噴水廣場',
      out_of_bounds: '場外'
    };
    return map[zoneId] || zoneId;
  }

  // Normalized elevation: 0.0 on lower plaza -> 1.0 on upper terrace
  function getElevation(x, y) {
    var zone = getZone(x, y);
    if (zone === 'upper_terrace') return 1;
    if (zone === 'right_stairs') {
      var ts = 1 - (y - 84) / (121 - 84);
      return Math.max(0, Math.min(1, ts));
    }
    if (zone === 'left_slope') {
      var tl = 1 - (y - 84) / (118 - 84);
      return Math.max(0, Math.min(1, tl));
    }
    return 0;
  }

  function clampToWalkable(x, y) {
    if (isWalkable(x, y)) {
      return { x: Math.round(x), y: Math.round(y) };
    }
    var best = { x: 174, y: 148 };
    var bestDist = Infinity;

    // Sample candidate grid around click and across zone borders
    var minSearchX = Math.max(12, Math.floor(x - 50));
    var maxSearchX = Math.min(306, Math.ceil(x + 50));
    var minSearchY = Math.max(78, Math.floor(y - 50));
    var maxSearchY = Math.min(174, Math.ceil(y + 50));

    for (var sy = minSearchY; sy <= maxSearchY; sy += 2) {
      for (var sx = minSearchX; sx <= maxSearchX; sx += 2) {
        if (!isWalkable(sx, sy)) continue;
        var dx = sx - x;
        var dy = sy - y;
        var d2 = dx * dx + dy * dy;
        if (d2 < bestDist) {
          bestDist = d2;
          best = { x: sx, y: sy };
        }
      }
    }
    if (bestDist < Infinity) return best;

    // Fallback: global coarse search across all walkable zones
    for (var gy = 80; gy <= 173; gy += 3) {
      for (var gx = 14; gx <= 304; gx += 3) {
        if (!isWalkable(gx, gy)) continue;
        var gdx = gx - x;
        var gdy = gy - y;
        var gd2 = gdx * gdx + gdy * gdy;
        if (gd2 < bestDist) {
          bestDist = gd2;
          best = { x: gx, y: gy };
        }
      }
    }
    return best;
  }

  function segmentHitsBox(x1, y1, x2, y2, box) {
    var steps = Math.max(4, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 3));
    for (var i = 0; i <= steps; i++) {
      var t = i / steps;
      var px = x1 + (x2 - x1) * t;
      var py = y1 + (y2 - y1) * t;
      if (inBox(px, py, box)) return true;
    }
    return false;
  }

  function routeLowerSegment(x1, y1, x2, y2) {
    var points = [];
    var fountain = OBSTACLES[0];
    if (segmentHitsBox(x1, y1, x2, y2, fountain)) {
      // Choose detour around fountain (south-front or east or west)
      var candA = { x: 66, y: 138 };
      var candB = { x: 144, y: 138 };
      var dA = Math.hypot(x1 - candA.x, y1 - candA.y) + Math.hypot(x2 - candA.x, y2 - candA.y);
      var dB = Math.hypot(x1 - candB.x, y1 - candB.y) + Math.hypot(x2 - candB.x, y2 - candB.y);
      points.push(dA <= dB ? candA : candB);
    }
    var bench = OBSTACLES[1];
    if (segmentHitsBox(x1, y1, x2, y2, bench)) {
      points.push({ x: 46, y: 138 });
    }
    points.push({ x: x2, y: y2 });
    return points;
  }

  function planPath(fromX, fromY, toX, toY) {
    var start = clampToWalkable(fromX, fromY);
    var goal = clampToWalkable(toX, toY);

    var z1 = getZone(start.x, start.y);
    var z2 = getZone(goal.x, goal.y);

    var raw = [];

    function pushSeg(ax, ay, bx, by, zone) {
      if (zone === 'lower_plaza') {
        var seg = routeLowerSegment(ax, ay, bx, by);
        for (var i = 0; i < seg.length; i++) raw.push(seg[i]);
      } else {
        raw.push({ x: bx, y: by });
      }
    }

    var startHigh = (z1 === 'upper_terrace');
    var goalHigh = (z2 === 'upper_terrace');

    if (z1 === z2) {
      pushSeg(start.x, start.y, goal.x, goal.y, z1);
    } else if ((z1 === 'right_stairs' && goalHigh) || (startHigh && z2 === 'right_stairs')) {
      raw.push({ x: 268, y: 86 });
      raw.push(goal);
    } else if ((z1 === 'right_stairs' && z2 === 'lower_plaza') || (z1 === 'lower_plaza' && z2 === 'right_stairs')) {
      if (z1 === 'right_stairs') {
        raw.push({ x: 268, y: 122 });
        pushSeg(268, 122, goal.x, goal.y, 'lower_plaza');
      } else {
        pushSeg(start.x, start.y, 268, 122, 'lower_plaza');
        raw.push(goal);
      }
    } else if ((z1 === 'left_slope' && goalHigh) || (startHigh && z2 === 'left_slope')) {
      raw.push({ x: 58, y: 85 });
      raw.push(goal);
    } else if ((z1 === 'left_slope' && z2 === 'lower_plaza') || (z1 === 'lower_plaza' && z2 === 'left_slope')) {
      if (z1 === 'left_slope') {
        raw.push({ x: 62, y: 121 });
        pushSeg(62, 121, goal.x, goal.y, 'lower_plaza');
      } else {
        pushSeg(start.x, start.y, 62, 121, 'lower_plaza');
        raw.push(goal);
      }
    } else {
      // Crossing between upper_terrace and lower_plaza (or slope <-> stairs)
      // Compare distance via left_slope vs via right_stairs
      var slopeTop = { x: 58, y: 85 };
      var slopeBot = { x: 62, y: 121 };
      var stairsTop = { x: 268, y: 86 };
      var stairsBot = { x: 268, y: 122 };

      var costSlope =
        Math.hypot(start.x - (startHigh ? slopeTop.x : slopeBot.x), start.y - (startHigh ? slopeTop.y : slopeBot.y)) +
        38 +
        Math.hypot(goal.x - (goalHigh ? slopeTop.x : slopeBot.x), goal.y - (goalHigh ? slopeTop.y : slopeBot.y));
      var costStairs =
        Math.hypot(start.x - (startHigh ? stairsTop.x : stairsBot.x), start.y - (startHigh ? stairsTop.y : stairsBot.y)) +
        38 +
        Math.hypot(goal.x - (goalHigh ? stairsTop.x : stairsBot.x), goal.y - (goalHigh ? stairsTop.y : stairsBot.y));

      var useStairs = costStairs <= costSlope;
      var entry = useStairs ? (startHigh ? stairsTop : stairsBot) : (startHigh ? slopeTop : slopeBot);
      var exit = useStairs ? (startHigh ? stairsBot : stairsTop) : (startHigh ? slopeBot : slopeTop);

      pushSeg(start.x, start.y, entry.x, entry.y, z1 === 'lower_plaza' ? 'lower_plaza' : 'upper_terrace');
      raw.push(exit);
      pushSeg(exit.x, exit.y, goal.x, goal.y, z2 === 'lower_plaza' ? 'lower_plaza' : 'upper_terrace');
    }

    // Deduplicate adjacent close points
    var cleaned = [];
    var prev = start;
    for (var k = 0; k < raw.length; k++) {
      var pt = raw[k];
      if (Math.hypot(pt.x - prev.x, pt.y - prev.y) >= 2) {
        cleaned.push({ x: Math.round(pt.x), y: Math.round(pt.y) });
        prev = pt;
      }
    }
    if (cleaned.length === 0) {
      cleaned.push(goal);
    }
    return cleaned;
  }

  // ==================== PIXEL ART DRAWING HELPERS ====================

  function drawSkyAndTrees(ctx, tick, mood) {
    var isTwilight = mood !== 'midnight';
    var bands = isTwilight
      ? ['#141030', '#1d1742', '#2b1f56', '#3d2a66', '#563670']
      : ['#070b18', '#0b1024', '#101834', '#162044', '#1c2954'];

    var bandH = 11;
    for (var i = 0; i < bands.length; i++) {
      ctx.fillStyle = bands[i];
      ctx.fillRect(0, i * bandH, WIDTH, bandH + 1);
    }

    // Drifting pixel twilight clouds
    var drift = Math.floor((tick * 0.08) % WIDTH);
    ctx.fillStyle = isTwilight ? 'rgba(196, 124, 184, 0.25)' : 'rgba(84, 118, 178, 0.16)';
    var clouds = [
      [20, 18, 52, 5], [96, 12, 64, 4], [190, 22, 58, 5], [270, 14, 46, 4]
    ];
    for (var c = 0; c < clouds.length; c++) {
      var cx = (clouds[c][0] + drift) % (WIDTH + 60) - 50;
      ctx.fillRect(cx, clouds[c][1], clouds[c][2], clouds[c][3]);
      ctx.fillRect(cx + 8, clouds[c][1] - 2, clouds[c][2] - 16, 2);
    }

    // Subtle twinkling stars
    var stars = [[18, 8], [64, 16], [112, 6], [156, 14], [208, 7], [258, 18], [298, 9]];
    for (var s = 0; s < stars.length; s++) {
      var alpha = 0.45 + 0.35 * Math.sin(tick * 0.08 + s * 1.7);
      ctx.fillStyle = 'rgba(235, 240, 255, ' + alpha.toFixed(2) + ')';
      ctx.fillRect(stars[s][0], stars[s][1], 1, 1);
    }

    // Distant lush dark park canopy silhouettes across the horizon
    var treeClusters = [
      [0, 34, 42, 46], [30, 28, 48, 52], [70, 36, 44, 44],
      [108, 24, 58, 56], [156, 30, 52, 50], [198, 26, 62, 54],
      [248, 32, 48, 48], [282, 22, 42, 58]
    ];
    ctx.fillStyle = isTwilight ? '#111828' : '#0b111e';
    for (var t = 0; t < treeClusters.length; t++) {
      var tc = treeClusters[t];
      ctx.fillRect(tc[0], tc[1], tc[2], tc[3]);
      ctx.fillRect(tc[0] + 6, tc[1] - 6, tc[2] - 12, 8);
      ctx.fillRect(tc[0] + 12, tc[1] - 10, tc[2] - 24, 5);
    }

    // Secondary lighter leafy depth layer
    ctx.fillStyle = isTwilight ? '#182436' : '#10192b';
    var midTrees = [
      [16, 44, 34, 36], [90, 40, 44, 40], [142, 38, 46, 42],
      [204, 36, 48, 44], [262, 42, 40, 38]
    ];
    for (var m = 0; m < midTrees.length; m++) {
      var mt = midTrees[m];
      ctx.fillRect(mt[0], mt[1], mt[2], mt[3]);
      ctx.fillRect(mt[0] + 6, mt[1] - 4, mt[2] - 12, 5);
    }
  }

  function drawPavilionAndVendingMachine(ctx) {
    // Traditional Japanese park pavilion / restroom on upper-left terrace (x = 4..50, y = 40..82)
    // Dark tiled roof
    ctx.fillStyle = '#1b2234';
    ctx.fillRect(2, 46, 50, 8);
    ctx.fillRect(6, 42, 42, 5);
    ctx.fillRect(12, 39, 30, 4);
    ctx.fillStyle = '#2d3752';
    ctx.fillRect(4, 52, 46, 2);

    // White plaster walls
    ctx.fillStyle = '#bcc4d8';
    ctx.fillRect(6, 54, 42, 28);
    ctx.fillStyle = '#9aa3ba';
    ctx.fillRect(6, 72, 42, 10);

    // Dark timber beams & windows
    ctx.fillStyle = '#242b3d';
    ctx.fillRect(6, 54, 42, 2);
    ctx.fillRect(6, 54, 2, 28);
    ctx.fillRect(24, 54, 2, 28);
    ctx.fillRect(46, 54, 2, 28);
    // Warm lit doorway & small window
    ctx.fillStyle = '#191f30';
    ctx.fillRect(11, 59, 9, 7);
    ctx.fillRect(32, 62, 10, 20);
    ctx.fillStyle = '#ffe299';
    ctx.fillRect(28, 60, 3, 4);
    ctx.fillStyle = 'rgba(255, 226, 153, 0.16)';
    ctx.fillRect(26, 58, 7, 10);

    // Iconic blue vending machine right next to pavilion (x = 50..60, y = 60..81)
    ctx.fillStyle = '#1b4fa3';
    ctx.fillRect(50, 60, 10, 21);
    ctx.fillStyle = '#2c71d9';
    ctx.fillRect(51, 61, 8, 19);
    // Lit drink display window
    ctx.fillStyle = '#d9eeff';
    ctx.fillRect(52, 63, 6, 8);
    ctx.fillStyle = '#ff6b6b';
    ctx.fillRect(53, 64, 1, 2);
    ctx.fillStyle = '#51cf66';
    ctx.fillRect(55, 64, 1, 2);
    ctx.fillStyle = '#ffd43b';
    ctx.fillRect(53, 68, 2, 2);
    ctx.fillStyle = '#142647';
    ctx.fillRect(52, 74, 6, 4);
  }

  function drawUpperTerrace(ctx) {
    // Upper walkway floor (y = 78..89)
    ctx.fillStyle = '#383d54';
    ctx.fillRect(48, 78, 226, 12);
    ctx.fillStyle = '#474e6b';
    ctx.fillRect(48, 78, 226, 3);

    // Subtle tile lines on upper walkway
    ctx.fillStyle = '#2d3247';
    for (var ux = 56; ux < 270; ux += 16) {
      ctx.fillRect(ux, 80, 1, 8);
    }

    // Two upper park lamp posts behind the walkway (x = 122, x = 198)
    var upperLamps = [122, 198];
    for (var i = 0; i < upperLamps.length; i++) {
      var lx = upperLamps[i];
      ctx.fillStyle = '#262d42';
      ctx.fillRect(lx, 54, 2, 27);
      ctx.fillStyle = '#fff0b8';
      ctx.fillRect(lx - 1, 51, 4, 4);
      ctx.fillStyle = 'rgba(255, 236, 168, 0.14)';
      ctx.fillRect(lx - 5, 48, 12, 11);
    }
  }

  function drawRetainingWallAndHedges(ctx) {
    // Clipped dark hedges along upper terrace edge (left of slope: 0..48, between slope & stairs: 72..248)
    function drawHedgeSpan(startX, endX) {
      ctx.fillStyle = '#14242b';
      ctx.fillRect(startX, 83, endX - startX, 8);
      ctx.fillStyle = '#1e353d';
      for (var hx = startX + 2; hx < endX - 2; hx += 6) {
        ctx.fillRect(hx, 82, 4, 3);
      }
      // Stone retaining wall beneath hedge (y = 89..108)
      ctx.fillStyle = '#2d3347';
      ctx.fillRect(startX, 89, endX - startX, 19);
      ctx.fillStyle = '#3c435c';
      ctx.fillRect(startX, 89, endX - startX, 2);

      // Irregular stone blocks pattern
      ctx.fillStyle = '#222738';
      for (var row = 0; row < 3; row++) {
        var by = 93 + row * 5;
        ctx.fillRect(startX, by, endX - startX, 1);
        var offset = (row % 2) * 5;
        for (var bx = startX + offset; bx < endX; bx += 10) {
          ctx.fillRect(bx, by - 4, 1, 5);
        }
      }
    }

    drawHedgeSpan(0, 48);
    drawHedgeSpan(72, 248);

    // Right end stone wall beside stairs (x = 292..320)
    drawHedgeSpan(292, 320);

    // Park lantern standing at top-right of staircase (x = 296, y = 84)
    ctx.fillStyle = '#283047';
    ctx.fillRect(297, 56, 3, 28);
    ctx.fillStyle = '#fff0b8';
    ctx.fillRect(296, 52, 5, 5);
    ctx.fillStyle = 'rgba(255, 236, 168, 0.14)';
    ctx.fillRect(292, 49, 13, 12);
  }

  function drawSlopeAndStairs(ctx) {
    // Left sloped ramp connecting upper pavilion to lower plaza
    for (var sy = 84; sy <= 122; sy++) {
      var r = getSlopeRange(sy);
      var shade = (sy % 6 === 0) ? '#31374d' : '#3d4561';
      ctx.fillStyle = shade;
      ctx.fillRect(Math.round(r.minX), sy, Math.round(r.maxX - r.minX), 1);
      // Low stone curb on left and right edges of ramp
      ctx.fillStyle = '#535d80';
      ctx.fillRect(Math.round(r.minX) - 2, sy, 2, 1);
      ctx.fillRect(Math.round(r.maxX), sy, 2, 1);
    }

    // Right 9-step wide stone staircase (x = 248..292, y = 84..124)
    var numSteps = 9;
    var stepH = 4;
    for (var i = 0; i < numSteps; i++) {
      var stepY = 85 + i * stepH;
      // Top tread (lighter)
      ctx.fillStyle = '#4f5878';
      ctx.fillRect(250, stepY, 40, 2);
      // Step riser (darker shadow creates crisp stair depth)
      ctx.fillStyle = '#2d3347';
      ctx.fillRect(250, stepY + 2, 40, 2);
    }

    // Staircase stone side cheek walls
    ctx.fillStyle = '#3c435c';
    ctx.fillRect(247, 84, 3, 40);
    ctx.fillRect(290, 84, 3, 40);
    ctx.fillStyle = '#566082';
    ctx.fillRect(247, 84, 3, 2);
    ctx.fillRect(290, 84, 3, 2);
  }

  function drawLowerPlaza(ctx, mood) {
    // Shrub border along base of retaining wall (where not slope/stairs)
    ctx.fillStyle = '#182a30';
    ctx.fillRect(0, 106, 46, 10);
    ctx.fillRect(76, 106, 171, 10);
    ctx.fillRect(293, 106, 27, 10);

    // Main interlocking stone plaza floor (y = 114..180)
    ctx.fillStyle = '#292e42';
    ctx.fillRect(0, 114, WIDTH, HEIGHT - 114);

    // Subtle stone paving pattern
    ctx.fillStyle = '#212638';
    for (var py = 120; py < HEIGHT; py += 8) {
      ctx.fillRect(0, py, WIDTH, 1);
      var off = ((py / 8) % 2) * 7;
      for (var px = off; px < WIDTH; px += 14) {
        ctx.fillRect(px, py - 7, 1, 7);
      }
    }

    // Bright cool-white spotlight pool on lower-right plaza cast by tall streetlight (x = 237, y = 160)
    var isTwilight = mood !== 'midnight';
    var poolAlpha1 = isTwilight ? 0.12 : 0.16;
    var poolAlpha2 = isTwilight ? 0.18 : 0.22;

    // Stepped pixel ellipse for crisp anime streetlight pool
    function fillPixelOval(cx, cy, rx, ry, color) {
      ctx.fillStyle = color;
      for (var oy = -ry; oy <= ry; oy++) {
        var ny = oy / ry;
        var hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - ny * ny)));
        if (hw > 0) ctx.fillRect(cx - hw, cy + oy, hw * 2, 1);
      }
    }

    fillPixelOval(218, 150, 56, 18, 'rgba(205, 224, 255, ' + poolAlpha1 + ')');
    fillPixelOval(218, 150, 36, 11, 'rgba(232, 242, 255, ' + poolAlpha2 + ')');
  }

  // Depth-sorted static props in lower plaza
  function drawStoneFountain(ctx, tick) {
    // Tiered octagonal stone fountain (x = 78..134, y = 114..135)
    // Outer stone basin rim
    ctx.fillStyle = '#383f57';
    ctx.fillRect(78, 122, 56, 13);
    ctx.fillStyle = '#4c5573';
    ctx.fillRect(80, 120, 52, 4);
    ctx.fillStyle = '#5c668a';
    ctx.fillRect(82, 119, 48, 2);

    // Water surface inside basin
    ctx.fillStyle = '#254266';
    ctx.fillRect(84, 121, 44, 6);
    ctx.fillStyle = '#3a6694';
    ctx.fillRect(88, 122, 36, 4);

    // Center stone pedestal
    ctx.fillStyle = '#4c5573';
    ctx.fillRect(102, 110, 8, 14);
    ctx.fillStyle = '#5e698c';
    ctx.fillRect(98, 115, 16, 3);
    ctx.fillRect(103, 108, 6, 3);

    // Animated pixel fountain water spray & ripples
    var phase = Math.floor(tick / 6) % 3;
    ctx.fillStyle = '#a8dcff';
    ctx.fillRect(105, 103 - phase, 2, 4);
    ctx.fillRect(101 - phase, 106 + phase, 2, 2);
    ctx.fillRect(109 + phase, 106 + phase, 2, 2);
    // Falling water droplets into basin
    ctx.fillStyle = '#73b8f0';
    ctx.fillRect(97, 117 + (phase % 2), 1, 3);
    ctx.fillRect(114, 118 - (phase % 2), 1, 3);
    // Water ripples
    ctx.fillStyle = '#9cd2ff';
    ctx.fillRect(92 + phase * 2, 124, 6, 1);
    ctx.fillRect(114 - phase * 2, 123, 6, 1);
  }

  function drawStoneBench(ctx) {
    // Low stone park bench (x = 16..42, y = 127..134)
    ctx.fillStyle = '#24293a';
    ctx.fillRect(18, 131, 4, 4);
    ctx.fillRect(36, 131, 4, 4);
    ctx.fillStyle = '#566080';
    ctx.fillRect(15, 127, 28, 4);
    ctx.fillStyle = '#6c779c';
    ctx.fillRect(15, 127, 28, 2);
  }

  function drawDrinkingFountain(ctx) {
    // Concrete park drinking fountain (x = 16..24, y = 148..159)
    ctx.fillStyle = '#3c4359';
    ctx.fillRect(18, 151, 5, 8);
    ctx.fillStyle = '#586280';
    ctx.fillRect(16, 149, 9, 3);
    ctx.fillStyle = '#8fa0c7';
    ctx.fillRect(18, 148, 3, 1);
  }

  function drawBoulders(ctx, id) {
    if (id === 'boulder_mid') {
      ctx.fillStyle = '#1c202e';
      ctx.fillRect(144, 114, 18, 8);
      ctx.fillStyle = '#2d3347';
      ctx.fillRect(146, 112, 14, 7);
      ctx.fillStyle = '#3e4661';
      ctx.fillRect(148, 112, 8, 3);
    } else if (id === 'boulder_right') {
      ctx.fillStyle = '#1c202e';
      ctx.fillRect(294, 126, 18, 10);
      ctx.fillStyle = '#2d3347';
      ctx.fillRect(296, 123, 14, 9);
      ctx.fillStyle = '#3e4661';
      ctx.fillRect(298, 123, 9, 3);
    }
  }

  function drawForegroundStreetlight(ctx) {
    // Iconic tall modern streetlight pole on right-front plaza (base x = 237, y = 161)
    ctx.fillStyle = '#1a1f30';
    ctx.fillRect(235, 158, 5, 4);
    ctx.fillStyle = '#3e465e';
    ctx.fillRect(236, 48, 3, 112);
    ctx.fillStyle = '#5a6585';
    ctx.fillRect(236, 48, 1, 112);
    // Lamp head casting bright white-blue light
    ctx.fillStyle = '#2f374d';
    ctx.fillRect(234, 43, 7, 5);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(234, 46, 7, 4);
    ctx.fillStyle = 'rgba(220, 238, 255, 0.35)';
    ctx.fillRect(231, 43, 13, 10);
  }

  function drawLightBeamsAndMotes(ctx, tick) {
    // Soft volumetric light cone from foreground tall streetlight
    ctx.save();
    ctx.fillStyle = 'rgba(210, 228, 255, 0.055)';
    ctx.beginPath();
    ctx.moveTo(234, 49);
    ctx.lineTo(164, 154);
    ctx.lineTo(274, 154);
    ctx.lineTo(240, 49);
    ctx.closePath();
    ctx.fill();

    // Subtle floating dust motes inside the streetlight cone
    for (var m = 0; m < 6; m++) {
      var mx = 202 + ((m * 17 + Math.floor(tick * 0.15)) % 56);
      var my = 86 + ((m * 13 + Math.floor(Math.sin(tick * 0.06 + m) * 6)) % 56);
      ctx.fillStyle = 'rgba(235, 244, 255, 0.32)';
      ctx.fillRect(mx, my, 1, 1);
    }
    ctx.restore();
  }

  function drawDebugOverlay(ctx) {
    ctx.save();
    // Upper terrace
    ctx.fillStyle = 'rgba(116, 185, 255, 0.24)';
    ctx.fillRect(
      UPPER_BOUNDS.minX,
      UPPER_BOUNDS.minY,
      UPPER_BOUNDS.maxX - UPPER_BOUNDS.minX,
      UPPER_BOUNDS.maxY - UPPER_BOUNDS.minY
    );
    // Left slope
    ctx.fillStyle = 'rgba(255, 211, 105, 0.28)';
    for (var y = 84; y <= 122; y++) {
      var r = getSlopeRange(y);
      ctx.fillRect(Math.round(r.minX), y, Math.round(r.maxX - r.minX), 1);
    }
    // Right stairs
    ctx.fillStyle = 'rgba(255, 211, 105, 0.28)';
    ctx.fillRect(
      STAIRS_BOUNDS.minX,
      STAIRS_BOUNDS.minY,
      STAIRS_BOUNDS.maxX - STAIRS_BOUNDS.minX,
      STAIRS_BOUNDS.maxY - STAIRS_BOUNDS.minY
    );
    // Lower plaza
    ctx.fillStyle = 'rgba(126, 231, 135, 0.18)';
    ctx.fillRect(
      LOWER_BOUNDS.minX,
      LOWER_BOUNDS.minY,
      LOWER_BOUNDS.maxX - LOWER_BOUNDS.minX,
      LOWER_BOUNDS.maxY - LOWER_BOUNDS.minY
    );
    // Obstacles
    ctx.fillStyle = 'rgba(240, 106, 120, 0.38)';
    for (var i = 0; i < OBSTACLES.length; i++) {
      var o = OBSTACLES[i];
      ctx.fillRect(o.minX, o.minY, o.maxX - o.minX, o.maxY - o.minY);
    }
    ctx.restore();
  }

  function drawActor(ctx, actor, isSelected) {
    var PR = root.PixelRenderer;
    var ch = actor.charDef;
    if (!PR || !ch) return;

    var yOff = actor.yOffset || 0;
    var sx = Math.round(actor.x - ch.width / 2);
    var sy = Math.round(actor.y - ch.height + yOff);

    if (actor.showFloorSpot) {
      PR.drawFloorSpot(ctx, actor.x, actor.y - 1, 12, 3, ch.imageColor, 0.32);
    }
    if (isSelected) {
      ctx.save();
      ctx.strokeStyle = ch.imageColor || '#ffd166';
      ctx.lineWidth = 1;
      ctx.strokeRect(actor.x - 10 + 0.5, actor.y - 3 + 0.5, 19, 4);
      ctx.restore();
    }

    PR.drawShadow(ctx, actor.x, actor.y - 1, 9, 2, 0.42);
    PR.drawCharacter(ctx, ch, {
      animation: actor.animation || 'idle',
      frameIndex: actor.frameIndex || 0,
      palette: actor.palette || ch.defaultPalette,
      expression: actor.expression,
      scale: 1,
      x: sx,
      y: sy,
      flipX: !!actor.flipX,
      outlineColor: actor.showOutline !== false ? ch.imageColor : null
    });
  }

  function drawActorBubble(ctx, actor, tick) {
    var PR = root.PixelRenderer;
    var ch = actor.charDef;
    if (!PR || !ch || !actor.bubble || actor.bubble === 'none') return;

    var anim = ch.animations[actor.animation || 'idle'] || ch.animations.idle;
    var frames = anim.frames;
    var frame = frames[((actor.frameIndex || 0) % frames.length + frames.length) % frames.length];
    var sy = Math.round(actor.y - ch.height + (actor.yOffset || 0));
    var headTopY = sy + Math.max(0, (frame.headOffset ? frame.headOffset.y - 6 : 2));

    var grid = PR.BUBBLE_GRIDS[actor.bubble];
    if (!grid) return;
    var bob = Math.round(Math.sin((tick || 0) * 0.16));
    var bx = Math.round(actor.x - grid[0].length / 2);
    var by = Math.round(headTopY - grid.length - 1 + bob);
    PR.drawGrid(ctx, grid, PR.BUBBLE_PALETTE, bx, by, 1, false);
  }

  function drawTram(ctx, tram) {
    if (!tram) return;
    var tx = Math.round(tram.x);
    var ty = Math.round(tram.y);
    var w = 86;
    var h = 28;
    var topY = ty - h;

    // Ground shadow
    ctx.fillStyle = 'rgba(6, 8, 18, 0.5)';
    ctx.fillRect(tx - 2, ty - 2, w + 4, 4);

    // Pantograph on roof
    ctx.fillStyle = '#525b78';
    ctx.fillRect(tx + 36, topY - 5, 14, 1);
    ctx.fillRect(tx + 39, topY - 4, 2, 4);
    ctx.fillRect(tx + 45, topY - 4, 2, 4);

    // Roof
    ctx.fillStyle = '#474f69';
    ctx.fillRect(tx + 2, topY, w - 4, 4);
    // Cream upper body (Toden Arakawa Line classic livery)
    ctx.fillStyle = '#f2eedc';
    ctx.fillRect(tx, topY + 4, w, 13);
    // Retro green lower stripe
    ctx.fillStyle = '#2d7a4f';
    ctx.fillRect(tx, topY + 16, w, 9);
    ctx.fillStyle = '#e8b948';
    ctx.fillRect(tx, topY + 15, w, 1);
    // Undercarriage & wheels
    ctx.fillStyle = '#1b1f2e';
    ctx.fillRect(tx + 4, ty - 3, w - 8, 3);
    ctx.fillStyle = '#0f121c';
    ctx.fillRect(tx + 12, ty - 3, 7, 3);
    ctx.fillRect(tx + w - 19, ty - 3, 7, 3);

    // Warm lit tram windows
    ctx.fillStyle = '#ffe89e';
    for (var wx = 8; wx < w - 10; wx += 12) {
      ctx.fillRect(tx + wx, topY + 7, 8, 7);
    }

    // Bright headlight beam on direction side (moving left: x - 36, or right: x + w)
    var dir = tram.vx >= 0 ? 1 : -1;
    var headX = dir > 0 ? tx + w - 1 : tx;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(headX - (dir < 0 ? 2 : 0), topY + 18, 2, 3);
    ctx.fillStyle = 'rgba(255, 240, 170, 0.25)';
    ctx.beginPath();
    ctx.moveTo(headX, topY + 19);
    ctx.lineTo(headX + dir * 48, ty + 4);
    ctx.lineTo(headX + dir * 48, topY + 8);
    ctx.closePath();
    ctx.fill();
  }

  function drawChaosFx(ctx, fx, tick) {
    if (!fx) return;
    ctx.save();

    // Expanding gravity shockwaves
    if (fx.shockwaves && fx.shockwaves.length) {
      for (var s = 0; s < fx.shockwaves.length; s++) {
        var sw = fx.shockwaves[s];
        ctx.strokeStyle = 'rgba(245, 216, 115, ' + sw.alpha.toFixed(2) + ')';
        ctx.lineWidth = 1;
        ctx.strokeRect(Math.round(sw.x - sw.r) + 0.5, Math.round(sw.y - sw.r * 0.35) + 0.5, Math.round(sw.r * 2), Math.round(sw.r * 0.7));
      }
    }

    // Variety show rotating neon disco beams
    if (fx.neonLights) {
      var colors = ['rgba(255, 70, 180, 0.14)', 'rgba(65, 225, 255, 0.14)', 'rgba(255, 220, 70, 0.14)'];
      for (var n = 0; n < 3; n++) {
        var cx = 60 + n * 100 + Math.round(Math.sin(tick * 0.08 + n * 2.1) * 38);
        ctx.fillStyle = colors[n];
        ctx.beginPath();
        ctx.moveTo(160 + (n - 1) * 50, 0);
        ctx.lineTo(cx - 28, HEIGHT);
        ctx.lineTo(cx + 28, HEIGHT);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Falling pixel cucumbers
    if (fx.cucumbers && fx.cucumbers.length) {
      for (var c = 0; c < fx.cucumbers.length; c++) {
        var cu = fx.cucumbers[c];
        var cxp = Math.round(cu.x);
        var cyp = Math.round(cu.y);
        ctx.fillStyle = '#1d542f';
        ctx.fillRect(cxp - 1, cyp - 1, 8, 5);
        ctx.fillStyle = '#3da35d';
        ctx.fillRect(cxp, cyp, 6, 3);
        ctx.fillStyle = '#a8e6a3';
        ctx.fillRect(cxp + 1, cyp, 3, 1);
      }
    }

    // Rainstorm
    if (fx.rain) {
      ctx.fillStyle = 'rgba(175, 210, 255, 0.45)';
      for (var r = 0; r < 42; r++) {
        var rx = ((r * 37 + Math.floor(tick * 2.4)) % (WIDTH + 20)) - 10;
        var ry = ((r * 23 + Math.floor(tick * 5.2)) % HEIGHT);
        ctx.fillRect(rx, ry, 1, 5);
      }
    }

    // Lightning bolt
    if (fx.lightningTimer && fx.lightningTimer > 0) {
      var lx = fx.lightningX || 210;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(lx, 0, 3, 42);
      ctx.fillRect(lx - 6, 40, 9, 4);
      ctx.fillRect(lx - 6, 42, 3, 45);
      ctx.fillRect(lx - 6, 85, 11, 4);
      ctx.fillRect(lx + 2, 87, 3, 66);
      ctx.fillStyle = 'rgba(170, 225, 255, 0.35)';
      ctx.fillRect(lx - 10, 0, 22, 155);
    }

    // Crisp floating shout tags (e.g. "草", "買根小黃瓜吧!", "啊!!")
    if (fx.shouts && fx.shouts.length) {
      ctx.font = 'bold 7px sans-serif';
      ctx.textAlign = 'center';
      for (var sh = 0; sh < fx.shouts.length; sh++) {
        var st = fx.shouts[sh];
        ctx.fillStyle = 'rgba(12, 16, 30, 0.85)';
        ctx.fillRect(Math.round(st.x - 16), Math.round(st.y - 8), 32, 10);
        ctx.fillStyle = st.color || '#ffd166';
        ctx.fillText(st.text, Math.round(st.x), Math.round(st.y - 1));
      }
    }

    ctx.restore();
  }

  function render(ctx, actors, options) {
    var opts = options || {};
    var tick = opts.timeTick || 0;
    var mood = opts.mood || 'twilight';
    var actorList = actors || [];
    var selectedId = opts.selectedActorId || null;
    var fx = opts.fx || null;

    ctx.save();
    ctx.imageSmoothingEnabled = false;

    if (opts.camera && opts.camera.zoom && opts.camera.zoom !== 1) {
      var cam = opts.camera;
      var z = cam.zoom;
      ctx.translate(WIDTH / 2, HEIGHT / 2);
      ctx.scale(z, z);
      ctx.translate(-cam.x, -cam.y);
    }

    // 1. Sky, drifting clouds, distant trees
    drawSkyAndTrees(ctx, tick, mood);

    // 2. White pavilion, vending machine, upper walkway & upper lamps
    drawPavilionAndVendingMachine(ctx);
    drawUpperTerrace(ctx);

    // 3. Upper-tier actors (occluded behind stone retaining wall & clipped hedges!)
    var upperActors = [];
    var lowerItems = [];

    for (var i = 0; i < actorList.length; i++) {
      var act = actorList[i];
      var z = getZone(act.x, act.y);
      if (z === 'upper_terrace') {
        upperActors.push(act);
      } else {
        lowerItems.push({ kind: 'actor', y: act.y, actor: act });
      }
    }

    upperActors.sort(function (a, b) { return a.y - b.y; });
    for (var u = 0; u < upperActors.length; u++) {
      drawActor(ctx, upperActors[u], upperActors[u].id === selectedId);
    }

    // 4. Retaining wall & hedges + top-right lantern
    drawRetainingWallAndHedges(ctx);

    // 5. Left slope, right stone staircase, lower stone plaza & ground spotlight pool
    drawSlopeAndStairs(ctx);
    drawLowerPlaza(ctx, mood);

    // 6. Depth-sorted lower/stair/slope actors + lower plaza props + optional tram
    lowerItems.push({ kind: 'fountain', y: 134 });
    lowerItems.push({ kind: 'bench', y: 134 });
    lowerItems.push({ kind: 'drinking_fountain', y: 159 });
    lowerItems.push({ kind: 'boulder_mid', y: 122 });
    lowerItems.push({ kind: 'boulder_right', y: 136 });
    lowerItems.push({ kind: 'streetlight', y: 162 });
    if (fx && fx.tram) {
      lowerItems.push({ kind: 'tram', y: fx.tram.y || 156, tram: fx.tram });
    }

    lowerItems.sort(function (a, b) { return a.y - b.y; });
    for (var l = 0; l < lowerItems.length; l++) {
      var item = lowerItems[l];
      if (item.kind === 'actor') {
        drawActor(ctx, item.actor, item.actor.id === selectedId);
      } else if (item.kind === 'fountain') {
        drawStoneFountain(ctx, tick);
      } else if (item.kind === 'bench') {
        drawStoneBench(ctx);
      } else if (item.kind === 'drinking_fountain') {
        drawDrinkingFountain(ctx);
      } else if (item.kind === 'boulder_mid' || item.kind === 'boulder_right') {
        drawBoulders(ctx, item.kind);
      } else if (item.kind === 'streetlight') {
        drawForegroundStreetlight(ctx);
      } else if (item.kind === 'tram') {
        drawTram(ctx, item.tram);
      }
    }

    // 7. Volumetric streetlight beam, floating motes, chaos FX & emotion bubbles
    drawLightBeamsAndMotes(ctx, tick);
    drawChaosFx(ctx, fx, tick);
    for (var b = 0; b < actorList.length; b++) {
      drawActorBubble(ctx, actorList[b], tick);
    }

    if (opts.showDebugZones) {
      drawDebugOverlay(ctx);
    }

    ctx.restore();
  }

  root.Stage = {
    WIDTH: WIDTH,
    HEIGHT: HEIGHT,
    WAYPOINTS: WAYPOINTS,
    OBSTACLES: OBSTACLES,
    isWalkable: isWalkable,
    clampToWalkable: clampToWalkable,
    getZone: getZone,
    getZoneLabel: getZoneLabel,
    getElevation: getElevation,
    planPath: planPath,
    render: render
  };
})(window);
