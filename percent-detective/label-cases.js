const cases = [
  {
    name: "借书",
    story: "甲借了 20 本书，乙借了 25 本。甲比乙少 5 本。",
    unit: "本",
    rows: [
      { id: "a", name: "甲借的书", amount: 20 },
      { id: "b", name: "乙借的书", amount: 25 },
      { id: "diff", name: "两人相差的书", amount: 5 }
    ],
    challenges: [
      {
        prompt: "甲比乙少百分之几？", base: "b", compare: "diff",
        basisHint: "把“甲比乙少”再读一遍。题目拿谁来比？",
        amountHint: "问的是“少多少”，先找出少的那一段。",
        explanation: "少掉的 5 本占乙借书量的 20%。所以也可以说，甲比乙少 20%。"
      },
      {
        prompt: "甲借的书是乙的百分之几？", base: "b", compare: "a",
        basisHint: "题目问的是谁的百分之几？",
        amountHint: "这一问把甲借的全部拿来比。",
        explanation: "整个甲的 20 本对应乙的 80%。上一问比较的是两人相差的 5 本。"
      },
      {
        prompt: "乙比甲多百分之几？", base: "a", compare: "diff", compareTo: 0,
        check: {
          choices: ["5 ÷ 25", "5 ÷ 20", "20 ÷ 5"], correct: 1,
          hint: "相差的 5 本拿来比。这一问贴 100% 的是甲的 20 本。"
        },
        basisHint: "把“乙比甲多”再读一遍。这次题目拿谁来比？",
        amountHint: "先找乙比甲多出来的那一段。",
        explanation: "相差还是 5 本。这一问改用甲的 20 本来比，所以算出 25%。"
      }
    ]
  },
  {
    name: "罚点球",
    story: "小杰罚了 20 次点球，踢进 18 次，踢丢 2 次。",
    unit: "次",
    rows: [
      { id: "all", name: "罚球总次数", amount: 20 },
      { id: "in", name: "踢进的次数", amount: 18 },
      { id: "out", name: "踢丢的次数", amount: 2 }
    ],
    challenges: [
      {
        prompt: "小杰的进球率是多少？", base: "all", compare: "in",
        basisHint: "踢进和踢丢的次数加在一起，得到什么量？",
        amountHint: "进球率看的是踢进了几次。",
        explanation: "用踢进的 18 次除以总共罚的 20 次，进球率是 90%。"
      },
      {
        prompt: "小杰没踢进的次数占百分之几？", base: "all", compare: "out",
        check: {
          choices: ["2 ÷ 20", "18 ÷ 20", "2 ÷ 18"], correct: 0,
          hint: "没踢进的是 2 次，和罚球的总次数 20 次比较。"
        },
        basisHint: "想想踢丢的球从全部哪一些球里数出来。",
        amountHint: "题目问“没踢进”，找这部分的次数。",
        explanation: "两问都以总次数为 100%。这一问挑的是另一部分，踢丢了 2 次。"
      }
    ]
  },
  {
    name: "价格牌",
    story: "一件商品从 100 元涨到 120 元，多了 20 元。",
    unit: "元",
    rows: [
      { id: "original", name: "原价", amount: 100 },
      { id: "current", name: "现价", amount: 120 },
      { id: "rise", name: "涨的金额", amount: 20 }
    ],
    challenges: [
      {
        prompt: "这次价格上涨了百分之几？", base: "original", compare: "rise",
        basisHint: "想想这次是从哪个价格开始涨的。",
        amountHint: "问的是涨了多少，只选涨上去的那部分。",
        explanation: "涨的 20 元对应原价的 20%。"
      },
      {
        prompt: "现价是原价的百分之几？", base: "original", compare: "current",
        check: {
          choices: ["20 ÷ 100", "100 ÷ 120", "120 ÷ 100"], correct: 2,
          hint: "题目问现价，所以用现价作被除数，以贴了 100% 的原价作除数。"
        },
        basisHint: "题目说“原价的百分之几”。",
        amountHint: "现价已经把原价和涨的部分合在一起了。",
        explanation: "现价 120 元对应原价的 120%。如果只给现价和涨幅，可以列 原价 × 120% = 120 元。"
      }
    ]
  },
  {
    name: "两次改价",
    story: "商品原价 600 元。先涨价 20%，再降价 20%。",
    unit: "元",
    rows: [
      { id: "start", name: "原价", amount: 600 },
      { id: "up", name: "第一次涨的金额", amount: 120, showFrom: 1 },
      { id: "mid", name: "涨价后的价格", amount: 720, showFrom: 1 },
      { id: "down", name: "第二次降的金额", amount: 144, showFrom: 2 },
      { id: "final", name: "最后的价格", amount: 576, showFrom: 2 }
    ],
    challenges: [
      {
        prompt: "计算第一次涨了多少钱。", base: "start", compare: "up",
        visible: ["start", "up", "mid"],
        basisHint: "只看第一次，价钱从哪一个量开始变？",
        amountHint: "这一问要求的是涨出去的那一段。",
        calculation: "600 × 20% = 120（元）",
        explanation: "第一次以 600 元为 100%。涨了 120 元，涨完是 720 元。"
      },
      {
        prompt: "计算第二次降了多少钱。", base: "mid", compare: "down",
        visible: ["start", "mid", "down", "final"],
        basisHint: "顺着时间看，立即降价前的标价是多少？",
        amountHint: "这一问只找降掉的金额，先把它圈出来。",
        calculation: "720 × 20% = 144（元）",
        explanation: "第二次从 720 元开始变，降了 144 元。降完是 576 元。"
      },
      {
        prompt: "最后的价格是最初价格的百分之几？", base: "start", compare: "final",
        check: {
          choices: ["576 ÷ 720", "576 ÷ 600", "600 ÷ 576"], correct: 1,
          hint: "题目最后又把比较标准换回了 600 元，所以要除以 600。"
        },
        visible: ["start", "mid", "final"],
        basisHint: "读“最初价格的百分之几”，想想现在拿哪一个价格来比。",
        amountHint: "从两次改价之后留下的那个价格找。",
        explanation: "最后是 576 元，以最初的 600 元为 100%，相当于原价的 96%。"
      }
    ]
  }
];
