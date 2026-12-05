const semesterCoverage = [
  [1, "第 2 页起", [
    ["分数除法（一） · 把分数量平均分", "fd-milk"],
    ["分数除法（二） · 一个数除以分数", "fd-juice", "fd-cloth", "fd-tents"],
    ["分数除法（三） · 已知部分反求整体", "fd-bottles", "fd-mix"]
  ]],
  [2, "第 11 页起", [
    ["车轮为什么是圆的、圆的认识（一）（二）", "ci-wheel", "ci-repair"],
    ["修复铜镜", "ci-frag"],
    ["欣赏与设计", "ci-design"],
    ["圆的周长", "ci-rotate", "ci-half", "ci-cord"],
    ["圆周率的历史 · 用测量体会周长与直径的比", "ci-pi"],
    ["圆的面积（一）（二） · 求面积与组合图形", "ci-waste", "ci-ring", "ci-area-reverse"]
  ]],
  [3, "第 33 页起", [
    ["用字母表示数量关系", "al-station", "al-rent", "al-coupons"],
    ["探索规律（一）（二）", "al-forks", "al-tables"],
    ["日历中的数量关系", "al-calendar", "al-calendar-four"],
    ["花坛的周长", "al-beds"]
  ]],
  [10, "第 44 页起", [
    ["调查用水情况", "wa-days"],
    ["滴水实验", "wa-drip", "wa-average"],
    ["制订与检验节水方案", "wa-plan", "wa-target"]
  ]],
  [4, "第 49 页起", [
    ["分数的应用（一） · 画图配对量与分率", "fr-stack", "fr-wood", "fr-journey"],
    ["分数的应用（二） · 比多比少、正算与反推", "fr-seed", "fr-presale", "fr-diff", "fr-back"]
  ]],
  [5, "第 57 页起", [
    ["生活中的比（一）（二）", "ra-unit", "ra-taste"],
    ["比的化简与比值", "ra-cocoa", "ra-decimal"],
    ["比例的认识及应用", "ra-recipe", "ra-square", "ra-split"]
  ]],
  [6, "第 67 页起", [
    ["象群北迁（一） · 从观测点找方向", "di-map", "di-angle"],
    ["象群北迁（二） · 用方向和距离画位置", "di-draw", "di-scale"],
    ["象群北迁（三） · 反向观察和描述路线", "di-opposite", "di-route", "di-stations"],
    ["数学好玩 · 五子棋", "di-gomoku"]
  ]],
  [7, "第 75 页起", [
    ["百分数的认识 · 含义、互化、大小比较", "pc-convert", "pc-over"],
    ["合格率 · 常见百分率及比较", "pc-attend", "pc-compare"],
    ["餐桌上的百分数 · 百分数对应实际量", "pc-corn", "pc-reverse"],
    ["储蓄中的百分数", "pc-save"],
    ["整理与复习 · 打折、满减、增长率", "pc-bag", "pc-sale-two", "pc-library"]
  ]],
  [8, "第 86 页起", [
    ["有趣的投影", "ob-cone", "ob-lamp", "ob-flag"],
    ["搭积木 · 不同方向的视图与反推摆法", "ob-front", "ob-same", "ob-min", "ob-three"]
  ]],
  [9, "第 91 页起", [
    ["建设适老社会（一）（二） · 比较统计图", "da-pie", "da-double-bars", "da-absolute", "da-choose"],
    ["身高的情况 · 分组整理与读表", "da-bands"],
    ["身高的变化 · 从数据、折线比较变化", "da-line", "da-dual-trend"]
  ]],
  [11, "第 103 页起", [
    ["一日三餐、调查营养要求", "nu-label", "nu-dinner"],
    ["分析、调整和优化模拟食谱", "nu-plan", "nu-revise", "nu-ratio"]
  ]],
  [12, "第 108 页起", [
    ["数与代数", "rv-number"],
    ["图形与几何", "rv-shape"],
    ["统计与概率 · 统计应用", "rv-data"],
    ["综合与实践", "rv-plan"]
  ]]
];

function buildSemesterCoverage() {
  const container = document.getElementById("sem-coverage-list");
  const details = document.getElementById("semester-coverage");
  for (const [unit, pages, lessons] of semesterCoverage) {
    const entry = make("section", "sem-coverage-unit");
    const heading = make("h2", "", topicGroups[unit - 1].name);
    heading.append(make("span", "", pages));
    entry.append(heading);
    for (const [name, ...ids] of lessons) {
      const row = make("div", "sem-coverage-row");
      row.append(make("h3", "", name));
      const actions = make("div", "sem-coverage-actions");
      for (const id of ids) {
        const link = make("button", "", byId[id].title);
        link.type = "button";
        link.addEventListener("click", () => {
          details.open = false;
          selectProblem(id);
        });
        actions.append(link);
      }
      row.append(actions);
      entry.append(row);
    }
    container.append(entry);
  }
}

buildSemesterCoverage();
