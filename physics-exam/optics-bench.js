import {node, recall} from "./ui.js";
import {cm, waterRays, prismRays, mixedLight, eyeRays} from "./optics-models.js?v=1";
import {drawWater, drawPrism, drawMix, drawEye} from "./optics-apparatus.js?v=1";

import {button, slider, control, journal, summary, nav, readout} from "./lab-bench-ui.js?v=1";

const labs = {
  11: {
    title: "探究光从空气进入水中时的折射",
    file: "physics-light-refraction.html",
    question: "光斜着从空气射入水里，会向法线靠近吗？",
    steps: "先把激光笔调到 0° 并记录。再转到 45°，只改变入射角，记录一次。",
    columns: ["入射角", "折射角"],
    caption: "竖直虚线是法线。两个角都从法线量起。",
    prompt: "选 0° 和一次斜射来比。两次的折射角各是多少？斜射时，入射角和折射角哪个大？",
    hint: "0° 入射时光沿直线传播。斜射入水时，折射光偏向法线，折射角小于入射角。试试把入射角再增大，看两个角怎样变。",
    defaults: {angle: 0},
    fields: [{key: "angle", label: "转动激光笔 · 入射角", min: 0, max: 65, step: 1, unit: "°"}],
    measure: state => waterRays(state.angle), draw: drawWater,
  },
  12: {
    title: "三棱镜分解白光",
    file: "physics-prism-spectrum.html",
    question: "同一束白光，经过三棱镜后在白屏上会出现什么？",
    steps: "先用白光，让三棱镜移出光路并记录。白屏保持原位，再把三棱镜放入光路。",
    columns: ["入射光", "三棱镜", "白屏刻度", "白屏显示", "光带宽度"],
    caption: "光带由不同颜色的光连续排成。光带宽度按模拟白屏刻度估读。",
    prompt: "找出白光、白屏位置都相同的两组。白屏原来是什么样子？放入三棱镜后变成什么样子？",
    hint: "白光经棱镜后，不同颜色的光偏折程度不同，白屏出现连续的彩色光带。保持其余条件不变，把白屏移远，色带通常更宽；也可以固定屏位，把白光换成红光做第三组。",
    defaults: {light: "white", inserted: false, distance: 20},
    fields: [
      {key: "inserted", label: "放入三棱镜", off: "移出光路", on: "放入光路"},
      {key: "light", label: "更换入射光", options: {white: "白光", red: "红光", purple: "紫光"}},
      {key: "distance", label: "移动白屏 · 导轨刻度", min: 10, max: 30, step: 1, unit: " cm"},
    ],
    measure: prismRays, draw: drawPrism,
  },
  13: {
    title: "三束色光的混合",
    file: "physics-rgb-light.html",
    question: "红光照着白屏时，只打开绿灯，重合处会变成什么颜色？",
    steps: "只开红灯，记录一次。红灯留着，打开绿灯再记录。想接着做，可以只再打开蓝灯。",
    columns: ["红灯", "绿灯", "蓝灯", "中央叠加色"],
    caption: "看白屏虚线圈内的同一位置。屏周围关灯，三盏灯按等强度模拟。",
    prompt: "找两组只切换一盏灯的记录。哪盏灯变了？虚线圈里的颜色变成了什么？",
    hint: "等强度的红光和绿光重合成黄光，再加等强度蓝光，三束重合处成白光。关一盏试试，也可以找出青色或品红色。",
    defaults: {red: true, green: false, blue: false},
    fields: [{key: "red", label: "红灯"}, {key: "green", label: "绿灯"}, {key: "blue", label: "蓝灯"}],
    measure: mixedLight, draw: drawMix,
  },
  14: {
    title: "探究凸透镜成像的规律",
    file: "physics-convex-lens.html",
    noteKey: "hh-lab-note-convex-lens",
    legacyRecords: oldLensRecords,
    question: "为什么移一移光屏，倒着的字母 F 会从模糊变清晰？",
    steps: "先固定发光体和透镜，记录现在的白屏。只拖光屏或移动滑条，找到最清晰处，再记录。",
    columns: ["物距 u", "焦距 f", "镜屏距", "透镜刻度", "屏上结果", "清晰像距 v"],
    caption: "两侧 F 是焦点，2F 表示到镜心的距离为两倍焦距。沿导轨可拖动发光体、透镜和光屏。",
    prompt: "先比较只动光屏的两组。F 在哪一个屏位最清晰？再把发光体从距透镜 30 cm 移到 15 cm，重新找清晰像。比较两次清晰像的像距和大小。",
    hint: "同一个物距下，只有光屏接近实像位置，F 才清晰。同一片透镜下，物体从 2F 外移到 F 与 2F 之间，实像更远、更大，仍倒立。物体放在 F 内时，可撤屏看虚像。",
    defaults: {f: 10, u: 30, screen: 24, lensPosition: 0, objectHeight: 5, screenHeight: 5,
      size: 4, pattern: "F", off: false, phase: "observe", rays: 2},
  },
  15: {
    title: "近视与远视的矫正",
    file: "physics-eye-focus.html",
    question: "给同一只模型眼加哪种镜片，才能把焦点移到视网膜上？",
    steps: "先用近视模型眼，不放镜片并记录。保持模型眼不动，换一种镜片并记录。再用远视模型眼做一对。",
    columns: ["模型眼", "矫正镜片", "焦点位置", "离视网膜"],
    caption: "亮点标出焦点。焦点落在眼后时，虚线表示出射光线的延长线；偏离距离是模型读数。",
    prompt: "每次用同一只模型眼比较。加镜片前，焦点在视网膜哪一侧？哪一种镜片能把焦点移回视网膜？",
    hint: "近视模型的焦点在视网膜前，用凹透镜让光先发散。远视模型的焦点在视网膜后，用凸透镜让光先会聚。两种情况都以焦点移到视网膜为准。",
    defaults: {eye: "near", glasses: "none"},
    fields: [
      {key: "eye", label: "选择模型眼", options: {near: "近视", far: "远视"}},
      {key: "glasses", label: "换矫正镜片", options: {none: "无镜片", concave: "凹透镜", convex: "凸透镜"}},
    ],
    measure: eyeRays, draw: drawEye,
  },
};

function oldLensRecords() {
  const historical = [];
  const lens = recall("lens-observations", []);
  if (Array.isArray(lens) && lens.length) historical.push({
    title: "课堂与独立练习记录",
    columns: ["焦距", "物距", "原记录像距", "原记录结果"],
    rows: lens.filter(Boolean).map(row => ({values: [
      typeof row.f === "number" ? cm(row.f) : null,
      typeof row.u === "number" ? cm(row.u) : null,
      typeof row.v === "number" ? cm(row.v) : "—", row.label,
    ]})),
  });
  return historical;
}

async function mountLens(visual, side, state, updateReadings) {
  const {createLensScene, lensResult, rail, slideApparatus, screenProjection, drawScreenCamera} =
    await import("./lens-scene.js?v=8");
  const scene = createLensScene(move, {bench: true}), controls = node("div", "control-stack");
  visual.prepend(scene.view);
  const distance = slider("移动光屏 · 镜屏距", {min: rail.gap, max: rail.screenLimit, step: .5, unit: " cm"},
    value => move("c", state.lensPosition + value));
  const object = slider("移动发光体 · 物距", {min: rail.gap, max: rail.objectLimit, step: .5, unit: " cm"},
    value => move("a", state.lensPosition - value));
  const strip = node("div", "channel-buttons");
  const remove = button("撤下光屏", () => {state.off = !state.off;draw();});
  strip.append(remove, button("器材复位", () => {Object.assign(state, labs[14].defaults);draw();}));
  controls.append(distance.field, object.field, strip);
  side.querySelector(".live-readings").before(controls);

  const camera = node("div", "screen-camera");
  const canvas = node("canvas"), cameraText = node("p");
  Object.assign(canvas, {width: 174, height: 134});
  canvas.setAttribute("role", "img");
  camera.append(canvas, cameraText);
  side.append(camera);
  let values = [];
  draw();
  return () => values;

  function move(part, position) {
    slideApparatus(state, part, position, {lensLimit: 23});
    draw();
  }

  function draw() {
    const result = lensResult(state.f, state.u);
    const projection = screenProjection(state, result);
    const condition = state.off ? "已撤屏" + (result.kind === "virtual" ? " · " + result.label : "") :
      projection.clear ? "清晰 · " + result.label :
      projection.visible ? "模糊" : "有光斑，接不到清晰像";
    distance.update(state.screen, Math.min(rail.edge - state.lensPosition, rail.screenLimit), state.off);
    object.update(state.u, Math.min(state.lensPosition + rail.edge, rail.objectLimit));
    remove.textContent = state.off ? "放回光屏" : "撤下光屏";
    camera.hidden = state.off;
    if (!state.off) {
      drawScreenCamera(canvas, state, result);
      canvas.setAttribute("aria-label", "白色光屏正面 · " + condition);
      cameraText.textContent = "白屏正面 · " + condition;
    }
    scene.set(state);
    values = [cm(state.u), cm(state.f), state.off ? "已撤屏" : cm(state.screen),
      cm(state.lensPosition), condition, projection.clear && !state.off ? cm(state.screen) : "—"];
    updateReadings(["物距 u", "焦距 f", "镜屏距"], values.slice(0,3));
  }
}

async function mount(parent, id) {
  const lab = labs[id], state = {...lab.defaults};
  const bench = node("section", "optical-bench");
  const visual = node("figure", "optical-view"), side = node("div", "bench-side");
  visual.append(node("figcaption", "", lab.caption));
  side.append(node("p", "", lab.steps));
  bench.append(visual, side);
  parent.append(node("small", "", "实验 " + id + "　·　宏浩的物理实验室"),
    node("h1", "", lab.title), node("p", "", lab.question), bench);
  const updateReadings = readout(side);
  let currentReadings;
  if (id === 14) {
    currentReadings = await mountLens(visual, side, state, updateReadings);
  } else {
    const scene = node("div"), controls = node("div", id === 13 ? "channel-buttons" : "control-stack");
    visual.prepend(scene);
    side.querySelector(".live-readings").before(controls);
    const inputs = lab.fields.map(spec => control(spec, () => state[spec.key], value => {state[spec.key] = value;refresh();}));
    inputs.forEach(({field}) => controls.append(field));
    let model;
    function refresh() {
      model = lab.measure(state);
      inputs.forEach(input => input.update());
      scene.innerHTML = lab.draw(model);
      updateReadings(lab.columns, model.readings);
    }
    refresh();
    currentReadings = () => model.readings;
  }
  journal(parent, id, lab, currentReadings);
  summary(parent, lab);
  const links = id === 14 ? [
    ["独立练习", "physics-exam/?id=14&mode=practice"],
    ["分步投屏", "physics-exam/?id=14&mode=classroom"],
  ] : [];
  nav(parent, id, links);
}

const parent = document.querySelector("#optics-lab");
const id = Number(document.body.dataset.opticsLab);
mount(parent, id);
