export const motifs = [
  { en: "rose", zh: "玫瑰" },
  { en: "bird", zh: "蓝鸟" },
  { en: "star", zh: "星星" },
  { en: "moon", zh: "月亮" },
  { en: "cypress tree", zh: "柏树" },
  { en: "lantern", zh: "灯笼" },
  { en: "fish", zh: "鱼" },
  { en: "tulip", zh: "郁金香" },
  { en: "fountain", zh: "喷泉" }
];

export const chapters = ["一排花砖", "四格庭院", "星庭拼图", "月门辨纹"];
export const patternNames = [
  "初开的玫瑰", "蓝鸟掠过", "月下花带", "晚风铃", "花砖小庭", "对影窗",
  "灯火水榭", "静谧长廊", "夜色花园", "池畔星语", "星图回廊", "星庭百花", "镜湖月门", "六窗花廊", "喷泉夜色", "花庭灯影"
];

const layouts = [
  { rows: 1, cols: 3, rules: [["at", 1], ["side", 0, 1], ["side", 2, 1]], colors: [0, 1, 2] },
  { rows: 1, cols: 3, rules: [["at", 2], ["side", 1, 2]], colors: [6, 3, 5] },
  { rows: 1, cols: 3, rules: [["side", 0, 2], ["between", 1, 0, 2]], colors: [7, 1, 8] },
  { rows: 1, cols: 3, rules: [["at", 0], ["side", 2, 1]], colors: [2, 4, 0] },
  { rows: 2, cols: 2, rules: [["at", 0], ["side", 1, 0], ["level", 2, 0], ["level", 3, 1]], colors: [0, 8, 5, 1] },
  { rows: 2, cols: 2, rules: [["at", 3], ["level", 1, 3], ["side", 2, 3]], colors: [6, 4, 3, 2] },
  { rows: 2, cols: 2, rules: [["at", 1], ["level", 3, 1], ["side", 0, 1]], colors: [5, 7, 0, 6] },
  { rows: 2, cols: 2, rules: [["row", 0], ["side", 1, 0], ["level", 2, 0], ["side", 3, 2]], colors: [3, 8, 1, 4] },
  { rows: 2, cols: 3, fixed: 1, rules: [["side", 0, 1], ["side", 2, 1], ["level", 4, 1], ["side", 3, 4], ["side", 5, 4]], colors: [0, 2, 4, 1, 5, 8] },
  { rows: 2, cols: 3, fixed: 4, rules: [["level", 1, 4], ["between", 1, 0, 2], ["side", 0, 1], ["between", 4, 3, 5], ["side", 3, 4]], colors: [6, 3, 5, 7, 8, 2] },
  { rows: 2, cols: 3, rules: [["at", 5], ["side", 4, 5], ["side", 3, 4], ["level", 2, 5], ["level", 1, 4], ["level", 0, 3]], colors: [1, 5, 2, 0, 8, 3] },
  { rows: 2, cols: 3, fixed: 0, rules: [["level", 3, 0], ["side", 1, 0], ["side", 2, 1], ["between", 4, 3, 5], ["level", 5, 2]], colors: [2, 7, 5, 6, 0, 4] }
];

layouts.push(
  { rows:2,cols:3,fixed:1,colors:[2,3,6,7,0,5],rules:[["side",0,1],["side",2,1],["diag",3,1],["level",4,1],["side",5,4]],spares:2 },
  { rows:2,cols:3,fixed:4,colors:[6,4,1,3,5,0],rules:[["level",1,4],["diag",0,4],["side",2,1],["side",3,4],["side",5,4]],spares:2 },
  { rows:2,cols:3,colors:[0,7,2,6,5,8],rules:[["at",5],["side",4,5],["side",3,4],["diag",1,5],["level",2,5],["between",1,0,2],["side",0,1]],spares:2 },
  { rows:2,cols:3,fixed:2,colors:[4,2,5,8,6,3],rules:[["diag",4,2],["side",3,4],["side",5,4],["between",1,0,2],["side",0,1]],spares:2 }
);
const row = (position, cols) => Math.floor(position / cols);
const col = (position, cols) => position % cols;
const name = (id, lang) => motifs[id][lang];

export function positionLabel(position, rows, cols, language = "zh") {
  const y = row(position, cols);
  const x = col(position, cols);
  if (rows === 1) return (language === "zh" ? ["最左格", "中间格", "最右格"] : ["leftmost", "middle", "rightmost"])[x];
  const vertical = language === "zh" ? ["上", "下"][y] : ["top", "bottom"][y];
  const horizontal = (language === "zh" ? (cols === 2 ? ["左", "右"] : ["左", "中", "右"]) :
    (cols === 2 ? ["left", "right"] : ["left", "middle", "right"]))[x];
  return language === "zh" ? vertical + horizontal + "格" : vertical + "-" + horizontal;
}

function clue(type, positions, solution, rows, cols) {
  const [a, b, c] = positions;
  const tile = solution[a];
  const anchor = solution[b];
  const third = solution[c];
  const head = "The " + name(tile, "en") + " is ";
  const subject = name(tile, "zh");
  const where = board => board.indexOf(tile);
  if (type === "at") return {
    en: head + `in the ${positionLabel(a, rows, cols, "en")} space.`,
    zh: `${subject}在${positionLabel(a, rows, cols)}。`,
    test: board => where(board) === a
  };
  if (type === "row") {
    const y = row(a, cols);
    return {
      en: head + `in the ${y ? "bottom" : "top"} row.`,
      zh: `${subject}在${y ? "下" : "上"}排。`,
      test: board => where(board) >= 0 && row(where(board), cols) === y
    };
  }
  if (type === "between") return {
    en: head + `between the ${name(anchor, "en")} and the ${name(third, "en")}.`,
    zh: `${subject}在${name(anchor, "zh")}和${name(third, "zh")}中间，三块花砖在同一排。`,
    test: board => {
      const x = where(board), y = board.indexOf(anchor), z = board.indexOf(third);
      return x >= 0 && y >= 0 && z >= 0 && row(x, cols) === row(y, cols) && row(x, cols) === row(z, cols) &&
        col(x, cols) > Math.min(col(y, cols), col(z, cols)) && col(x, cols) < Math.max(col(y, cols), col(z, cols));
    }
  };
  if (type === "diag") {
    const dx=col(a,cols)-col(b,cols), dy=row(a,cols)-row(b,cols);
    return {
      en:head + `diagonally ${dy<0?"above":"below"} and to the ${dx<0?"left":"right"} of the ${name(anchor,"en")}.`,
      zh:`${subject}在${name(anchor,"zh")}的斜${dx<0?"左":"右"}${dy<0?"上":"下"}方。`,
      test: board => {
        const x=where(board), y=board.indexOf(anchor);
        return x>=0&&y>=0&&row(x,cols)-row(y,cols)===dy&&col(x,cols)-col(y,cols)===dx;
      }
    };
  }
  if (type === "side") {
    const difference = col(a, cols) - col(b, cols);
    const near = Math.abs(difference) === 1;
    const direction = difference < 0 ? ["left", "左边"] : ["right", "右边"];
    return {
      en: head + `${near ? "directly " : ""}to the ${direction[0]} of the ${name(anchor, "en")}.`,
      zh: `${subject}在${name(anchor, "zh")}${near ? "紧挨着的" : "的"}${direction[1]}，两块花砖在同一排。`,
      test: board => {
        const x = where(board), y = board.indexOf(anchor);
        const gap = col(x, cols) - col(y, cols);
        return x >= 0 && y >= 0 && row(x, cols) === row(y, cols) &&
          (near ? gap === difference : Math.sign(gap) === Math.sign(difference));
      }
    };
  }
  const upper = row(a, cols) < row(b, cols);
  return {
    en: head + `directly ${upper ? "above" : "below"} the ${name(anchor, "en")}.`,
    zh: `${subject}在${name(anchor, "zh")}的正${upper ? "上" : "下"}方。`,
    test: board => {
      const x = where(board), y = board.indexOf(anchor);
      return x >= 0 && y >= 0 && col(x, cols) === col(y, cols) && (upper ? x < y : x > y);
    }
  };
}

function mix(values, seed) {
  const ordered = [...values];
  for (let index = ordered.length - 1; index > 0; index--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const slot = seed % (index + 1);
    [ordered[index], ordered[slot]] = [ordered[slot], ordered[index]];
  }
  return ordered;
}

export function puzzle(id, variant = 0) {
  const { rows, cols, rules, colors, fixed, spares = 0 } = layouts[id];
  const flip = index => {
    if (!variant) return index;
    const y = row(index, cols), x = col(index, cols);
    if (rows === 1 || variant % 3 === 1) return y * cols + cols - 1 - x;
    if (variant % 3 === 2) return (rows - 1 - y) * cols + x;
    return rows * cols - 1 - index;
  };
  const solution = Array(colors.length);
  const offset = variant ? 1 + ((variant - 1) % (motifs.length - 1)) : 0;
  colors.forEach((color, index) => { solution[flip(index)] = (color + offset) % motifs.length; });
  const locked = Number.isInteger(fixed) ? flip(fixed) : null;
  const extra=motifs.map((_,index)=>index).filter(index=>!solution.includes(index)).slice(0,spares);
  const tray = mix([...solution.filter((_,index)=>index!==locked),...extra],197+id*29+variant*3457);
  return {
    id, rows, cols, locked, solution, tray,
    board: solution.map((color, index) => index === locked ? color : null),
    clues: rules.map(([kind, ...positions]) => clue(kind, positions.map(flip), solution, rows, cols))
  };
}

export function placeTile(board, tile, target) {
  const next = [...board];
  const origin = board.indexOf(tile);
  if (origin !== -1) next[origin] = board[target];
  next[target] = tile;
  return next;
}
