'use strict';

const physicsSubscripts = {
  U: '电源 总 滑 定 灯 额 甲 乙 丙',
  I: '最大 总 滑 定 灯 额 阻 新 甲 乙 丙',
  R: '总大 总小 总初 总后 滑最大 滑新 灯初 灯新 热敏 总 滑 定 灯 热 新',
  P: '总最大 最大 总 滑 定 灯 热 浮 入 实 甲 乙',
  E: '重 动',
  Q: '有用 燃料 吸 放 水 油 总 滑 新',
  W: '有用 总 额 电 入 出 储 重 乙',
  F: '浮水 浮盐 浮 拉 动 阻 摩 甲 乙 丙',
  G: '总 物 砣 排 计 水 甲 乙',
  L: '最大 动 阻 拉',
  V: '排甲 排乙 排 总 物 液 水 浸 金 乙',
  S: '甲 乙',
  c: '金属 水 油 甲 乙',
  h: '液 水 浸 A B C D',
  l: '动 阻 物 砣',
  m: '金属 酒精 水 果 空 液 总 排 甲 乙',
  p: '甲 乙',
  s: 'BC',
  t: '金属 海水 水 沙 总 乙 B C',
  'ρ': '盐水 液 水 海 球 物 甲 乙',
};
const compactSubscripts = Object.entries(physicsSubscripts).map(([symbol, labels]) =>
  `${symbol}(?:${labels.split(' ').join('|')})`,
).join('|');
const physicsNotation = new RegExp(`([A-Za-zΑ-Ωα-ω]_(?:[A-Z]+[0-9]*|[0-9]+))|(${compactSubscripts})|/|÷`, 'g');
const quotientNumerator = new RegExp(`(${compactSubscripts}|[A-Za-zΑ-Ωα-ω0-9_.°℃·²³₀-₉]+|[)）])$`);
const quotientDenominator = new RegExp(`^(${compactSubscripts}|[A-Za-zΑ-Ωα-ω0-9_.°℃·²³₀-₉]+|[(（])`);

const physicsUnitRatios = new Set((
  'm/s m/s² m/min m/h cm/s km/h km/min km/s kg/m³ g/cm³ kg/L kg/s mL/s ' +
  'N/kg N/m N/cm N/m² N/cm² J/kg J/m³ J/s J/℃ J/L J/g ' +
  'Wh/kg W·h/kg kW/kg W/m² kW·h/min V/A A/V V²/A W/V V/W Ω/cm Ω/m Ω/L r/min r/s ' +
  't/s s/m s/cm U/V I/A R/Ω G/N E/J'
).split(' '));

function isPhysicsDivision(text, index) {
  const left = text.slice(0, index).trimEnd();
  const right = text.slice(index + 1).trimStart();
  const numerator = left.match(quotientNumerator)?.[0];
  const denominator = right.match(quotientDenominator)?.[0];
  if (!numerator || !denominator) return false;
  const unit = numerator.replace(/^\d+(?:\.\d+)?/, '');
  if (physicsUnitRatios.has(`${unit}/${denominator}`)) return false;
  if (unit === 'J' && /^[(（]\s*(?:kg·℃|m²·s)/.test(right)) return false;
  if (unit === 'imp' && /^[(（]\s*kW·?h/.test(right)) return false;
  if (unit === 'kJ' && /^100\s*g\b/.test(right)) return false;
  return true;
}

function markedPhysicsText(text, index, ranges) {
  let result = '';
  let cursor = 0;
  for (const [from, to] of ranges) {
    const start = Math.max(cursor, from - index);
    const end = Math.min(text.length, to - index);
    if (end <= start) continue;
    result += safe(text.slice(cursor, start)) + `<mark>${safe(text.slice(start, end))}</mark>`;
    cursor = end;
  }
  return result + safe(text.slice(cursor));
}

function formatPhysicsText(value, ranges = []) {
  const text = String(value);
  let result = '';
  let cursor = 0;
  const format = (part, start) => markedPhysicsText(part, start, ranges);
  for (const match of text.matchAll(physicsNotation)) {
    const [token, explicit, compact] = match;
    const start = match.index;
    result += format(text.slice(cursor, start), cursor);
    if (explicit || compact) {
      const labelStart = explicit ? 2 : 1;
      // Keep the source character in the DOM so saved highlight offsets still line up.
      const separator = explicit ? '<span hidden aria-hidden="true">_</span>' : '';
      result += `<span class="physics-symbol">${format(token[0], start)}${separator}<sub>${format(token.slice(labelStart), start + labelStart)}</sub></span>`;
    } else if (token === '÷' || isPhysicsDivision(text, start)) {
      result += `<span class="physics-division">${format('÷', start)}</span>`;
    } else {
      result += format(token, start);
    }
    cursor = start + token.length;
  }
  return result + format(text.slice(cursor), cursor);
}
