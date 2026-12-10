'use strict';

// Headwords, Chinese glosses and audio segments match the classroom word-post units.
const vocabularyHeadwords = [
  ["u1-lex-meet-the-neighbours","meet the neighbours","认识邻居",[0.1,1.2461],["meet the neighbors"]],
  ["u1-lex-make-new-friends","make new friends","交新朋友",[1.4761,1.2111]],
  ["u1-lex-go-ice-skating","go ice skating","去滑冰",[2.8171,1.5425]],
  ["u1-lex-throw-snowballs","throw snowballs","扔雪球",[4.4896,1.3135]],
  ["u1-lex-ago","ago","以前",[5.9331,0.7506]],
  ["u1-lex-postcard","postcard","明信片",[6.8137,1.046]],
  ["u1-lex-lonely","lonely","孤独的",[7.9897,0.8093]],
  ["u1-lex-miss","miss","想念",[8.9291,0.6357]],
  ["u1-lex-ps","PS","附言",[9.6948,0.6707],["P S"]],
  ["u1-lex-homeless","homeless","无家可归的",[10.4955,0.7277]],
  ["u1-lex-ski","ski","滑雪",[11.3532,0.7921]],
  ["u1-lex-raise-money","raise money","筹款",[12.2754,1.0021]],
  ["u1-lex-i-m-so-excited","I'm so excited!","我太激动了！",[13.4075,1.3031],["I am so excited"]],
  ["u2-lex-ink-painting","ink painting","水墨画",[0.1,1.2394]],
  ["u2-lex-oil-painting","oil painting","油画",[1.4694,1.2496]],
  ["u2-lex-artist","artist","艺术家",[2.849,0.7332]],
  ["u2-lex-paintbrush","paintbrush","画笔",[3.7122,1.0296]],
  ["u2-lex-powerful","powerful","有力量的；有感染力的",[4.8718,1.0371]],
  ["u2-lex-express","express","表达",[6.0389,0.9279]],
  ["u2-lex-painter","painter","画家",[7.0968,0.8093]],
  ["u2-lex-own","own","自己的",[8.0361,0.5679]],
  ["u2-lex-anyone","anyone","任何人",[8.734,0.8513]],
  ["u2-lex-share","share","分享",[9.7153,0.6578]],
  ["u2-lex-touch-one-s-heart","touch one's heart","打动某人的心",[10.5031,1.3678]],
  ["u2-lex-show-one-s-feelings","show one's feelings","表现某人的情感",[12.0009,1.4453]],
  ["u2-lex-be-famous-for","be famous for","因……而出名",[13.5762,1.0671]],
  ["u2-lex-xu-beihong","Xu Beihong","徐悲鸿",[14.7734,1.1777]],
  ["u2-lex-vincent-van-gogh","Vincent van Gogh","文森特·梵高",[16.0811,1.4034]],
  ["u2-lex-russia","Russia","俄罗斯",[17.6145,0.5617]],
  ["u2-lex-usa","USA","美国",[18.3062,0.9223],["the USA","U S A"]],
  ["u3-lex-protect","protect","保护",[0.1,0.8901]],
  ["u3-lex-warm-up","warm up","热身",[1.1201,0.9167]],
  ["u3-lex-get-hurt","get hurt","受伤",[2.1667,0.8342]],
  ["u3-lex-call-for-help","call for help","呼救；呼叫援助",[3.131,1.1893]],
  ["u3-lex-break","break","打破；折断；碎裂",[4.4503,0.6929]],
  ["u3-lex-arm","arm","手臂",[5.2732,0.6851]],
  ["u3-lex-skatepark","skatepark","滑板场",[6.0883,1.2886],["skate park"]],
  ["u3-lex-luckily","luckily","幸好；幸运的是",[7.5069,0.8093]],
  ["u3-lex-helmet","helmet","头盔",[8.4462,0.7841]],
  ["u3-lex-pad","pad","防护垫；护垫",[9.3603,0.6697]],
  ["u3-lex-call-an-ambulance","call an ambulance","叫救护车",[10.1599,1.3957]],
  ["u3-lex-check-injuries","check injuries","检查伤情",[11.6856,1.1865]],
  ["u3-lex-emergency-worker","emergency worker","应急救援人员",[13.0021,1.4261]],
  ["u3-lex-x-ray","X-ray","X 光片；X 光检查",[14.5582,0.9297],["xray"]],
  ["u3-lex-choose","choose","选择",[15.6179,0.8161]],
  ["u3-lex-lost","lost","迷路的",[16.564,0.7942]],
  ["u4-lex-push","push","推",[0.1,0.6743]],
  ["u4-lex-pull","pull","拉",[0.9043,0.8403]],
  ["u4-lex-heavy","heavy","重的",[1.8746,0.6466]],
  ["u4-lex-light","light","轻的",[2.6512,0.6013]],
  ["u4-lex-easy","easy","容易的",[3.3824,0.6236]],
  ["u4-lex-difficult","difficult","难的；困难的",[4.1361,0.8239]],
  ["u4-lex-win","win","赢；获胜",[5.0899,0.6712]],
  ["u4-lex-force","force","力",[5.8912,0.7062]],
  ["u4-lex-movement","movement","运动；移动",[6.7274,0.7932]],
  ["u4-lex-towards","towards","向；朝",[7.6506,1.0501]],
  ["u4-lex-cause","cause","引起；起因",[8.8306,0.6902]],
  ["u4-lex-speed","speed","速度",[9.6508,0.661]],
  ["u4-lex-tortoise","tortoise","陆龟",[10.4418,0.777]],
  ["u4-lex-yourself","yourself","你自己",[11.3488,1.0106]],
  ["u5-lex-invention","invention","发明；发明物",[0.1,1.0626]],
  ["u5-lex-slide","slide","滑梯",[1.2926,0.8004]],
  ["u5-lex-seesaw","seesaw","跷跷板",[2.2229,0.8758]],
  ["u5-lex-watch","watch","手表",[3.2287,0.6847]],
  ["u5-lex-lever","lever","杠杆",[4.0434,0.6152]],
  ["u5-lex-wheel","wheel","轮子",[4.7886,0.8237]],
  ["u5-lex-simple","simple","简单的",[5.7423,0.9431]],
  ["u5-lex-machine","machine","机器",[6.8154,0.8386]],
  ["u5-lex-basic","basic","基本的；基础的",[7.784,0.8049]],
  ["u5-lex-everyday","everyday","日常的；每天的",[8.7189,0.8248]],
  ["u5-lex-playground","playground","游乐场；操场",[9.6736,1.179]],
  ["u5-lex-point","point","尖端；点",[10.9826,0.7664]],
  ["u5-lex-truck","truck","卡车",[11.879,0.6599]],
  ["u5-lex-inside","inside","在……里面",[12.6689,0.8879]],
  ["u5-lex-tiny","tiny","极小的",[13.6867,0.624]],
  ["u5-lex-ramp","ramp","斜坡；坡道",[14.4407,0.6226]],
  ["u5-lex-wheelchair","wheelchair","轮椅",[15.1933,0.9208]],
  ["u5-lex-hill","hill","小山；山丘",[16.2441,0.7149]],
  ["u5-lex-nature","nature","大自然；自然界",[17.089,0.6719]],
  ["u5-lex-board","board","木板",[17.8909,0.6533]],
  ["u5-lex-push-down","push down","向下按压",[18.6742,0.9986]],
  ["u4-lex-away-from","away from","远离"],
  ["u4-lex-throw-a-ball","throw a ball","扔球"],
  ["u4-lex-go-a-long-way","go a long way","移动很远"],
  ["u4-lex-change-the-speed","change the speed","改变速度"],
  ["u4-lex-move-slowly","move slowly","缓慢地移动"],
  ["u5-lex-simple-machines","simple machines","简单机械"],
  ["u5-lex-bottle-opener","bottle opener","开瓶器"],
  ["u5-lex-go-into-and-out-of","go into and out of","先进入，再离开"],
  ["u5-lex-in-the-middle","in the middle","在中间"],
  ["u5-lex-make-our-lives-easier","make our lives easier","让我们的生活更轻松"]
];

const headwordById = new Map(vocabularyHeadwords.map(([id, ...entry]) => [id, entry]));
const vocabularyVariants = new Map(englishDailyVocabulary.flat().map((base) => {
  const [id, category, , , options, explanation] = base;
  const [headword, meaning, clip, alternatives] = headwordById.get(id);
  const details = { headword, meaning, clip, alternatives };
  const variants = [base];
  if (clip) {
    variants.push([id + '-sound', category, 'sound', '听英语读音，选出你听到的内容。',
      [headword, ...options.slice(1)], explanation, details]);
  }
  if (category === 'word') {
    const parts = headword.split(' ');
    const length = parts.length > 1 ? parts.length + ' 个词'
      : headword.replace(/[^a-z]/gi, '').length + ' 个字母';
    variants.push([id + '-spell', category, 'spell',
      '写出「' + meaning + '」的英文。\n首字母 ' + headword[0].toUpperCase() + '，共 ' + length + '。',
      headword, explanation, details]);
  } else {
    const phrase = headword.includes("one's") ? options[0] : headword;
    variants.push([id + '-reorder', category, 'reorder',
      '按顺序点选词块，拼出「' + meaning + '」。', phrase.split(' '), explanation, details]);
  }
  return [id, variants];
}));
