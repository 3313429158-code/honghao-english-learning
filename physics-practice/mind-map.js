'use strict';

const physicsMindMapBranches = [
  {
    theme: "heat",
    title: "热学",
    range: "第 13–14 章",
    chapters: [
      {
        id: 13,
        points: [
          ["分子动理论与扩散", "解释闻到香味、温度越高扩散越快等现象。"],
          ["温度、热量与内能", "从搓手、烧水等情境判断是做功还是热传递，判断热传递方向。"],
          ["比热容与吸放热  Q = cmΔt", "读加热表格或曲线，比较温度变化，计算水吸收或放出的热量。"],
        ],
      },
      {
        id: 14,
        points: [
          ["能量转化与守恒", "判断装置中哪种能量转化成哪种能量，找出能量的去向。"],
          ["热机与四冲程", "看气门和活塞运动辨别冲程，判断压缩和做功时的能量转化。"],
          ["热值与热机效率  Q = mq", "用燃料质量和热值算完全燃烧放热，再求有用功占放热量的比例。"],
        ],
      },
    ],
  },
  {
    theme: "circuits",
    title: "电学基础",
    range: "第 15–17 章",
    chapters: [
      {
        id: 15,
        points: [
          ["两种电荷与电流方向", "判断电荷的吸引或排斥，标出外电路中电流的方向。"],
          ["串并联与电路状态", "识别通路、断路、短路，补画电路图，判断开关控制哪盏灯。"],
          ["电流表和串并联电流规律", "电流表要串联。选量程、读数，用串联等流或并联分流求电流。"],
        ],
      },
      {
        id: 16,
        points: [
          ["电压表和串并联电压规律", "电压表要并联。认清测量对象，用串联分压或并联等压求读数。"],
          ["影响导体电阻的因素", "比较材料、长度、横截面积或温度，判断实验该控制哪些条件。"],
          ["滑动变阻器", "辨认接线柱和接入的电阻丝，判断滑片移动后阻值和灯泡亮度变化。"],
        ],
      },
      {
        id: 17,
        points: [
          ["I = U/R 与串并联电阻", "先辨串并联，找对应的电压、电流和电阻，再算动态电路或总电阻。"],
          ["探究电流与电压、电阻的关系", "说明两组实验各需保持什么不变，读表格或图像，写出结论。"],
          ["伏安法测电阻", "补线、读表、排查简单故障，测出同一电阻的 U、I 后用 R = U/I。"],
        ],
      },
    ],
  },
  {
    theme: "power",
    title: "电能与用电",
    range: "第 18–19 章",
    chapters: [
      {
        id: 18,
        points: [
          ["电功、电能表与电能计算", "用电能表前后读数求耗电量，换算 kW·h 与 J，或用 W = Pt。"],
          ["额定与实际功率  P = UI", "看铭牌和供电条件，计算实际功率或比较灯泡亮度，伏安法测灯泡功率。"],
          ["焦耳定律  Q = I²Rt", "判断哪些量要相同才可比较发热量，结合挡位和通电时间算电热。"],
        ],
      },
      {
        id: 19,
        points: [
          ["家庭电路的组成", "给出家庭电路图，判断用电器是否并联、开关位置和插座接线。"],
          ["过载、短路与保护", "根据同时开启的用电器或故障现象，判断电流过大的原因。"],
          ["安全用电", "从情境辨别触电风险，解释保护接地和漏电保护装置的作用。"],
        ],
      },
    ],
  },
  {
    theme: "fields",
    title: "电磁与能源",
    range: "第 20–22 章",
    chapters: [
      {
        id: 20,
        points: [
          ["磁场、电生磁与安培定则", "结合磁感线、小磁针或线圈绕向，判断磁极和磁场方向。"],
          ["电磁铁与电磁继电器", "由电流、线圈匝数比较磁性，读图判断哪个电路受到控制。"],
          ["电动机与电磁感应", "看是通电线圈转动，还是导体切割磁感线产生电流，区分两种原理。"],
        ],
      },
      {
        id: 21,
        points: [
          ["电磁波传播  c = λf（真空）", "判断能否在真空传播，同一波速下比较频率与波长。"],
          ["广播、电视和移动通信", "从手机接收通信信号等情境判断传输信息用的是电磁波。"],
          ["卫星通信和光纤通信", "判断北斗定位靠什么传信号，光纤利用什么现象传输光信号。"],
        ],
      },
      {
        id: 22,
        points: [
          ["能源分类", "给出煤、风、太阳能或电能，判断一次与二次能源，或可再生性。"],
          ["新能源与能量转化", "判断光伏、风电、核电的能量转化，结合资料比较能源的特点。"],
          ["节能与可持续发展", "读耗能数据比较方案，估算节能量，并说明选择的理由。"],
        ],
      },
    ],
  },
];

const physicsMindMapExamples = [
  {
    source: "深圳真题 · 2025 年第 11 题",
    title: "比热容怎样考进实验题",
    lines: [
      ["情境", "用两种蓄冷剂给水降温，记录温度随时间变化的曲线。"],
      ["要做什么", "判热传递方向，读曲线比较降温效果，根据水的温度变化算放热。"],
      ["关联章节", "第 13 章《内能》"],
    ],
  },
  {
    source: "深圳真题 · 2025 年第 9 题",
    title: "一道应用题串起欧姆定律和电功率",
    lines: [
      ["情境", "植物工厂接入照明灯和加热电阻，开关有不同的闭合状态。"],
      ["要做什么", "分状态判断哪些元件接入，再求电流、电阻、电热和总电能。"],
      ["关联章节", "第 15、17、18 章"],
    ],
  },
];

const physicsMindMapExamSource = "https://www.chujuan.cn/paper/view-5591431.shtml";

const openMindMapChapters = new Set();

function mindMapChapter({id, points}) {
  const {title} = chapters[id - 1];
  const rows = points.map(([point, method]) => `<li>
    <h3>${formatPhysicsText(point)}</h3>
    <p><span class="map-method-label">怎么考</span> ${formatPhysicsText(method)}</p>
  </li>`).join('');
  return `<details class="map-chapter" data-chapter="${id}"${openMindMapChapters.has(id) ? ' open' : ''}>
    <summary><small>第 ${id} 章</small><strong>${safe(title)}</strong></summary>
    <div class="map-chapter-content">
      <ul class="map-points">${rows}</ul>
      <a class="button map-practice" href="#chapter-${id}" aria-label="去刷第 ${id} 章 ${safe(title)}的题">去刷本章题</a>
    </div>
  </details>`;
}

function showPhysicsMindMap(container) {
  const branches = physicsMindMapBranches.map(({theme, title, range, chapters: lessons}) => `
    <section class="map-branch map-${theme}" aria-labelledby="map-${theme}-title">
      <header class="map-branch-title">
        <h2 id="map-${theme}-title">${safe(title)}</h2><span>${safe(range)}</span>
      </header>
      <div class="map-chapters">${lessons.map(mindMapChapter).join('')}</div>
    </section>`).join('');

  const examples = physicsMindMapExamples.map(({title, source, lines}) => `
    <details class="map-example">
      <summary><small>${safe(source)}</small><strong>${safe(title)}</strong></summary>
      <div class="map-example-content">
        <dl>${lines.map(([label, description]) => `<div><dt>${safe(label)}</dt><dd>${safe(description)}</dd></div>`).join('')}</dl>
        <a href="${physicsMindMapExamSource}" target="_blank" rel="noopener">查看原卷</a>
      </div>
    </details>`).join('');

  container.innerHTML = `<div class="mind-map">
    <header class="map-root">
      <h1>九年级物理复习思维导图</h1>
      <p>人教版第 13–22 章。点开章节，查看知识点和考法。</p>
      <div class="actions">
        <button class="button" type="button" data-map-expand>展开全部章节</button>
        <button class="button" type="button" data-map-collapse>收起全部章节</button>
      </div>
    </header>
    <div class="map-branches">${branches}</div>
    <section class="map-examples" aria-labelledby="map-examples-title">
      <h2 id="map-examples-title">看看真题怎么考</h2>
      <div>${examples}</div>
    </section>
  </div>`;

  const cards = container.querySelectorAll('.map-chapter');
  for (const card of cards) {
    card.addEventListener('toggle', () => {
      const id = Number(card.dataset.chapter);
      if (card.open) openMindMapChapters.add(id);
      else openMindMapChapters.delete(id);
    });
  }
  container.querySelector('[data-map-expand]').addEventListener('click', () => {
    for (const card of cards) card.open = true;
  });
  container.querySelector('[data-map-collapse]').addEventListener('click', () => {
    for (const card of cards) card.open = false;
  });
}
