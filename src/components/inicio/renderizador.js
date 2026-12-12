// Renderizador 3D del isotipo.
export function createAssemblyV2(canvas, context) {
  'use strict';

  const tau = 2 * Math.PI;
  const parse = id => [...document.getElementById(id).getAttribute('d')
    .matchAll(/[ML]\s*(-?[\d.]+)\s+(-?[\d.]+)/g)]
    .map(([, x, y]) => [Number(x) - 128, Number(y) - 128]);
  const frame = parse('intro-frame');
  const key = parse('intro-key');
  const silhouette = [frame[0], frame[1], frame[2], key[2], frame.at(-2), frame.at(-1)];
  const [frontRight, frontLeft] = silhouette.slice(-2);
  const onFrontEdge = (amount, inward = 0) => [
    frontRight[0] + (frontLeft[0] - frontRight[0]) * amount,
    frontRight[1] + (frontLeft[1] - frontRight[1]) * amount - inward
  ];
  const registeredPlate = [...silhouette.slice(0, -1),
    onFrontEdge(.555), onFrontEdge(.575, 3.4), onFrontEdge(.625, 3.4), onFrontEdge(.645), frontLeft
  ];

  function chamferedRect(x, y, width, height, cut) {
    return [[x + cut, y], [x + width - cut, y], [x + width, y + cut],
      [x + width, y + height - cut], [x + width - cut, y + height],
      [x + cut, y + height], [x, y + height - cut], [x, y + cut]];
  }

  const returnArc = Array.from({ length: 25 }, (_, i) => {
    const angle = (-146 + i * 293 / 24) * Math.PI / 180;
    return [-2 + 29 * Math.cos(angle), 70 + 26 * Math.sin(angle)];
  });
  const plateSymbols = {
    form: {
      cuts: [
        [[-16, 53], [-23, 46], [-46, 46], [-58, 56], [-58, 75], [-46, 85], [-23, 85], [-16, 78]],
        [[12, 53], [19, 46], [42, 46], [54, 56], [54, 75], [42, 85], [19, 85], [12, 78]],
        [[-27, 65], [23, 65]]
      ]
    },
    logic: {
      lightPlate: true,
      cuts: [returnArc, [[-29, 94], returnArc.at(-1), [-15, 85]], [[-2, 55], [-2, 70], [11, 75]]]
    },
    sync: {
      cuts: [49, 66, 83].map(y => [[-52, y], [49, y]]),
      inserts: [[-22, 49], [24, 66], [-4, 83]].map(([x, y]) => chamferedRect(x - 6, y - 5, 12, 10, 1.65))
    },
    base: {
      lightPlate: true,
      cuts: [[[34, 82], [53, 82]], [[43.5, 72.5], [43.5, 91.5]]],
      inserts: [[-46, 71, 16], [-21, 60, 27], [4, 47, 40]].map(([x, y, height]) => chamferedRect(x, y, 16, height, 2.2))
    }
  };
  const stone = [[-129, -105], [-111, -115], [128, -115], [143, -102], [143, 83], [126, 101], [-129, 101]];
  const roundedPlaten = stone.flatMap(([x,y],i) => {
    const previous = stone.at(i - 1), next = stone[(i + 1) % stone.length];
    const point = (other, u) => {
      const scale = 8.5 * u / Math.hypot(other[0] - x, other[1] - y);
      return [(other[0] - x) * scale, (other[1] - y) * scale];
    };
    return Array.from({length: 5}, (_, j) => {
      const t = j / 4, a = point(previous,(1 - t) ** 2), b = point(next, t ** 2);
      return [x + a[0] + b[0], y + a[1] + b[1]];
    });
  });
  const platformRegistration = [
    [[-143, 78], [-143, 107], [-116, 107]],
    [[91, 110], [139, 110], [151, 98]],
    [[98, 106], [98, 114]], [[106, 107], [106, 113]]
  ];
  const materials = {
    platform: { colors: [[234, 232, 220], [222, 221, 210], [200, 199, 187]], side: 165, edge: '#e9e7db' },
    chassis: { colors: [[181, 183, 171], [129, 135, 125], [100, 105, 96]], side: 91, edge: '#bebfb0' },
    integration: { colors: [[62, 70, 66], [41, 48, 46], [33, 39, 37]], side: 49, edge: '#90968c' },
    logic: { colors: [[199, 202, 187], [162, 168, 155], [124, 131, 122]], side: 116, edge: '#d8dbcb' },
    interface: { colors: [[112, 117, 107], [74, 81, 75], [53, 59, 55]], side: 65, edge: '#a1a699' },
    lid: { colors: [[77, 82, 74], [54, 59, 53], [29, 34, 31]], side: 49, edge: '#8b9284' },
    insert: { colors: [[224, 226, 213], [179, 186, 172], [114, 126, 113]], side: 111, edge: "#d9ded0" },
    cam: { colors: [[101, 108, 98], [66, 74, 65], [40, 47, 41]], side: 58, edge: "#a0aa99" },
    key: { colors: [[251, 249, 233], [197, 203, 191], [130, 139, 130]], side: 129, edge: '#f5f3e1' }
  };
  const planMaterials = {
    ...materials,
    platform: { colors: [[245, 240, 224], [224, 222, 213], [160, 168, 165]], side: 154, edge: "#f4eee1", satin: true },
    chassis: { colors: [[160, 162, 150], [104, 111, 105], [52, 60, 56]], side: 88, edge: "#bac0b4", satin: true },
    integration: { colors: [[64, 67, 60], [35, 42, 39], [17, 23, 22]], side: 45, edge: "#8a9085" },
    logic: { colors: [[207, 204, 183], [166, 171, 159], [94, 106, 99]], side: 124, edge: "#e3dfce", satin: true },
    interface: { colors: [[92, 93, 80], [52, 58, 52], [24, 31, 29]], side: 62, edge: "#a3a596" },
    lid: { colors: [[71, 72, 62], [37, 44, 40], [17, 24, 22]], side: 46, edge: "#96998b" },
    key: { colors: [[246, 246, 233], [219, 222, 215], [123, 141, 144]], side: 145, edge: "#f9f6e9", satin: true }
  };
  const studioPalette = {
    lid: [[88, 83, 67], [46, 53, 47], [18, 24, 25]],
    key: [[248, 245, 226], [221, 224, 216], [111, 133, 140]]
  };
  const clamp = (n, low = 0, high = 1) => Math.max(low, Math.min(n, high));
  const mix = (a, b, t) => a + (b - a) * t;
  const rgb = color => 'rgb(' + color.map(Math.round).join(' ') + ')';

  function signedArea(polygon) {
    return polygon.reduce((sum, [x, y], i) => {
      const next = polygon[(i + 1) % polygon.length];
      return sum + x * next[1] - next[0] * y;
    }, 0);
  }

  function inset(polygon, amount) {
    const orientation = Math.sign(signedArea(polygon));
    return polygon.map(([x, y], i) => {
      const [px, py] = polygon.at(i - 1);
      const [nx, ny] = polygon[(i + 1) % polygon.length];
      const prevLength = Math.hypot(x - px, y - py);
      const nextLength = Math.hypot(nx - x, ny - y);
      const a = [(py - y) / prevLength, (x - px) / prevLength];
      const b = [(y - ny) / nextLength, (nx - x) / nextLength];
      const k = orientation * amount / Math.max(.45, 1 + a[0] * b[0] + a[1] * b[1]);
      return [x + (a[0] + b[0]) * k, y + (a[1] + b[1]) * k];
    });
  }

  function drawPath(ctx, points, close = true) {
    ctx.beginPath();
    points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    if (close) ctx.closePath();
  }

  function makeGrain(ctx) {
    const sheet = document.createElement('canvas');
    sheet.width = 112;
    sheet.height = 96;
    const brush = sheet.getContext('2d');
    let seed = 9171;
    const random = () => {
      seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
      return seed / 2 ** 32;
    };
    for (let i = 0; i < 1450; i++) {
      brush.fillStyle = i % 2 ? 'rgb(35 39 34 / .20)' : 'rgb(255 252 237 / .33)';
      brush.fillRect(random() * 112, random() * 96, 1 + random() * 3, .72);
    }
    return ctx.createPattern(sheet, 'repeat');
  }

  const platformGutter = inset(roundedPlaten, 10);

  function modelRenderer(canvas, ctx) {
    const grain = makeGrain(ctx);
    const brushSheet = document.createElement("canvas");
    brushSheet.width = 72;
    brushSheet.height = 60;
    const brushContext = brushSheet.getContext("2d");
    for (let y = 0; y < 60; y++) {
      const x = y * 29 % 72;
      brushContext.fillStyle = y % 3 === 0 ? "rgb(250 249 236 / .30)" : "rgb(54 62 57 / .18)";
      brushContext.fillRect(x, y, 15 + y * 7 % 40, .46);
    }
    const satin = ctx.createPattern(brushSheet, "repeat");
    const bevels = new Map();
    const originalHead = { outerPlate: frame, silverKey: key };
    let head = originalHead;
    let lastWidth = 100;

    function widenHead(width) {
      if (width === lastWidth) return head;
      if (head !== originalHead) {
        bevels.delete(head.outerPlate);
        bevels.delete(head.silverKey);
      }
      // Scale both profiles from the same axis so the closed joint stays aligned.
      const widen = mesh => mesh.map(([x, y]) => [x * width / 100, y]);
      head = width === 100 ? originalHead : { outerPlate: widen(frame), silverKey: widen(key) };
      lastWidth = width;
      return head;
    }

    function viewPolygon(mesh, depth, material, project, options = {}) {
      const { focus = 0, engraving, brushing = .155, bevel = 1.8, foot = 0, tint, tintWeight = 0, faceLight = 0 } = options;
      const z = depth[0];
      const cut = Math.min(bevel, depth[1] * .33);
      const top = mesh.map(point => project(point, z - cut));
      const bottom = mesh.map(point => project(point, z - depth[1] + foot));
      if (!bevels.has(mesh)) bevels.set(mesh, new Map());
      const saved = bevels.get(mesh);
      if (!saved.has(bevel)) saved.set(bevel, inset(mesh, bevel));
      const face = saved.get(bevel).map(point => project(point, z));
      let heel;
      if (foot) {
        if (!saved.has(foot)) saved.set(foot, inset(mesh, foot));
        heel = saved.get(foot).map(point => project(point, z - depth[1]));
      }
      const orientation = Math.sign(signedArea(mesh));
      const xs = face.map(point => point[0]);
      const ys = face.map(point => point[1]);
      const a = Math.min(...xs), b = Math.max(...xs), hi = Math.min(...ys), lo = Math.max(...ys);
      const facets = top.map((first, i) => {
        const j = (i + 1) % top.length;
        return { i, j, first, next: top[j], y: (top[i][1] + top[j][1]) / 2 };
      }).sort((left, right) => left.y - right.y);

      for (const { i, j, first, next } of facets) {
        const lit = (next[1] - first[1]) / Math.max(1, Math.hypot(next[0] - first[0], next[1] - first[1]));
        if ((first[0] - next[0]) * orientation > .05 && depth[1] > .04) {
          const tone = clamp(material.side + 25 * lit, 25, 220);
          const lower = Math.max(first[1] + .1, bottom[i][1], bottom[j][1]);
          const metal = ctx.createLinearGradient(0, Math.min(first[1], next[1]), 0, lower);
          metal.addColorStop(0, rgb([tone + 24, tone + 26, tone + 16]));
          if (material.satin) metal.addColorStop(.12, rgb([tone + 14, tone + 17, tone + 11]));
          metal.addColorStop(.35, rgb([tone + 4, tone + 5, tone - 1]));
          if (material.satin) metal.addColorStop(.78, rgb([tone - 12, tone - 8, tone - 10]));
          metal.addColorStop(1, rgb([tone - 16, tone - 13, tone - 17]));
          if (heel) {
            drawPath(ctx, [bottom[i], bottom[j], heel[j], heel[i]]);
            ctx.fillStyle = rgb([tone + 25, tone + 28, tone + 20]);
            ctx.fill();
          }
          drawPath(ctx, [first, next, bottom[j], bottom[i]]);
          ctx.fillStyle = metal;
          ctx.fill();
        }
        drawPath(ctx, [face[i], face[j], next, first]);
        const rim = material.side + 35 + 24 * lit;
        if (heel) {
          const hi = Math.min(face[i][1], face[j][1], first[1], next[1]);
          const lo = Math.max(face[i][1], face[j][1], first[1], next[1]);
          const milled = ctx.createLinearGradient(0, hi, 0, lo + .1);
          milled.addColorStop(0, rgb([rim + 45, rim + 48, rim + 39]));
          milled.addColorStop(.46, rgb([rim + 17, rim + 19, rim + 11]));
          milled.addColorStop(1, rgb([rim - 14, rim - 11, rim - 19]));
          ctx.fillStyle = milled;
        } else {
          ctx.fillStyle = rgb([rim + focus * 38, rim + focus * 26, rim - 8]);
        }
        ctx.fill();
      }

      const coating = ctx.createLinearGradient(a + (b - a) * .18, hi, b - (b - a) * .15, lo + .1);
      material.colors.forEach((color, i) => {
        const stop = tint ? color.map((value, channel) => mix(value, tint[i][channel], tintWeight)) : color;
        coating.addColorStop(i / 2, rgb(faceLight ? stop.map(value => Math.min(255, value + faceLight)) : stop));
      });
      drawPath(ctx, face);
      ctx.fillStyle = coating;
      ctx.fill();
      if (depth[1] > .04) {
        ctx.strokeStyle = material.edge;
        ctx.lineWidth = material.satin ? .92 : .68;
        ctx.stroke();
      }
      ctx.save();
      ctx.clip();
      if (material.satin) {
        const light = ctx.createLinearGradient(a, hi, b, lo);
        light.addColorStop(0, "rgb(249 241 213 / 0)");
        light.addColorStop(.27, "rgb(250 246 227 / .145)");
        light.addColorStop(.63, "rgb(239 244 235 / .065)");
        light.addColorStop(1, "rgb(239 244 235 / 0)");
        ctx.fillStyle = light;
        ctx.fillRect(a, hi, b - a, lo - hi);
      }
      if (brushing > 0) {
        ctx.save();
        ctx.globalAlpha *= brushing;
        ctx.fillStyle = material.satin ? satin : grain;
        ctx.fillRect(a, hi, b - a, lo - hi);
        ctx.restore();
      }
      engraving?.(project, z);
      ctx.restore();
    }

    function line(project, coords, z, color, width = 1) {
      drawPath(ctx, coords.map(p => project(p, z)), false);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    }

    function tracePin(project, point, z, strength, size) {
      const [x, y] = project(point, z);
      if (strength > .12) {
        const glow = ctx.createRadialGradient(x, y, .5, x, y, size * 4.1);
        glow.addColorStop(0, 'rgb(232 178 43 / ' + (.45 * strength) + ')');
        glow.addColorStop(1, 'rgb(232 178 43 / 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(x - size * 4.1, y - size * 4.1, size * 8.2, size * 8.2);
      }
      for (const [radius, color] of [[size + 1, '#55513e'], [size, strength > .12 ? '#f1b936' : '#878474'], [size * .38, '#fce3a3']]) {
        ctx.beginPath();
        ctx.ellipse(x, y, radius, radius * .68, -.27, 0, tau);
        ctx.fillStyle = color;
        ctx.fill();
      }
    }

    function engraving(kind, unit, selected) {
      const silver = 'rgb(225 225 211 / ' + (.25 + .23 * selected) + ')';
      const dark = 'rgb(33 42 35 / ' + (.24 + .19 * selected) + ')';
      return (view, z) => {
        if (kind === 'form') {
          for (let i = 0; i < 3; i++) {
            const y = -52 + 34 * i;
            const corners = [[-65, y], [62, y], [62, y + 24], [-65, y + 24], [-65, y]];
            line(view, corners, z, silver, .8 * unit);
            line(view, [[-51, y + 12], [10 - 10 * i, y + 12]], z, silver, 2 * unit);
          }
        } else if (kind === 'logic') {
          for (let i = 0; i < 8; i++) {
            const x = -68 + 18 * i;
            line(view, [[x, -40], [x, 43]], z, dark, 1.9 * unit);
            line(view, [[x + 2, -40], [x + 2, 43]], z, '#e2e0d1', .64 * unit);
          }
        } else if (kind === 'sync') {
          for (let i = 0; i < 5; i++) {
            const y = -42 + 22 * i;
            line(view, [[-84, y], [-47 + i * 9, y], [-24 + i * 9, y - 16], [86, y - 16]], z, silver, 1.13 * unit);
          }
        } else {
          for (let i = 0; i < 3; i++) {
            const x = -70 + i * 52;
            line(view, [[x, -31], [x + 34, -31], [x + 34, 44], [x, 44], [x, -31]], z, dark, 1.25 * unit);
            line(view, [[x + 5, 2], [x + 29, 2]], z, '#cacbbd', .85 * unit);
          }
        }
      };
    }

    function machinedPlate(kind, unit, weight, exposure) {
      const { cuts, inserts = [], lightPlate = false } = plateSymbols[kind];
      return (project, z) => {
        ctx.save();
        ctx.globalAlpha *= exposure;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        const edge = lightPlate ? "#d2d7c3" : "#222d25";
        const cut = lightPlate
          ? rgb([63 - 16 * weight, 75 - 17 * weight, 65 - 15 * weight])
          : rgb([144 + 48 * weight, 154 + 47 * weight, 138 + 40 * weight]);
        const stroke = (4.9 + .65 * weight) * unit;
        for (const coords of cuts) {
          line(project, coords, z, edge, stroke + 2.3 * unit);
          line(project, coords, z - .55, cut, stroke);
        }
        for (const profile of inserts) {
          viewPolygon(profile, [z + 1.9, 2.6], lightPlate ? materials.cam : materials.insert, project, {
            bevel: .85, brushing: .045
          });
        }
        ctx.restore();
      };
    }

    function draw(width, height, scene) {
      ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const { open, selected, turn, signal, compact, panelWidth, hideKey, tune, wrench = false, straighten = 0, contact = 0, activation = 0, sweep = 0, cinematicPlates } = scene;
      const surface = wrench ? planMaterials : materials;
      // V5 fija la proyección. Solo cambia la posición de la placa extraída.
      const angle = cinematicPlates ? -.33 : mix(mix(-.33, -.47, open), 0, straighten);
      const pitch = cinematicPlates ? .69 : compact ? mix(.69, .49, open) : mix(.73, .54, open);
      const lift = Math.sqrt(1 - pitch * pitch);
      const studio = wrench ? mix(.84, .39, open) : 0;
      const widthFit = compact ? 338 : wrench ? 384 : 398;
      const heightFit = compact ? 281 : wrench ? 333 : 343;
      const unitClosed = Math.min(width / widthFit, height / heightFit);
      const breathable = (width - panelWidth - 26) / 315;
      const unitOpen = compact ? Math.min(width / 314, height / 372) : Math.min(breathable, height / 405);
      const unit = cinematicPlates ? unitClosed * .76 * (height < 260 ? .91 : 1)
        : mix(unitClosed, Math.max(.32, unitOpen), open);
      const openCenterX = compact ? width * .46 : (width - panelWidth) * .48 + (wrench ? 9 : 0);
      const centerX = cinematicPlates ? width * (.48 - .055)
        : mix(width * (compact ? .48 : .53), openCenterX, open);
      const centerY = cinematicPlates ? height * (.626 - .065)
        : mix(height * .626, height * (compact ? (wrench ? .74 : .77) : .71), open);
      const by = (dx = 0, yaw = 0, advance = 0) => {
        const cos = Math.cos(angle + yaw), sin = Math.sin(angle + yaw);
        return ([x, y], z) => {
          const px = x * cos - y * sin + dx;
          const py = x * sin + y * cos + advance;
          const perspective = 1 + (py + z * .36) / 2700;
          return [centerX + px * unit * perspective, centerY + (py * pitch - z * lift) * unit * perspective];
        };
      };
      const view = by();
      function falloff(at, rx, ry, alpha, color = "36 38 29") {
        const [x, y] = at;
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(1, ry / rx);
        const penumbra = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
        penumbra.addColorStop(0, "rgb(" + color + " / " + alpha + ")");
        penumbra.addColorStop(.48, "rgb(" + color + " / " + .68 * alpha + ")");
        penumbra.addColorStop(1, "rgb(" + color + " / 0)");
        ctx.fillStyle = penumbra;
        ctx.fillRect(-rx, -rx, rx * 2, rx * 2);
        ctx.restore();
      }
      if (wrench) {
        const wash = ([x, y], radius, height, opacity, color) => {
          const center = clamp(x, width * .35, width * .65);
          const spread = Math.min(radius, center, width - center);
          falloff([center, y], spread, height, opacity, color);
        };
        wash(view([-61, -45], 72), 209 * unit, 147 * unit, .39 * studio, "255 227 171");
        wash(view([84, 32], 5), 155 * unit, 106 * unit, .20 * studio, "183 201 207");
      }
      falloff(view([14, 24], -13), 210 * unit, 96 * unit, wrench ? .23 : .21);
      if (wrench) {
        const density = canvas.width / width;
        ctx.save();
        ctx.shadowColor = "rgb(45 40 30 / .29)";
        ctx.shadowBlur = 17 * unit * density;
        ctx.shadowOffsetX = 6 * unit * density;
        ctx.shadowOffsetY = 8 * unit * density;
        drawPath(ctx, roundedPlaten.map(point => view(point, -8.2)));
        ctx.fillStyle = "rgb(52 45 29 / .11)";
        ctx.fill();
        ctx.restore();
      }
      if (wrench && !compact && !hideKey) {
        const markColor = "rgb(115 102 68 / " + mix(.36, .22, open) + ")";
        for (const mark of platformRegistration) line(view, mark, -6.5, markColor, .85);
        line(view, [[99, 109], [106, 109]], -6.5, "rgb(161 113 12 / .57)", 1.35);
      }
      const platformMesh = wrench ? roundedPlaten : stone;
      const deckDepth = wrench ? 8.2 : 4.8;
      viewPolygon(platformMesh, [-3, deckDepth], surface.platform, view, { bevel: wrench ? 2.9 : 1.6, brushing: wrench ? .22 : .075, engraving: (project, z) => {
        if (wrench) {
          line(project, [...platformGutter, platformGutter[0]], z + .02, "#7774669e", .74 * unit);
        }
        const print = '#8e8c7747';
        for (const [x, y] of [[-110, -93], [119, -95], [-111, 80], [119, 80]]) {
          line(project, [[x - 7, y], [x + 7, y]], z, print, .85);
          line(project, [[x, y - 7], [x, y + 7]], z, print, .85);
        }
      }});
      if (wrench) {
        const strips = [
          [[-129, -78], [-129, -52]],
          [[-109, 101], [-77, 101]],
          [[105, 101], [120, 101], [134, 92]]
        ];
        for (const strip of strips) {
          const rim = strip.map(point => view(point, -5));
          const foot = strip.toReversed().map(point => view(point, -9.8));
          drawPath(ctx, [...rim, ...foot]);
          ctx.fillStyle = "#c29215";
          ctx.fill();
          line(view, strip, -9.8, "#5f50267a", Math.max(.65, .72 * unit));
          line(view, strip, -5, "#ffdb63", Math.max(.85, .95 * unit));
        }
      }
      falloff(view([9, 13], -2.9), 146 * unit, 67 * unit, wrench ? .40 : .32);

      const plates = [
        { z: 72, level: 3, finish: surface.interface, face: 'form' },
        { z: 52, level: 2, finish: surface.logic, face: 'logic' },
        { z: 32, level: 1, finish: surface.integration, face: 'sync' },
        { z: 13, level: 0, finish: surface.chassis, face: 'base' }
      ];
      const rise = cinematicPlates ? 17 : (compact ? 19 : 34) * open * ((tune?.spacing ?? 100) / 100);
      const visibility = clamp((open - .10) / .64);
      const exposure = visibility * visibility * (3 - 2 * visibility);
      let anchor;
      for (let i = plates.length - 1; i >= 0; i--) {
        const plate = plates[i];
        const weight = (cinematicPlates ?? selected)[i] ?? 0;
        const emphasis = weight * open;
        const faceFocus = wrench ? emphasis : 0;
        const shift = cinematicPlates ? weight * 35.7 : emphasis * (compact ? 10 : 18);
        const advance = cinematicPlates ? weight * 72.8 : faceFocus * (compact ? 38 : 31);
        const seatedZ = plate.z + plate.level * rise;
        const z = cinematicPlates ? seatedZ : seatedZ + emphasis * 2.5 + faceFocus * 4;
        const deck = by(shift, 0, advance);
        // Tip the active face toward the viewer, around its own center.
        const tilt = faceFocus * (compact ? .14 : .10);
        const c = Math.cos(tilt), s = Math.sin(tilt);
        const zoom = 1 + faceFocus * (compact ? .048 : .034);
        const plane = faceFocus > 0 && !cinematicPlates ? ([x, y], height) => {
          const depth = y * zoom;
          const lift = height - z;
          return deck([x * zoom, depth * c + lift * s], z + lift * c - depth * s);
        } : deck;
        const marks = wrench
          ? (exposure > 0 ? machinedPlate(plate.face, unit, weight, exposure) : undefined)
          : engraving(plate.face, unit, weight);
        const faceDetails = wrench ? (project, faceZ) => {
          // The plate above shades the near contact area as the stack closes.
          falloff(project([9, 29], faceZ), 124 * unit, 52 * unit, mix(.21, .055, open), "22 27 24");
          marks?.(project, faceZ);
        } : marks;
        const thickness = (i === 3 ? 14 : 12) + (wrench ? 1.65 : 0);
        viewPolygon(wrench ? registeredPlate : silhouette, [z, thickness], plate.finish, plane, {
          focus: weight, faceLight: 10 * faceFocus, engraving: faceDetails, bevel: wrench ? 2.15 : 1.8, brushing: wrench ? .115 : .155
        });
        const light = clamp(activation * 4.65 - i);
        if (light > 0) {
          const register = onFrontEdge(.6, 3.3);
          const [topX, topY] = plane(register, z - 2);
          const [tipX, tipY] = plane(register, z - 2 - light * (thickness - 3));
          const intensity = .39 + .61 * Math.sin(light * Math.PI / 2);
          falloff([tipX, tipY], 9 * unit, 7 * unit, .24 * intensity, "237 175 42");
          ctx.beginPath();
          ctx.moveTo(topX, topY);
          ctx.lineTo(tipX, tipY);
          ctx.strokeStyle = "rgb(247 192 52 / " + intensity + ")";
          ctx.lineCap = "round";
          ctx.lineWidth = Math.max(1.15, unit * 1.75);
          ctx.stroke();
          ctx.lineCap = "butt";
        }
        if (weight > .05) {
          const contact = [119, 26];
          tracePin(plane, contact, z + .12, weight, Math.max(2.2, 2.6 * unit));
          if (!anchor || weight > anchor.weight) anchor = { position: plane([0, 63], z), weight };
        }
      }
      const thickness = tune?.thickness ?? 11;
      // Grow the head upward from the original seating plane.
      const lidZ = 89 + 4 * rise + (thickness - 11);
      const headWidth = tune?.headWidth ?? 100;
      const { outerPlate, silverKey } = widenHead(headWidth);
      const milled = thickness > 11;
      const outerFinish = milled ? { bevel: 5.4, foot: 2.2 } : {};
      const keyFinish = milled ? { bevel: 3.4, foot: 1.4 } : {};
      viewPolygon(outerPlate, [lidZ, thickness], surface.lid, view, {
        brushing: wrench ? .075 : .19, tint: wrench ? studioPalette.lid : undefined, tintWeight: studio,
        engraving: wrench ? (project, z) => falloff(project([14, 22], z), 108 * unit, 50 * unit, .21, "17 22 19") : undefined,
        ...outerFinish
      });
      const angleDegrees = tune?.angle ?? 12;
      const adjustedTurn = turn * angleDegrees / 12;
      const yaw = wrench ? -turn * angleDegrees * Math.PI / 180 : -adjustedTurn * .21;
      // Pivot around the center of the mechanism and lower back into the original seat.
      const keyView = by(wrench ? 0 : 7 * adjustedTurn, yaw);
      const clearance = wrench ? 14 * turn * angleDegrees / 38 * (1 - .66 * contact) : 8.5 * adjustedTurn;
      const keyZ = lidZ + clearance;
      if (contact > 0) {
        ctx.save();
        drawPath(ctx, outerPlate.map(point => view(point, lidZ)));
        ctx.clip();
        drawPath(ctx, silverKey.map(point => keyView(point, lidZ - .65)));
        ctx.lineJoin = "round";
        ctx.lineWidth = 3.1 * unit;
        ctx.strokeStyle = "rgb(16 19 15 / " + .18 * contact + ")";
        ctx.stroke();
        ctx.lineWidth = 1.5 * unit;
        ctx.strokeStyle = "rgb(16 19 15 / " + .32 * contact + ")";
        ctx.stroke();
        ctx.restore();
      }
      const pin = [98 * headWidth / 100, -51];
      const pinSize = Math.max(1.65, 2.32 * unit);
      if (wrench) tracePin(view, pin, lidZ - .15, signal, pinSize);
      const reflection = sweep > 0 && sweep < 1 ? (project, z) => {
        const face = silverKey.map(point => project(point, z));
        const left = Math.min(...face.map(([x]) => x));
        const right = Math.max(...face.map(([x]) => x));
        const top = Math.min(...face.map(([, y]) => y));
        const bottom = Math.max(...face.map(([, y]) => y));
        const center = mix(left - 30 * unit, right + 30 * unit, sweep);
        const y = (top + bottom) / 2;
        const highlight = ctx.createLinearGradient(center - 23 * unit, y - 8 * unit, center + 23 * unit, y + 8 * unit);
        highlight.addColorStop(0, "rgb(255 249 221 / 0)");
        highlight.addColorStop(.47, "rgb(255 249 221 / .33)");
        highlight.addColorStop(.54, "rgb(255 249 221 / .22)");
        highlight.addColorStop(1, "rgb(255 249 221 / 0)");
        ctx.fillStyle = highlight;
        ctx.fillRect(left, top, right - left, bottom - top);
      } : undefined;
      if (!hideKey) viewPolygon(silverKey, [keyZ, thickness], surface.key, keyView, {
        brushing: .18, engraving: reflection, tint: wrench ? studioPalette.key : undefined, tintWeight: studio, ...keyFinish
      });
      if (!wrench) tracePin(view, pin, lidZ - .15, signal, pinSize);
      const basePoints = open === 0 && !hideKey && platformMesh.flatMap(point => [view(point, -3), view(point, -3 - deckDepth)]);
      const baseBounds = basePoints ? {
        left: Math.min(...basePoints.map(([x]) => x)),
        right: Math.max(...basePoints.map(([x]) => x)),
        bottom: Math.max(...basePoints.map(([, y]) => y))
      } : null;
      return { anchor: anchor?.position, keyView, keyZ, thickness, keyFinish, studio, keySurface: surface.key, baseBounds };
    }

    function fly(width, height, source, dest, pose) {
      ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const { release, travel, volume, metal, seat } = pose;
      const liftOff = clamp(source.scale * 33, 22, 34);
      const arc = 4 * travel * (1 - travel);
      const bank = Math.sin(Math.PI * travel);
      const nearSeat = clamp((travel - .77) / .23);
      const clearance = nearSeat * (1 - seat);
      const [targetX, targetY] = dest.keyView([0, 0], dest.keyZ);
      const centerX = mix(source.x + liftOff * .28 * release, dest.left + targetX, travel) + 3 * clearance;
      const centerY = mix(source.y - liftOff * release, dest.top + targetY, travel) - liftOff * .85 * arc - 12 * clearance;
      const roll = (-7 * bank + 4.2 * clearance) * Math.PI / 180;
      const cos = Math.cos(roll), sin = Math.sin(roll);
      const scale = 1 + .065 * bank;

      const view = ([x, y], z) => {
        const [tx, ty] = dest.keyView([x, y], z);
        const px = mix(x * source.scale, tx - targetX, volume) * scale;
        const py = mix(y * source.scale, ty - targetY, volume) * scale * (1 - .085 * bank);
        return [centerX + px * cos - py * sin, centerY + px * sin + py * cos];
      };

      const ink = [26, 27, 24];
      const wetMetal = {
        colors: dest.keySurface.colors.map((color, i) => color.map((channel, c) => {
          const finish = mix(channel, studioPalette.key[i][c], dest.studio);
          return mix(ink[c], finish, metal);
        })),
        side: mix(26, dest.keySurface.side, metal),
        satin: dest.keySurface.satin && metal > .5,
        edge: metal === 1 ? dest.keySurface.edge : rgb(ink.map((value, i) => mix(value, [245, 243, 225][i], metal)))
      };
      viewPolygon(key, [dest.keyZ, dest.thickness * volume], wetMetal, view, {
        bevel: (dest.keyFinish.bevel ?? 1.8) * volume,
        foot: (dest.keyFinish.foot ?? 0) * volume,
        brushing: .18 * metal
      });
    }

    return { draw, fly };
  }

  return modelRenderer(canvas, context);
}
