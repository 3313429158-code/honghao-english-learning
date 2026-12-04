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
    const box = [], plane = [], cylinder = [], sphere = [], torus = [], sleeve = [];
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
    // Expose the inside of the cylinder without hiding the piston or rod.
    for (let i = 0; i < 24; i++) {
      const shell = (j, radius, y) => {
        const a = Math.PI + j * Math.PI / 24;
        return [radius * Math.cos(a), y, radius * Math.sin(a)];
      };
      for (const [radius, direction] of [[.5, 1], [.439, -1]]) {
        const outer = [shell(i, radius, -.5), shell(i + 1, radius, -.5), shell(i + 1, radius, .5), shell(i, radius, .5)];
        const norms = outer.map(([x, , z]) => [direction * x / radius, 0, direction * z / radius]);
        quad(sleeve, outer, norms);
      }
      for (const y of [-.5, .5]) {
        flat(sleeve, [shell(i, .5, y), shell(i + 1, .5, y), shell(i + 1, .439, y), shell(i, .439, y)], [0, Math.sign(y), 0]);
      }
    }
    for (const side of [-1, 1]) {
      flat(sleeve, [[side * .439, -.5, 0], [side * .5, -.5, 0], [side * .5, .5, 0], [side * .439, .5, 0]], [0, 0, 1]);
    }
    return { box, plane, cylinder, sphere, torus, sleeve };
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

  const copper = color(221, 137, 73, .54);
  const enamel = color(216, 142, 82, .55);
  const magnetRed = color(172, 72, 68, .26);
  const magnetBlue = color(66, 133, 170, .29);
  const porcelain = color(236, 227, 201, .20);
  const inflow = color(128, 218, 226, .23);
  const hotGas = color(243, 138, 81, .29);
  const exhaust = color(165, 178, 181, .17);

  function engine(bench, { t, stroke }) {
    const x = -139;
    const crankY = 54, crankRadius = 24, rodLength = 80;
    const a = (stroke + t) * Math.PI;
    const pin = [x + crankRadius * Math.sin(a), crankY + crankRadius * Math.cos(a), 9];
    const wristY = pin[1] + Math.sqrt(rodLength ** 2 - (pin[0] - x) ** 2);
    const crownY = wristY + 11;
    const intakeOpen = stroke === 0, exhaustOpen = stroke === 3;
    bench.floor();
    bench.shade([x, .7, 0], 224, 104);
    bench.box([x, 9, 0], [157, 18, 86], iron);
    bench.box([x, 21, -12], [128, 8, 67], steel);
    bench.disk([x, crankY, -19], 76, 13, iron, faceAxis);
    for (let j = 0; j < 6; j++) {
      const spoke = -a + j * TAU / 6;
      bench.rod([x, crankY, -10], [x + 34 * Math.cos(spoke), crankY + 34 * Math.sin(spoke), -10], 7, steel);
    }
    bench.rod([x, crankY, -30], [x, crankY, 27], 17, steel);
    bench.rod([x, crankY, 9], pin, 15, brass);
    bench.rod(pin, [x, wristY, 9], 11, aluminum);
    bench.disk(pin, 16, 11, iron, faceAxis);
    bench.disk([x, crankY, 19], 19, 10, iron, faceAxis);
    bench.renderer.mesh('sleeve', [x, 131, 0], [103, 104, 103], iron);
    for (const side of [-1, 1]) {
      bench.box([x + side * 49, 128, 4], [7, 108, 8], aluminum);
      bench.box([x + side * 56, 103, -11], [15, 11, 34], steel);
      bench.box([x + side * 56, 126, -11], [15, 11, 34], steel);
      bench.box([x + side * 56, 149, -11], [15, 11, 34], steel);
    }
    bench.disk([x, wristY + 1, 0], 92, 20, steel);
    for (const offset of [4, 8]) bench.disk([x, wristY + offset, 0], 94, 2, iron);
    bench.disk([x, crownY, 0], 91, 2.5, aluminum);
    bench.disk([x, wristY - 2, 43], 13, 8, brass, faceAxis);
    bench.box([x, 193, -20], [125, 16, 36], aluminum);
    bench.box([x, 182, -22], [110, 8, 31], iron);

    for (const side of [-1, 1]) {
      const isOpen = side < 0 ? intakeOpen : exhaustOpen;
      const valveX = x + side * 26;
      const seat = 184;
      const valveY = seat - (isOpen ? 10 : 0);
      const port = [[x + side * 105, 211, 1], [x + side * 64, 211, 1],
        [valveX, 202, 1], [valveX, 190, 1]];
      bench.tether(port, 22, steel);
      bench.ring(port[0], 29, 25, aluminum, [[0, 1, 0], [1, 0, 0], [0, 0, 1]]);
      bench.ring([valveX, seat + 1, 1], 27, 20, iron);
      bench.rod([valveX, valveY + 2, 1], [valveX, valveY + 40, 1], 4.5, steel);
      bench.disk([valveX, valveY, 1], 25, 5, isOpen ? gold : brass);
      if (isOpen) {
        for (let j = 0; j < 5; j++) {
          const phase = (.19 * j + .84 * t) % 1;
          const d = side < 0 ? phase : 1 - phase;
          const particle = d < .63
            ? [x + side * (102 - d * 112), 211, 14]
            : [valveX, 208 - (d - .63) * 104, 13];
          bench.ball(particle, 3.5, side < 0 ? inflow : exhaust);
        }
      }
    }
    bench.disk([x, 208, 7], 14, 29, porcelain);
    bench.disk([x, 193, 7], 20, 9, brass);
    bench.rod([x, 195, 7], [x, 181, 7], 4, steel);
    if (stroke === 2 && t < .21) {
      const flash = 1 - t / .21;
      bench.ball([x, 176, 13], 9 + 7 * flash, gold);
      for (let j = 0; j < 5; j++) {
        const q = j * TAU / 5;
        bench.rod([x, 176, 14], [x + Math.cos(q) * 13 * flash, 176 + Math.sin(q) * 13 * flash, 14], 2.2, gold);
      }
    }
    for (let i = 0; i < 24; i++) {
      const u = (i * .618) % 1, v = (i * .381 + .16) % 1;
      const openFraction = intakeOpen ? .12 + .88 * t : exhaustOpen ? 1 - .85 * t : 1;
      if (u >= openFraction) continue;
      const y = crownY + 5 + (176 - crownY - 5) * v;
      const z = 28 + 7 * ((i % 3) - 1);
      bench.ball([x - 36 + 72 * ((i * .414 + t * .27) % 1), y, z], 3.2, stroke === 2 ? hotGas : exhaustOpen ? exhaust : inflow);
    }

    bench.text(127, 27, '进气', 14, palette.cyan);
    bench.text(369, 27, '排气', 14, palette.axis);
    const [labelX, labelY] = screen([x + 34, wristY, 47]);
    bench.line(labelX + 20, labelY, labelX + 90, labelY);
    bench.text(labelX + 96, labelY + 5, '活塞', 15, palette.text, 'start');
    const [crankX, crankLevel] = screen([x, crankY, 24]);
    bench.line(crankX + 22, crankLevel, crankX + 82, crankLevel);
    bench.text(crankX + 88, crankLevel + 5, '曲轴', 15, palette.text, 'start');
    bench.text(596, 66, ['吸气冲程', '压缩冲程', '做功冲程', '排气冲程'][stroke], 23);
    bench.text(596, 109, '进气门　' + (intakeOpen ? '开' : '关'), 17, intakeOpen ? palette.cyan : palette.axis);
    bench.text(596, 145, '排气门　' + (exhaustOpen ? '开' : '关'), 17, exhaustOpen ? palette.gold : palette.axis);
    bench.text(596, 190, '曲轴转过 ' + Math.round(t * 180) + '°', 17);
  }

  function arcOnShaft(bench, at, radius, start, end, thickness, material) {
    const vertices = Array.from({ length: 13 }, (_, i) => {
      const a = start + i * (end - start) / 12;
      return [at[0] + radius * Math.cos(a), at[1] + radius * Math.sin(a), at[2]];
    });
    bench.tether(vertices, thickness, material);
  }

  function rotaryRig(bench, { x, y, angle, reversed, generator }) {
    bench.floor();
    const bed = generator ? 290 : 360;
    bench.shade([x, .6, 0], bed + 62, 124);
    bench.box([x, 8, 0], [bed, 16, 103], iron);
    bench.box([x, 19, -4], [bed - 13, 6, 100], steel);
    const magnetOffset = generator ? 103 : 123;
    const axleEnd = generator ? 102 : 83;
    for (const side of [-1, 1]) {
      const isNorth = (side < 0) !== Boolean(reversed);
      const mx = x + side * magnetOffset;
      const material = isNorth ? magnetRed : magnetBlue;
      bench.box([mx, 31, -11], [57, 19, 83], iron);
      bench.box([mx, y + 3, -8], [43, 124, 84], material);
      bench.box([mx - side * 21, y + 3, -8], [8, 113, 83], material);
      for (const dy of [-43, 43]) bench.disk([mx, y + dy, 36], 8, 4, iron, faceAxis);
      const [sx, sy] = screen([mx, y + 7, 36]);
      bench.text(sx, sy + 6, isNorth ? 'N' : 'S', 25);
    }
    bench.rod([x, y, -68], [x, y, axleEnd + 6], 10, steel);
    bench.box([x, (21 + y) / 2, -54], [20, y - 21, 15], iron);
    bench.disk([x, y, -54], 28, 18, aluminum, faceAxis);
    const basis = zBasis(angle);
    const origin = [x, y, 0];
    const at = p => shift(origin, basis, p);
    const winding = [];
    for (let j = 0; j < 5; j++) {
      const w = (generator ? 47 : 58) - j * 2.2, z = 35 - j * 2.2;
      winding.push([-w + 5, 0, z], [-w, 0, z - 5], [-w, 0, -z + 5], [-w + 5, 0, -z],
        [w - 5, 0, -z], [w, 0, -z + 5], [w, 0, z - 5], [w - 5, 0, z]);
    }
    bench.tether(winding.map(at), 2.7, copper);
    bench.ball(at([(generator ? 47 : 58), 0, 29]), 8, gold);
    for (const [sign, terminal] of [[-1, winding[0]], [1, winding.at(-1)]]) {
      const z = generator ? 48 + sign * 7 : 52;
      bench.tether([at(terminal), at([sign * 9, 0, z - 6]), at([sign * 11, 0, z])], 3, enamel);
    }
    if (generator) {
      for (const z of [41, 55]) bench.ring([x, y, z], 25, 30, brass, faceAxis);
    } else {
      for (const side of [0, Math.PI]) {
        arcOnShaft(bench, [x, y, 52], 12, angle + side + .13, angle + side + Math.PI - .13, 6, copper);
      }
    }
    for (const side of [-1, 1]) {
      const z = generator ? 48 + side * 7 : 52;
      bench.box([x + side * 19, y, z], [15, 10, 8], rubber);
      bench.box([x + side * 26, y, z], [8, 13, 10], brass);
      bench.tether([[x + side * 27, y, z], [x + side * 41, y - 18, z],
        [x + side * 44, 34, z], [x + side * 80, 26, 58]], 3.6, side < 0 ? magnetRed : magnetBlue);
      bench.disk([x + side * 80, 25, 58], 13, 9, aluminum);
    }
    if (generator) {
      const end = at([27, 0, axleEnd]);
      bench.rod([x, y, axleEnd], end, 8, steel);
      bench.rod(end, [end[0], end[1], end[2] + 18], 10, rubber);
    } else {
      bench.disk([x, y, axleEnd], 19, 10, aluminum, faceAxis);
    }
  }

  function motor(bench, { t, reversed, direction }) {
    const angle = Math.PI / 2 - .34 - direction * t * TAU * 1.35;
    rotaryRig(bench, { x: -107, y: 124, angle, reversed, generator: false });
    const start = reversed ? 388 : 184, end = reversed ? 184 : 388;
    bench.line(start, 50, end, 50, palette.cyan);
    bench.line(end, 50, end + (reversed ? 8 : -8), 45, palette.cyan);
    bench.line(end, 50, end + (reversed ? 8 : -8), 55, palette.cyan);
    bench.text(284, 34, '磁场方向', 15, palette.cyan);
    bench.text(603, 74, '从轴端观察', 22);
    bench.text(603, 117, '跟踪金色标记判断转向', 17, palette.gold);
    bench.text(603, 162, '铜线圈 · 电刷 · 换向器', 16, palette.axis);
    const [cx, cy] = screen([-107, 124, 54]);
    bench.line(cx + 29, cy + 39, cx + 110, cy + 65, palette.axis);
    bench.text(cx + 114, cy + 71, '换向器', 15, palette.text, 'start');
  }

  function generator(bench, { t, speed }) {
    const angle = Math.PI / 2 - t * TAU * speed;
    rotaryRig(bench, { x: -171, y: 125, angle, reversed: false, generator: true });
    const left = 476, width = 245, mid = 141, units = 23;
    bench.labels.push('<rect x="429" y="48" width="309" height="197" rx="13" fill="#0b2331" stroke="#3b5f6d"/>');
    for (let j = -3; j <= 3; j++) {
      const y = mid - j * units;
      bench.line(left, y, left + width, y, j === 0 ? palette.axis : '#345363');
      bench.text(left - 13, y + 4, j, 12, palette.axis, 'end');
    }
    for (const time of [0, .5, 1]) {
      const x = left + time * width;
      bench.line(x, mid - 69, x, mid + 69, '#345363');
      bench.text(x, 234, time + ' s', 12, palette.axis);
    }
    const voltage = f => speed * Math.sin(TAU * speed * f);
    const path = Array.from({ length: 97 }, (_, i) => {
      const rate = t * i / 96;
      return `${left + rate * width},${mid - units * voltage(rate)}`;
    }).join(' ');
    bench.labels.push(`<polyline points="${path}" fill="none" stroke="${palette.cyan}" stroke-width="2.4"/>`);
    bench.labels.push(`<circle cx="${left + t * width}" cy="${mid - units * voltage(t)}" r="3.7" fill="${palette.gold}"/>`);
    bench.text(585, 67, '输出电压 / V', 16);
    bench.text(220, 46, `转子 · 每秒 ${speed} 转`, 17);
    bench.text(220, 278, '手柄带动线圈 · 滑环接入测量回路', 14, palette.axis);
  }

  const scenes = { cart, kinetic, lever, pulley, engine, motor, generator };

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
