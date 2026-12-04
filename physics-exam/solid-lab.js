(() => {
  'use strict';

  const WIDTH = 780;
  const HEIGHT = 306;
  const ELEVATION = .38;
  const COS = Math.cos(ELEVATION);
  const SIN = Math.sin(ELEVATION);
  const FLOOR = 243;
  const TAU = 2 * Math.PI;
  const identity = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  const color = (r, g, b, gloss = 0, texture = 0) => [r / 255, g / 255, b / 255, gloss, texture];
  const steel = color(160, 177, 187, .72);
  const aluminum = color(194, 212, 219, .39);
  const iron = color(59, 76, 88, .45);
  const rubber = color(36, 42, 45, .11);
  const brass = color(199, 152, 73, .56);
  const gold = color(240, 202, 117, .32);
  const oak = color(176, 118, 67, .15, 1);
  const walnut = color(131, 91, 60, .12, 1);
  const blue = color(69, 165, 183, .38);
  const cream = color(226, 220, 194, .13);
  const shadow = color(6, 13, 17, 0, 3);
  const [cr, sr] = [Math.cos(Math.PI / 2), Math.sin(Math.PI / 2)];
  const faceAxis = [[1, 0, 0], [0, cr, sr], [0, -sr, cr]];
  const palette = { axis: '#abc4cb', text: '#eff6f1', gold: '#ffda93', cyan: '#91ece9' };

  // All instruments share an orthographic camera, so depth is visible while
  // distance on a horizontal ruler stays proportional to world X.
  function screen([x, y, z]) {
    return [WIDTH / 2 + x, FLOOR - COS * y + SIN * z];
  }

  function shift(at, basis, v) {
    return at.map((n, axis) => n + basis[0][axis] * v[0] + basis[1][axis] * v[1] + basis[2][axis] * v[2]);
  }

  function zBasis(angle) {
    const c = Math.cos(angle), s = Math.sin(angle);
    return [[c, s, 0], [-s, c, 0], [0, 0, 1]];
  }

  function combine(basis, child) {
    return child.map(axis => shift([0, 0, 0], basis, axis));
  }

  function between(start, end) {
    const direction = end.map((n, i) => n - start[i]);
    const length = Math.hypot(...direction);
    const y = direction.map(n => n / length);
    const a = Math.abs(y[1]) < .9 ? [0, 1, 0] : [1, 0, 0];
    const cross = ([x, y, z], [i, j, k]) => [y * k - z * j, z * i - x * k, x * j - y * i];
    const u = cross(a, y);
    const x = u.map(n => n / Math.hypot(...u));
    return { length, at: start.map((n, i) => (n + end[i]) / 2), basis: [x, y, cross(x, y)] };
  }

  function makeMeshes() {
    const box = [], plane = [], cylinder = [], sphere = [], torus = [];
    function quad(list, vertices, normals) {
      for (const i of [0, 1, 2, 0, 2, 3]) list.push(...vertices[i], ...normals[i]);
    }
    function flat(list, vertices, normal) {
      quad(list, vertices, vertices.map(() => normal));
    }
    flat(plane, [[-.5, 0, -.5], [.5, 0, -.5], [.5, 0, .5], [-.5, 0, .5]], [0, 1, 0]);
    for (const sign of [-1, 1]) {
      for (let axis = 0; axis < 3; axis++) {
        const points = [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]].map(pair => {
          const out = [...pair];
          out.splice(axis, 0, .5 * sign);
          return out;
        });
        const n = [0, 0, 0];
        n[axis] = sign;
        flat(box, points, n);
      }
    }
    for (let i = 0; i < 32; i++) {
      const radial = step => [Math.cos(step * TAU / 32), 0, Math.sin(step * TAU / 32)];
      const a = radial(i), b = radial(i + 1);
      const point = ([x, , z], y) => [x / 2, y, z / 2];
      quad(cylinder, [point(a, -.5), point(a, .5), point(b, .5), point(b, -.5)], [a, a, b, b]);
      for (const sign of [-1, 1]) {
        const n = [0, sign, 0];
        for (const v of [[0, sign / 2, 0], point(a, sign / 2), point(b, sign / 2)]) cylinder.push(...v, ...n);
      }
      for (let j = 0; j < 16; j++) {
        function spherical(k, q) {
          const azimuth = k * TAU / 32, polar = q * Math.PI / 16;
          return [Math.cos(azimuth) * Math.sin(polar), Math.cos(polar), Math.sin(azimuth) * Math.sin(polar)];
        }
        const normals = [spherical(i, j), spherical(i + 1, j), spherical(i + 1, j + 1), spherical(i, j + 1)];
        quad(sphere, normals.map(v => v.map(n => n / 2)), normals);
      }
      for (let j = 0; j < 8; j++) {
        function ring(k, q) {
          const a = k * TAU / 32, b = q * TAU / 8;
          const outward = .40 + .10 * Math.cos(b);
          return [[Math.cos(a) * outward, .10 * Math.sin(b), Math.sin(a) * outward],
            [Math.cos(a) * Math.cos(b), Math.sin(b), Math.sin(a) * Math.cos(b)]];
        }
        const points = [ring(i, j), ring(i + 1, j), ring(i + 1, j + 1), ring(i, j + 1)];
        quad(torus, points.map(p => p[0]), points.map(p => p[1]));
      }
    }
    return { box, plane, cylinder, sphere, torus };
  }

  const vertex = `
    attribute vec3 p;
    attribute vec3 n;
    uniform mat4 model;
    uniform mediump vec3 size;
    varying mediump vec3 local;
    varying mediump vec3 normal;
    void main() {
      vec3 q = (model * vec4(p, 1.0)).xyz;
      local = p * size;
      normal = mat3(model) * (n / (size * size));
      gl_Position = vec4(q.x / 390.0, (153.0 - ${FLOOR}.0 + ${COS} * q.y - ${SIN} * q.z) / 153.0,
                         0.003 * (-${SIN} * q.y - ${COS} * q.z), 1.0);
    }`;
  const fragment = `
    precision mediump float;
    uniform vec3 color;
    uniform float gloss;
    uniform float textureType;
    uniform mediump vec3 size;
    varying mediump vec3 local;
    varying mediump vec3 normal;
    void main() {
      if (textureType > 2.5) {
        float r = length(2.0 * local.xz / size.xz);
        gl_FragColor = vec4(color, 0.58 * (1.0 - smoothstep(0.12, 1.0, r)));
        return;
      }
      vec3 N = normalize(normal);
      vec3 L = normalize(vec3(-0.56, 0.84, 0.58));
      vec3 V = vec3(0.0, ${SIN}, ${COS});
      vec3 H = normalize(L + V);
      vec3 R = normalize(vec3(0.70, 0.59, -0.66));
      float mainLight = max(dot(N,L),0.0);
      float rim = max(dot(N,R),0.0);
      float grain = 0.0;
      if (textureType > 1.5) {
        grain = 0.041 * (cos(local.x * 4.0) + cos(local.z * 4.8));
      } else if (textureType > 0.5) {
        float d = local.z * 0.66 + local.y * 0.92 + sin(local.x * 0.028) * 1.4;
        grain = 0.065 * sin(d * 2.1) + 0.025 * cos(d * 5.5);
      }
      float spec = pow(max(dot(N,H),0.0), 18.0) * gloss;
      vec3 light = color * (0.46 + 0.57 * mainLight + 0.19 * rim + grain);
      gl_FragColor = vec4(light + vec3(0.61,0.69,0.72) * spec * 0.65, 1.0);
    }`;

  function createRenderer(canvas) {
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false });
    if (!gl) return null;
    function compile(type, source) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
      return shader;
    }
    const program = gl.createProgram();
    const vs = compile(gl.VERTEX_SHADER, vertex);
    const fs = compile(gl.FRAGMENT_SHADER, fragment);
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    gl.enable(gl.DEPTH_TEST);
    const attributes = ['p', 'n'].map(k => gl.getAttribLocation(program, k));
    attributes.forEach(index => gl.enableVertexAttribArray(index));
    const uniforms = Object.fromEntries(['model', 'size', 'color', 'gloss', 'textureType'].map(key => [key, gl.getUniformLocation(program, key)]));
    const buffers = {};
    for (const [key, vertices] of Object.entries(makeMeshes())) {
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
      buffers[key] = [buffer, vertices.length / 6];
    }
    const matrix = new Float32Array(16);
    matrix[15] = 1;
    let activeBuffer;
    function mesh(kind, at, size, [r, g, b, gloss, texture], basis = identity) {
      const [buffer, count] = buffers[kind];
      if (buffer !== activeBuffer) {
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        attributes.forEach((index, i) => gl.vertexAttribPointer(index, 3, gl.FLOAT, false, 24, 12 * i));
        activeBuffer = buffer;
      }
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) matrix[4 * i + j] = size[i] * basis[i][j];
        matrix[12 + i] = at[i];
      }
      gl.uniformMatrix4fv(uniforms.model, false, matrix);
      gl.uniform3fv(uniforms.size, size);
      gl.uniform3f(uniforms.color, r, g, b);
      gl.uniform1f(uniforms.gloss, gloss);
      gl.uniform1f(uniforms.textureType, texture);
      if (texture === 3) {
        gl.enable(gl.BLEND);
        gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.depthMask(false);
      }
      gl.drawArrays(gl.TRIANGLES, 0, count);
      if (texture === 3) {
        gl.depthMask(true);
        gl.disable(gl.BLEND);
      }
    }
    return {
      mesh,
      clear() {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      }
    };
  }

  class Bench {
    constructor(renderer) {
      this.renderer = renderer;
      this.labels = [];
    }
    box(at, size, material, basis) {
      this.renderer.mesh('box', at, size, material, basis);
    }
    disk(at, diameter, thickness, material, basis) {
      this.renderer.mesh('cylinder', at, [diameter, thickness, diameter], material, basis);
    }
    ring(at, diameter, depth, material, basis) {
      this.renderer.mesh('torus', at, [diameter, depth, diameter], material, basis);
    }
    ball(at, diameter, material, basis) {
      this.renderer.mesh('sphere', at, [diameter, diameter, diameter], material, basis);
    }
    rod(start, end, diameter, material) {
      if (Math.hypot(...start.map((n, i) => end[i] - n)) < .1) return;
      const { at, length, basis } = between(start, end);
      this.disk(at, diameter, length, material, basis);
    }
    shade(at, width, depth, basis) {
      this.renderer.mesh('plane', at, [width, 1, depth], shadow, basis);
    }
    floor() {
      this.box([0, -5, 2], [728, 10, 146], color(46, 78, 87, .18));
      this.box([0, -11, 2], [720, 3, 147], iron);
    }
    text(x, y, text, size = 17, fill = palette.text, anchor = 'middle') {
      this.labels.push(`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${fill}" font-size="${size}">${text}</text>`);
    }
    line(x, y, toX, toY, stroke = palette.axis, dash = '') {
      this.labels.push(`<line x1="${x}" y1="${y}" x2="${toX}" y2="${toY}" stroke="${stroke}" stroke-width="1.5" stroke-dasharray="${dash}"/>`);
    }
    tether(vertices, diameter, material) {
      vertices.slice(1).forEach((p, i) => this.rod(vertices[i], p, diameter, material));
    }
  }

  function ruler(bench, zero, scale, max, step, major, trackY) {
    const z = 55;
    const width = max * scale + 14;
    bench.box([zero + (max * scale) / 2, trackY - 1, z], [width, 2, 20], cream);
    for (let n = 0; n <= max; n += step) {
      const x = zero + n * scale;
      const a = n % major === 0 ? 7 : 4;
      bench.box([x, trackY + .1, z - 7 + a / 2], [1, .2, a], iron);
      if (a === 7) {
        const [sx, sy] = screen([x, trackY + .4, z + 8]);
        bench.text(sx, sy + 11, n, 12, palette.text);
      }
    }
    const [x, y] = screen([zero + max * scale, trackY, z]);
    bench.text(x, y + 25, 'cm', 13, palette.axis);
  }

  function buildRamp(bench, foot, start, slope, trackY, finish, surface, width) {
    const angle = -Math.atan(slope);
    const length = (foot - start) * Math.hypot(1, slope);
    const center = [(foot + start) / 2, trackY + (foot - start) * slope / 2, 0];
    const slopeAxes = zBasis(angle);
    bench.shade([(foot + start) / 2, .2, 0], foot - start + 76, width + 57);
    for (const x of [start + 18, foot + 16, finish - 26]) {
      const top = trackY + Math.max(0, foot - x) * slope;
      for (const z of [-27, 27]) {
        bench.box([x, (top - 7) / 2, z], [19, top - 7, 13], walnut);
        bench.box([x, 2, z], [30, 4, 24], iron);
      }
    }
    bench.box(shift(center, slopeAxes, [0, -5, 0]), [length + .6, 10, width], oak, slopeAxes);
    bench.box([(foot + finish) / 2, trackY - 6, 0], [finish - foot, 12, width], walnut);
    bench.box([(foot + finish) / 2, trackY - 1.35, 0], [finish - foot, 2.7, width + .5], surface);
    for (const z of [-width / 2 + 2, width / 2 - 2]) {
      bench.box(shift(center, slopeAxes, [0, -.8, z]), [length, 5, 4], aluminum, slopeAxes);
    }
  }

  const surfaces = [color(168, 101, 94, 0, 2), color(107, 143, 143, 0, 2), oak];
  const trackY = 28;
  const heightAt = (x, foot, slope) => trackY + Math.max(0, foot - x) * slope;

  function cart(bench, { t, material, height, distance, slopePart, surfaceName }) {
    const foot = -112, scale = 4.25, slope = .55;
    const travel = height * 8.8;
    const rise = Math.min(1, t / slopePart);
    const coast = Math.max(0, (t - slopePart) / (1 - slopePart));
    const front = foot - travel * (1 - rise ** 2) + scale * distance * (2 * coast - coast ** 2);
    const center = front - 31;
    const rearHeight = heightAt(center - 21, foot, slope);
    const frontHeight = heightAt(center + 21, foot, slope);
    const angle = Math.atan2(frontHeight - rearHeight, 42);
    const frame = zBasis(angle);
    const wheelRadius = 11.5;
    const axleY = (heightAt(center - 21 * Math.cos(angle), foot, slope) +
      heightAt(center + 21 * Math.cos(angle), foot, slope)) / 2;
    const at = [center, axleY + wheelRadius / Math.cos(angle), 0];
    const here = v => shift(at, frame, v);
    const footY = heightAt(center, foot, slope);
    bench.floor();
    buildRamp(bench, foot, -298, slope, trackY, 337, surfaces[material], 87);
    bench.shade([center, footY + .28, 0], 89, 72, frame);
    ruler(bench, foot, scale, 100, 2, 10, trackY + 4);
    bench.box(here([0, 10, 0]), [66, 10, 41], iron, frame);
    bench.box(here([1, 18, 0]), [63, 10, 39], blue, frame);
    bench.box(here([0, 24, -1]), [33, 4, 24], aluminum, frame);
    bench.box(here([32, 9, 0]), [5, 8, 37], rubber, frame);
    bench.box(here([-32, 9, 0]), [5, 8, 37], rubber, frame);
    for (const x of [-21, 21]) {
      bench.rod(here([x, 0, -29]), here([x, 0, 29]), 4, steel);
      for (const z of [-23, 23]) {
        bench.disk(here([x, 0, z]), 23, 10, rubber, faceAxis);
        bench.disk(here([x, 0, z + Math.sign(z) * 5]), 14, 1.8, aluminum, faceAxis);
        const moved = Math.min(travel, front - foot + travel);
        const distanceOnTrack = moved * Math.hypot(1, slope) + Math.max(0, front - foot);
        const wheelAngle = -distanceOnTrack / wheelRadius;
        for (let i = 0; i < 3; i++) {
          const a = i * TAU / 3 + wheelAngle;
          bench.ball(here([x + 4.3 * Math.cos(a), 4.3 * Math.sin(a), z + Math.sign(z) * 6.2]), 3, iron);
        }
      }
    }
    bench.text(524, 46, `${surfaceName} · 释放高度 ${height} cm`, 18);
    if (t >= slopePart) {
      const [x, y] = screen([front, trackY + 4, 52]);
      bench.line(x, y - 27, x, y + 2, palette.cyan, '4 3');
      if (t === 1) bench.text(x, y - 34, `${distance} cm`, 17, palette.cyan);
    }
  }

  function kinetic(bench, { t, mass, height, distance }) {
    const foot = -102, slope = .51, scale = 11.4;
    const zero = 40, blockWidth = 46, radius = 18;
    const hit = zero - blockWidth - radius;
    const roll = Math.min(1, t / .55);
    const slide = Math.max(0, (t - .55) / .45);
    const move = distance * scale * (2 * slide - slide ** 2);
    const initial = hit - height * 8.4;
    const x = initial + (hit - initial) * roll ** 2 + move;
    const terrain = heightAt(x, foot, slope);
    const slopeContact = Math.min(1, Math.max(0, (foot - x) / radius));
    const ballY = terrain + radius * (1 + (Math.hypot(1, slope) - 1) * slopeContact);
    bench.floor();
    buildRamp(bench, foot, -311, slope, trackY, 337, oak, 87);
    ruler(bench, zero, scale, 22, 1, 2, trackY + 4);
    bench.shade([x, terrain + .23, 0], 48, 39, zBasis(x > foot ? 0 : -Math.atan(slope)));
    bench.shade([zero - blockWidth / 2 + move, trackY + .28, 0], 69, 62);
    bench.ball([x, ballY, 0], radius * 2, mass === 100 ? aluminum : steel);
    const turn = -(x - initial) / radius;
    bench.ring([x, ballY, 0], 36.5, 3, brass, zBasis(turn));
    bench.box([zero - blockWidth / 2 + move, trackY + 16, 0], [blockWidth, 32, 41], oak);
    bench.box([zero + move - .5, trackY + 17, 0], [1, 23, 38], walnut);
    const [markerX, markerY] = screen([zero + move, trackY + 3, 53]);
    bench.line(markerX, markerY - 21, markerX, markerY + 1, palette.cyan, '4 3');
    if (t === 1) bench.text(markerX, markerY - 27, `${distance} cm`, 17, palette.cyan);
    bench.text(508, 47, `${mass} g 小球 · 释放高度 ${height} cm`, 18);
    bench.text(508, 74, '同一个木块 · 同一个水平面', 15, palette.axis);
  }

  function weight(bench, x, y, z, count, material) {
    bench.ring([x, y, z], 12, 12, steel, faceAxis);
    const bottom = y - 8;
    for (let i = 0; i < count; i++) {
      const at = bottom - 12 * i;
      bench.disk([x, at, z], 34, 10, material);
      bench.disk([x, at - 4, z], 35, 2.1, brass);
    }
  }

  function lever(bench, { t, nl, nr, left, right, net }) {
    const pivot = [0, 124, 0];
    const angle = -Math.sign(net) * .25 * t;
    const bar = zBasis(angle);
    const at = v => shift(pivot, bar, v);
    bench.floor();
    bench.shade([0, .25, 0], 205, 100);
    bench.box([0, 7, 0], [164, 14, 83], iron);
    bench.box([0, 18, 0], [112, 8, 65], steel);
    for (const z of [-21, 21]) {
      bench.box([0, 67, z], [18, 92, 14], iron);
      bench.ball([0, 118, z], 22, iron);
      bench.box([0, 113, z], [22, 15, 14], iron);
    }
    const spacing = 34;
    for (const offset of [-7, 7]) bench.box(at([0, offset, 0]), [435, 6, 23], aluminum, bar);
    for (let i = -6; i <= 6; i++) {
      const p = spacing * i;
      bench.ring(at([p, 0, 0]), 20, 83, steel, faceAxis);
      if (i < 6) bench.box(at([p + spacing / 2, 0, 0]), [15, 12, 23], aluminum, bar);
      const [x, y] = screen(at([p, 15, 7]));
      bench.text(x, y - 2, Math.abs(i) * 2, 13, i === 0 ? palette.gold : palette.text);
    }
    bench.box(at([-214, 0, 0]), [8, 13, 23], iron, bar);
    bench.box(at([214, 0, 0]), [8, 13, 23], iron, bar);
    bench.rod([0, 124, -34], [0, 124, 33], 12, iron);
    bench.disk([0, 124, 33], 15, 5, brass, faceAxis);
    for (const [position, n] of [[-left, nl], [right, nr]]) {
      const [x, y] = at([position * spacing, 0, 0]);
      bench.ring([x, y - 7, 12], 16, 13, steel, faceAxis);
      bench.rod([x, y - 12, 12], [x, y - 27, 12], 2.6, steel);
      weight(bench, x, y - 28, 12, n, steel);
    }
    bench.text(390, 24, '相邻挂孔间距 2 cm · 每个钩码重 1 N', 18);
    bench.text(151, 258, `左侧 ${nl} N × ${left * 2} cm`, 16, palette.gold);
    bench.text(629, 258, `右侧 ${nr} N × ${right * 2} cm`, 16, palette.gold);
  }

  function sheave(bench, x, y, angle) {
    const radius = 25;
    for (const z of [-6, 6]) {
      bench.ring([x, y, z], 56, 29, steel, faceAxis);
      for (let j = 0; j < 4; j++) {
        const a = angle + j * TAU / 4;
        bench.rod([x, y, z], [x + radius * Math.cos(a), y + radius * Math.sin(a), z], 5, aluminum);
      }
    }
    bench.ring([x, y, 0], 51, 40, iron, faceAxis);
    bench.disk([x, y, 0], 13, 26, brass, faceAxis);
  }

  function pulley(bench, { t, moving, load, height }) {
    const x = -125, radius = 24, d = height * 2.2 * t;
    const y = moving ? 106 + d : 188;
    const start = moving ? 134 : 162;
    const end = start + (moving ? 2 * d : -d);
    const rope = color(255, 199, 109, .21, 2);
    bench.floor();
    bench.shade([-131, .25, 0], 294, 110);
    bench.box([-135, 7, 0], [245, 14, 90], iron);
    bench.box([-218, 14, -24], [53, 10, 48], steel);
    bench.rod([-218, 17, -26], [-218, 235, -26], 14, steel);
    bench.box([-147, 237, -26], [158, 13, 24], iron);
    bench.box([-125, 237, -9], [41, 12, 43], aluminum);
    bench.disk([moving ? x - radius : x, 226, 0], 10, 9, brass);
    sheave(bench, x, y, moving ? d / radius : -d / radius);
    const curve = [];
    const curveDirection = moving ? 1 : -1;
    for (let i = 0; i <= 24; i++) {
      const a = Math.PI + curveDirection * i * Math.PI / 24;
      curve.push([x + radius * Math.cos(a), y + radius * Math.sin(a), 0]);
    }
    const hang = moving ? y - 25 : 66 + d;
    const ropeLeftY = moving ? 228 : hang;
    bench.tether([[x - radius, ropeLeftY, 0], ...curve, [x + radius, end, 0]], 3.4, rope);
    if (moving) bench.rod([x, y, 12], [x, hang, 12], 5, iron);
    else bench.rod([x, 227, -12], [x, y, -12], 5, iron);
    const hx = moving ? x : x - radius, hz = moving ? 12 : 0;
    weight(bench, hx, hang - 3, hz, load === 8 ? 2 : 1, brass);
    bench.ball([x + radius, end, 0], 8, blue);
    const [ex, ey] = screen([x + radius, end, 0]);
    const [, sy] = screen([x + radius, start, 0]);
    bench.line(ex + 8, ey, ex + 83, ey, palette.cyan);
    bench.text(ex + 91, ey + 5, '绳端', 15, palette.cyan, 'start');
    if (Math.abs(ey - sy) > 19) {
      bench.line(ex + 15, sy, ex + 83, sy, palette.axis, '4 4');
      bench.text(ex + 91, sy + 5, '起点', 14, palette.axis, 'start');
    }
    const ax = ex + 25, ay = ey + 23;
    const tip = moving ? ey + 6 : ey + 42;
    bench.line(ax, ay, ax, tip, palette.cyan);
    bench.line(ax, tip, ax - 4, tip + (moving ? 6 : -6), palette.cyan);
    bench.line(ax, tip, ax + 4, tip + (moving ? 6 : -6), palette.cyan);
    bench.text(591, 70, moving ? '动滑轮 · 两段绳承重' : '定滑轮 · 一段绳承重', 19);
    bench.text(591, 113, `物重 ${load} N　/　拉力 ${load / (moving ? 2 : 1)} N`, 17, palette.gold);
    bench.text(591, 150, `重物上升 ${Math.round(height * t)} cm`, 16);
    bench.text(591, 185, `绳端移动 ${Math.round(height * t * (moving ? 2 : 1))} cm`, 16, palette.cyan);
  }

  const scenes = { cart, kinetic, lever, pulley };

  function mount(stage, kind, fallback) {
    const canvas = document.createElement('canvas');
    let renderer;
    try {
      renderer = createRenderer(canvas);
    } catch (error) {
      console.warn('3D bench unavailable', error);
    }
    if (!renderer) return null;
    const parent = stage.parentElement;
    parent.style.position = 'relative';
    stage.style.position = 'relative';
    stage.style.zIndex = '2';
    canvas.style.cssText = 'position:absolute;z-index:1;pointer-events:none;display:block;box-shadow:none';
    canvas.dataset.apparatus = kind;
    canvas.setAttribute('aria-hidden', 'true');
    stage.before(canvas);
    let data;
    function render() {
      if (!data) return;
      const viewport = stage.getBoundingClientRect();
      if (!viewport.width || !viewport.height) return;
      const width = Math.min(viewport.width, viewport.height * WIDTH / HEIGHT);
      const height = width * HEIGHT / WIDTH;
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      const container = parent.getBoundingClientRect();
      canvas.style.left = (viewport.left - container.left - parent.clientLeft + parent.scrollLeft + (viewport.width - width) / 2) + 'px';
      canvas.style.top = (viewport.top - container.top - parent.clientTop + parent.scrollTop + (viewport.height - height) / 2) + 'px';
      const resolution = Math.min(window.devicePixelRatio || 1, 2, 1560 / width);
      const px = Math.round(width * resolution), py = Math.round(height * resolution);
      if (canvas.width !== px || canvas.height !== py) {
        canvas.width = px;
        canvas.height = py;
      }
      renderer.clear();
      const bench = new Bench(renderer);
      scenes[kind](bench, data);
      stage.innerHTML = bench.labels.join('');
    }
    const observer = new ResizeObserver(render);
    observer.observe(stage);
    canvas.addEventListener('webglcontextlost', () => {
      observer.disconnect();
      canvas.remove();
      fallback();
    }, { once: true });
    return update => {
      data = update;
      render();
    };
  }

  window.solidLab = { mount };
})();
