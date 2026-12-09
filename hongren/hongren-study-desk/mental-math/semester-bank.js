'use strict';

function currentSemesterMentalQuestions(number) {
  const rand = generator(537421 + number * 811);
  const cycle = number % 4;
  const cents = [25, 35, 65, 75][cycle];
  const left = 100 * rand(8, 25) + cents;
  const right = 100 * rand(3, 14) + (100 - cents);
  const middle = rand(24, 89) * 10;
  const minuend = 100 * rand(24, 58) + rand(2, 9) * 10;
  const taken = 100 * rand(4, 11) + (100 - cents);
  const remainder = 100 * rand(2, 8) + cents;
  const tens = [3, 4, 6, 8, 5, 7, 9][number % 7];
  const multiplier = 25 * rand(3, 15);
  const divisor = [4, 40, 8, 20, 0.4, 0.8][number % 6];
  const quotient = number % 6 < 4 ? rand(12, 37) + [0.2, 0.25, 0.4, 0.75][number % 6] : rand(16, 48);
  const dividend = Number((divisor * quotient).toFixed(2));
  const [n, d, factor] = [[1,3,17], [3,5,20], [1,4,16], [4,7,25]][cycle];
  const group = Math.floor(number / 6);
  const common = 100 * (2 + group % 7);
  const [a, b] = [[2,3], [3,5], [4,7], [5,8], [5,9], [7,9]][number % 6];
  const [t, percent] = [[4,35], [6,15], [8,12], [5,18], [9,25], [7,45]][number % 6];
  const tensAmount = t * 10 + 10 * (group % 7);
  const x = rand(8, 25);
  const k = rand(4, 9);
  const change = rand(13, 29);
  const units = conversionQuestions(number).slice(0, 4);
  const otherUnit = semesterUnitQuestions(number, rand, false)[4];

  return [
    {kind:'小数加法', expression:left / 100 + ' + ' + middle / 100 + ' + ' + right / 100,
      expected:(left + middle + right) / 100,
      help:'先找能凑成整数的两个加数。',
      explanation:'先算 ' + left / 100 + ' + ' + right / 100 + ' = ' + (left + right) / 100 + '。'},
    {kind:'小数减法', expression:minuend / 100 + ' − ' + taken / 100 + ' − ' + remainder / 100,
      expected:(minuend - taken - remainder) / 100,
      help:'连续减两个数，可以先把这两个数相加。',
      explanation:'先算 ' + taken / 100 + ' + ' + remainder / 100 + ' = ' + (taken + remainder) / 100 + '。'},
    {kind:'整十数乘小数', expression:tens * 10 + ' × ' + multiplier / 100, expected:tens * multiplier / 10,
      help:'把整十数拆成 10 和另一个因数。',
      explanation:'先算 ' + multiplier / 100 + ' × 10 = ' + multiplier / 10 + '，再乘 ' + tens + '。'},
    {kind:'小数除法', expression:dividend + ' ÷ ' + divisor, expected:quotient,
      help:divisor < 1 ? '被除数和除数同时乘 10，再算。' : '把被除数拆成容易除尽的两部分。'},
    reduction(n, d, factor),
    {kind:'最大公因数', expression:a * common + ' 和 ' + b * common, relation:' → ', expected:common,
      help:'求这两个数的最大公因数，试着观察能同时除以哪个整百数。',
      explanation:'同时除以 ' + common + ' 后得到 ' + a + ' 和 ' + b + '，这两个数只有公因数 1。'},
    mixedFormQuestion(number, (number % 6) * 8 + group),
    {kind:'整十数乘百分数', expression:tensAmount + ' × ' + percent + '%', expected:tensAmount * percent / 100,
      help:'可以先求这个数的 1%，再乘百分号前的数。'},
    {kind:'用字母表示数', expression:'x = ' + x + ' 时，' + k + 'x − ' + change,
      expected:k * x - change, help:'把 x 的值代进去，先乘再减。'},
    semesterRotation(number, items => items[Math.floor(number / 7) % items.length]),
    ...units, otherUnit
  ];
}

function semesterMentalQuestions(number) {
  const rand = generator(923549 + number * 769);
  const choose = items => items[rand(0, items.length - 1)];

  const add = rand(12, 69);
  const sum = (Math.ceil(add / 10) + rand(1, 3)) * 10;
  const minuend = rand(6, 12) * 10 + rand(0, 4);
  const sub = rand(15, 38);
  const divisor = choose([2, 4, 5, 8, 20, 40, 50]);
  const quotient = rand(2, 9);
  const [numerator, denominator, factor] = choose([
    [1,3,17], [1,4,16], [1,4,23], [1,5,24], [2,3,30], [3,5,20], [2,5,50], [3,4,25], [3,8,20]
  ]);
  const [a, b] = choose([[2,3], [3,5], [3,4], [4,5], [4,7], [5,8]]);
  const gcd = choose([100, 200, 300, 400, 500]);

  const [tens, percent] = choose([[2,35], [3,20], [4,75], [5,12], [6,50], [7,30], [8,25], [9,40], [6,15]]);
  const count = rand(2, 6);
  const x = rand(3, 9);
  const adjust = rand(1, 5);
  const subtract = number % 2 === 0;

  const items = [
    {kind:'小数加法', expression:add / 10 + ' + ' + (sum - add) / 10, expected:sum / 10},
    {kind:'小数减法', expression:minuend / 10 + ' − ' + sub / 10, expected:(minuend - sub) / 10},
    easyMultiplicationFor(number)[0],
    {kind:'小数除法', expression:divisor * quotient / 10 + ' ÷ ' + divisor, expected:quotient / 10,
      help:'用乘法口诀倒着想，留意小数点的位置。'},
    reduction(numerator, denominator, factor),
    {kind:'最大公因数', expression:a * gcd + ' 和 ' + b * gcd, relation:' → ', expected:gcd,
      help:'求这两个数的最大公因数。',
      explanation:'两数同时除以 ' + gcd + ' 后得到 ' + a + ' 和 ' + b + '，它们只有公因数 1。'},
    mixedFormQuestion(number),
    {kind:'整十数乘百分数', expression:tens * 10 + ' × ' + percent + '%', expected:tens * percent / 10,
      explanation:percent + '% = ' + percent / 100 + '，也可以先算 10 × ' + percent + '%，再乘 ' + tens + '。'},
    {kind:'用字母表示数', expression:'x = ' + x + ' 时，' + count + 'x' + (subtract ? ' − ' : ' + ') + adjust,
      expected:count * x + (subtract ? -adjust : adjust),
      help:count + 'x 表示 ' + count + ' 乘 x，把 x 的值代进去。'},
    semesterRotation(number, choose),
    ...semesterUnitQuestions(number, rand)
  ];
  // Keep daily answer keys for December 7–9 intact.
  if (number >= 3) {
    const reductions = [
      [1,3,17], [3,5,20], [1,4,16], [2,3,30], [1,5,24], [3,4,25], [1,4,23], [2,5,50]
    ];
    items[4] = reduction(...reductions[(number - 3) % reductions.length]);
    if (number % 3 === 0) {
      const pair = [[1200,1800,600,300], [900,1500,300,100], [1600,2400,800,400], [600,900,300,100]];
      const [a, b, gcd, smaller] = pair[Math.floor(number / 3 - 1) % pair.length];
      items[5] = {kind:'最大公因数', expression:a + ' 和 ' + b, relation:' → ', expected:gcd,
        help:'两个数能同时除以同一个数。再想想，还能不能找到更大的公因数？',
        explanation:a + ' 和 ' + b + ' 都能除以 ' + smaller + '，也都能除以 ' + gcd +
          '。同除以 ' + gcd + ' 后得到 ' + a / gcd + ' 和 ' + b / gcd + '，它们只有公因数 1。'};
    }
    if (number % 2 === 1) {
      const meters = rand(1, 5);
      const decimeters = rand(2, 9) * 5;
      const toMeters = number % 4 === 1;
      items[12] = {kind:'面积单位换算', expression:meters + ' 平方米 ' + decimeters + ' 平方分米',
        unit:toMeters ? '平方米' : '平方分米', expected:toMeters ? (meters * 100 + decimeters) / 100 : meters * 100 + decimeters,
        help:'把两个面积先换成相同的单位，再相加。',
        explanation:'1 平方米 = 100 平方分米。先把其中一项换成题目要求的单位。'};
    }
  }
  return items;
}

function mixedFormQuestion(number, rotation = number * 5 + Math.floor(number / 6)) {
  const equivalents = [[1,2,50], [1,4,25], [3,4,75], [1,5,20], [2,5,40], [3,5,60],
    [4,5,80], [1,8,12.5], [3,8,37.5], [1,10,10], [3,20,15], [7,20,35], [5,4,125]];
  const [n, d, percent] = equivalents[rotation % equivalents.length];
  const decimal = percent / 100;
  return [
    {kind:'百分数化小数', expression:percent + '%', expected:decimal},
    {kind:'小数化百分数', expression:String(decimal), expected:percent, unit:'%'},
    {kind:'分数化百分数', fraction:[n,d], expected:percent, unit:'%'},
    {kind:'百分数化分数', expression:percent + '%', expected:[n,d]},
    {kind:'分数化小数', fraction:[n,d], expected:decimal},
    {kind:'小数化分数', expression:String(decimal), expected:[n,d]}
  ][number % 6];
}

function semesterRotation(number, choose) {
  const [a, b] = choose([[2,3], [3,4], [2,5], [3,5], [3,8]]);
  const radius = choose([2, 3, 4, 5, 6]);
  const present = choose([12, 14, 15, 16, 17, 18]);
  return [
    {kind:'分数乘法', expression:(b * 4) + ' × ', fraction:[a,b], expected:4 * a,
      help:'先让整数和分母约分，再乘分子。'},
    {kind:'分数除法', expression:'', fraction:[a,b], suffix:' ÷ ' + a, expected:[1,b],
      help:'除以一个整数，可以乘这个整数的倒数。'},
    {kind:'求比值', expression:'0.' + a + ' ∶ 0.' + b, relation:' → ', expected:[a,b],
      help:'把比的前项除以后项，用最简分数表示比值。'},
    {kind:'圆的周长', expression:'半径 ' + radius + ' cm', relation:'，周长 = ', unit:'π 厘米', expected:2 * radius,
      help:'用 π 表示周长，填写 π 前面的数。'},
    {kind:'圆的面积', expression:'半径 ' + radius + ' cm', relation:'，面积 = ', unit:'π 平方厘米', expected:radius * radius,
      help:'用 π 表示面积，填写 π 前面的数。'},
    {kind:'小数简便计算', expression:'0.25 × ' + (b * 4), expected:b,
      help:'先找出可以跟 0.25 凑成 1 的因数。'},
    {kind:'求常见百分率', expression:'报名 20 人，实际到场 ' + present + ' 人', relation:' → ',
      expected:5 * present, unit:'%', help:'求到场率，用实际到场人数除以报名人数。'}
  ][number % 7];
}

function semesterUnitQuestions(number, rand, includeEquivalentUnits = true) {
  const areaGroups = [
    [['平方米','平方分米',100], ['平方分米','平方厘米',100]],
    [['平方米','平方分米',100], ['平方分米','平方厘米',100]],
    [['平方米','平方厘米',10000]],
    [['公顷','平方米',10000], ['平方千米','公顷',100]]
  ];
  const otherUnits = [
    [['千米','米',1000], ['米','厘米',100], ['米','分米',10]],
    [['千克','克',1000], ['吨','千克',1000]],
    [['小时','分钟',60], ['分钟','秒',60]],
    [['升','毫升',1000], ['立方分米','升',1], ['立方厘米','毫升',1]],
    [['立方米','立方分米',1000], ['立方分米','立方厘米',1000]]
  ];
  const otherGroup = otherUnits[number % otherUnits.length];
  return [...areaGroups, includeEquivalentUnits ? otherGroup : otherGroup.filter(([, , rate]) => rate !== 1)].map((group, index) => {
    const [larger, smaller, rate] = group[rand(0, group.length - 1)];
    const tenths = rand(2, 29);
    const largeToSmall = index < 2 ? index === 0 : (number + index) % 2 === 0;
    const largerAmount = tenths / 10;
    const smallerAmount = tenths * rate / 10;
    return {
      kind:index < 4 ? '面积单位换算' : '单位换算',
      expression:largeToSmall ? largerAmount + ' ' + larger : smallerAmount + ' ' + smaller,
      unit:largeToSmall ? smaller : larger,
      expected:largeToSmall ? smallerAmount : largerAmount,
      help:'先判断换算方向，再选乘还是除。',
      explanation:'1 ' + larger + ' = ' + rate + ' ' + smaller + '。'
    };
  });
}
