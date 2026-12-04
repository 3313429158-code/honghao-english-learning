import {qualities} from "./orders.js";

const counts = {a:1, an:1, one:1, two:2, three:3};
const fail = message => ({error:message});

export function interpret(value, order) {
  const command = value.normalize("NFKC").toLowerCase().trim()
    .replace(/[.!?。！？]+$/, "").trim().replace(/\s+/g, " ");
  const phrase = command.replace(/^pack\s+/, "");

  if (phrase === "it" || phrase === "them") {
    const count = order.bins[0].count;
    if (phrase === "it" && count > 1) {
      return fail("it 指已有的一件。原件盘里有 " + count + " 件，要指这一组用 them。");
    }
    if (phrase === "them" && count === 1) {
      return fail("them 指已有的多件。原件盘里只有一件，指它用 it。");
    }
    return {slot:0,count,command:"Pack " + phrase + "."};
  }

  const match = /^(?:(the|a|an|one|two|three) )?([a-z]+) (one|ones)$/.exec(phrase);
  if (!match) {
    return fail("装原件可以写 it 或 them。装同类备件时，写出架上的特征，再加 one 或 ones。");
  }
  const [, determiner, quality, noun] = match;
  const slot = order.bins.findIndex((bin,index) => index > 0 && bin.quality === quality);
  if (slot < 1) return fail("备件架没有标着「" + quality + "」的这组。看架上的英文牌，再核对工单。");

  if (!determiner && noun === "one") {
    return fail("单数备件补上限定词。指定唯一的一件用 the，任选一件用 a 或 an。");
  }
  if (["a","an"].includes(determiner) && determiner !== (/^[aeiou]/.test(quality) ? "an" : "a")) {
    return fail("这里要写 " + (/^[aeiou]/.test(quality) ? "an " : "a ") + quality + " one。注意形容词开头是元音还是辅音。");
  }

  const available = order.bins[slot].count;
  const count = counts[determiner] ?? available;
  if (noun === "one" && count > 1) {
    return fail(available > 1 && determiner === "the"
      ? "这组不止一件。要取整组用 the " + quality + " ones。任选一件可以写 " + (/^[aeiou]/.test(quality) ? "an " : "a ") + quality + " one。"
      : "取多件要用 ones。再核对前面的数量。");
  }
  if (noun === "ones" && count === 1) {
    return fail("取一件要用 one。ones 用来指多件同类备件。");
  }
  if (count > available) {
    return fail("「" + qualities[quality] + "」备件架只有 " + available + " 件，凑不够这条指令的 " + count + " 件。");
  }
  return {slot,count,command:"Pack " + phrase + "."};
}

export function locationName(slot, order) {
  return slot === 0 ? "原件" : qualities[order.bins[slot].quality] + "备件";
}

export function checkPack(pack, order) {
  if (pack.slot === order.target.slot && pack.count === order.target.count) return "";
  if (pack.slot !== order.target.slot) {
    const difference = order.target.slot === 0 ? "工单要归还同一件或同一组，想想 it 和 them。"
      : pack.slot === 0 ? "工单要从备件架换同类件，想想 one 和 ones。" : "再核对工单里的颜色、形状或尺寸。";
    return "这次装入了" + locationName(pack.slot,order) + "，工单要" + locationName(order.target.slot,order) + "。" + difference;
  }
  return "位置选对了，但装了 " + pack.count + " 件，工单需要 " + order.target.count + " 件。用数量和 one 或 ones 指定取几件。";
}
