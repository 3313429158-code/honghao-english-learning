// Each row pairs a sentence with the three folds needed to form its question tag.
// true means the last part of the question needs a contracted negative auxiliary.
const main = [
  ["Hana is ready", "is", true, "she", "Hana 在这里用 she 指代。"],
  ["The twins aren't late", "are", false, "they", "the twins 指两个人，尾巴用 they。"],
  ["This map is useful", "is", true, "it", "this map 指一件东西，尾巴用 it。"],
  ["You were at the park", "were", true, "you", "were 说明是过去，you 不变。"],
  ["The door wasn't open", "was", false, "it", "wasn't 要还原成肯定的 was。"],
  ["We are in the right room", "are", true, "we", "前半句和尾巴的主语都是 we。"],
  ["Nina plays the violin", "does", true, "she", "plays 是一般现在时第三人称单数，尾巴借 does。"],
  ["You don't eat meat", "do", false, "you", "don't 给出了时态和助动词，去掉 not。"],
  ["These ducks swim well", "do", true, "they", "ducks 是复数，swim 是一般现在时，尾巴借 do。"],
  ["Sam helped you yesterday", "did", true, "he", "helped 和 yesterday 都指向过去，尾巴用 did。"],
  ["The bus didn't stop here", "did", false, "it", "didn't 已经说明是过去，尾巴选肯定式。"],
  ["Ben doesn't ride to school", "does", false, "he", "doesn't 的肯定形式是 does。"],
  ["Mila can swim across the pool", "can", true, "she", "前半句有情态动词 can，尾巴沿用它。"],
  ["The lift can't carry ten people", "can", false, "it", "can't 是否定，尾巴用 can。"],
  ["Omar will call after lunch", "will", true, "he", "will 的否定缩写是 won't。"],
  ["We won't miss the train", "will", false, "we", "won't 是 will not，肯定形式是 will。"],
  ["They should bring a flashlight", "should", true, "they", "should 表示建议，尾巴保留 should。"],
  ["The puppy couldn't reach the shelf", "could", false, "it", "couldn't 是否定，尾巴用 could。"],
  ["Lily has finished her homework", "has", true, "she", "has finished 是现在完成时，尾巴沿用 has。"],
  ["The boys haven't eaten yet", "have", false, "they", "haven't eaten 是否定，尾巴用 have。"],
  ["The rain has stopped", "has", true, "it", "the rain 在这里用 it 指代，has stopped 保留 has。"],
  ["We had already packed the bags", "had", true, "we", "had packed 是过去完成时，用 had 接尾巴。"],
  ["Theo never takes the bus", "does", false, "he", "never 已经否定了前半句，takes 对应 does。"],
  ["The lights hadn't come on", "had", false, "they", "hadn't come on 是否定，尾巴用 had。"]
];

const review = [
  ["Lena is in the library", "is", true, "she", "Lena 在这里用 she 指代。"],
  ["The players aren't tired", "are", false, "they", "the players 指多人，尾巴用 they。"],
  ["That puppy is hungry", "is", true, "it", "在未说明性别的题目中，that puppy 用 it。"],
  ["You were on the early train", "were", true, "you", "主语是 you，前半句的动词是 were。"],
  ["The window wasn't clean", "was", false, "it", "否定的 wasn't 接肯定的 was。"],
  ["We are on the same team", "are", true, "we", "we 和 are 一起出现，前半句是肯定。"],
  ["Eva walks to school", "does", true, "she", "walks 是一般现在时第三人称单数。"],
  ["You don't need a new bag", "do", false, "you", "前半句用了 don't，尾巴只保留 do。"],
  ["The children read stories every day", "do", true, "they", "every day 表示现在的习惯，children 是复数。"],
  ["Alex cleaned his desk this morning", "did", true, "he", "cleaned 指已经做过的事，尾巴借 did。"],
  ["The clock didn't ring this morning", "did", false, "it", "didn't 是一般过去时否定，尾巴用 did。"],
  ["Jack doesn't eat eggs", "does", false, "he", "doesn't 的肯定形式是 does。"],
  ["Zoe can paint with both hands", "can", true, "she", "前半句用 can 肯定，尾巴用 can 的否定式。"],
  ["The robot can't climb stairs", "can", false, "it", "can't 接其肯定形式 can。"],
  ["Noah will bring his kite tomorrow", "will", true, "he", "will 的否定缩写是 won't。"],
  ["We won't be late again", "will", false, "we", "won't 是 will not，尾巴须用肯定形式。"],
  ["The visitors should wait outside", "should", true, "they", "抓住情态动词 should，主语用 they。"],
  ["The kitten couldn't open the box", "could", false, "it", "前半句用 couldn't，尾巴用 could。"],
  ["Emma has found her glasses", "has", true, "she", "has found 是现在完成时，尾巴保留 has。"],
  ["The girls haven't begun the race", "have", false, "they", "haven't begun 是现在完成时否定，尾巴用 have。"],
  ["The game has started", "has", true, "it", "the game 是单数，has started 对应 has。"],
  ["We had already closed the gate", "had", true, "we", "had closed 是过去完成时。"],
  ["Rui never leaves his shoes here", "does", false, "he", "never 让前半句带否定，尾巴用肯定。"],
  ["The guests hadn't arrived", "had", false, "they", "hadn't arrived 是否定，尾巴用 had。"]
];

export { main, review };
