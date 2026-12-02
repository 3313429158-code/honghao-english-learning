const seriesColors = ["#36785b", "#bb752d", "#52739a"];

function visualTable(visual) {
  const table = make("table", "sem-table" + (visual.kind === "grid" ? " sem-grid" : ""));
  const head = table.createTHead().insertRow();
  for (const label of visual.headers ?? visual.columns) {
    const cell = make("th", "", label);
    cell.scope = "col";
    head.append(cell);
  }
  const body = table.createTBody();
  for (const labels of visual.rows) {
    const row = body.insertRow();
    for (const [index, item] of labels.entries()) {
      if (index === 0 && visual.kind === "table") {
        const heading = make("th", "", item);
        heading.scope = "row";
        row.append(heading);
      } else {
        const cell = row.insertCell();
        cell.textContent = item;
        if (visual.kind === "grid") cell.dataset.empty = String(item === "·" || item === "0");
      }
    }
  }
  return table;
}

function visualTrend(visual) {
  const wrapper = make("div", "sem-trend");
  const scale = Math.ceil(Math.max(...visual.values) / 5) * 5;
  const points = visual.values.map((value, index) => [0.1 + 0.8 * index / (visual.values.length - 1), 0.89 - 0.62 * value / scale]);
  wrapper.setAttribute("role", "img");
  wrapper.setAttribute("aria-label", visual.labels.map((label, index) => label + " " + visual.values[index] + " " + visual.unit).join("，"));
  const unit = make("span", "sem-unit", visual.unit);
  unit.setAttribute("aria-hidden", "true");
  wrapper.append(unit);
  for (const [index, [x, y]] of points.entries()) {
    const point = make("span", "sem-point");
    point.setAttribute("aria-hidden", "true");
    point.style.left = x * 100 + "%";
    point.style.top = y * 100 + "%";
    point.append(make("strong", "", String(visual.values[index])));
    wrapper.append(point);
    const tick = make("span", "sem-tick", visual.labels[index]);
    tick.setAttribute("aria-hidden", "true");
    tick.style.left = x * 100 + "%";
    wrapper.append(tick);
    const next = points[index + 1];
    if (!next) continue;
    const [dx, dy] = [next[0] - x, (next[1] - y) / 3];
    const line = make("span", "sem-line");
    line.setAttribute("aria-hidden", "true");
    line.style.left = x * 100 + "%";
    line.style.top = y * 100 + "%";
    line.style.width = Math.hypot(dx, dy) * 100 + "%";
    line.style.transform = "rotate(" + Math.atan2(dy, dx) + "rad)";
    wrapper.append(line);
  }
  return wrapper;
}

function visualPie(visual) {
  const wrap = make("div", "sem-pie-wrap");
  const circle = make("div", "sem-pie");
  circle.setAttribute("aria-hidden", "true");
  const key = make("ul", "sem-pie-key");
  let offset = 0;
  const bands = visual.sectors.map(([label, percent, showPercent], index) => {
    const color = seriesColors[index];
    const band = color + " " + offset + "% " + (offset + percent) + "%";
    offset += percent;
    const entry = make("li", "", label + (showPercent === false ? " · 其余" : " " + percent + "%"));
    entry.style.setProperty("--sem-key-color", color);
    key.append(entry);
    return band;
  });
  circle.style.backgroundImage = "conic-gradient(" + bands.join(", ") + ")";
  wrap.append(circle, key);
  return wrap;
}

function visualShape(visual) {
  const wrap = make("div", "sem-shape-wrap");
  const picture = make("div", "sem-shape " + visual.shape);
  picture.setAttribute("aria-hidden", "true");
  const labels = make("ul", "sem-shape-key");
  for (const label of visual.labels) labels.append(make("li", "", label));
  wrap.append(picture, labels);
  return wrap;
}

function renderSemesterVisual(visual) {
  const figure = element("visual");
  figure.hidden = !visual;
  figure.replaceChildren();
  if (!visual) return;
  const painters = { table: visualTable, grid: visualTable, trend: visualTrend, pie: visualPie, shape: visualShape };
  figure.append(make("figcaption", "", visual.title), painters[visual.kind](visual));
}
