const frame = (label, content, box = '0 0 320 172') =>
  '<svg viewBox="' + box + '" role="img" aria-label="' + label + '" class="nine-diagram-svg">' + content + '</svg>';
const line = (x1,y1,x2,y2,extra = '') => '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" '+extra+'/>';
const label = (x,y,value) => '<text x="'+x+'" y="'+y+'">'+value+'</text>';
const dot = (x,y) => '<circle cx="'+x+'" cy="'+y+'" r="3" class="nine-dot"/>';
const shape = (points, extra = '') => '<polygon points="' + points.map(p => p.join(',')).join(' ') + '" '+extra+'/>';
const dash = 'class="nine-dashed"';

function quadrilateral(kind) {
  const points = {
    rhombus: [[57,86],[160,25],[263,86],[160,147]],
    rectangle: [[57,30],[263,30],[263,142],[57,142]],
    square: [[104,30],[216,30],[216,142],[104,142]],
  }[kind];
  const offsets = kind === 'rhombus' ? [[-20,4],[-4,-7],[8,4],[-4,17]] : [[-16,-5],[6,-5],[6,15],[-16,15]];
  const captions = {rhombus:'菱形示意图',rectangle:'矩形示意图',square:'正方形示意图'};
  return frame(captions[kind], shape(points)
    + line(...points[0],...points[2],dash) + line(...points[1],...points[3],dash)
    + points.map(([x,y],i) => label(x+offsets[i][0],y+offsets[i][1],'ABCD'[i])).join('')
    + label(168,104,'O'));
}

function intercept() {
  return frame('三角形内的平行截线示意图',shape([[153,21],[43,148],[275,148]])
    + line(98,84.5,214,84.5)
    + label(148,16,'A') + label(28,154,'B') + label(282,154,'C') + label(78,87,'D') + label(221,87,'E'));
}

function shadows(lamp) {
  if (lamp) return frame('点光源、灯下点和竖杆影子的示意图',line(28,144,296,144)
    + line(66,27,66,144) + line(66,27,271,144,dash) + line(191,98.34,191,144)
    + dot(66,27) + label(76,22,'灯') + label(165,96,'竖杆') + label(26,163,'灯下点') + label(251,163,'影尖'));
  return frame('同一时刻两根竖杆及其平行光线和影子',line(22,145,304,145)
    + shape([[42,100],[42,145],[78,145]]) + shape([[152,35],[152,145],[240,145]])
    + label(30,92,'标杆') + label(145,27,'待测物') + label(226,121,'光线') + label(204,163,'地面'));
}

function parabola() {
  const curve = [];
  for (let i = 0; i <= 60; i += 1) {
    const x = -2 + i / 10;
    const y = -x*x + 2*x + 3;
    curve.push([125+40*x,115-13*y].join(','));
  }
  return frame('开口向下的抛物线示意图',line(28,115,300,115) + line(125,18,125,195)
    + '<polyline points="' + curve.join(' ') + '" class="nine-curve"/>'
    + label(299,108,'x') + label(132,20,'y') + label(131,133,'O'), '0 0 324 201');
}

function stack(data) {
  const rows = data.split(';').map(row=>row.split(','));
  return '<figure class="nine-figure nine-small-table"><table><caption>俯视高度图</caption><thead><tr><th scope="col">位置</th>'
    + ['左列','中列','右列'].map(title=>'<th scope="col">'+title+'</th>').join('')
    + '</tr></thead><tbody>' + rows.map((row,i)=>'<tr><th scope="row">'+(i===0?'后排':'前排')+'</th>'
      + row.map(value=>'<td>'+value+'</td>').join('')+'</tr>').join('') + '</tbody></table></figure>';
}

function probabilityTable() {
  return '<figure class="nine-figure nine-small-table"><table><caption>自己列出每一种有序结果</caption>'
    + '<thead><tr><th>第一袋 ↓ ／ 第二袋 →</th><th>1</th><th>2</th><th>4</th></tr></thead>'
    + '<tbody><tr><th scope="row">1</th><td>　</td><td>　</td><td>　</td></tr><tr><th scope="row">2</th><td>　</td><td>　</td><td>　</td></tr>'
    + '<tr><th scope="row">3</th><td>　</td><td>　</td><td>　</td></tr></tbody></table></figure>';
}

export function renderFigure(key) {
  if (!key) return '';
  if (key.startsWith('stack:')) return stack(key.slice(6));
  if (key === 'table') return probabilityTable();
  const figures = {
    rhombus: () => quadrilateral('rhombus'), rectangle: () => quadrilateral('rectangle'),
    square: () => quadrilateral('square'), intercept, shadow: () => shadows(false),
    lamp: () => shadows(true), parabola
  };
  const make = figures[key];
  return make ? '<figure class="nine-figure">' + make() + '</figure>' : '';
}
