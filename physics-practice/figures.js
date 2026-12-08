const figureDescriptions = {
  motion: '横轴为时间 t/s，纵轴为路程 s/m。折线依次经过 (0, 0)、(2, 4)、(4, 4)、(6, 8)。',
  sound: '同样大小的坐标区域内，甲有两个周期，乙有四个周期。两图波峰离中线的距离相同。',
  melt: '横轴为时间，纵轴为温度。A 到 B 上升，B 到 C 水平，C 到 D 再上升。',
  density: '横轴为体积 V，纵轴为质量 m。甲与乙都是从原点出发的直线，甲线比乙线陡。',
  ohm: '横轴为电压 U/V，纵轴为电流 I/A。图线经过原点和 (2, 0.2)、(4, 0.4)。',
  parallel: '左、右两导线上各接两条支路，一条支路接甲灯，另一条接乙灯。下方干路有电源和开关。',
  heater: '电源经 S₁、R₁、R₂ 返回。S₂ 所在支路并联在 R₂ 两端。',
};

function drawFigure(canvas, kind) {
  const ctx = canvas.getContext('2d');
  const width = 400;
  const height = 176;
  const scale = Math.min(window.devicePixelRatio || 1, 3);
  canvas.width = width * scale;
  canvas.height = height * scale;
  ctx.scale(scale, scale);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  const ink = '#283956';
  const blue = '#324dc8';
  const guide = '#c5d0e9';
  const accent = '#9c4e26';

  function line(points, color = ink, stroke = 1.6, dashed = false) {
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = stroke;
    ctx.setLineDash(dashed ? [4, 4] : []);
    points.forEach(([x, y], i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y));
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function label(value, x, y, color = ink, align = 'center') {
    ctx.font = '14px system-ui, sans-serif';
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillText(value, x, y);
  }

  function dot(x, y, color = blue, radius = 3.1) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fill();
  }

  function axes(xLabel, yLabel, xValues = [], yValues = []) {
    line([[55, 147], [348, 147], [342, 143]]);
    line([[348, 147], [342, 151]]);
    line([[55, 147], [55, 23], [51, 29]]);
    line([[55, 23], [59, 29]]);
    label(xLabel, 351, 151, ink, 'left');
    label(yLabel, 28, 20, ink, 'left');
    label('0', 43, 158);
    for (const [x, value] of xValues) {
      line([[x, 147], [x, 151]], guide);
      label(value, x, 161);
    }
    for (const [y, value] of yValues) {
      line([[51, y], [55, y]], guide);
      label(value, 44, y, ink, 'right');
    }
  }

  function battery(x, y) {
    line([[x - 4, y - 14], [x - 4, y + 14]]);
    line([[x + 5, y - 8], [x + 5, y + 8]]);
    label('+', x - 18, y - 13);
    label('−', x + 18, y - 13);
  }

  function bulb(x, y, name) {
    ctx.beginPath();
    ctx.strokeStyle = ink;
    ctx.arc(x, y, 13, 0, 2 * Math.PI);
    ctx.stroke();
    line([[x - 8, y - 8], [x + 8, y + 8]]);
    line([[x - 8, y + 8], [x + 8, y - 8]]);
    label(name, x + 31, y - 16);
  }

  function switchSymbol(x, y, name) {
    dot(x, y, ink, 2);
    dot(x + 34, y, ink, 2);
    line([[x, y], [x + 29, y - 13]], ink, 2);
    label(name, x + 16, y - 23);
  }

  function resistor(x, y, name) {
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(x - 25, y - 9, 50, 18);
    label(name, x, y - 20);
  }

  if (kind === 'motion') {
    axes('t/s', 's/m', [[140, '2'], [225, '4'], [310, '6']], [[97, '4'], [47, '8']]);
    line([[55, 97], [225, 97], [225, 147]], guide, 1.2, true);
    line([[140, 97], [140, 147]], guide, 1.2, true);
    line([[55, 47], [310, 47], [310, 147]], guide, 1.2, true);
    line([[55, 147], [140, 97], [225, 97], [310, 47]], blue, 2.8);
    for (const point of [[140, 97], [225, 97], [310, 47]]) dot(...point);
  }
  if (kind === 'melt') {
    axes('时间', '温度');
    const points = [[77, 130], [150, 86], [245, 86], [317, 41]];
    line(points, blue, 2.8);
    points.forEach(([x, y], i) => {
      dot(x, y);
      label('ABCD'[i], x + 1, i === 0 ? y - 12 : y - 14);
    });
  }
  if (kind === 'density') {
    axes('V', 'm');
    line([[55, 147], [235, 40]], blue, 2.8);
    line([[55, 147], [290, 84]], accent, 2.8);
    label('甲', 252, 40, blue);
    label('乙', 307, 83, accent);
  }
  if (kind === 'ohm') {
    axes('U/V', 'I/A', [[172, '2'], [289, '4']], [[99, '0.2'], [51, '0.4']]);
    line([[55, 99], [172, 99], [172, 147]], guide, 1.2, true);
    line([[55, 51], [289, 51], [289, 147]], guide, 1.2, true);
    line([[55, 147], [316, 40]], blue, 2.8);
    dot(172, 99);
    dot(289, 51);
  }
  if (kind === 'sound') {
    for (const [index, cycles, color] of [[0, 2, blue], [1, 4, accent]]) {
      const y = 48 + 80 * index;
      line([[52, y], [357, y]], guide, 1.2);
      line([[52, y - 30], [52, y + 30]], guide, 1.2);
      label(index === 0 ? '甲' : '乙', 27, y, color);
      label('t', 366, y);
      const points = Array.from({ length: 301 }, (_, i) => [
        52 + i, y - 21 * Math.sin((i / 300) * cycles * 2 * Math.PI),
      ]);
      line(points, color, 2.4);
    }
  }
  if (kind === 'parallel') {
    line([[198, 39], [62, 39], [62, 141], [142, 141]]);
    line([[224, 39], [338, 39], [338, 141], [278, 141]]);
    line([[62, 86], [198, 86]]);
    line([[224, 86], [338, 86]]);
    line([[151, 141], [244, 141]]);
    bulb(211, 39, '甲灯');
    bulb(211, 86, '乙灯');
    battery(146, 141);
    switchSymbol(244, 141, 'S');
    dot(62, 86, ink);
    dot(338, 86, ink);
  }
  if (kind === 'heater') {
    line([[127, 76], [56, 76], [56, 140], [129, 140]]);
    line([[177, 76], [247, 76]]);
    line([[297, 76], [345, 76], [345, 140], [262, 140]]);
    line([[138, 140], [228, 140]]);
    line([[227, 76], [227, 30], [255, 30]]);
    line([[289, 30], [321, 30], [321, 76]]);
    resistor(152, 76, 'R₁');
    resistor(272, 76, 'R₂');
    battery(133, 140);
    switchSymbol(228, 140, 'S₁');
    switchSymbol(255, 30, 'S₂');
    dot(227, 76, ink);
    dot(321, 76, ink);
  }
}

const questionTables = {
  motionTable: [
    ['时间 / s', '0', '2', '4', '6'],
    ['累计路程 / m', '0', '3', '5', '11'],
  ],
  freezeTable: [
    ['时间 / min', '0', '1', '2', '3', '4', '5'],
    ['温度 / ℃', '56', '52', '48', '48', '48', '44'],
  ],
  lensTable: [
    ['组别', '物距 / cm', '像距 / cm'],
    ['甲', '30', '15'],
    ['乙', '20', '20'],
    ['丙', '15', '30'],
  ],
  massTable: [
    ['金属', '质量 / g', '体积 / cm³'],
    ['P', '78', '10'],
    ['Q', '54', '20'],
    ['R', '89', '10'],
  ],
};

for (const [id, rows] of Object.entries(questionTables)) {
  figureDescriptions[id] = rows.map(row => row.join('、')).join('。') + '。';
}
