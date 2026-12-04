const frame = (title, content, box = '0 0 320 172') =>
  '<svg viewBox="' + box + '" role="img" aria-label="' + title + '" class="nine-diagram-svg">' + content + '</svg>';
const line = (x1, y1, x2, y2, extra = '') => '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" '+extra+'/>';
const label = (x, y, value, extra = '') => '<text x="'+x+'" y="'+y+'" '+extra+'>'+value+'</text>';
const dot = (x, y) => '<circle cx="'+x+'" cy="'+y+'" r="3" class="nine-dot"/>';
const shape = (points, extra = '') => '<polygon points="' + points.map(p => p.join(',')).join(' ') + '" '+extra+'/>';
const rect = (x, y, width, height, extra = '') =>
  '<rect x="'+x+'" y="'+y+'" width="'+width+'" height="'+height+'" '+extra+'/>';
const dash = 'class="nine-dashed"';
const center = 'text-anchor="middle"';
const pointLabel = ([x, y], [dx, dy], name) => label(x + dx, y + dy, name);
const midpoint = (a, b, fraction = .5) => a.map((value, i) => value + fraction * (b[i] - value));

function rhombus(halfWidth, halfHeight, {title = '菱形和两条对角线', altitude = false} = {}) {
  const a = [160 - halfWidth, 86], b = [160, 86 - halfHeight];
  const c = [160 + halfWidth, 86], d = [160, 86 + halfHeight];
  const points = [a, b, c, d];
  const offsets = [[-20,4],[-4,-7],[8,4],[-4,17]];
  const projection = (halfWidth ** 2 - halfHeight ** 2) / (halfWidth ** 2 + halfHeight ** 2);
  const h = midpoint(a, b, projection);
  return frame(title, shape(points)
    + line(...a, ...c, dash) + line(...b, ...d, dash)
    + (altitude ? line(...d, ...h, 'class="nine-emphasis"') + dot(...h) + pointLabel(h, [-4,-8], 'H') : '')
    + points.map((point, i) => pointLabel(point, offsets[i], 'ABCD'[i])).join('')
    + label(168, 104, 'O'));
}

function rectangle(width, height, {title = '矩形和两条对角线', centerName = 'O', fold = ''} = {}) {
  const a = [160 - width / 2, 86 - height / 2], b = [160 + width / 2, a[1]];
  const c = [b[0], 86 + height / 2], d = [a[0], c[1]];
  const points = [a, b, c, d];
  const offsets = [[-17,-5],[6,-5],[7,16],[-17,16]];
  let inside = line(...a, ...c, dash) + line(...b, ...d, dash);
  if (fold === 'square') {
    const m = midpoint(a, b), n = midpoint(a, d);
    inside = line(...a, 160, 86, dash) + line(...m, ...n, 'class="nine-fold"')
      + dot(...m) + dot(...n) + pointLabel(m, [-5,-6], 'M') + pointLabel(n, [-20,5], 'N');
  }
  if (fold === 'rectangle') {
    const e = midpoint(a, b, .5 + height ** 2 / (2 * width ** 2));
    const f = midpoint(d, c, .5 - height ** 2 / (2 * width ** 2));
    inside = line(...a, ...c, dash) + line(...e, ...f, 'class="nine-fold"')
      + dot(...e) + dot(...f) + pointLabel(e, [-4,-6], 'E') + pointLabel(f, [-4,17], 'F');
  }
  return frame(title, shape(points) + inside
    + points.map((point, i) => pointLabel(point, offsets[i], 'ABCD'[i])).join('')
    + dot(160, 86) + label(168, 84, centerName));
}

function intercept(fraction, title, names = 'DE') {
  const a = [153, 24], b = [43, 148], c = [275, 148];
  const d = midpoint(a, b, fraction), e = midpoint(a, c, fraction);
  return frame(title, shape([a, b, c]) + line(...d, ...e)
    + pointLabel(a, [-5,-7], 'A') + pointLabel(b, [-17,6], 'B') + pointLabel(c, [8,6], 'C')
    + pointLabel(d, [-20,3], names[0]) + pointLabel(e, [8,3], names[1]));
}

function reversedIntercept() {
  const a = [50, 143], b = [270, 143], angle = 40 * Math.PI / 180;
  const c = [a[0] + 176 * Math.cos(angle), a[1] - 176 * Math.sin(angle)];
  const d = midpoint(a, b, .4), e = midpoint(a, c, .625);
  return frame('D 在 AB 上、E 在 AC 上，∠ADE 等于 ∠ACB', shape([a, b, c]) + line(...d, ...e)
    + pointLabel(a, [-16,5], 'A') + pointLabel(b, [8,5], 'B') + pointLabel(c, [-2,-6], 'C')
    + pointLabel(d, [-5,18], 'D') + pointLabel(e, [-17,-4], 'E'));
}

function rightAltitude() {
  const a = [59, 138], b = [241, 138], c = [115, 54], d = [115, 138];
  return frame('直角三角形 ABC，CD 垂直于斜边 AB', shape([a, c, b])
    + line(...c, ...d) + line(115, 128, 125, 128) + line(125, 128, 125, 138)
    + pointLabel(a, [-17,4], 'A') + pointLabel(b, [8,4], 'B')
    + pointLabel(c, [-4,-7], 'C') + pointLabel(d, [-5,17], 'D'));
}

function parallelShadows(height, shadow, longShadow, scale, objectName) {
  const ground = 148, shortStart = 48, longStart = 155;
  const knownTop = ground - height * scale, longTop = ground - height / shadow * longShadow * scale;
  return frame('同一时刻标杆和' + objectName + '的影子，光线平行', line(22, ground, 302, ground)
    + shape([[shortStart, knownTop],[shortStart, ground],[shortStart + shadow*scale, ground]])
    + shape([[longStart, longTop],[longStart, ground],[longStart + longShadow*scale, ground]])
    + label(shortStart, knownTop - 9, '标杆', center) + label(longStart, longTop - 8, objectName, center)
    + label(shortStart + shadow * scale / 2, 166, shadow+' m', center)
    + label(longStart + longShadow * scale / 2, 166, longShadow+' m', center));
}

function lamplight(twice) {
  const ground = 142, lamp = 53, scale = twice ? 22 : 20;
  const top = ground - 5 * scale;
  const positions = twice ? [2, 4] : [6];
  const height = twice ? 1 : 2;
  const bars = positions.map((position, i) => {
    const x = lamp + position * scale;
    const tip = lamp + position * 5 / (5 - height) * scale;
    const beam = line(lamp, top, tip, ground, dash + ' data-ray=""');
    const bar = line(x, ground - scale * height, x, ground);
    const groundLabel = twice ? String(position) + ' m' : '6 m';
    return beam + bar + dot(tip, ground) + label(x - (twice ? 2 : 1), 162, groundLabel, center)
      + label(x, ground - scale * height - (i === 0 ? 9 : 18), twice ? '杆' + (i + 1) : '竖杆', center);
  }).join('');
  return frame(twice ? '同一光源，两次放置竖杆的光线和影尖' : '同一条光线经过灯、杆顶和影尖',
    line(24, ground, 299, ground) + line(lamp, top, lamp, ground)
    + dot(lamp, top) + label(lamp + 11, top + 2, '灯') + label(lamp, 162, 'O', center)
    + bars + (twice ? '' : label(253, 162, '影尖', center)));
}

function parabola() {
  const curve = [];
  for (let i = 0; i <= 60; i += 1) {
    const x = -2 + i / 10;
    const y = -x*x + 2*x + 3;
    curve.push([125+40*x,115-13*y].join(','));
  }
  const ticks = [-1, 1, 3].map(value => {
    const x = 125 + 40 * value;
    return line(x, 115, x, 120) + label(x, 138, String(value).replace('-', '−'), center);
  }).join('');
  return frame('抛物线 y＝−x²＋2x＋3 与 x 轴和 y 轴', line(28,115,305,115) + line(125,18,125,195)
    + line(305,115,297,111) + line(305,115,297,119) + line(125,18,121,27) + line(125,18,129,27)
    + ticks + '<polyline points="' + curve.join(' ') + '" class="nine-curve"/>'
    + label(305,105,'x') + label(133,21,'y') + label(112,138,'O'), '0 0 324 201');
}

function inscribedSector() {
  const radius = Math.SQRT2 * 64;
  return frame('以 BC 为直径的大圆，以及以 A 为圆心的 90° 小扇形 ABC',
    '<path class="nine-sector" d="M160,24 L96,88 A'+radius+','+radius+' 0 0 0 224,88 Z"/>'
    + '<circle cx="160" cy="88" r="64"/>'
    + line(96, 88, 224, 88, dash) + dot(160, 88) + label(164, 83, 'O')
    + label(160, 17, 'A', center) + label(80, 91, 'B') + label(233, 91, 'C'));
}

const parseStack = data => data.split(';').map(row => row.split(',').map(Number));

function stack(data) {
  const rows = parseStack(data);
  return '<figure class="nine-figure nine-small-table"><table><caption>俯视高度图</caption><thead><tr><th scope="col">位置</th>'
    + ['左列','中列','右列'].map(title=>'<th scope="col">'+title+'</th>').join('')
    + '</tr></thead><tbody>' + rows.map((row,i)=>'<tr><th scope="row">'+(i===0?'后排':'前排')+'</th>'
      + row.map(value=>'<td>'+value+'</td>').join('')+'</tr>').join('') + '</tbody></table></figure>';
}

function elevation(heights, xStart, yGround, title, names) {
  const cell = 21;
  const columns = heights.map((height, index) => {
    const cells = Array.from({length: height}, (_, level) => rect(xStart + index * cell, yGround - (level + 1) * cell, cell, cell, 'class="nine-block"')).join('');
    return '<g data-height="' + height + '">' + cells + label(xStart + (index + .5) * cell, yGround + 20, names[index], center) + '</g>';
  }).join('');
  return columns + label(xStart + heights.length * cell / 2, 25, title, center);
}

function topView(rows, xStart) {
  const cell = 21;
  const yTop = 94;
  const squares = rows.map((row, i) => row.map((height, j) =>
    rect(xStart + j * cell, yTop + i * cell, cell, cell, height ? 'class="nine-block"' : 'class="nine-empty-block"')).join('')
    + label(xStart + 3 * cell + 8, yTop + i * cell + 16, ['后排','前排'][i])).join('');
  return label(xStart + 3 * cell / 2, 25, '俯视图', center) + squares;
}

function stackSolution(views, data) {
  const rows = parseStack(data);
  const front = rows[0].map((_, index) => Math.max(...rows.map(row => row[index])));
  const left = rows.map(row => Math.max(...row)).reverse();
  const hasTop = views.includes('top');
  const showBothSides = views === 'front-left-top';
  const parts = [];
  if (views.includes('front')) parts.push(elevation(front, showBothSides ? 20 : 128, 136, '主视图', ['左','中','右']));
  if (views.includes('left')) parts.push(elevation(left, showBothSides || !hasTop ? 128 : 50, 136, '左视图', ['前','后']));
  if (hasTop) parts.push(topView(rows, showBothSides ? 210 : 167));
  const title = views === 'front-left-top' ? '拿走一块后的主视图、左视图和俯视图'
    : {front:'由前排看，主视图从左到右的高度', left:'从左侧看，按前排到后排排列的高度',
      'left-top':'左视图高度和俯视图的占据位置'}[views];
  return frame(title, parts.join(''));
}

function stackedCubes() {
  return frame('大、小正方体居中叠放的主视图和俯视图',
    label(79, 22, '主视图', center) + rect(37, 57, 84, 84, 'class="nine-block"')
    + rect(65, 29, 28, 28, 'class="nine-block"')
    + label(229, 22, '俯视图', center) + rect(187, 57, 84, 84, 'class="nine-block"')
    + rect(215, 85, 28, 28, 'class="nine-block nine-upper-cube"')
    + label(79, 159, '大正方形边长 6', center) + label(229, 159, '内正方形边长 2', center));
}

function probabilityTable(reveal = false) {
  const second = [1, 2, 4];
  const caption = reveal ? '两个数的和（绿色格是偶数）' : '自己列出每一种有序结果';
  return '<figure class="nine-figure nine-small-table"><table><caption>' + caption + '</caption>'
    + '<thead><tr><th scope="col">第一袋 ↓ ／ 第二袋 →</th>'
    + second.map(value => '<th scope="col">'+value+'</th>').join('') + '</tr></thead><tbody>'
    + [1, 2, 3].map(first => '<tr><th scope="row">'+first+'</th>' + second.map(value => {
      const sum = first + value;
      return '<td' + (reveal && sum % 2 === 0 ? ' class="nine-even"' : '') + '>' + (reveal ? sum : '　') + '</td>';
    }).join('') + '</tr>').join('') + '</tbody></table></figure>';
}

const figures = {
  rhombus: () => rhombus(98, 57),
  'rhombus-angle': () => rhombus(88, 88 * Math.tan(34 * Math.PI / 180), {title:'菱形 ABCD，∠A 为 68°'}),
  'rhombus-diagonals': () => rhombus(84, 35, {title:'菱形的长对角线与短对角线之比为 24 比 10'}),
  'rhombus-height': () => rhombus(80, 60, {title:'菱形 ABCD，从 D 向 AB 作高 DH', altitude:true}),
  rectangle: () => rectangle(202, 110),
  'rectangle-midpoint': () => rectangle(192, 112, {title:'AC 与 BD 相交于中点 M', centerName:'M'}),
  'rectangle-12-9': () => rectangle(152, 114),
  square: () => rectangle(110, 110, {title:'正方形和两条对角线'}),
  'square-fold': () => rectangle(120, 120, {title:'把 A 折到 O，折痕为 MN（加粗虚线）', fold:'square'}),
  'rectangle-fold': () => rectangle(160, 120, {title:'把 A 折到 C，折痕为 EF（加粗虚线）', fold:'rectangle'}),
  'intercept-two-fifths': () => intercept(.4, 'D、E 分别在 AB、AC 上，DE 与 BC 平行'),
  'intercept-angles': () => intercept(.5, '△ABC 中连接 AB 上的 D 和 AC 上的 E'),
  'intercept-construction': () => intercept(.5, '过 M 作 BC 的平行线，交 AC 于 N', 'MN'),
  'intercept-three-fifths': () => intercept(.6, 'D、E 分别在 AB、AC 上，DE 与 BC 平行'),
  'intercept-reversed': reversedIntercept,
  'right-altitude': rightAltitude,
  'shadow-tree': () => parallelShadows(1.5, 1.2, 7.2, 12.5, '树'),
  'shadow-building': () => parallelShadows(2.4, 1.8, 10.5, 8.5, '建筑物'),
  'lamp-single': () => lamplight(false),
  'lamp-twice': () => lamplight(true),
  'stack-change': () => stackSolution('front-left-top', '1,1,1;1,0,0'),
  'stacked-cubes': stackedCubes,
  'inscribed-sector': inscribedSector,
  parabola
};

export function renderFigure(key) {
  if (!key) return '';
  if (key.startsWith('stack:')) return stack(key.slice(6));
  if (key === 'table' || key === 'number-sums') return probabilityTable(key === 'number-sums');
  if (key.startsWith('stack-solution:')) {
    const [, views, data] = key.split(':');
    return '<figure class="nine-figure">' + stackSolution(views, data) + '</figure>';
  }
  const make = figures[key];
  return make ? '<figure class="nine-figure">' + make() + '</figure>' : '';
}
