export const fruits = [
  { en: "apple", plural: "apples", zh: "苹果", article: "an" },
  { en: "pear", plural: "pears", zh: "梨", article: "a" },
  { en: "persimmon", plural: "persimmons", zh: "柿子", article: "a" },
  { en: "plum", plural: "plums", zh: "李子", article: "a" }
];
export const chapters = ["按数装篮", "双篮分装", "顾客改单", "双篮调货"];
export const basketNames = ["水果篮", "野餐篮", "茶点篮"];
const numbers = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight"];
const orders = [
  [[1, 2, 0, 0]], [[0, 0, 1, 3]], [[2, 1, 1, 0]], [[0, 1, 2, 1]],
  [[1, 2, 0, 0], [0, 0, 0, 2]], [[0, 0, 2, 1], [2, 0, 0, 0]],
  [[0, 1, 0, 2], [1, 0, 1, 0]], [[2, 0, 0, 1], [0, 1, 2, 0]],
  [[0, 1, 0, 2]], [[2, 1, 0, 0]], [[1, 0, 2, 0]], [[0, 3, 0, 2]]
];
orders.push(
  [[2,1,0,0],[0,0,1,1]], [[0,2,0,1],[1,0,2,0]],
  [[1,0,2,0],[0,2,0,1]], [[2,0,0,1],[0,1,1,0]]
);
const moves = [
  [[0,1,0,1]], [[1,0,2,1],[0,1,1,1]],
  [[0,1,2,2],[1,0,1,1]], [[1,0,1,1],[0,1,0,1]]
];
export const capacity = 8;
export const zero = () => Array(fruits.length).fill(0);
export const total = basket => basket.reduce((sum, count) => sum + count, 0);

function name(index, count) {
  return count === 1 ? fruits[index].en : fruits[index].plural;
}
function phrase(index, count, article = false) {
  return `${count === 1 && article ? fruits[index].article : numbers[count]} ${name(index, count)}`;
}
function enList(basket) {
  const parts = basket.flatMap((n, j) => n ? [phrase(j, n, true)] : []);
  if (parts.length < 2) return parts[0] || "nothing";
  return parts.length === 2 ? parts.join(" and ") : `${parts.slice(0, -1).join(", ")}, and ${parts.at(-1)}`;
}
export function zhList(basket) {
  return basket.flatMap((n, j) => n ? [`${n} 个${fruits[j].zh}`] : []).join("、") || "空篮";
}
export function compare(actual, expected) {
  const basket = expected.findIndex((list, i) => list.some((n, j) => actual[i][j] !== n));
  if (basket === -1) return null;
  const missing = expected[basket].findIndex((n, j) => actual[basket][j] < n);
  const extra = expected[basket].findIndex((n, j) => actual[basket][j] > n);
  return { basket, missing, extra };
}

function change(id, rotate, start) {
  const final = [...start];
  const move = (i, delta) => { final[i] += delta; };
  const fruit = i => (i + rotate) % fruits.length;
  let en, zh, words;
  if (id === 8) {
    const take = fruit(3), add = fruit(1);
    move(take, -1);
    move(add, 1);
    en = `Please take out one ${name(take, 1)} and add one more ${name(add, 1)}.`;
    zh = `请取出 1 个${fruits[take].zh}，再加 1 个${fruits[add].zh}。`;
    words = [["take out", "取出"], ["one more", "再加一个"]];
  } else if (id === 9) {
    const take = fruit(1), add = fruit(2);
    move(take, -1);
    move(add, 1);
    en = `I'd like ${phrase(add, 1, true)} instead of the ${name(take, 1)}, please.`;
    zh = `请把篮里的那 1 个${fruits[take].zh}换成 1 个${fruits[add].zh}。`;
    words = [["instead of", "用前者代替后者"]];
  } else if (id === 10) {
    const keep = fruit(0), add = fruit(2);
    move(add, 1);
    en = `Keep the ${name(keep, 1)}, please. Make it ${phrase(add, final[add])}.`;
    zh = `请保留那个${fruits[keep].zh}，把${fruits[add].zh}的数量改成 ${final[add]} 个。`;
    words = [["keep", "保留"], ["make it", "把数量改成"]];
  } else {
    const take = fruit(1), add = fruit(3);
    move(take, -1);
    move(add, 1);
    en = `One fewer ${name(take, 1)} and one more ${name(add, 1)}, please.`;
    zh = `请把${fruits[take].zh}减少 1 个，把${fruits[add].zh}增加 1 个。`;
    words = [["one fewer", "少一个"], ["one more", "多一个"]];
  }
  return { want: [final], en, zh, words };
}

function transferOrder(id,shift,start) {
  const want=start.map(basket=>[...basket]);
  const basketEn=["picnic basket","tea basket"], basketZh=["野餐篮","茶点篮"];
  const steps=moves[id-12].map(([from,to,key,count])=>{
    const fruit=(key+shift)%fruits.length;
    want[from][fruit]-=count; want[to][fruit]+=count;
    return [`Move ${phrase(fruit,count)} from the ${basketEn[from]} to the ${basketEn[to]}.`,
      `从${basketZh[from]}挪 ${count} 个${fruits[fruit].zh}到${basketZh[to]}。`];
  });
  return {want,en:steps.map(row=>row[0]).join(" "),zh:steps.map(row=>row[1]).join(" "),
    words:[["from ... to ...","从一个篮子挪到另一个篮子"]]};
}
export function order(id, variant = 0) {
  const shift = variant ? 1 + (variant - 1) % 3 : 0;
  const swap = Boolean(variant && id >= 4 && id < 8 && variant % 2);
  const original = orders[id];
  const want = original.map(list => zero().map((_, i) => list[(i - shift + fruits.length) % fruits.length]));
  if (swap) {
    want.reverse();
    if (!compare(want, original)) want.reverse();
  }
  let en, zh;
  const basketIds = want.length === 1 ? [0] : [1, 2];
  if (want.length === 1) {
    en = variant ? `Could I have ${enList(want[0])}, please?` : `I'd like ${enList(want[0])}, please.`;
    zh = `我想要${zhList(want[0])}。`;
  } else {
    en = `Put ${enList(want[0])} in the picnic basket. Put ${enList(want[1])} in the tea basket.`;
    zh = `野餐篮装${zhList(want[0])}。茶点篮装${zhList(want[1])}。`;
  }
  const first = { want, en, zh, words: want.length === 2 ?
    [["picnic basket", "野餐篮"], ["tea basket", "茶点篮"]] : [] };
  return { first, next: id>=12 ? transferOrder(id,shift,want) : id>=8 ? change(id,shift,want[0]) : null, basketIds };
}
