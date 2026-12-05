import {node, save, recall} from "./ui.js";

export function button(label, handler, className = "") {
  const element = node("button", className, label);
  element.type = "button";
  element.addEventListener("click", handler);
  return element;
}

export function slider(label, {min, max, step, unit}, emit) {
  const field = node("label", "control-field");
  const caption = node("span", "", label);
  const output = node("output"), input = node("input");
  Object.assign(input, {type: "range", min, max, step});
  input.setAttribute("aria-label", label);
  input.addEventListener("input", () => emit(input.valueAsNumber));
  field.append(caption, output, input);
  return {field, input, update(value, limit = max, disabled = false) {
    input.max = limit;
    input.value = value;
    input.disabled = disabled;
    output.value = input.value + unit;
  }};
}

export function control(spec, read, write) {
  const {label, options, on, off} = spec;
  if (options) {
    const field = node("label", "control-field", label), input = node("select");
    input.setAttribute("aria-label", label);
    for (const [value, caption] of Object.entries(options)) input.append(new Option(caption, value));
    input.addEventListener("change", () => write(input.value));
    field.append(input);
    return {field, update() {input.value = read();}};
  }
  if ("min" in spec) {
    const range = slider(label, spec, write);
    return {field: range.field, update() {range.update(read());}};
  }
  const field = button(label, () => write(!read()));
  field.setAttribute("aria-label", label);
  return {field, update() {
    const value = read();
    field.setAttribute("aria-pressed", String(value));
    field.textContent = value ? on || label : off || label;
  }};
}

function tableData(columns, rows, onNote) {
  const table = node("table"), head = table.createTHead().insertRow(), body = table.createTBody();
  ["组次", ...columns, "我的观察"].forEach(label => {
    const header = node("th", "", label);
    header.scope = "col";
    head.append(header);
  });
  rows.forEach((row, i) => {
    const cells = body.insertRow();
    const number = cells.insertCell();
    number.textContent = "第 " + (i + 1) + " 组";
    row.values.forEach((value, j) => {
      const cell = cells.insertCell();
      cell.dataset.label = columns[j];
      cell.textContent = value ?? "旧记录未注明";
    });
    const observation = cells.insertCell();
    observation.dataset.label = "我的观察";
    if (!onNote) {
      observation.textContent = row.note || "—";
      return;
    }
    const input = node("textarea");
    input.rows = 2;
    input.placeholder = "我看到……";
    input.setAttribute("aria-label", "第 " + (i + 1) + " 组观察");
    input.value = row.note || "";
    input.addEventListener("input", () => onNote(row, input.value));
    observation.append(input);
  });
  return table;
}

function olderRecords(lab) {
  let oldRows;
  try { oldRows = JSON.parse(localStorage.getItem("hh-observations-1-" + lab.file)); } catch {}
  const old = Array.isArray(oldRows) ? oldRows.filter(r => Array.isArray(r?.head) && Array.isArray(r?.values)) : [];
  const historical = [];
  if (old.length) {
    const columns = [...new Set(old.flatMap(row => row.head))];
    const rows = old.map(row => ({note: row.note, values: columns.map(column => row.values[row.head.indexOf(column)])}));
    historical.push({title: "原网页记录", columns, rows});
  }
  historical.push(...(lab.legacyRecords?.() || []));
  return historical;
}

export function journal(parent, id, lab, currentReadings, { namespace = "optics-bench", onChange } = {}) {
  const key = namespace + "/" + id;
  const previous = recall(key, []);
  let rows = Array.isArray(previous) ? previous : [];
  const box = node("section", "bench-journal"), heading = node("header", "journal-head");
  const status = node("p", "book-status", "记录后，表格会自动填写条件和结果。只需写下你看到的现象。");
  status.setAttribute("role", "status");
  const table = node("div", "book-scroll");
  heading.append(node("h2", "", "实验数据记录"), button("记录当前实验", capture, "capture"));
  box.append(heading, status, table);
  parent.append(box);
  render();
  onChange?.(rows);

  function refreshRows() {
    const saved = recall(key, []);
    if (Array.isArray(saved)) {
      const combined = new Map(rows.map(row => [row.id, row]));
      saved.forEach(row => combined.set(row.id, row));
      rows = [...combined.values()];
    }
  }
  function write() {
    save(key, rows);
    const saved = recall(key, null);
    return JSON.stringify(saved) === JSON.stringify(rows);
  }
  function capture() {
    const values = currentReadings();
    if (typeof values === "string") {
      status.textContent = values;
      return;
    }
    refreshRows();
    rows.push({id: crypto.randomUUID(), values: [...values], note: ""});
    render();
    onChange?.(rows);
    status.textContent = "已记录第 " + rows.length + " 组。请在本组写下你的观察。";
    if (!write()) status.textContent += " 浏览器暂时无法保存。";
  }
  function render() {
    table.replaceChildren(rows.length ? tableData(lab.columns, rows, (row, draft) => {
      refreshRows();
      rows.find(candidate => candidate.id === row.id).note = draft;
      if (!write()) status.textContent = "当前浏览器无法保存，观察仍显示在本页。";
    }) : node("p", "empty-record", "暂无记录"));
  }
}

export function summary(parent, lab) {
  const box = node("section", "bench-summary"), label = node("label", "", "我的实验总结");
  const draft = node("textarea");
  draft.id = "bench-summary";
  draft.rows = 3;
  draft.placeholder = "我比较了第　组和第　组。只改变了……，我看到……，所以……";
  label.htmlFor = draft.id;
  const key = lab.noteKey || "physics-note-" + lab.title;
  const flag = node("p", "book-status");flag.setAttribute("role", "status");
  try { draft.value = localStorage.getItem(key) || ""; }
  catch { flag.textContent = "浏览器暂时无法读取旧总结。"; }
  draft.addEventListener("input", () => {
    try {localStorage.setItem(key, draft.value);flag.textContent = "";}
    catch {flag.textContent = "当前浏览器无法保存，总结仍显示在本页。";}
  });
  box.append(label, node("p", "", lab.prompt), draft, flag);
  parent.append(box);
  const details = node("details", "bench-detail");
  details.append(node("summary", "", "写好后对照"), node("p", "", lab.hint));
  parent.append(details);

  const archived = olderRecords(lab);
  if (!archived.length) return;
  const history = node("details", "bench-detail");
  history.append(node("summary", "", "查看之前的实验记录"));
  archived.forEach(({title, columns, rows}) => {
    const scroll = node("div", "book-scroll");
    scroll.append(node("h3", "", title), tableData(columns, rows));
    history.append(scroll);
  });
  parent.append(history);
}

const demo = id => "physics-exam/?id=" + id + "&mode=demo";
export function nav(parent, id, extraLinks = []) {
  const bar = node("nav", "bench-links");
  bar.setAttribute("aria-label", "实验导航");
  const links = [["上一项", demo(id - 1)], ["实验目录", "physics-catalog.html"], ["下一项", demo(id + 1)]];
  links.push(...extraLinks);
  for (const [text, href] of links) {
    const link = node("a", "", text);
    link.href = href;
    link.target = "_top";
    bar.append(link);
  }
  parent.append(bar);
}

export function readout(parent) {
  const board = node("dl", "live-readings");
  board.setAttribute("aria-label", "当前读数");
  parent.append(board);
  return (labels, values) => {
    board.replaceChildren(...labels.map((label, i) => {
      const group = node("div");
      group.append(node("dt", "", label), node("dd", "", values[i]));
      return group;
    }));
  };
}

