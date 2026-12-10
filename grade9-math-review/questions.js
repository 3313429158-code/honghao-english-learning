// Keep question IDs stable for the browser's saved mistakes. Each question includes its exam attribution and solution.
window.mathQuestions = [
  {
    "id": "shenzhen-2025-08",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 深圳中考数学 · 第8题",
      "site": "深圳中考原卷（PDF）",
      "url": "https://img.gaokaozhitongche.com/resource/pdf/paper/202507/20250701063517_Peuwhs.pdf",
      "formatting": "配图重绘"
    },
    "topic": "正方形折叠",
    "prompt": "正方形 ABCD 的两条对角线交于 O。沿 EF 把顶点 A 折到 O，E、F 在 A 的两条邻边上，G 是 EF 与 AC 的交点。求 EF/CG。",
    "options": [
      "1/4",
      "1/2",
      "√2/2",
      "2/3"
    ],
    "answer": 3,
    "steps": [
      "折痕 EF 是 AO 的垂直平分线，因此 AG＝GO，且 EF⊥AO。",
      "∠EAG、∠FAG 均为 45°，所以两个直角三角形 AEG、AFG 各自都有 AG＝EG＝FG。",
      "EF＝2AG；AC＝2AO＝4AG，所以 CG＝3AG。故 EF/CG＝2/3。"
    ],
    "diagram": {
      "src": "diagrams/square-fold.svg",
      "alt": "正方形 ABCD，E 在 AB 上，F 在 AD 上，EF 和 AC 交于 G，正方形中心为 O。"
    }
  },
  {
    "id": "longling-2026-05",
    "chapter": 1,
    "source": {
      "type": "区校试卷",
      "label": "2026 深圳龙岗龙岭初中九上期中 · 第5题",
      "site": "出卷网 · 龙岭初中期中卷",
      "url": "https://www.chujuan.cn/paper/view-8378210.shtml",
      "formatting": "配图重绘"
    },
    "topic": "矩形与辅助平行四边形",
    "prompt": "矩形 ABCD 的对角线交于 O。过 C 作 BD 的平行线，过 D 作 AC 的平行线，两线交于 E。若 AD＝4，求 E 到直线 AB 的距离。",
    "options": [
      "5",
      "6",
      "7",
      "8"
    ],
    "answer": 1,
    "steps": [
      "OC∥DE、OD∥CE，所以四边形 OCED 是平行四边形。它的对角线 OE、CD 的交点 M 同时是 OE 的中点。",
      "AB∥CD，两线距离为 4。矩形中心 O 到 AB 的距离是 2，而 M 在 CD 上、到 AB 的距离是 4。",
      "从 O 到 M 沿垂直 AB 的方向升高 2，M 到 E 同样升高 2，所以 E 到 AB 的距离为 4＋2＝6。"
    ],
    "diagram": {
      "src": "diagrams/rectangle-parallel.svg",
      "alt": "矩形 ABCD 的对角线交于 O。点 E 在 CD 上方，EC 平行于 DB，ED 平行于 AC。"
    }
  },
  {
    "id": "longling-2026-06",
    "chapter": 1,
    "source": {
      "type": "区校试卷",
      "label": "2026 深圳龙岗龙岭初中九上期中 · 第6题",
      "site": "出卷网 · 龙岭初中期中卷",
      "url": "https://www.chujuan.cn/paper/view-8378210.shtml"
    },
    "topic": "性质与判定辨析",
    "prompt": "关于特殊四边形的推断，哪一项一定成立？",
    "options": [
      "平行四边形的一组邻边等长，它就是菱形",
      "平行四边形的两条对角线垂直，它就是矩形",
      "四个内角都相同的四边形就是正方形",
      "两条对角线等长的四边形就是矩形"
    ],
    "answer": 0,
    "steps": [
      "平行四边形的对边分别相等。加上邻边相等，四边就都相等，可判定为菱形。",
      "垂直对角线可判平行四边形为菱形，不能只凭这一条件断定是矩形。",
      "四个角相等只能保证是矩形。仅有对角线等长也不够，例如等腰梯形。"
    ]
  },
  {
    "id": "liaoning-2026-rhombus-fold",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2026 辽宁中考数学",
      "site": "出卷网 · 辽宁中考卷",
      "url": "https://www.chujuan.cn/paper/view-7790876.shtml",
      "formatting": "配图重绘"
    },
    "topic": "菱形的对角线与折叠",
    "prompt": "菱形 ABCD 中，两条对角线交于 O。点 E 在 BC 上，沿 AE 折叠 △ABE，点 B 落在 F，且线段 AF 经过 C。若 BC＝13、BD＝24，求 CF。",
    "options": [
      "2",
      "5/2",
      "3",
      "7/2"
    ],
    "answer": 2,
    "steps": [
      "菱形的对角线互相垂直平分，因此 BO＝12。在直角三角形 BOC 中，CO＝√(13²−12²)＝5。",
      "AC＝2CO＝10。折叠保长，AF＝AB＝13。由于 C 在线段 AF 上，CF＝13−10＝3。"
    ],
    "diagram": {
      "src": "diagrams/rhombus-fold.svg",
      "alt": "菱形 ABCD 对角线交于 O；E 在 BC 上，沿 AE 折叠后 B 与 F 重合，A、O、C、F 依次共线。"
    }
  },
  {
    "id": "panzhihua-2025-midpoints",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 四川攀枝花中考数学",
      "site": "教习网 · 正方形真题汇编",
      "url": "https://jx.panqjy.cn/doc-18683019.html",
      "formatting": "选项整理"
    },
    "topic": "中点四边形",
    "prompt": "四边形 ABCD 的各边 AB、BC、CD、DA 的中点依次为 E、F、G、H。已知 AC⊥BD，四边形 EFGH 一定是什么图形？",
    "options": [
      "矩形",
      "菱形",
      "正方形",
      "等腰梯形"
    ],
    "answer": 0,
    "steps": [
      "由三角形中位线定理，EF 与 HG 都平行于 AC，FG 与 EH 都平行于 BD，故 EFGH 是平行四边形。",
      "AC⊥BD，所以 EF⊥FG。一个角是直角的平行四边形是矩形。两条原对角线不一定等长，不能保证四条中位线都等长。"
    ]
  },
  {
    "id": "qinghai-2025-rhombus-area",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 青海中考数学",
      "site": "教习网 · 四边形专题",
      "url": "https://jx.panqjy.cn/doc-18024749.html",
      "formatting": "填空转选择"
    },
    "topic": "用中位线求菱形面积",
    "prompt": "菱形 ABCD 中，E 和 F 分别是 AB、BC 的中点。已知 BD＝6、EF＝2，求菱形面积。",
    "options": [
      "6",
      "8",
      "12",
      "24"
    ],
    "answer": 2,
    "steps": [
      "EF 是 △ABC 的中位线，所以 AC＝2EF＝4。",
      "菱形的对角线互相垂直，面积是两条对角线乘积的一半，即 4×6/2＝12。"
    ]
  },
  {
    "id": "gansu-2024-rectangle-diagonal",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2024 甘肃中考数学",
      "site": "万唯真题汇编 · 矩形",
      "url": "https://www.yeyulingfeng.com/wendang/91726209.html",
      "formatting": "选项整理"
    },
    "topic": "用矩形性质求对角线",
    "prompt": "矩形 ABCD 中，∠ABD＝60°，AB＝2。对角线 AC 的长度是多少？",
    "options": [
      "2",
      "3",
      "4",
      "6"
    ],
    "answer": 2,
    "steps": [
      "在直角三角形 ABD 中，∠DAB＝90°，于是 ∠ADB＝30°。",
      "30° 所对的直角边为斜边的一半，因此 BD＝2AB＝4。",
      "矩形的两条对角线等长，所以 AC＝4。"
    ]
  },
  {
    "id": "liaoning-2024-equilateral",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2024 辽宁中考数学",
      "site": "万唯真题汇编 · 矩形",
      "url": "https://www.yeyulingfeng.com/wendang/91726209.html",
      "formatting": "选项整理"
    },
    "topic": "矩形内的等边三角形",
    "prompt": "E 在矩形 ABCD 的边 AD 上，△EBC 是等边三角形。求 ∠AEB。",
    "options": [
      "30°",
      "45°",
      "60°",
      "75°"
    ],
    "answer": 2,
    "steps": [
      "AD∥BC，而 AE 位于 AD 上。直线 BE 截这两条平行线，因此 ∠AEB＝∠EBC（内错角）。",
      "△EBC 是等边三角形，∠EBC 为 60°，所以 ∠AEB＝60°。"
    ]
  },
  {
    "id": "luzhou-2026-mock-rhombus",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2026 四川泸州中考二模",
      "site": "四川真题及模拟汇编 · 几何",
      "url": "https://www.renrendoc.com/paper/535854267.html"
    },
    "topic": "已知对角线之和求面积",
    "prompt": "在菱形 ABCD 中，AB＝10，AC＋BD＝28。它的面积是多少？",
    "options": [
      "48",
      "80",
      "96",
      "192"
    ],
    "answer": 2,
    "steps": [
      "设半对角线分别为 a、b。因为对角线垂直且互相平分，a²＋b²＝10²＝100，且 a＋b＝14。",
      "由 (a＋b)²＝a²＋b²＋2ab，得 2ab＝196−100＝96。",
      "面积为 AC×BD/2＝(2a)(2b)/2＝2ab＝96。"
    ]
  },
  {
    "id": "leshan-2025-square-condition",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 四川乐山中考数学",
      "site": "教习网 · 正方形真题汇编",
      "url": "https://jx.panqjy.cn/doc-18683019.html",
      "formatting": "填空转选择并列全组合"
    },
    "topic": "正方形的判定",
    "prompt": "平行四边形 ABCD 可添加条件 ① AC⊥BD；② AC＝BD；③ ∠ADC＝90°。若恰好选两个，哪些组合都能保证得到正方形？",
    "options": [
      "只有①②",
      "只有①③",
      "①②与①③",
      "①②、①③、②③都可以"
    ],
    "answer": 2,
    "steps": [
      "①使平行四边形成为菱形。②或③均可使平行四边形成为矩形。",
      "所以①与②、①与③的组合都能同时保证等边与直角。②③只是两种矩形条件，不能保证邻边相等。"
    ]
  },
  {
    "id": "longling-2026-14-2",
    "chapter": 2,
    "source": {
      "type": "区校试卷",
      "label": "2026 深圳龙岗龙岭初中九上期中 · 第14题(2)",
      "site": "出卷网 · 龙岭初中期中卷",
      "url": "https://www.chujuan.cn/paper/view-8378210.shtml",
      "formatting": "解答小题转选择"
    },
    "topic": "因式分解与防漏根",
    "prompt": "方程 3x(x−1)＝2(x−1) 的全部实数解是哪一组？",
    "options": [
      "只有 2/3",
      "只有 1",
      "1 或 2/3",
      "−1 或 2/3"
    ],
    "answer": 2,
    "steps": [
      "先移项，得 3x(x−1)−2(x−1)＝0。",
      "提取公因式得 (x−1)(3x−2)＝0，分别令两个因式为零，可得 x＝1 或 2/3。",
      "若一开始两边除以 x−1，会漏掉 x＝1。"
    ]
  },
  {
    "id": "chifeng-2023-complete-square",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2023 内蒙古赤峰中考数学",
      "site": "全国中考解析汇编 · 一元二次方程",
      "url": "https://www.renrendoc.com/paper/502053960.html"
    },
    "topic": "配方法",
    "prompt": "使用配方法求解 x²−4x−1＝0。下面哪个方程是配方后的结果？",
    "options": [
      "(x＋2)²＝3",
      "(x＋2)²＝17",
      "(x−2)²＝5",
      "(x−2)²＝17"
    ],
    "answer": 2,
    "steps": [
      "先把常数项移到右边，得 x²−4x＝1。",
      "一次项系数 −4 的一半是 −2，平方得 4。两边同时加 4，得 (x−2)²＝5。"
    ]
  },
  {
    "id": "beijing-2025-double-root",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2025 北京中考数学",
      "site": "全国中考解析汇编 · 一元二次方程",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "选项整理"
    },
    "topic": "判别式与重根",
    "prompt": "关于 x 的一元二次方程 ax²＋2x＋1＝0 有两个相等的实数根，求 a。",
    "options": [
      "−1",
      "0",
      "1",
      "4"
    ],
    "answer": 2,
    "steps": [
      "二次项系数须非零，且有重根时判别式等于零。",
      "Δ＝2²−4a＝4−4a，解得 a＝1，满足 a≠0。"
    ]
  },
  {
    "id": "lanzhou-2025-distinct-roots",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2025 甘肃兰州中考数学",
      "site": "全国中考解析汇编 · 一元二次方程",
      "url": "https://www.renrendoc.com/paper/502053960.html"
    },
    "topic": "判别式与参数筛选",
    "prompt": "方程 x²＋2x＋a＝0 有两个不相等的实数根。下面哪一个数可以是 a？",
    "options": [
      "3",
      "2",
      "1",
      "0"
    ],
    "answer": 3,
    "steps": [
      "两根不相等，要求判别式严格大于零：Δ＝4−4a＞0。",
      "所以 a＜1。选项里的 1 只能使两根重合，只有 0 满足条件。"
    ]
  },
  {
    "id": "guangan-2025-root-expression",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2025 四川广安中考数学",
      "site": "全国中考解析汇编 · 一元二次方程",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "填空转选择"
    },
    "topic": "根与系数及整体代入",
    "prompt": "设 a、b 是 x²−5x−24＝0 的两根。计算 a²−4a＋b。",
    "options": [
      "19",
      "24",
      "29",
      "−19"
    ],
    "answer": 2,
    "steps": [
      "a 是原方程的一根，所以 a²−5a＝24。",
      "由韦达定理 a＋b＝5。将所求式拆成 (a²−5a)＋(a＋b)，结果为 24＋5＝29。"
    ]
  },
  {
    "id": "suihua-2024-coefficients",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2024 黑龙江绥化中考数学",
      "site": "全国中考解析汇编 · 一元二次方程",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "选项整理"
    },
    "topic": "韦达定理的逆用",
    "prompt": "同一个首项系数为 1 的二次方程，甲只抄错常数项，求得两根 6 和 1；乙只抄错一次项系数，求得两根 −2 和 −5。原方程是哪一个？",
    "options": [
      "x²＋7x＋10＝0",
      "x²−7x＋10＝0",
      "x²−7x＋6＝0",
      "x²−6x−10＝0"
    ],
    "answer": 1,
    "steps": [
      "甲没有抄错一次项系数，因此原方程的根和仍为 6＋1＝7，得到一次项系数 −7。",
      "乙没有抄错常数项，因此原方程的根积仍为 (−2)(−5)＝10。",
      "用 x²−(两根之和)x＋两根之积＝0 得 x²−7x＋10＝0。"
    ]
  },
  {
    "id": "chongqing-2025-tourism",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2025 重庆中考数学",
      "site": "全国中考解析汇编 · 一元二次方程",
      "url": "https://www.renrendoc.com/paper/502053960.html"
    },
    "topic": "两年平均增长率",
    "prompt": "某景区 2022 年的接待量是 25 万人，2024 年是 36 万人。按两年每年采用同一增长率计算，年平均增长率是多少？",
    "options": [
      "10%",
      "20%",
      "22%",
      "44%"
    ],
    "answer": 1,
    "steps": [
      "设年增长率为 r，两次都在上一年的基数上增长，列得 25(1＋r)²＝36。",
      "1＋r＝6/5 或 −6/5。后一项不符合实际增长倍数为正的要求，因此 r＝1/5＝20%。"
    ]
  },
  {
    "id": "fujian-2025-garden",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2025 福建中考数学",
      "site": "全国中考解析汇编 · 一元二次方程",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "据原图文字化"
    },
    "topic": "几何情境列方程",
    "prompt": "在两面足够长、互相垂直的围墙内侧，用 5 m 篱笆只围另外两边，得到面积为 6 m² 的矩形。若一边长度为 x m，正确的方程是哪一个？",
    "options": [
      "x(5−2x)＝6",
      "2x(5−x)＝6",
      "x(5−x)＝6",
      "5(1＋x)²＝6"
    ],
    "answer": 2,
    "steps": [
      "篱笆只负责两条相邻边。若其中一条为 x，另一条为 5−x。",
      "用长乘宽等于面积得 x(5−x)＝6，且 0＜x＜5。"
    ]
  },
  {
    "id": "bazhong-2024-other-root",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2024 四川巴中中考数学",
      "site": "全国中考解析汇编 · 一元二次方程",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "填空转选择"
    },
    "topic": "根的和",
    "prompt": "方程 x²−2x＋k＝0 的一根是 −2，另一根是多少？",
    "options": [
      "−4",
      "0",
      "2",
      "4"
    ],
    "answer": 3,
    "steps": [
      "两根之和是 −(−2)/1＝2，和常数项 k 无关。",
      "从根和 2 里减去已知根 −2，得到另一根 4。"
    ]
  },
  {
    "id": "guangzhou-2024-range",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2024 广东广州中考数学 · 参数题(1)",
      "site": "全国中考解析汇编 · 一元二次方程",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "解答小题转选择"
    },
    "topic": "不等实根与取值范围",
    "prompt": "方程 x²−2x＋4−m＝0 有两个不相等的实根，m 的范围是什么？",
    "options": [
      "m＞3",
      "m≥3",
      "m＜3",
      "m≤3"
    ],
    "answer": 0,
    "steps": [
      "计算 Δ＝(−2)²−4(4−m)＝4m−12。",
      "若 Δ＝0 则两根相等，故本题要求 Δ＞0，即 m＞3。"
    ]
  },
  {
    "id": "longling-2026-04",
    "chapter": 3,
    "source": {
      "type": "区校试卷",
      "label": "2026 深圳龙岗龙岭初中九上期中 · 第4题",
      "site": "出卷网 · 龙岭初中期中卷",
      "url": "https://www.chujuan.cn/paper/view-8378210.shtml",
      "formatting": "据原图文字化"
    },
    "topic": "平行线分线段成比例",
    "prompt": "三条平行线 AD、BE、CF 被两条直线截开。一条直线依次经过 A、B、C，另一条依次经过 D、E、F。已知 AB＝2、BC＝4、EF＝6，求 DE。",
    "options": [
      "2",
      "4",
      "3",
      "12"
    ],
    "answer": 2,
    "steps": [
      "AB 与 DE 对应，BC 与 EF 对应。由平行线分线段成比例，DE/EF＝AB/BC。",
      "代入得到 DE/6＝2/4，求得 DE＝3。"
    ]
  },
  {
    "id": "leshan-2025-parallel",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2025 四川乐山中考数学",
      "site": "全国中考真题汇编 · 相似",
      "url": "https://www.yeyulingfeng.com/wendang/622199.html",
      "formatting": "据原图文字化"
    },
    "topic": "平行线截线段",
    "prompt": "三条平行线依次在两条截线上截出 A、B、C 和 D、E、F。若 AB＝2、DE＝3、BC＝4，EF 等于多少？",
    "options": [
      "4",
      "6",
      "8",
      "10"
    ],
    "answer": 1,
    "steps": [
      "AB 和 DE 位于同一对平行线之间，BC 和 EF 位于另一对平行线之间。",
      "由 AB/DE＝BC/EF 得 2/3＝4/EF，所以 EF＝6。"
    ]
  },
  {
    "id": "guizhou-2025-pairs",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2025 贵州中考数学",
      "site": "全国中考真题汇编 · 相似",
      "url": "https://www.yeyulingfeng.com/wendang/622199.html"
    },
    "topic": "相似三角形对应边",
    "prompt": "在 △ABC∽△DEF 中，AB∶DE＝2∶1，且 DF＝2。求 AC 的长度。",
    "options": [
      "1",
      "2",
      "4",
      "8"
    ],
    "answer": 2,
    "steps": [
      "相似式按顶点顺序写，A 对应 D、C 对应 F，所以 AC 对应 DF。",
      "AC/DF＝AB/DE＝2，故 AC＝2×2＝4。"
    ]
  },
  {
    "id": "suihua-2025-perimeter",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2025 黑龙江绥化中考数学",
      "site": "全国中考真题汇编 · 相似",
      "url": "https://www.yeyulingfeng.com/wendang/622199.html"
    },
    "topic": "相似三角形的周长比",
    "prompt": "一大一小两个相似三角形，最长边分别是 10 cm 和 6 cm。它们的周长合起来是 48 cm，小三角形的周长是多少？",
    "options": [
      "14 cm",
      "18 cm",
      "30 cm",
      "34 cm"
    ],
    "answer": 1,
    "steps": [
      "相似三角形的相似比等于对应边之比，也等于周长之比。小与大的比为 6∶10＝3∶5。",
      "总周长分成 8 份，小三角形占 3 份，周长为 48×3/8＝18 cm。"
    ]
  },
  {
    "id": "neimenggu-2025-homothety",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2025 内蒙古中考数学",
      "site": "全国中考真题汇编 · 相似",
      "url": "https://www.yeyulingfeng.com/wendang/622199.html",
      "formatting": "据原图文字化"
    },
    "topic": "原点位似与坐标",
    "prompt": "原三角形的顶点是 O(0，0)、A(2，1)、B(1，2)。以 O 为位似中心，在第三象限得到 △OA′B′，新旧三角形的相似比是 2∶1。点 A′ 的坐标是什么？",
    "options": [
      "(−2，−1)",
      "(−4，−2)",
      "(−1，−2)",
      "(−2，−4)"
    ],
    "answer": 1,
    "steps": [
      "A′ 在第三象限，而 A 在第一象限，所以 A′ 与 A 位于以 O 为端点的反向射线上。",
      "放大倍数是 2，坐标要同时乘 −2，所以 A′＝(−4，−2)。"
    ]
  },
  {
    "id": "zhejiang-2025-homothety",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2025 浙江中考数学",
      "site": "全国中考真题汇编 · 相似",
      "url": "https://www.yeyulingfeng.com/wendang/622199.html",
      "formatting": "据原图文字化"
    },
    "topic": "位似比与对应边",
    "prompt": "五边形 ABCDE 与 A′B′C′D′E′ 以原点 O 为位似中心。点 A(2，0) 对应 A′(3，0)，已知 DE＝3。D′E′ 有多长？",
    "options": [
      "2",
      "4",
      "9/2",
      "5"
    ],
    "answer": 2,
    "steps": [
      "由对应点到位似中心的距离求放大倍数，OA′/OA＝3/2。",
      "线段 D′E′ 是 DE 的对应线段，故长为 3×3/2＝9/2。"
    ]
  },
  {
    "id": "gansu-2025-kite",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2025 甘肃中考数学",
      "site": "全国中考真题汇编 · 相似",
      "url": "https://www.yeyulingfeng.com/wendang/622199.html",
      "formatting": "填空转选择"
    },
    "topic": "相似图形的长度",
    "prompt": "两个同形风筝，大风筝与小风筝的对应边之比为 3∶1。小风筝两根对角线长 30 cm、35 cm。大风筝两根对角线的长度和是多少？",
    "options": [
      "65 cm",
      "105 cm",
      "165 cm",
      "195 cm"
    ],
    "answer": 3,
    "steps": [
      "大、小风筝相似，放大倍数为 3。两组对应顶点之间的距离也按 3 倍放大。",
      "小风筝两根对角线相加得 65 cm，因此大风筝两根对角线相加得 65×3＝195 cm。"
    ]
  },
  {
    "id": "chongqing-b-2024-area",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2024 重庆中考数学 B 卷",
      "site": "重庆中考 B 卷（PDF）",
      "url": "https://www.cqknls.com/uploadfile/2024/0614/1718334472461043.pdf",
      "formatting": "选项整理"
    },
    "topic": "相似三角形的面积比",
    "prompt": "已知两个三角形相似，对应边长度比为 1∶4。按相同顺序，它们的面积比是多少？",
    "options": [
      "1∶2",
      "1∶4",
      "1∶8",
      "1∶16"
    ],
    "answer": 3,
    "steps": [
      "对应底边的比与对应高的比都是 1∶4。",
      "三角形面积等于底乘高的一半，因此面积比是 (1∶4)²＝1∶16。"
    ]
  },
  {
    "id": "neijiang-2025-lever",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2025 四川内江中考数学",
      "site": "全国中考真题汇编 · 相似",
      "url": "https://www.yeyulingfeng.com/wendang/622199.html",
      "formatting": "据原图文字化"
    },
    "topic": "相似的实际应用",
    "prompt": "杠杆 AB 经过支点 O，O 位于 A、B 之间。作 A、B 到经过 O 的水平面的垂线 AC、BD。若 OA＝150 cm、OB＝50 cm、BD＝20 cm，AC 有多长？",
    "options": [
      "80 cm",
      "60 cm",
      "50 cm",
      "40 cm"
    ],
    "answer": 1,
    "steps": [
      "△AOC 与 △BOD 都是直角三角形，支点 O 处的斜杆与水平线所成的锐角相等，所以两三角形相似。",
      "以斜边 OA 对应 OB、直角边 AC 对应 BD 列式，AC/20＝150/50＝3，所以 AC＝60 cm。"
    ]
  },
  {
    "id": "suihua-2025-homothety-ratio",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2025 黑龙江绥化中考数学",
      "site": "全国中考真题汇编 · 相似",
      "url": "https://www.yeyulingfeng.com/wendang/622199.html",
      "formatting": "填空转选择"
    },
    "topic": "位似的放大倍数",
    "prompt": "以原点 O 为中心放大 △ABC 得到 △A′B′C′，点 A(3，7) 对应 A′(−9，−21)。原三角形与新三角形的相似比是多少？",
    "options": [
      "1∶3",
      "3∶1",
      "1∶9",
      "2∶3"
    ],
    "answer": 0,
    "steps": [
      "A′ 的坐标等于 A 的坐标分别乘 −3。负号表示在原点另一侧，长度的放大倍数取绝对值 3。",
      "题目问原图与新图的相似比，所以是 1∶3。"
    ]
  },
  {
    "id": "shenzhen-2025-02",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2025 深圳中考数学 · 第2题",
      "site": "深圳中考原卷（PDF）",
      "url": "https://img.gaokaozhitongche.com/resource/pdf/paper/202507/20250701063517_Peuwhs.pdf",
      "formatting": "外形示意重绘"
    },
    "topic": "圆柱状物体的三视图",
    "prompt": "观察图中无线充电石墩的外形。比较主视图、左视图与俯视图，哪项成立？",
    "options": [
      "主视图与左视图相同",
      "主视图与俯视图相同",
      "左视图与俯视图相同",
      "三个视图都相同"
    ],
    "answer": 0,
    "steps": [
      "先看整体外形，两侧观察方向都是水平的。沿正面和沿左侧观察，外轮廓相同。",
      "从上方观察看到的是圆形的顶部轮廓，与水平观察的轮廓不同。"
    ],
    "diagram": {
      "src": "diagrams/charging-bollard.svg",
      "alt": "外形为直立圆柱的充电石墩，图中下方标注正面观察方向。"
    }
  },
  {
    "id": "tianshui-2026-cone",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2026 甘肃天水中考数学 · 第2题",
      "site": "天水中考卷（解析版）",
      "url": "https://www.yeyulingfeng.com/wendang/91845270.html",
      "formatting": "据原图文字化"
    },
    "topic": "由三视图确定立体",
    "prompt": "某几何体的主视图和左视图都是等腰三角形，俯视轮廓为圆。它是哪一种几何体？",
    "options": [
      "圆柱",
      "三棱柱",
      "圆锥",
      "球"
    ],
    "answer": 2,
    "steps": [
      "圆形俯视轮廓说明从上面看底部为圆。圆柱和球也可能有圆的俯视轮廓，需要结合侧面。",
      "主、左视图都呈三角形，排除侧向为矩形的圆柱和侧向为圆的球，选圆锥。"
    ]
  },
  {
    "id": "zigong-2026-identical-views",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2026 四川自贡中考数学",
      "site": "全国中考真题汇编 · 投影与视图",
      "url": "https://www.renrendoc.com/paper/539296442.html",
      "formatting": "图形选项文字化"
    },
    "topic": "比较立体的三个方向",
    "prompt": "下列立体按选项给出的方式摆放，哪个立体的主视图、左视图和俯视图都相同？",
    "options": [
      "正方体",
      "直立三棱柱",
      "直立圆锥",
      "直立圆柱"
    ],
    "answer": 0,
    "steps": [
      "正方体三个方向都得到同样大小的正方形。",
      "三棱柱的顶面是三角形，侧面是矩形。直立圆锥的两个侧视轮廓是三角形、俯视轮廓是圆。",
      "直立圆柱从上看为圆，侧面为矩形。只有正方体满足三个视图都相同。"
    ]
  },
  {
    "id": "hebei-2025-cylinder-cube",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2025 河北中考数学 · 第5题",
      "site": "教习网 · 河北中考卷",
      "url": "https://jx.panqjy.cn/doc-17168877.html",
      "formatting": "配图重绘，图形选项文字化"
    },
    "topic": "由主、俯视图推断左视图",
    "prompt": "一个立体由圆柱和正方体组成。观察它的主视图和俯视图，左视图中两部分应怎样排列？",
    "options": [
      "大矩形在下，小正方形在其上方居中",
      "大矩形在下，小正方形在其上方偏一边",
      "小正方形在下，大矩形在上",
      "下方为圆，上方为小正方形"
    ],
    "answer": 0,
    "steps": [
      "主视图确定上下关系：正方体在上，圆柱在下。因此左视图中小正方形也在上方。",
      "俯视图中，正方形位于圆的横向对称轴上。把这个前后位置投到左视图，小正方形落在大矩形上方正中。",
      "圆柱从侧面看为矩形，只有从上面看时外轮廓才是圆。"
    ],
    "diagram": {
      "src": "diagrams/hebei-views.svg",
      "alt": "主视图为上方靠右的小正方形与下方宽矩形。俯视图中小正方形靠右，中心位于圆的水平直径上。"
    }
  },
  {
    "id": "qiqihar-2022-minimum-cubes",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2022 黑龙江齐齐哈尔中考数学 · 第5题",
      "site": "教习网 · 齐齐哈尔中考卷",
      "url": "https://jx.panqjy.cn/doc-14182284.html",
      "formatting": "配图重绘"
    },
    "topic": "由三视图求最少方块数",
    "prompt": "用同样大的小正方体搭立体，主、左、俯三个视图都是 2×2 满格的“田”字。至少需要多少个小正方体？",
    "options": [
      "4 个",
      "5 个",
      "6 个",
      "7 个"
    ],
    "answer": 2,
    "steps": [
      "俯视图四格都有覆盖，所以底层至少需要 4 块。",
      "主视图的上层必须覆盖左右两列，左视图的上层必须覆盖前后两列，因此上层至少要放 2 块。",
      "在底层四格的任意两个对角位置各叠 1 块，上层的两块恰好覆盖各方向的两列，故最少是 4＋2＝6 块。"
    ],
    "diagram": {
      "src": "diagrams/three-grids.svg",
      "alt": "主视图、左视图、俯视图都是两行两列的田字形，四格都被覆盖。"
    }
  },
  {
    "id": "baotou-2024-revolved-square",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2024 内蒙古包头中考数学 · 第3题",
      "site": "包头中考卷（解析版）",
      "url": "https://max.book118.com/html/2024/0321/5141301344011124.shtm",
      "formatting": "选项整理"
    },
    "topic": "旋转体的主视图面积",
    "prompt": "边长为 2 的正方形 ABCD 绕直线 AB 旋转一整周，形成的圆柱以 AB 为竖直轴。从正面观察，主视图的面积是多少？",
    "options": [
      "4",
      "6",
      "8",
      "16"
    ],
    "answer": 2,
    "steps": [
      "AB 是圆柱的轴，高为 2；正方形对边上的点到轴的距离为 2，所以半径是 2。",
      "正面看是矩形，宽是底面直径 4，高为 2，因此面积为 4×2＝8。"
    ]
  },
  {
    "id": "zhenjiang-2024-shadow-walk",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2024 江苏镇江中考数学",
      "site": "教习网 · 镇江中考卷",
      "url": "https://www.51jiaoxi.com/doc-16831477.html",
      "formatting": "据原图文字化"
    },
    "topic": "中心投影与影长变化",
    "prompt": "小杰从直立灯杆的底部 B 沿水平直线走到 C，此时灯下的影长为 3 m。若沿来路走回 B，途中他的影长可以是哪一个数值？",
    "options": [
      "4.5 m",
      "4 m",
      "3.5 m",
      "2.5 m"
    ],
    "answer": 3,
    "steps": [
      "灯的高度和人的身高固定。设人与灯杆底的距离为 d，影长为 s，灯高 H、人高 h。",
      "灯、人与影端形成的两个直角三角形相似，所以 H/h＝(d＋s)/s，即 s＝hd/(H−h)。",
      "走回灯杆时 d 变小，影长随之变短，四个选项中只有 2.5 m 小于 3 m。"
    ]
  },
  {
    "id": "liangshan-2024-light-projection",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2024 四川凉山中考数学",
      "site": "中考真题汇编 · 相似三角形",
      "url": "https://www.yeyulingfeng.com/wendang/375276.html",
      "formatting": "配图重绘"
    },
    "topic": "中心投影的面积倍率",
    "prompt": "一块面积为 60 cm² 的三角形硬纸板 ABC 平行于投影面。点光源 O 照射后，得到影子 A₁B₁C₁，B 位于 OB₁ 上。若 OB∶BB₁＝2∶3，影子的面积是多少？",
    "options": [
      "90 cm²",
      "135 cm²",
      "150 cm²",
      "375 cm²"
    ],
    "answer": 3,
    "steps": [
      "OB∶OB₁＝2∶(2＋3)＝2∶5。注意 BB₁ 只是从纸板到屏幕那段，不能拿 2∶3 当相似比。",
      "纸板与屏幕平行，投影是以 O 为中心的位似图形，长度放大 5/2 倍。",
      "面积放大 (5/2)² 倍，所以 60×25/4＝375 cm²。"
    ],
    "diagram": {
      "src": "diagrams/center-projection.svg",
      "alt": "从点 O 发出的三条射线分别穿过小三角形 A、B、C 各顶点，再到达大三角形 A₁、B₁、C₁。"
    }
  },
  {
    "id": "anshun-2020-parallel-shadows",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2020 贵州安顺中考数学",
      "site": "教习网 · 安顺中考卷",
      "url": "https://jx.panqjy.cn/doc-14688724.html",
      "formatting": "图形选项文字化"
    },
    "topic": "阳光下的平行投影",
    "prompt": "两棵高度不同的小树竖直长在水平地面上。在同一时刻的阳光下，哪种影子情形可能出现？",
    "options": [
      "两道影子朝相反方向",
      "两道影子既不同向也不平行",
      "影子方向相同，高树的影子反而较短",
      "影子方向相同，高树的影子较长"
    ],
    "answer": 3,
    "steps": [
      "同一时刻，照到两棵树的太阳光可看成彼此平行，因此两棵树的影子同向。",
      "树高与影长形成的直角三角形相似，影长与树高成正比，高树对应更长的影子。"
    ]
  },
  {
    "id": "shaanxi-2026-circular-view",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2026 陕西中考数学",
      "site": "全国中考真题汇编 · 投影与视图",
      "url": "https://www.renrendoc.com/paper/539296442.html",
      "formatting": "开放填空转单选"
    },
    "topic": "含圆的视图",
    "prompt": "从正面、左面和上面观察一个几何体，其中至少有一个视图包含圆。下列哪个几何体可以满足这个条件？",
    "options": [
      "正方体",
      "圆柱",
      "三棱柱",
      "正四棱锥"
    ],
    "answer": 1,
    "steps": [
      "圆柱直立时，从上面看得到圆形的底面轮廓，所以满足题意。",
      "其余三个候选体都由平面多边形的面组成，正投影的边界只能由线段组成，无法形成圆。"
    ]
  },
  {
    "id": "shenzhen-2025-19-2",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2025 深圳中考数学 · 第19题(2)",
      "site": "深圳中考原卷（PDF）",
      "url": "https://img.gaokaozhitongche.com/resource/pdf/paper/202507/20250701063517_Peuwhs.pdf",
      "formatting": "解答小题转选择"
    },
    "topic": "实际问题中的对称轴与最值",
    "prompt": "演出安检开始 x 分钟后，现场总人数为 −x²＋60x＋100，0≤x≤30。开放 3 条通道，每条每分钟安检 6 人。排队人数等于现场总人数减已完成安检的人数。排队人数何时最多，最多多少？",
    "options": [
      "第 21 分钟，541 人",
      "第 21 分钟，441 人",
      "第 30 分钟，460 人",
      "第 30 分钟，541 人"
    ],
    "answer": 0,
    "steps": [
      "x 分钟内已安检 3×6x＝18x 人，故排队人数 w＝−x²＋42x＋100。",
      "配方得 w＝−(x−21)²＋541，对称轴为 x＝21。",
      "21 在允许范围 [0，30] 内，抛物线开口向下，所以此时取最大值 541。"
    ]
  },
  {
    "id": "dazhou-2025-profit",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2025 四川达州中考数学 · 巴小虎销售题(3)",
      "site": "全国中考解析汇编 · 一元二次方程",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "解答小题转选择"
    },
    "topic": "利润建模与最值",
    "prompt": "一款吉祥物每件成本 30 元，售价 40 元时每天售出 60 件。售价每降低 1 元，每天多售 10 件。求让日利润最大的每件售价和最大利润。",
    "options": [
      "37 元，630 元",
      "39 元，630 元",
      "38 元，640 元",
      "40 元，600 元"
    ],
    "answer": 2,
    "steps": [
      "设每件降价 t 元。单件利润为 10−t，日销量为 60＋10t。",
      "日利润 W＝(10−t)(60＋10t)＝−10(t−2)²＋640。",
      "t＝2 符合降价情境，此时 W 最大是 640 元，对应售价 40−2＝38 元。"
    ]
  },
  {
    "id": "guangdong-2024-function-values",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2024 广东中考数学",
      "site": "教习网 · 二次函数图象与性质",
      "url": "https://jx.panqjy.cn/doc-16699784.html"
    },
    "topic": "根据图象比较函数值",
    "prompt": "点 (0，y₁)、(1，y₂)、(2，y₃) 都在函数 y＝x² 的图象上。三者的大小关系是哪一项？",
    "options": [
      "y₃＞y₂＞y₁",
      "y₂＞y₁＞y₃",
      "y₁＞y₃＞y₂",
      "y₃＞y₁＞y₂"
    ],
    "answer": 0,
    "steps": [
      "图象上的点满足 y＝x²。将横坐标 0、1、2 依次代入，得到 y₁＝0、y₂＝1、y₃＝4。",
      "所以从大到小为 y₃、y₂、y₁。"
    ]
  },
  {
    "id": "baotou-2024-function-shift",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2024 内蒙古包头中考数学",
      "site": "教习网 · 二次函数图象与性质",
      "url": "https://jx.panqjy.cn/doc-16699784.html"
    },
    "topic": "图象平移与顶点式",
    "prompt": "将 y＝x²＋2x 的抛物线竖直向下移动 2 个单位。新抛物线的顶点式是哪一个？",
    "options": [
      "y＝(x＋1)²−3",
      "y＝(x＋1)²−2",
      "y＝(x−1)²−3",
      "y＝(x−1)²−2"
    ],
    "answer": 0,
    "steps": [
      "先配方：原式可写成 y＝(x＋1)²−1。",
      "向下移动时横坐标不变，每个点的纵坐标减 2，所以新式是 y＝(x＋1)²−3。"
    ]
  },
  {
    "id": "yancheng-2025-interval",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2025 江苏盐城中考数学",
      "site": "二次函数图象与性质 · 真题与期末卷汇编",
      "url": "https://www.scribd.com/document/1073414921/",
      "formatting": "填空转选择"
    },
    "topic": "闭区间内的最值",
    "prompt": "当 0≤x≤4 时，函数 y＝x²−2x−3 的取值范围是什么？",
    "options": [
      "−4≤y≤5",
      "−3≤y≤5",
      "−4≤y≤4",
      "−3≤y≤4"
    ],
    "answer": 0,
    "steps": [
      "配方得 y＝(x−1)²−4。顶点 x＝1 落在区间内，开口向上，因此最小值为 −4。",
      "最大值出现在离对称轴更远的端点。x＝0 时 y＝−3，x＝4 时 y＝5。",
      "所以 y 的取值范围为 [−4，5]。"
    ]
  },
  {
    "id": "shaanxi-2025-decreasing",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2025 陕西中考数学",
      "site": "二次函数图象与性质 · 真题与期末卷汇编",
      "url": "https://www.scribd.com/document/1073414921/"
    },
    "topic": "增减性、对称轴与最大值",
    "prompt": "二次函数 y＝ax²＋bx−3 在 x＞0 的区间上始终递减。下列哪项结论一定成立？",
    "options": [
      "ab＜0",
      "顶点在第四象限",
      "方程 ax²＋bx＋1＝0 无实数根",
      "该函数的最大值至少为 −3"
    ],
    "answer": 3,
    "steps": [
      "如果 a＞0，越过对称轴后函数必然最终递增，故 a＜0。图象开口向下，一定有最大值。",
      "代入 x＝0 得 y＝−3，而最大值至少等于任意一个函数值，所以最大值不小于 −3。",
      "例如 a＝−1、b＝0 就满足递减条件，能同时排除其他三个说法：ab＝0、顶点在 y 轴上、−x²＋1＝0 有两个实根。"
    ]
  },
  {
    "id": "guangzhou-2025term-vertex",
    "chapter": 5,
    "source": {
      "type": "区校试卷",
      "label": "2025–2026 广东广州九上期末 · 二次函数题(1)",
      "site": "二次函数图象与性质 · 真题与期末卷汇编",
      "url": "https://www.scribd.com/document/1073414921/",
      "formatting": "解答小题转选择"
    },
    "topic": "由顶点和交点求解析式",
    "prompt": "一条抛物线经过 y 轴上的点 A(0，−2)，顶点为 B(1，−3)。它的解析式是什么？",
    "options": [
      "y＝−(x−1)²−3",
      "y＝(x＋1)²−3",
      "y＝(x−1)²−3",
      "y＝2(x−1)²−3"
    ],
    "answer": 2,
    "steps": [
      "由顶点 B(1，−3)，设 y＝a(x−1)²−3。",
      "代入 A(0，−2) 得 −2＝a−3，故 a＝1。"
    ]
  },
  {
    "id": "xuzhou-2025term-coefficients",
    "chapter": 5,
    "source": {
      "type": "区校试卷",
      "label": "2025–2026 江苏徐州九上期末",
      "site": "二次函数图象与性质 · 真题与期末卷汇编",
      "url": "https://www.scribd.com/document/1073414921/",
      "formatting": "填空转选择"
    },
    "topic": "待定系数法",
    "prompt": "已知函数 y＝ax²＋bx 的图象经过 (2，6) 和 (4，4)，求该函数的解析式。",
    "options": [
      "y＝x²−x",
      "y＝−x²＋5x",
      "y＝−x²＋4x",
      "y＝−2x²＋7x"
    ],
    "answer": 1,
    "steps": [
      "代入两点得 4a＋2b＝6，16a＋4b＝4。",
      "将第一式乘 2 后从第二式中减去，得 8a＝−8，所以 a＝−1。",
      "回代得 b＝5，解析式为 y＝−x²＋5x。"
    ]
  },
  {
    "id": "quzhou-2022-parameter-minimum",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2022 浙江衢州中考数学",
      "site": "二次函数图象与性质 · 真题与期末卷汇编",
      "url": "https://www.scribd.com/document/1073414921/"
    },
    "topic": "开口方向与参数分类",
    "prompt": "已知 y＝a(x−1)²−a，a≠0。在 −1≤x≤4 内，y 的最小值是 −4。a 的可能值有哪些？",
    "options": [
      "1/2 或 4",
      "4/3 或 −1/2",
      "−4/3 或 4",
      "−1/2 或 4"
    ],
    "answer": 3,
    "steps": [
      "在给定区间内，(x−1)² 最小为 0（x＝1），最大为 9（x＝4），因此 (x−1)²−1 的范围是 [−1，8]。",
      "若 a＞0，最小值为 −a，解 −a＝−4 得 a＝4。",
      "若 a＜0，乘负数会使大小顺序反转，最小值为 8a，解 8a＝−4 得 a＝−1/2。"
    ]
  },
  {
    "id": "quzhou-2023-compare",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2023 浙江衢州中考数学",
      "site": "二次函数图象与性质 · 真题与期末卷汇编",
      "url": "https://www.scribd.com/document/1073414921/"
    },
    "topic": "图象比较与两点约束",
    "prompt": "二次函数 y＝ax²−4ax（a＜0）经过 A(m，y₁) 和 B(2m，y₂)。两点都在直线 y＝−3a 的上方，且 y₁＞y₂。求 m 的范围。",
    "options": [
      "1＜m＜3/2",
      "4/3＜m＜2",
      "4/3＜m＜3/2",
      "m＞2"
    ],
    "answer": 2,
    "steps": [
      "图象在 y＝−3a 上方等价于 a(x−1)(x−3)＞0。a＜0，故 1＜x＜3。分别代入 m、2m 并取交集，得到 1＜m＜3/2。",
      "y₁−y₂＝a·m(4−3m)。由 m＞1 和 a＜0，y₁＞y₂ 要求 4−3m＜0，即 m＞4/3。",
      "取交集得到 4/3＜m＜3/2。"
    ]
  },
  {
    "id": "longling-2026-15-2",
    "chapter": 6,
    "source": {
      "type": "区校试卷",
      "label": "2026 深圳龙岗龙岭初中九上期中 · 第15题(2)",
      "site": "出卷网 · 龙岭初中期中卷",
      "url": "https://www.chujuan.cn/paper/view-8378210.shtml",
      "formatting": "解答小题转选择"
    },
    "topic": "不放回抽取",
    "prompt": "盒内有 4 张等可能抽到的卡片，其中醒狮 2 张、客家凉帽 1 张、沙头角鱼灯 1 张。连续抽两张，第一张不放回。两张图案不同的概率是多少？",
    "options": [
      "1/2",
      "3/4",
      "5/6",
      "2/3"
    ],
    "answer": 2,
    "steps": [
      "两张醒狮分别记作狮甲、狮乙。按先后顺序，每张首抽卡都可以接 3 张其他卡，一共 4×3＝12 种等可能结果。",
      "图案相同只可能是两张醒狮，顺序有“狮甲→狮乙”和“狮乙→狮甲”两种。",
      "用补集计算：1−2/12＝5/6。"
    ]
  },
  {
    "id": "longling-2026-12",
    "chapter": 6,
    "source": {
      "type": "区校试卷",
      "label": "2026 深圳龙岗龙岭初中九上期中 · 第12题",
      "site": "出卷网 · 龙岭初中期中卷",
      "url": "https://www.chujuan.cn/paper/view-8378210.shtml",
      "formatting": "填空转选择"
    },
    "topic": "用频率估计概率",
    "prompt": "育苗试验记录了如下数据。用表中的频率估计一株菜苗发芽的概率，哪个数合适？\n抽取株数：50，100，200，500，800，1000\n发芽株数：47，95，190，473，761，949",
    "options": [
      "0.90",
      "0.94",
      "0.95",
      "1.00"
    ],
    "answer": 2,
    "steps": [
      "样本较大时，频率更适合用于估计。后三项分别为 473/500＝0.946、761/800≈0.951、949/1000＝0.949。",
      "这几项在 0.95 附近稳定，因此选约 0.95。"
    ]
  },
  {
    "id": "shanghai-2025-cards",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2025 上海中考数学",
      "site": "全国中考真题汇编 · 概率",
      "url": "https://www.yeyulingfeng.com/wendang/621348.html",
      "formatting": "填空转选择"
    },
    "topic": "等可能事件",
    "prompt": "甲手中的四张牌分别写着 1、2、3、4，乙手中的四张牌写着 2、4、6、8。甲从乙手中等概率抽一张，数字与甲自己手中某张牌相同的概率是多少？",
    "options": [
      "1/4",
      "1/2",
      "3/4",
      "2/3"
    ],
    "answer": 1,
    "steps": [
      "乙手中可能抽到的数字共有 4 个，每个等可能。",
      "能在甲手中匹配到的数字为 2 和 4，一共 2 个，所求概率为 2/4＝1/2。"
    ]
  },
  {
    "id": "lanzhou-2025-pinyin",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2025 甘肃兰州中考数学",
      "site": "全国中考真题汇编 · 概率",
      "url": "https://www.yeyulingfeng.com/wendang/621348.html"
    },
    "topic": "分别抽取",
    "prompt": "一盒有 d、t、l 三张声母卡，另一盒有 a、e、i 三张韵母卡。各等概率抽一张，组成“德”的声母与韵母组合的概率为多少？",
    "options": [
      "1/6",
      "1/3",
      "2/9",
      "1/9"
    ],
    "answer": 3,
    "steps": [
      "每个声母都能搭配 3 种韵母，两盒抽取共有 3×3＝9 种等可能结果。",
      "“德”的声母为 d，韵母为 e，只有 (d，e) 符合，概率为 1/9。"
    ]
  },
  {
    "id": "weifang-2024-caps",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2024 山东潍坊中考数学",
      "site": "全国中考真题汇编 · 概率",
      "url": "https://www.yeyulingfeng.com/wendang/621348.html",
      "formatting": "填空转选择"
    },
    "topic": "列表法与排列",
    "prompt": "红、黄、蓝三支笔的笔芯与笔帽原先同色。把三个笔帽随机重新盖到三支笔上，每支笔恰好一个帽。三个笔帽都与笔芯异色的概率为多少？",
    "options": [
      "1/3",
      "1/6",
      "1/2",
      "2/3"
    ],
    "answer": 0,
    "steps": [
      "按红笔、黄笔、蓝笔的顺序记录笔帽颜色，共 3×2×1＝6 种等可能排列。",
      "三支都配错的排列只有“黄、蓝、红”和“蓝、红、黄”。",
      "符合条件的有 2 种，所以概率是 2/6＝1/3。"
    ]
  },
  {
    "id": "shaanxi-2025-topics",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2025 陕西中考数学 · 研究方向题(2)",
      "site": "全国中考真题汇编 · 概率",
      "url": "https://www.yeyulingfeng.com/wendang/621348.html",
      "formatting": "解答小题转选择"
    },
    "topic": "放回抽取",
    "prompt": "五张同样的卡片上分别是五个不同的研究方向。第一组随机抽一张后放回并重新洗匀，第二组再随机抽一张。两组抽到不同方向的概率是多少？",
    "options": [
      "1/5",
      "4/5",
      "4/25",
      "3/5"
    ],
    "answer": 1,
    "steps": [
      "按第一组、第二组记录抽取结果，共有 5×5＝25 种等可能结果。",
      "固定第一组的方向，第二组有 4 种选法与之不同，所以有 5×4＝20 种符合条件。",
      "概率为 20/25＝4/5。"
    ]
  },
  {
    "id": "lianyungang-2025-white",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2025 江苏连云港中考数学 · 摸球题(2)",
      "site": "全国中考真题汇编 · 概率",
      "url": "https://www.yeyulingfeng.com/wendang/621348.html",
      "formatting": "解答小题转选择"
    },
    "topic": "两次独立抽取",
    "prompt": "袋内有 1 个红球、3 个白球，小球除了颜色都相同。随机摸一球，记录颜色后放回摇匀，再摸一球。两次都摸到白球的概率是多少？",
    "options": [
      "3/8",
      "1/2",
      "3/4",
      "9/16"
    ],
    "answer": 3,
    "steps": [
      "把 4 个球逐一编号。放回后仍有 4 个球可抽，两次共有 4×4＝16 种等可能有序结果。",
      "当两次均为白球时，每次都有 3 种选择，有利结果共 3×3＝9 种。",
      "两次均为白球的概率是 9/16。"
    ]
  },
  {
    "id": "qingdao-2024-fair-game",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2024 山东青岛中考数学 · 摸牌题(2)",
      "site": "全国中考真题汇编 · 概率",
      "url": "https://www.yeyulingfeng.com/wendang/621348.html",
      "formatting": "解答小题转选择"
    },
    "topic": "游戏公平性",
    "prompt": "甲、乙轮流从写有 1、2、3 的三张牌中各抽一张，甲抽后放回并洗匀。两数和大于 4 算甲赢，小于 4 算乙赢，等于 4 则重来。哪项判断正确？",
    "options": [
      "甲更容易赢，第一次抽牌有优势",
      "乙更容易赢，小于 4 的组合有 4 种",
      "公平，双方每轮获胜各有 3 种等可能组合",
      "公平，因为每轮都能决出胜负"
    ],
    "answer": 2,
    "steps": [
      "一轮共有 9 种等可能组合。和大于 4 的有 (2，3)、(3，2)、(3，3)；和小于 4 的有 (1，1)、(1，2)、(2，1)。",
      "和等于 4 的 3 种不分胜负，重来仍使用同一规则。",
      "双方各有 3 种获胜组合，胜率相同，游戏公平。"
    ]
  },
  {
    "id": "gansu-2024-odd-sum",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2024 甘肃中考数学 · 摸球题(1)",
      "site": "全国中考真题汇编 · 概率",
      "url": "https://www.yeyulingfeng.com/wendang/621348.html",
      "formatting": "解答小题转选择"
    },
    "topic": "不放回与奇偶性",
    "prompt": "袋里有同样大小的 4 个球，编号 1、2、3、4。甲乙各随机摸一球，两个人不会摸到同一个球。规定号码之和为奇数时甲获胜。甲获胜的概率为多少？",
    "options": [
      "1/2",
      "1/3",
      "2/3",
      "3/4"
    ],
    "answer": 2,
    "steps": [
      "按两人先后记号，样本空间有 4×3＝12 种等可能结果。",
      "和为奇数需要一奇一偶。甲奇乙偶有 2×2 种，甲偶乙奇也有 2×2 种。",
      "甲获胜的概率为 8/12＝2/3。"
    ]
  },
  {
    "id": "guizhou-2025-coin-frequency",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2025 贵州中考数学",
      "site": "全国中考真题汇编 · 概率",
      "url": "https://www.yeyulingfeng.com/wendang/621348.html",
      "formatting": "原表节录"
    },
    "topic": "大量试验中的频率",
    "prompt": "抛掷一枚质地不均匀的棋子。累计抛 500、1000、2000、5000 次时，正面出现次数依次为 275、550、1100、2750。正面朝上的概率约为多少？",
    "options": [
      "0.50",
      "0.55",
      "0.58",
      "0.60"
    ],
    "answer": 1,
    "steps": [
      "大样本的频率分别是 275/500、550/1000、1100/2000、2750/5000，均等于 0.55。",
      "观察到频率稳定在 0.55，可以用它估计概率。棋子质地不均匀，不能按 0.50 计算。"
    ]
  },
  {
    "id": "jining-2024-rhombus-midpoint",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2024 山东济宁中考数学 · 第4题",
      "site": "二一教育 · 济宁中考卷",
      "url": "https://zy.21cnjy.com/20860748"
    },
    "topic": "菱形与三角形中位线",
    "prompt": "菱形 ABCD 的两条对角线相交于 O，E 是 AB 的中点。若 OE＝3，则菱形的边长是？",
    "options": [
      "6",
      "8",
      "10",
      "12"
    ],
    "answer": 0,
    "steps": [
      "菱形的对角线互相平分，所以 O 是 AC 的中点。",
      "在 △ABC 中，E、O 分别是 AB、AC 的中点，EO 是中位线，所以 BC＝2EO＝6。"
    ]
  },
  {
    "id": "luzhou-2025-rectangle-property",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 四川泸州中考数学",
      "site": "全国中考真题汇编 · 特殊的四边形",
      "url": "https://www.yeyulingfeng.com/wendang/354641.html"
    },
    "topic": "矩形和菱形的性质",
    "prompt": "下列哪一条是矩形一定具备，而菱形未必具备的性质？",
    "options": [
      "两条对角线等长",
      "两条对角线互相平分",
      "两条对角线互相垂直",
      "两组对角分别相等"
    ],
    "answer": 0,
    "steps": [
      "矩形的对角线互相平分且等长。菱形的对角线互相平分且垂直，长度可以不同。",
      "B 和 D 是平行四边形共有的性质。C 是菱形的性质，一般矩形的对角线不会垂直。"
    ]
  },
  {
    "id": "daxinganling-2024-square-from-rhombus",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2024 黑龙江大兴安岭中考数学",
      "site": "教习网 · 正方形中考真题汇编",
      "url": "https://jx.panqjy.cn/doc-18683019.html",
      "formatting": "原卷填空题转选择。"
    },
    "topic": "由菱形判定正方形",
    "prompt": "已知菱形 ABCD 的两条对角线 AC、BD 交于 O。再补充哪一条条件，就能判定 ABCD 是正方形？",
    "options": [
      "AO＝OC",
      "AC⊥BD",
      "AB＝BC",
      "AC＝BD"
    ],
    "answer": 3,
    "steps": [
      "菱形已经具备对角线互相平分、对角线互相垂直、邻边相等这三个性质。",
      "加上 AC＝BD 后，这个平行四边形也是矩形。同时具有菱形和矩形的性质，所以它是正方形。"
    ]
  },
  {
    "id": "liaoning-2026-rectangle-bisector",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2026 辽宁中考数学 · 第10题",
      "site": "出卷网 · 辽宁中考卷",
      "url": "https://www.chujuan.cn/paper/view-7790876.shtml",
      "formatting": "将原卷尺规作图改写为垂直平分线，并按点位重绘。"
    },
    "topic": "矩形、垂直平分线与面积",
    "prompt": "矩形 ABCD 中，AB＝10、BC＝6。以 B 为圆心、AB 为半径作弧，弧交边 CD 于 E。线段 CE 的垂直平分线与 BE 交于 P。△BCP 的面积是多少？",
    "options": [
      "12",
      "16",
      "24",
      "30"
    ],
    "answer": 0,
    "steps": [
      "半径 BE＝10，且 BC⊥CE。由勾股定理，CE＝√(10²−6²)＝8。",
      "P 在 CE 的垂直平分线上，故 P 到 BC 的垂直距离等于 CE 的一半，即 4。",
      "以 BC 为底，△BCP 的面积为 6×4÷2＝12。"
    ],
    "diagram": {
      "src": "diagrams/rectangle-bisector.svg",
      "alt": "矩形 ABCD 上边 CD 的部分线段 CE 的垂直平分线与斜线 BE 交于 P，三角形 BCP 涂色。"
    }
  },
  {
    "id": "chengdu-2024-rectangle-diagonals",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2024 四川成都中考数学",
      "site": "中考复习资料 · 矩形、菱形、正方形",
      "url": "https://www.yeyulingfeng.com/wendang/384456.html"
    },
    "topic": "矩形对角线",
    "prompt": "矩形 ABCD 的 AC、BD 是两条对角线。以下哪一式一定成立？",
    "options": [
      "AB＝AD",
      "AC⊥BD",
      "AC＝BD",
      "∠ACB＝∠ACD"
    ],
    "answer": 2,
    "steps": [
      "矩形的两条对角线等长，所以 AC＝BD。",
      "一般矩形的邻边可以不等长，对角线也不一定垂直或平分顶角。只有正方形同时具备这些性质。"
    ]
  },
  {
    "id": "zhijin-2025-rhombus-angle-mock",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 贵州织金中考模拟数学",
      "site": "二一教育 · 四边形专题训练",
      "url": "https://zy.21cnjy.com/23782528"
    },
    "topic": "菱形对角线平分角",
    "prompt": "菱形 ABCD 的两条对角线交于 O。过 O 作 AB 的垂线，垂足为 E。已知 ∠BCD＝50°，求 ∠BOE。",
    "options": [
      "24°",
      "25°",
      "40°",
      "65°"
    ],
    "answer": 1,
    "steps": [
      "菱形的相邻内角互补，∠ABC＝180°−50°＝130°。",
      "BO 平分 ∠ABC，因此 ∠OBE＝65°。在直角三角形 BOE 中，∠BOE＝90°−65°＝25°。"
    ]
  },
  {
    "id": "enshi-2024-rectangle-reflection",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2024 湖北恩施中考数学 · 折叠题第(1)问",
      "site": "矩形真题汇编 · 解析版",
      "url": "https://www.yeyulingfeng.com/wendang/453604.html",
      "formatting": "原卷解答题转选择。"
    },
    "topic": "折叠与等腰三角形",
    "prompt": "矩形 ABCD 中，E 在 AD 的中点。沿 BE 折叠，D 对应到 D′。若 ∠DED′＝70°，求 ∠DAD′。",
    "options": [
      "20°",
      "25°",
      "35°",
      "55°"
    ],
    "answer": 2,
    "steps": [
      "折叠保长度，ED′＝ED。E 是 AD 的中点，又有 EA＝ED，所以 EA＝ED′。",
      "∠AED′＝180°−70°＝110°。等腰三角形 AED′ 的两个底角各为 35°，而 A 处的底角就是 ∠DAD′。"
    ]
  },
  {
    "id": "wuxi-2025-rectangle-congruence",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 江苏无锡中考数学 · 矩形证明题第(1)问",
      "site": "矩形真题汇编 · 解析版",
      "url": "https://www.yeyulingfeng.com/wendang/453604.html",
      "formatting": "原卷证明题转为选择判定依据。"
    },
    "topic": "矩形性质与全等判定",
    "prompt": "在矩形 ABCD 中，E 在 CB 延长线上，F 在 BC 延长线上，且 BE＝CF。证明 △ABE 与 △DCF 全等，可直接用哪组数据和判定方法？",
    "options": [
      "AB＝DC，∠ABE＝∠DCF，BE＝CF，用边角边",
      "AB＝DC，BE＝CF，用两边相等",
      "∠ABE＝∠DCF，BE＝CF，用一角一边",
      "∠ABE＝∠DCF，所以只用角相等即可"
    ],
    "answer": 0,
    "steps": [
      "矩形的对边等长且相邻边垂直，故 AB＝DC，∠ABE＝∠DCF＝90°。",
      "把题设的 BE＝CF 加上去，两个角恰好是两组对应边的夹角，直接用 SAS。"
    ]
  },
  {
    "id": "zhejiang-2025-square-wing-angle",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 浙江中考数学 · 机翼题第(2)问",
      "site": "教习网 · 正方形中考真题汇编",
      "url": "https://jx.panqjy.cn/doc-18683019.html",
      "formatting": "原卷解答题转选择。"
    },
    "topic": "正方形与等腰三角形的角度",
    "prompt": "从正方形 ABCD 的纸板上剪机翼，顶点 E 在对角线 BD 上。若 DE＝DA，求机翼角 ∠BAE。",
    "options": [
      "15°",
      "22.5°",
      "30°",
      "45°"
    ],
    "answer": 1,
    "steps": [
      "正方形的对角线 BD 平分 D 处的直角，所以 ∠ADE＝45°。",
      "△ADE 的 DA＝DE，故 ∠DAE＝(180°−45°)÷2＝67.5°。",
      "用 ∠DAB＝90° 减去 ∠DAE，得到 ∠BAE＝22.5°。"
    ]
  },
  {
    "id": "zhejiang-2025-rhombus-perimeter-mock",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江中考模拟数学",
      "site": "二一教育 · 四边形专题训练",
      "url": "https://zy.21cnjy.com/23782528",
      "formatting": "选项按网页练习格式重排。"
    },
    "topic": "由周长和面积反求菱形对角线",
    "prompt": "某菱形的周长是 20、面积是 24。两条对角线的长度之和为多少？",
    "options": [
      "7",
      "10",
      "12",
      "14"
    ],
    "answer": 3,
    "steps": [
      "设两条对角线的半长为 x、y。菱形的边长是 5，对角线垂直且平分，所以 x²＋y²＝25。",
      "由菱形面积公式，24＝(2x)(2y)÷2＝2xy，于是 (x＋y)²＝25＋24＝49。",
      "x＋y＝7，因此全长之和为 2×7＝14。"
    ]
  },
  {
    "id": "shanghai-2024-equal-roots",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2024 上海中考数学",
      "site": "全国中考解析汇编 · 一元二次方程",
      "url": "https://www.renrendoc.com/paper/502053960.html"
    },
    "topic": "判断两个相等实数根",
    "prompt": "下列方程中，哪一个有两个相等的实数根？",
    "options": [
      "x²−6x＝0",
      "x²−9＝0",
      "x²−6x＋6＝0",
      "x²−6x＋9＝0"
    ],
    "answer": 3,
    "steps": [
      "前三个方程的判别式分别为 36、36、12，均大于零，所以都有两个不相等的实数根。",
      "第四个方程左边正好是 (x−3)²，因此 x＝3 是重根。"
    ]
  },
  {
    "id": "suining-2024-discriminant-product",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2024 四川遂宁中考数学 · 实根题(2)",
      "site": "全国中考解析汇编 · 一元二次方程",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "解答小题转选择"
    },
    "topic": "根与系数的关系",
    "prompt": "已知 x²−(m＋2)x＋m−1＝0 的两根之积等于 9，m 的值是多少？",
    "options": [
      "8",
      "9",
      "10",
      "11"
    ],
    "answer": 2,
    "steps": [
      "由韦达定理，两根之积等于常数项除以二次项系数，也就是 m−1。",
      "m−1＝9 解得 m＝10。代回时判别式为 12²−4×9＝108＞0，符合实根条件。"
    ]
  },
  {
    "id": "qinghai-2025-root-substitution",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2025 青海中考数学",
      "site": "全国中考解析汇编 · 一元二次方程",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "填空转选择"
    },
    "topic": "用已知根求常数项",
    "prompt": "如果 1 是 x²−4x＋c＝0 的一个根，c 等于多少？",
    "options": [
      "−3",
      "3",
      "4",
      "5"
    ],
    "answer": 1,
    "steps": [
      "一个数是方程的根，就把它代入原方程的 x。",
      "得到 1−4＋c＝0，故 c＝3。"
    ]
  },
  {
    "id": "shanghai-2025-no-real-roots",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2025 上海中考数学",
      "site": "全国中考解析汇编 · 一元二次方程",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "填空转选择"
    },
    "topic": "无实根的参数范围",
    "prompt": "方程 2x²＋x−m＝0 没有实数根。m 应满足哪个条件？",
    "options": [
      "m＜−1/8",
      "m≤−1/8",
      "m＞−1/8",
      "m＜1/8"
    ],
    "answer": 0,
    "steps": [
      "判别式 Δ＝1²−4×2×(−m)＝1＋8m。",
      "没有实数根意味着 Δ＜0，解得 m＜−1/8。等号对应两个相等的实数根，需要排除。"
    ]
  },
  {
    "id": "neijiang-2025-real-roots-range",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2025 四川内江中考数学",
      "site": "全国中考解析汇编 · 一元二次方程",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "选项顺序整理"
    },
    "topic": "判别式与二次项非零",
    "prompt": "已知 (a−1)x²＋2x＋1＝0 是关于 x 的一元二次方程且有实根，a 的范围是什么？",
    "options": [
      "a≤2",
      "a＜2",
      "a≤2 且 a≠1",
      "a＜2 且 a≠1"
    ],
    "answer": 2,
    "steps": [
      "先由“一元二次方程”确定 a−1≠0，即 a≠1。",
      "有实根则 Δ＝4−4(a−1)＝8−4a≥0，得到 a≤2。",
      "两个条件要同时成立，所以 a≤2 且 a≠1。"
    ]
  },
  {
    "id": "meishan-2025-root-expression",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2025 四川眉山中考数学",
      "site": "全国中考解析汇编 · 一元二次方程",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "填空转选择"
    },
    "topic": "韦达定理与乘积展开",
    "prompt": "方程 x²−2x−5＝0 的两个根记作 x₁、x₂。求 (x₁＋1)(x₂＋1)。",
    "options": [
      "−5",
      "−2",
      "2",
      "8"
    ],
    "answer": 1,
    "steps": [
      "展开得 (x₁＋1)(x₂＋1)＝x₁x₂＋x₁＋x₂＋1。",
      "由韦达定理，根的和为 2，积为 −5。代入得到 −5＋2＋1＝−2。"
    ]
  },
  {
    "id": "nanchong-2025-m-square-other-root",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2025 四川南充中考数学 · 方程题(1)",
      "site": "全国中考解析汇编 · 一元二次方程",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "解答小题转选择"
    },
    "topic": "代入求参，再求另一根",
    "prompt": "如果 −1 是 (x−1)(x−2)＝m² 的一个根，另一根及 m 的取值分别是什么？",
    "options": [
      "4；m＝±√6",
      "4；m＝6",
      "2；m＝±√6",
      "−4；m＝±6"
    ],
    "answer": 0,
    "steps": [
      "代入 x＝−1，有 m²＝(−2)(−3)＝6，所以 m＝±√6。",
      "代回可整理为 x²−3x−4＝0，即 (x＋1)(x−4)＝0。",
      "已知根是 −1，另一根是 4。"
    ]
  },
  {
    "id": "weihai-2025-paths",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2025 山东威海中考数学 · 种植园题",
      "site": "全国中考解析汇编 · 一元二次方程",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "解答题转选择，图示条件文字化"
    },
    "topic": "通道宽度与舍根",
    "prompt": "矩形种植园长 20 m、宽 14 m。外围一圈和内部纵横各两条路的宽度都一样，园地分成 3×3 共 9 块，每块面积 24 m²。路宽是多少？",
    "options": [
      "0.25 m",
      "0.5 m",
      "1 m",
      "8 m"
    ],
    "answer": 1,
    "steps": [
      "设路宽为 x。横竖各扣除四条路的宽度，不含路的总面积为 (20−4x)(14−4x)。",
      "它等于 9×24＝216，整理得 2x²−17x＋8＝0，即 (2x−1)(x−8)＝0。",
      "若 x＝8，14−4x＜0，不合题意。所以路宽为 0.5 m。"
    ]
  },
  {
    "id": "guangan-2023-opposite-sign",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2023 四川广安中考数学",
      "site": "全国中考解析汇编 · 一元二次方程",
      "url": "https://www.renrendoc.com/paper/502053960.html"
    },
    "topic": "系数符号与根的判别式",
    "prompt": "若点 (a，c) 位于第四象限，关于 x 的方程 ax²＋bx＋c＝0 有怎样的实根？其中 a、b、c 均为实数。",
    "options": [
      "两个相等的实根",
      "两个不相等的实根",
      "没有实根",
      "随 b 而定"
    ],
    "answer": 1,
    "steps": [
      "第四象限意味着 a＞0、c＜0，故 ac＜0。",
      "Δ＝b²−4ac。b² 非负，−4ac 严格为正，两项相加必大于零。因此有两个不相等的实根。"
    ]
  },
  {
    "id": "suihua-2025-root-product",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2025 黑龙江绥化中考数学",
      "site": "全国中考解析汇编 · 一元二次方程",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "填空转选择"
    },
    "topic": "根据根和与根积整体求值",
    "prompt": "若 m、n 是 x²−2025x＋1＝0 的两根，则 (m＋1)(n＋1) 等于多少？",
    "options": [
      "2024",
      "2025",
      "2026",
      "2027"
    ],
    "answer": 3,
    "steps": [
      "由韦达定理 m＋n＝2025，mn＝1。",
      "把乘积展开成 mn＋m＋n＋1，代入得到 1＋2025＋1＝2027。"
    ]
  },
  {
    "id": "shenzhen-2025-mock-proportion",
    "chapter": 3,
    "source": {
      "type": "模拟卷",
      "label": "2025 广东深圳中考一模数学",
      "site": "中考复习资料 · 相似三角形",
      "url": "https://www.yeyulingfeng.com/wendang/375276.html"
    },
    "topic": "比例线段",
    "prompt": "线段 a、b、c、d 按这个顺序成比例，即 a∶b＝c∶d。若 a＝5 cm，b＝10 cm，d＝8 cm，求 c。",
    "options": [
      "2.5 cm",
      "4 cm",
      "10 cm",
      "16 cm"
    ],
    "answer": 1,
    "steps": [
      "先化简 a∶b＝5∶10＝1∶2。",
      "于是 c∶8＝1∶2，c＝4 cm。"
    ]
  },
  {
    "id": "lanzhou-2025-homothety-ray",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2025 甘肃兰州中考数学",
      "site": "全国中考真题汇编 · 相似",
      "url": "https://www.yeyulingfeng.com/wendang/622199.html",
      "formatting": "把原图的同侧关系写入题干。"
    },
    "topic": "同向位似与坐标",
    "prompt": "在直角坐标系中，△ABC 和 △A′B′C′ 以原点 O 为位似中心。B(2，0) 和对应点 B′ 在 O 的同一侧，BC∶B′C′＝1∶2。求 B′ 的坐标。",
    "options": [
      "(3，0)",
      "(4，0)",
      "(6，0)",
      "(8，0)"
    ],
    "answer": 1,
    "steps": [
      "对应边之比与到位似中心的距离之比相同，有 OB∶OB′＝1∶2。",
      "B′ 与 B 在原点同一侧，并且 OB′＝4，所以 B′＝(4，0)。"
    ]
  },
  {
    "id": "henan-2025-monument-height",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2025 河南中考数学 · 第21题(2)",
      "site": "二一教育 · 河南中考卷",
      "url": "https://zy.21cnjy.com/23274997",
      "formatting": "原卷解答题转选择并重绘示意图。"
    },
    "topic": "两组相似三角形测高",
    "prompt": "纪念碑 AB 竖在平台 BC 上，A、B、C 竖直共线。地面上 F、M、D、C 依次排列，A 的影子落在 D。竖直标杆 DE 的影子落在 F，DE＝DF＝2.1 m；DM＝1 m，观察者眼睛 N 在 M 正上方 1.2 m，N、E、A 共线，N 与 B 等高。求纪念碑 AB 的高度。",
    "options": [
      "18.5 m",
      "21 m",
      "22 m",
      "19.8 m"
    ],
    "answer": 3,
    "steps": [
      "同一时刻阳光平行，直角三角形 ACD 和 EDF 相似，故 CA∶CD＝DE∶DF＝1。",
      "把 C 到 M 的距离记为 x。CD＝x−1，故 CA＝x−1。视线从 N 到 E 每水平走 1 m 升高 2.1−1.2＝0.9 m，因此从 N 到 A 升高 0.9x m。",
      "CA＝1.2＋0.9x，联立 x−1＝1.2＋0.9x 得 x＝22。CA＝21，扣掉高 1.2 m 的平台，AB＝19.8 m。"
    ],
    "diagram": {
      "src": "diagrams/monument-similarity.svg",
      "alt": "地面上 F、M、D、C 从左至右，N、E、A 在同一视线上，B 和 N 同高。两条虚线分别是标杆和纪念碑上的投影光线。"
    }
  },
  {
    "id": "tianshui-2026-homothety-edge",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 甘肃天水中考数学 · 第6题",
      "site": "天水中考卷（解析版）",
      "url": "https://www.yeyulingfeng.com/wendang/91845270.html",
      "formatting": "选项顺序已调整。"
    },
    "topic": "位似比与边长",
    "prompt": "四边形 ABCD 和 A′B′C′D′ 以原点 O 为位似中心。B′(2，0)，B(4，0)，A′B′＝√5，求 AB。",
    "options": [
      "3",
      "4",
      "3√5",
      "2√5"
    ],
    "answer": 3,
    "steps": [
      "OB＝4，OB′＝2，所以从小图到大图的倍数为 4÷2＝2。",
      "对应边按相同比例放大，AB＝2A′B′＝2√5。"
    ]
  },
  {
    "id": "huzhou-2025-crossed-ruler-mock",
    "chapter": 3,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江湖州中考一模数学",
      "site": "二一教育 · 浙江中考一模汇编",
      "url": "https://zy.21cnjy.com/23166372",
      "formatting": "选项顺序已调整。"
    },
    "topic": "边角边相似与测内径",
    "prompt": "两根直木棍 AC、BD 交于 O，且 OA＝OB、OC＝OD、OB＝3OD。用这把 X 形工具测瓶子，测得 CD＝3 cm。求底部内径 AB。",
    "options": [
      "9 cm",
      "6 cm",
      "12 cm",
      "15 cm"
    ],
    "answer": 0,
    "steps": [
      "∠AOB 与 ∠COD 是对顶角。OA∶OC＝OB∶OD＝3∶1，按边角边判定 △AOB∽△COD。",
      "底边 AB 和 CD 对应，所以 AB＝3CD＝9 cm。"
    ]
  },
  {
    "id": "qingyuan-2025-homothety-opposite-mock",
    "chapter": 3,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江庆元中考一模数学",
      "site": "二一教育 · 浙江中考一模汇编",
      "url": "https://zy.21cnjy.com/23166372",
      "formatting": "把 A 在负半轴的原图信息写入题干。"
    },
    "topic": "反方向位似",
    "prompt": "以原点 O 为位似中心，点 B(−6，3) 对应到 B′(2，−1)。同一次位似中，点 A 在 x 轴负半轴，且 AA′＝12。求 A 的坐标。",
    "options": [
      "(−6，0)",
      "(−9，0)",
      "(−8，0)",
      "(−7，0)"
    ],
    "answer": 1,
    "steps": [
      "B′＝−⅓B，说明两对应点在原点两侧，且每一点到原点的距离缩为原来的 ⅓。",
      "OA＋OA′＝12，OA∶OA′＝3∶1，得 OA＝9。A 在负半轴，坐标为 (−9，0)。"
    ]
  },
  {
    "id": "ningbo-2025-lens-mock",
    "chapter": 3,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江宁波中考一模数学",
      "site": "二一教育 · 浙江中考一模汇编",
      "url": "https://zy.21cnjy.com/23166372",
      "formatting": "把原卷光路图用点位关系表述，选项按网页格式整理。"
    },
    "topic": "两组相似三角形与透镜成像",
    "prompt": "蜡烛 AB、透镜 OE、像 CD 都垂直于主光轴，B、O、F、D 依次位于光轴上。AE 平行于光轴，A、O、C 共线，E、F、C 共线。若焦距 OF＝10 cm、物距 OB＝15 cm，像高 CD 是物高 AB 的几倍？",
    "options": [
      "½",
      "⅔",
      "2",
      "3"
    ],
    "answer": 2,
    "steps": [
      "△ABO∽△CDO，所以 CD∶AB＝OD∶OB。另有 △EOF∽△CDF，得到 CD∶OE＝DF∶OF。",
      "OE＝AB。设 DF＝t，则 (10＋t)÷15＝t÷10，解得 t＝20。",
      "CD∶AB＝20÷10＝2。"
    ]
  },
  {
    "id": "yuyao-2025-angle-bisector-scale-mock",
    "chapter": 3,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江余姚中考一模数学",
      "site": "二一教育 · 浙江中考一模汇编",
      "url": "https://zy.21cnjy.com/23166372",
      "formatting": "原卷填空题转选择。"
    },
    "topic": "由面积比求对应角平分线",
    "prompt": "两个相似三角形的面积之比为 9∶16。小三角形一条内角平分线长 3 cm，求大三角形对应的角平分线长。",
    "options": [
      "3 cm",
      "16/3 cm",
      "4 cm",
      "6 cm"
    ],
    "answer": 2,
    "steps": [
      "面积比是相似比的平方，故两三角形的相似比为 3∶4。",
      "对应的角平分线随三角形按同样比例放大，所以大三角形该角平分线长 3×4÷3＝4 cm。"
    ]
  },
  {
    "id": "xihu-2025-triangle-double-mock",
    "chapter": 3,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江杭州西湖区中考一模数学 · 第20题(3)",
      "site": "二一教育 · 浙江中考一模汇编",
      "url": "https://zy.21cnjy.com/23166372",
      "formatting": "保留原卷第(3)问，附前一问结论，转为选择。"
    },
    "topic": "从等边三角形到相似",
    "prompt": "△ABC 中，∠BAC＝120°。点 B、E、F、C 依次在同一直线上，AE＝AF，∠EAF＝60°。已知 BE＝2、EF＝3；前一问已证 △ABE∽△CAF。求 CF。",
    "options": [
      "3",
      "4",
      "4.5",
      "6"
    ],
    "answer": 2,
    "steps": [
      "AE＝AF，且夹角 60°，因此 △AEF 是等边三角形，AE＝AF＝EF＝3。",
      "按 △ABE∽△CAF 的字母顺序，BE 对应 AF，AE 对应 CF，所以 BE÷AF＝AE÷CF。",
      "代入 2÷3＝3÷CF，得到 CF＝9÷2＝4.5。"
    ]
  },
  {
    "id": "qiantang-2025-diagonals-mock",
    "chapter": 3,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江杭州钱塘区中考一模数学 · 第21题(2)",
      "site": "二一教育 · 浙江中考一模汇编",
      "url": "https://zy.21cnjy.com/23166372",
      "formatting": "保留原卷第(2)问，附前一问结论，转为选择。"
    },
    "topic": "根据对应顺序列比例",
    "prompt": "四边形 ABCD 中，F 在 BD 上。已知 △ABF∽△ACD，前一问已证 △ABC∽△AFD。若 BC＝4、AD＝9、DF＝6，求 AC。",
    "options": [
      "6",
      "4",
      "8",
      "12"
    ],
    "answer": 0,
    "steps": [
      "用前一问的结论 △ABC∽△AFD，A 对应 A，B 对应 F，C 对应 D。",
      "所以 BC∶FD＝AC∶AD。代入 4∶6＝AC∶9，求得 AC＝6。"
    ]
  },
  {
    "id": "yangzhou-2026-triangular-front",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2026 江苏扬州中考数学 · 第4题",
      "site": "扬州中考卷（解析版）",
      "url": "https://www.yeyulingfeng.com/wendang/91855046.html"
    },
    "topic": "从主视图辨认几何体",
    "prompt": "某几何体从正面看是一个等腰三角形。它可能是哪一种几何体？",
    "options": [
      "长方体",
      "圆柱",
      "圆锥",
      "球"
    ],
    "answer": 2,
    "steps": [
      "竖直摆放的圆锥从正面看，两边为等长的轮廓，底边为底面直径的投影，所以能得到等腰三角形。",
      "常见摆放下长方体和圆柱的侧面轮廓是矩形，球从任一方向看都是圆。"
    ]
  },
  {
    "id": "xiamen-2023-hand-shadow-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2023 福建厦门中考模拟预测",
      "site": "中考投影与视图 · 真题和模拟解析",
      "url": "https://www.yeyulingfeng.com/wendang/495747.html",
      "formatting": "原图给出的测距方向用文字交代。"
    },
    "topic": "中心投影中的影高倍数",
    "prompt": "玩手影时，手距平整的墙面 1 m，沿垂直墙面的方向，灯距手 2 m。手和墙都不动。如果把墙上的影高变成原来的两倍，灯与手的距离要怎样调整？",
    "options": [
      "减少 3/2 m",
      "增加 3/2 m",
      "减少 5/3 m",
      "增加 5/3 m"
    ],
    "answer": 0,
    "steps": [
      "手和影子平行，灯光形成的两三角形相似。原灯距墙 3 m、距手 2 m，因此影高为手高的 3/2 倍。",
      "新影高要变成手高的 3 倍。设新灯距手 d m，则 (d＋1)÷d＝3，得 d＝1/2。",
      "灯距手从 2 m 调到 1/2 m，要减少 3/2 m。"
    ]
  },
  {
    "id": "hefei-2023-ball-shadow-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2023 安徽合肥中考一模数学",
      "site": "中考投影与视图 · 真题和模拟解析",
      "url": "https://www.yeyulingfeng.com/wendang/495747.html"
    },
    "topic": "点光源与物体远近",
    "prompt": "球位于固定灯泡下方，灯泡照出的影子落在水平地面。球竖直下降时，影子的大小怎样变化？",
    "options": [
      "由大变小",
      "由小变大",
      "保持原大小",
      "无法确定"
    ],
    "answer": 0,
    "steps": [
      "灯泡可看成点光源。物体离灯泡近时，挡住的光线张角较大，在同一地面上形成的影子较大。",
      "球下降时离灯泡更远，挡住的光线张角缩小，影子也随之缩小。"
    ]
  },
  {
    "id": "jiaxing-2023-coordinate-shadow-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2023 浙江嘉兴中考一模数学",
      "site": "中考投影与视图 · 真题和模拟解析",
      "url": "https://www.yeyulingfeng.com/wendang/495747.html"
    },
    "topic": "中心投影与一次函数",
    "prompt": "坐标系中，点光源 P(2，4) 照向木杆 AB。A(1，2)，B(4，1)。木杆在 x 轴上的投影长度是多少？",
    "options": [
      "4",
      "14/3",
      "9/2",
      "5"
    ],
    "answer": 1,
    "steps": [
      "影子的两端分别是射线 PA、PB 与 x 轴的交点。PA 的直线方程是 y＝2x，先得到 A′(0，0)。",
      "PB 的斜率为 (1−4)÷(4−2)＝−3/2，方程为 y＝−(3/2)x＋7，令 y＝0 得 B′(14/3，0)。",
      "两点都在 x 轴上，横坐标相减即得 14/3。"
    ]
  },
  {
    "id": "haidian-2023-pentagonal-projection-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2023 北京海淀中考二模数学",
      "site": "中考投影与视图 · 真题和模拟解析",
      "url": "https://www.yeyulingfeng.com/wendang/495747.html",
      "formatting": "将原卷图形选项改用文字表述。"
    },
    "topic": "正投影与底面的形状",
    "prompt": "一个正五棱柱竖直摆放，两个底面与桌面平行。光线垂直于桌面、由上向下照射，它在桌面上的正投影是哪种图形？",
    "options": [
      "正三角形",
      "正五边形",
      "长方形",
      "正六边形"
    ],
    "answer": 1,
    "steps": [
      "正投影的光线与桌面垂直，沿竖直方向看，五棱柱上、下底的轮廓重合。",
      "底面是正五边形，且与投影面平行，所以投影保留这个形状和大小。"
    ]
  },
  {
    "id": "baise-2023-rectangle-projection-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2023 广西百色校联考中考一模数学",
      "site": "中考投影与视图 · 真题和模拟解析",
      "url": "https://www.yeyulingfeng.com/wendang/495747.html"
    },
    "topic": "矩形的正投影",
    "prompt": "一张矩形纸片可摆成不同角度。它在平面上的正投影绝不可能是哪一种？",
    "options": [
      "矩形",
      "平行四边形",
      "线段",
      "点"
    ],
    "answer": 3,
    "steps": [
      "与投影面平行时，纸片仍投成矩形；倾斜时，投影可为平行四边形。",
      "纸片所在平面垂直投影面时，纸片像从侧边看一样投成一条线段。矩形有两个不同的边方向，不能同时沿一个方向都缩成一个点。"
    ]
  },
  {
    "id": "suzhou-2023-square-projection-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2023 江苏苏州中考二模数学",
      "site": "中考投影与视图 · 真题和模拟解析",
      "url": "https://www.yeyulingfeng.com/wendang/495747.html",
      "formatting": "原卷解答题转选择，原图角度用文字表述。"
    },
    "topic": "倾斜正方形的投影面积",
    "prompt": "边长 10 cm 的正方形纸板 ABCD 投到一个平面上。AD、BC 平行于投影面，而 AB 与正投影方向的锐角为 45°。求正投影的面积。",
    "options": [
      "25√2 cm²",
      "50 cm²",
      "50√2 cm²",
      "100 cm²"
    ],
    "answer": 2,
    "steps": [
      "AD 和 BC 平行于投影面，投影长度保留为 10 cm。AB 与 AD 垂直，且 AD 平行于投影面，投影后的两条对应边仍垂直。",
      "AB 的投影长为 10×sin45°＝5√2 cm；也可以从 45° 的直角三角形中求出。",
      "投影矩形的面积为 10×5√2＝50√2 cm²。"
    ]
  },
  {
    "id": "tongren-2023-sundial-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2023 贵州铜仁中考一模数学",
      "site": "中考投影与视图 · 真题和模拟解析",
      "url": "https://www.yeyulingfeng.com/wendang/495747.html",
      "formatting": "原卷填空题转选择。"
    },
    "topic": "辨别日晷的投影",
    "prompt": "太阳照在日晷上，晷针的影子随时间在晷面上移动。按产生影子的光线分类，这是什么投影？",
    "options": [
      "平行投影",
      "中心投影",
      "灯泡的点光源投影",
      "无法判断投影类型"
    ],
    "answer": 0,
    "steps": [
      "在日晷周围这一小段范围内，太阳光可近似看成一束平行光线。",
      "由平行光线形成的影子属于平行投影。中心投影中的光线则从一个有限距离的点光源向外散开。"
    ]
  },
  {
    "id": "ningxia-2023-cuboid-views-area",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2023 宁夏中考数学",
      "site": "中考投影与视图 · 真题和模拟解析",
      "url": "https://www.yeyulingfeng.com/wendang/495747.html",
      "formatting": "原卷三视图上的尺寸用文字说明。"
    },
    "topic": "用主视图和左视图推断俯视图",
    "prompt": "一个长方体的主视图是边长 a 的正方形，左视图面积为 a²＋a。它的俯视图面积是多少？",
    "options": [
      "a²＋a",
      "2a²",
      "a²＋2a＋1",
      "2a²＋a"
    ],
    "answer": 0,
    "steps": [
      "主视图给出长和高，二者都是 a。左视图是宽乘高，所以宽为 (a²＋a)÷a＝a＋1。",
      "俯视图面积是长乘宽，即 a(a＋1)＝a²＋a。"
    ]
  },
  {
    "id": "jining-2023-combined-views-area",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2023 山东济宁中考数学",
      "site": "教习网 · 济宁中考卷",
      "url": "https://jx.panqjy.cn/doc-15501549.html",
      "formatting": "三视图尺寸用文字说明，并按原卷数据重绘。"
    },
    "topic": "由三视图求组合体表面积",
    "prompt": "某几何体的主视图和左视图相同，都是上方的等腰三角形接下方矩形；它们的公共边长为 6。三角形两腰长 4，下面的矩形高 4，俯视图为直径 6 的圆。求几何体的外表面积。",
    "options": [
      "39π",
      "45π",
      "48π",
      "54π"
    ],
    "answer": 1,
    "steps": [
      "三视图对应上方圆锥和下方圆柱。两部分接合处的圆面在内部，外表面包括两个侧面及下底。",
      "半径为 3，圆锥侧面积 π×3×4＝12π；圆柱侧面积 2π×3×4＝24π。",
      "下底面积 π×3²＝9π，因此总面积为 12π＋24π＋9π＝45π。"
    ],
    "diagram": {
      "src": "diagrams/cone-cylinder-views.svg",
      "alt": "主视图、左视图都是等腰三角形在矩形上方，三角形腰长 4，矩形高 4，公共边长 6。俯视图是圆形。"
    }
  },
  {
    "id": "harbin-2025-parabola-vertex",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2025 黑龙江哈尔滨中考数学 · 第6题",
      "site": "二一教育 · 哈尔滨中考卷",
      "url": "https://zy.21cnjy.com/24281612"
    },
    "topic": "由顶点式读坐标",
    "prompt": "抛物线 y＝−½(x−3)²＋4 的顶点在哪里？",
    "options": [
      "(3，4)",
      "(−3，4)",
      "(−3，−4)",
      "(3，−4)"
    ],
    "answer": 0,
    "steps": [
      "顶点式 y＝a(x−h)²＋k 对应的顶点是 (h，k)。",
      "把平方项变为 0 需要 x＝3，此时 y＝4，所以顶点为 (3，4)。"
    ]
  },
  {
    "id": "wuhu-2025term-complete-square",
    "chapter": 5,
    "source": {
      "type": "区校试卷",
      "label": "2025–2026 安徽芜湖九上期末数学",
      "site": "学科网讲义转载 · 二次函数真题与模拟卷",
      "url": "https://www.scribd.com/document/1073414921/",
      "formatting": "原卷填空题转选择。"
    },
    "topic": "用配方法写顶点式",
    "prompt": "把 y＝x²−4x＋3 改写成顶点式，哪一个结果正确？",
    "options": [
      "y＝(x＋2)²−1",
      "y＝(x−2)²＋3",
      "y＝(x−2)²−1",
      "y＝(x−4)²＋3"
    ],
    "answer": 2,
    "steps": [
      "把一次项系数 −4 的一半 −2 用进平方，(x−2)²＝x²−4x＋4。",
      "原常数项只有 3，需再减 1，所以原式是 (x−2)²−1。"
    ]
  },
  {
    "id": "huaian-2025-parameter-at-point",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2025 江苏淮安中考数学 · 二次函数题第(1)问",
      "site": "学科网讲义转载 · 二次函数真题与模拟卷",
      "url": "https://www.scribd.com/document/1073414921/",
      "formatting": "原卷填空小问转选择。"
    },
    "topic": "代入图象上的点求参数",
    "prompt": "二次函数 y＝½x²−mx＋m−1 的图象经过 (2，−1)。求 m。",
    "options": [
      "−2",
      "−1",
      "1",
      "2"
    ],
    "answer": 3,
    "steps": [
      "把 x＝2、y＝−1 代入，得 −1＝½×4−2m＋m−1。",
      "右边化为 1−m，所以 m＝2。"
    ]
  },
  {
    "id": "nanjing-2025term-interval",
    "chapter": 5,
    "source": {
      "type": "区校试卷",
      "label": "2025–2026 江苏南京九上期末数学 · 二次函数题第(3)问",
      "site": "学科网讲义转载 · 二次函数真题与模拟卷",
      "url": "https://www.scribd.com/document/1073414921/",
      "formatting": "原卷填空小问转选择。"
    },
    "topic": "利用对称性判断取值范围",
    "prompt": "一个二次函数在 x＝0、1、2、3、4 时的函数值依次为 4、1、0、1、m。要使 y＜4，x 应满足什么条件？",
    "options": [
      "0≤x≤4",
      "0＜x＜4",
      "x＜0 或 x＞4",
      "1＜x＜3"
    ],
    "answer": 1,
    "steps": [
      "x＝1、3 处函数值相等，所以对称轴是 x＝2。x＝2 时 y＝0，向右一单位 y＝1，故 y＝(x−2)²。",
      "由 (x−2)²＜4 得 −2＜x−2＜2，所以 0＜x＜4。x＝0、4 都取等号，应排除。"
    ]
  },
  {
    "id": "ganzhou-2025term-formula",
    "chapter": 5,
    "source": {
      "type": "区校试卷",
      "label": "2025–2026 江西赣州九上期末数学 · 二次函数题第(2)问",
      "site": "学科网讲义转载 · 二次函数真题与模拟卷",
      "url": "https://www.scribd.com/document/1073414921/",
      "formatting": "原卷解答题转选择。"
    },
    "topic": "由表格确定对称轴和解析式",
    "prompt": "二次函数在 x＝−1、0、1、2、3 时的值依次是 0、−3、−4、−3、m。这个函数的解析式是哪一个？",
    "options": [
      "y＝(x＋1)²−4",
      "y＝(x−1)²−4",
      "y＝(x−1)²−3",
      "y＝−(x−1)²−4"
    ],
    "answer": 1,
    "steps": [
      "x＝0 与 x＝2 处相等，故对称轴是 x＝1。由表格得顶点为 (1，−4)。",
      "设 y＝a(x−1)²−4。代入 (0，−3)，得 a＝1。"
    ]
  },
  {
    "id": "zhejiang-2025-reflect-translate-mock",
    "chapter": 5,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江中考模拟预测数学",
      "site": "学科网讲义转载 · 二次函数真题与模拟卷",
      "url": "https://www.scribd.com/document/1073414921/"
    },
    "topic": "由对称轴确定平移量",
    "prompt": "把抛物线 y＝x²＋4x−10 水平平移。平移前后的两条抛物线关于直线 x＝1 对称，原抛物线要向右平移多远？",
    "options": [
      "4 个单位",
      "5 个单位",
      "6 个单位",
      "7 个单位"
    ],
    "answer": 2,
    "steps": [
      "原式配成 y＝(x＋2)²−14，对称轴为 x＝−2。",
      "关于 x＝1 对称后，对称轴从 x＝−2 变为 x＝4。顶点横坐标也向右移动 4−(−2)＝6。"
    ]
  },
  {
    "id": "lishui-2025-shifted-product-mock",
    "chapter": 5,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江丽水中考二模数学",
      "site": "学科网讲义转载 · 二次函数真题与模拟卷",
      "url": "https://www.scribd.com/document/1073414921/"
    },
    "topic": "代入特殊横坐标比较大小",
    "prompt": "二次函数 y＝a(x−m＋1)(x−m−3)＋k 经过 (m，s)、(m＋4，t)。下面对 k、s、t 排序的判断，哪组正确？",
    "options": [
      "a＞0 时 s＜k＜t；a＜0 时 s＞k＞t",
      "a＞0 时 t＜k＜s；a＜0 时 t＞k＞s",
      "a＞0 时 k＜s＜t；a＜0 时 k＞s＞t",
      "a＞0 时 s＜t＜k；a＜0 时 s＞t＞k"
    ],
    "answer": 0,
    "steps": [
      "代 x＝m，得 s＝k−3a；代 x＝m＋4，得 t＝k＋5a。",
      "a＞0 时，s 在 k 下方而 t 在上方；a＜0 时，两边顺序反过来。"
    ]
  },
  {
    "id": "hangzhou-2025-negate-maximum-mock",
    "chapter": 5,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江杭州中考三模数学",
      "site": "学科网讲义转载 · 二次函数真题与模拟卷",
      "url": "https://www.scribd.com/document/1073414921/",
      "formatting": "原卷填空题转选择。"
    },
    "topic": "函数取反后最大值变最小值",
    "prompt": "已知 f(x)＝−ax²＋bx＋2 的最大值是 4。求 g(x)＝a(x＋1)²−b(x＋1)−2 的最小值。",
    "options": [
      "−4",
      "−2",
      "2",
      "4"
    ],
    "answer": 0,
    "steps": [
      "先把 f 的自变量换成 x＋1，再取相反数，正好得到 g(x)＝−f(x＋1)。",
      "x＋1 仍能取任意实数，f(x＋1) 的最大值依旧是 4。所有函数值取相反数后，最小值为 −4。"
    ]
  },
  {
    "id": "zhejiang-2026-downward-translation-roots",
    "chapter": 5,
    "source": {
      "type": "模拟卷",
      "label": "2026 浙江中考一模数学 · 抛物线题第(2)问",
      "site": "学科网讲义转载 · 二次函数真题与模拟卷",
      "url": "https://www.scribd.com/document/1073414921/",
      "formatting": "原卷解答题转选择。"
    },
    "topic": "竖直平移后求交点距离",
    "prompt": "把抛物线 y＝ax²−4ax＋3a＋1（a＜0）向下平移 1 个单位。新图象与 x 轴交于 A、B，求线段 AB 的长。",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": 1,
    "steps": [
      "向下平移只将表达式的常数项减 1，新式为 y＝a(x²−4x＋3)＝a(x−1)(x−3)。",
      "在 x 轴上 y＝0，且 a≠0，因此横坐标为 1、3，距离为 3−1＝2。"
    ]
  },
  {
    "id": "henan-2025-translation-range-width",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2025 河南中考数学 · 第22题(3)",
      "site": "二一教育 · 河南中考卷",
      "url": "https://zy.21cnjy.com/23274997",
      "formatting": "原卷第(3)问转选择，前两问的条件保留。"
    },
    "topic": "二次函数在固定区间的最大最小值",
    "prompt": "二次函数 y＝ax²＋bx−2 在 x＝−2、0、1 处的值分别为 −2、−2、1。把它的图象向右平移 n 个单位（n＞0）。若平移后在 0≤x≤3 上的最大、最小值相差 5，n 的全部取值是？",
    "options": [
      "只有 1＋√5",
      "只有 4−√5",
      "1＋√5 或 4−√5",
      "√5 或 3−√5"
    ],
    "answer": 2,
    "steps": [
      "代入 (−2，−2) 和 (1，1) 得 4a−2b＝0，a＋b＝3，所以 a＝1、b＝2。原函数是 y＝(x＋1)²−3。",
      "右移后顶点横坐标为 h＝n−1。若 h≤0 或 h≥3，两个端点的函数值至少相差 9，不满足题意。",
      "顶点在区间内，差值为 max(h²，(3−h)²)。令最远的端点距顶点 √5，得 h＝√5 或 h＝3−√5，因此 n＝1＋√5 或 4−√5。"
    ]
  },
  {
    "id": "shenzhen-2025-03-book",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2025 深圳中考数学 · 第3题",
      "site": "深圳中考原卷（PDF）",
      "url": "https://img.gaokaozhitongche.com/resource/pdf/paper/202507/20250701063517_Peuwhs.pdf"
    },
    "topic": "等可能事件",
    "prompt": "从《九章算术》《周髀算经》《孙子算经》《算法统宗》四本书里等可能选出一本，抽到《九章算术》的概率为多少？",
    "options": [
      "1/2",
      "1/3",
      "1/4",
      "2/3"
    ],
    "answer": 2,
    "steps": [
      "一共四种等可能的选书结果。",
      "恰好选中《九章算术》只有一种结果，概率为 1÷4＝1/4。"
    ]
  },
  {
    "id": "nanjing-2024-two-red",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2024 江苏南京中考数学 · 摸球题(2)",
      "site": "全国中考真题汇编 · 概率",
      "url": "https://www.yeyulingfeng.com/wendang/621348.html",
      "formatting": "解答小题转选择"
    },
    "topic": "两个袋子各抽一次",
    "prompt": "甲袋有 2 个红球和 1 个白球，乙袋有 1 个红球和 1 个白球。球除颜色外相同，从两袋各随机摸 1 个，两个都是红球的概率是多少？",
    "options": [
      "1/2",
      "1/3",
      "1/6",
      "2/3"
    ],
    "answer": 1,
    "steps": [
      "按实体球编号。甲袋有 3 种结果，乙袋有 2 种，配对后共 6 种等可能结果。",
      "甲袋任一红球都可与乙袋唯一的红球配对，共 2 种。所求概率为 2/6＝1/3。"
    ]
  },
  {
    "id": "qiqihar-2025-eggs",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2025 黑龙江齐齐哈尔中考数学",
      "site": "全国中考真题汇编 · 概率",
      "url": "https://www.yeyulingfeng.com/wendang/621348.html",
      "formatting": "选项整理"
    },
    "topic": "重复试验的两步列举",
    "prompt": "假设每枚鸟卵孵出的雏鸟为雌、雄的概率相同。两枚鸟卵均成功孵化时，两只雏鸟都是雄鸟的概率为多少？",
    "options": [
      "1/4",
      "1/3",
      "1/2",
      "3/4"
    ],
    "answer": 0,
    "steps": [
      "按两枚卵的顺序记录结果，分别是雌雌、雌雄、雄雌、雄雄。",
      "按题设的等可能模型，四种结果中仅一种为雄雄，概率为 1/4。"
    ]
  },
  {
    "id": "changchun-2025-circle-exits",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2025 吉林长春中考数学 · 环岛出口题",
      "site": "全国中考真题汇编 · 概率",
      "url": "https://www.yeyulingfeng.com/wendang/621348.html",
      "formatting": "解答题转选择"
    },
    "topic": "列表法与同一出口",
    "prompt": "两辆车驶入环岛，各自从 A、B、C 三个出口随机选一个驶出。两辆车恰好走同一出口的概率是多少？",
    "options": [
      "1/9",
      "1/6",
      "2/3",
      "1/3"
    ],
    "answer": 3,
    "steps": [
      "按两辆车的顺序记出口，共 3×3＝9 种等可能搭配。",
      "同一出口只有 (A，A)、(B，B)、(C，C) 三种，所以概率 3/9＝1/3。"
    ]
  },
  {
    "id": "ziyang-2025-same-gender",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2025 四川资阳中考数学 · 锻炼项目题(3)",
      "site": "全国中考真题汇编 · 概率",
      "url": "https://www.yeyulingfeng.com/wendang/621348.html",
      "formatting": "解答小题转选择"
    },
    "topic": "不放回抽取同类",
    "prompt": "一个田径小组中有 2 名男生和 2 名女生。从 4 人中随机选 2 人参赛，两人性别相同的概率是多少？",
    "options": [
      "1/2",
      "1/3",
      "1/4",
      "2/3"
    ],
    "answer": 1,
    "steps": [
      "四人任取两人共有 6 个等可能小组。按性别分，有一组全男、一组全女、四组一男一女。",
      "两组满足题意，故概率是 2/6＝1/3。"
    ]
  },
  {
    "id": "anshan-2023-estimate-count",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2023 辽宁鞍山中考数学",
      "site": "全国中考真题汇编 · 概率",
      "url": "https://www.yeyulingfeng.com/wendang/621348.html",
      "formatting": "填空转选择"
    },
    "topic": "由频率反推数量",
    "prompt": "袋中共 12 个球，只有红、白两色，球的其他特征相同。每次随机摸一个，记色后放回，共做 200 次，红球出现 50 次。估计袋里红球有几个？",
    "options": [
      "2 个",
      "3 个",
      "4 个",
      "6 个"
    ],
    "answer": 1,
    "steps": [
      "红球出现的频率是 50/200＝1/4，可以用它估计单次摸中红球的概率。",
      "故红球约占总数的 1/4，估计为 12×1/4＝3 个。"
    ]
  },
  {
    "id": "guizhou-2024-basketball-probability",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2024 贵州中考数学",
      "site": "全国中考真题汇编 · 概率",
      "url": "https://www.yeyulingfeng.com/wendang/621348.html"
    },
    "topic": "估计概率与单次结果",
    "prompt": "大量定点投篮训练后，用频率估计某同学的投中概率为 0.4。哪项说法成立？",
    "options": [
      "投一次可能投中，也可能不中",
      "投一次一定投中",
      "投十次必定投中四次",
      "投四次必定投中一次"
    ],
    "answer": 0,
    "steps": [
      "0.4 介于 0 和 1 之间，单次投中是随机事件。",
      "概率描述长期趋势，少量试验的命中次数可能上下波动，不能由 0.4 得出必中的次数。"
    ]
  },
  {
    "id": "yangzhou-2024-cap-frequency",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2024 江苏扬州中考数学",
      "site": "全国中考真题汇编 · 概率",
      "url": "https://www.yeyulingfeng.com/wendang/621348.html",
      "formatting": "填空转选择，原表节录"
    },
    "topic": "用大样本估计概率",
    "prompt": "反复抛掷瓶盖。累计抛 50、500、1000、3000、5000 次时，盖面朝上的次数分别为 28、264、527、1587、2650。盖面朝上的概率估计值是多少？保留两位小数。",
    "options": [
      "0.50",
      "0.53",
      "0.56",
      "0.60"
    ],
    "answer": 1,
    "steps": [
      "计算几组较大样本的频率：527/1000＝0.527，1587/3000＝0.529，2650/5000＝0.530。",
      "频率在 0.53 附近稳定，较合理的概率估计值是 0.53。"
    ]
  },
  {
    "id": "suining-2025-model-sample",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2025 四川遂宁中考数学 · 模具设计题末问",
      "site": "全国中考真题汇编 · 概率",
      "url": "https://www.yeyulingfeng.com/wendang/621348.html",
      "formatting": "解答小题转选择"
    },
    "topic": "抽取指定组合",
    "prompt": "从甲、乙、丙、丁四位同学中随机选两位参加交流。恰好选中甲和丙的概率是多少？",
    "options": [
      "1/4",
      "1/3",
      "1/6",
      "1/2"
    ],
    "answer": 2,
    "steps": [
      "两人组成的小组不分先后，可列出甲乙、甲丙、甲丁、乙丙、乙丁、丙丁六组。",
      "其中仅甲丙一组符合题意，所以概率为 1/6。"
    ]
  },
  {
    "id": "shaanxi-2024-two-events",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2024 陕西中考数学 · 摸球题(1)(2)",
      "site": "全国中考真题汇编 · 概率",
      "url": "https://www.yeyulingfeng.com/wendang/621348.html",
      "formatting": "原题两个小问合并转选择"
    },
    "topic": "频率与理论概率",
    "prompt": "袋中有 3 红、1 白、1 黄共 5 个球，除颜色外都相同。每次摸球后放回。实际摸 10 次有 3 次是黄球。依次求这次试验摸黄球的频率、另做两次都摸到红球的概率。",
    "options": [
      "3/10，9/25",
      "1/5，9/25",
      "3/10，3/5",
      "1/5，3/10"
    ],
    "answer": 0,
    "steps": [
      "已做试验的黄球频率用实际次数计算：3÷10＝3/10。",
      "另做两次时，红球的单次概率由袋中比例决定，为 3/5。每次都放回，因此两次都红的概率为 (3/5)²＝9/25。"
    ]
  },
  {
    "id": "yibin-2026-rhombus-root-area",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2026 四川宜宾中考数学 · 菱形对角线题",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html"
    },
    "topic": "由两条对角线的积算面积",
    "prompt": "菱形的两条对角线长度恰好是方程 x²−9x＋14＝0 的两根。它的面积是多少？",
    "options": [
      "7",
      "9",
      "14",
      "28"
    ],
    "answer": 0,
    "steps": [
      "方程可分解成 (x−2)(x−7)＝0，两条对角线长为 2 和 7。",
      "菱形面积等于两条对角线乘积的一半，得 2×7÷2＝7。"
    ]
  },
  {
    "id": "yunnan-2025-rectangle-perimeters",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 云南中考数学 · 矩形证明题(2)",
      "site": "二一教育 · 浙江中考几何真题讲解",
      "url": "https://zy.21cnjy.com/25256956",
      "formatting": "原解答小问转选择"
    },
    "topic": "用周长差求矩形边长",
    "prompt": "在直角三角形 ABC 中，∠ABC＝90°，O 为 AC 中点。延长 BO 至 D，使 OD＝OB。已知 △BOC 的周长比 △AOB 多 2，四边形 ABCD 的周长是 28，求 AC。",
    "options": [
      "8",
      "10",
      "12",
      "14"
    ],
    "answer": 1,
    "steps": [
      "AC、BD 互相平分，ABCD 是平行四边形。再由 ∠ABC＝90°，知它是矩形。",
      "两个小三角形的周长相减时，BO 相消，OA 与 OC 也相消，留下 BC−AB＝2。矩形半周长给出 AB＋BC＝14。",
      "得 AB＝6，BC＝8。由勾股定理，AC＝√(36＋64)＝10。"
    ]
  },
  {
    "id": "neimenggu-2025-lawn-area",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 内蒙古中考数学 · 矩形草坪题",
      "site": "二一教育 · 四边形真题课件",
      "url": "https://zy.21cnjy.com/24782241",
      "formatting": "保留原题条件，选项按网页格式整理"
    },
    "topic": "用三角形中位线求草坪面积",
    "prompt": "在矩形草坪 ABCD 中，两条对角线交于 O，H 是 BC 的中点。已知 OH＝20 m、AD＝30 m，草坪面积是多少？",
    "options": [
      "600 m²",
      "900 m²",
      "1000 m²",
      "1200 m²"
    ],
    "answer": 3,
    "steps": [
      "O 是 AC 的中点。在 △ABC 中，OH 是中位线，所以 AB＝2OH＝40 m。",
      "矩形面积为 AB×AD＝40×30＝1200 m²。"
    ]
  },
  {
    "id": "suihua-2025-rectangle-cross-area",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 黑龙江绥化中考数学 · 矩形对角线夹角题",
      "site": "二一教育 · 特殊的平行四边形真题与模拟",
      "url": "https://zy.21cnjy.com/25030261",
      "formatting": "选项按网页格式整理"
    },
    "topic": "用对角线和夹角求面积",
    "prompt": "矩形的一条对角线长为 10，两条对角线相交时有一个角为 60°。求矩形面积。",
    "options": [
      "25",
      "25√3",
      "50",
      "50√3"
    ],
    "answer": 1,
    "steps": [
      "设两条对角线交于 O，它们各被平分，四条半对角线均长 5。取夹角为 60° 的两条半对角线，它们与一条边构成等边三角形。",
      "这条矩形边长 5，另一边由勾股定理得 5√3，面积是 25√3。"
    ]
  },
  {
    "id": "guangan-2025-square-inner-perimeter",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 四川广安中考数学 · 正方形解答题(2)",
      "site": "二一教育 · 四边形真题课件",
      "url": "https://zy.21cnjy.com/24782241",
      "formatting": "原解答小问转选择"
    },
    "topic": "两条对角线与内部菱形",
    "prompt": "正方形 ABCD 的对角线 BD 长 10，E、F 在 BD 上，且 DE＝BF。若四边形 AECF 的周长是 4√34，求 EF。",
    "options": [
      "3",
      "4",
      "6",
      "8"
    ],
    "answer": 2,
    "steps": [
      "设正方形中心为 O。DE＝BF 使 E、F 关于 O 对称，AC 与 EF 也互相垂直，所以 AECF 四边等长。",
      "AE＝√34，AO＝5。由直角三角形 AOE 的勾股定理，OE＝√(34−25)＝3。",
      "EF＝2OE＝6。"
    ]
  },
  {
    "id": "nanan-2025-square-midpoint-perpendicular",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 重庆南岸区中考二模 · 正方形垂线题",
      "site": "二一教育 · 四边形模拟卷题摘录",
      "url": "https://zy.21cnjy.com/23782528",
      "formatting": "图中点位在题干写明，选项按网页格式整理"
    },
    "topic": "用中点与垂直条件确定长度",
    "prompt": "正方形 ABCD 的边长为 3，E 在对角线 AC 上。过 E 作 BE 的垂线，交 CD 于 F、交 BC 的延长线于 G。若 F 是 EG 中点，求 EG。",
    "options": [
      "4",
      "5",
      "√17",
      "2√5"
    ],
    "answer": 3,
    "steps": [
      "取 A(0，0)、B(3，0)、C(3，3)、D(0，3)，令 E(t，t)。F 的纵坐标为 3，又是中点，所以 G＝(3，6−t)。",
      "EG 的斜率为 2，BE 与它垂直，因此 t/(t−3)＝−1/2，解得 t＝1。",
      "E(1，1)、G(3，5) 的水平差为 2、竖直差为 4，故 EG＝2√5。"
    ]
  },
  {
    "id": "xinchang-2025-square-midpoint-segments",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江新昌中考二模 · 正方形中点题",
      "site": "二一教育 · 特殊的平行四边形真题与模拟",
      "url": "https://zy.21cnjy.com/25030261",
      "formatting": "选项按网页格式整理"
    },
    "topic": "垂直关系与双重面积",
    "prompt": "正方形 ABCD 的面积为 20，E、F 分别为 AB、AD 的中点。CE 与 BF 相交于 G，求 BG。",
    "options": [
      "1",
      "2",
      "√5",
      "5"
    ],
    "answer": 1,
    "steps": [
      "AB＝BC，AF＝BE，且 A、B 处都是直角，故 △ABF≌△BCE。有 ∠ABF＝∠BCE，从而 BF⊥CE。",
      "正方形边长 2√5，BE＝√5，故 CE＝5。用两种方式计算 △BCE 的面积，CE×BG＝BE×BC。",
      "因此 BG＝(√5×2√5)/5＝2。"
    ]
  },
  {
    "id": "pinghu-2025-square-perpendicular-length",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江平湖中考二模 · 正方形垂线题",
      "site": "二一教育 · 特殊的平行四边形真题与模拟",
      "url": "https://zy.21cnjy.com/25030261",
      "formatting": "选项按网页格式整理"
    },
    "topic": "旋转角关系与勾股定理",
    "prompt": "正方形 ABCD 的边长为 6，E 在 BC 上，且 CE＝2BE。过 B 作 AE 的垂线，交 CD 于 G。求 AG。",
    "options": [
      "2√10",
      "4√2",
      "2√13",
      "6√2"
    ],
    "answer": 2,
    "steps": [
      "由 BE＋CE＝6 得 BE＝2。由 AE⊥BG 和 AB⊥BC，得 ∠BAE＝∠CBG。",
      "△ABE 和 △BCG 都是直角三角形，且 AB＝BC，可证两三角形全等，得到 CG＝BE＝2，所以 DG＝4。",
      "在直角三角形 ADG 中，AG＝√(6²＋4²)＝2√13。"
    ]
  },
  {
    "id": "ningbo-2025-rectangle-diagonal-angle",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江宁波中考一模 · 矩形对角线角度题",
      "site": "二一教育 · 特殊的平行四边形真题与模拟",
      "url": "https://zy.21cnjy.com/25030261",
      "formatting": "原填空题转选择"
    },
    "topic": "从垂线找对角线夹角",
    "prompt": "矩形 ABCD 的两条对角线相交于 O。过 D 作 DE⊥AC，垂足 E 在 OC 上，已知 ∠BDE＝20°，求 ∠ACB。",
    "options": [
      "20°",
      "30°",
      "35°",
      "55°"
    ],
    "answer": 2,
    "steps": [
      "在直角三角形 DOE 中，∠DOE＝70°。沿对角线看，△BOC 中的 ∠BOC＝110°。",
      "矩形的对角线等长且互相平分，故 OB＝OC。两个底角各为 (180°−110°)/2＝35°。"
    ]
  },
  {
    "id": "quanzhou-2025-square-cross-angle",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 福建泉州中考模拟 · 正方形证明题",
      "site": "二一教育 · 四边形真题与模拟解析",
      "url": "https://zy.21cnjy.com/24725521",
      "formatting": "原证明题转为选择关键全等关系"
    },
    "topic": "正方形的等角与全等",
    "prompt": "正方形 ABCD 的对角线交于 O，E 在边 BC 上，F 在边 CD 上，且 ∠EOF＝90°。原题要求证明 CE＝DF。哪一组全等关系可直接得到它？",
    "options": [
      "△COE≌△DOF",
      "△COE≌△COF",
      "△BOE≌△DOF",
      "△CEO≌△DFO，因为有一条直角边"
    ],
    "answer": 0,
    "steps": [
      "正方形两条半对角线 OC、OD 相等，且 ∠OCE＝∠ODF＝45°。",
      "∠COD 和 ∠EOF 都是 90°，减掉公共的 ∠COF 可得 ∠COE＝∠DOF。",
      "由角边角判定 △COE≌△DOF，所以 CE＝DF。"
    ]
  },
  {
    "id": "yangzhou-2026-discriminant",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 江苏扬州中考数学 · 第5题",
      "site": "扬州中考原卷及解析",
      "url": "https://www.yeyulingfeng.com/wendang/91855046.html"
    },
    "topic": "证明判别式恒正",
    "prompt": "关于 x 的方程 x²＋kx−1＝0，k 可为任意实数。它的根是什么情况？",
    "options": [
      "有两个不相等的实数根",
      "有两个相等的实数根",
      "没有实数根",
      "必须先知道 k 才能判断"
    ],
    "answer": 0,
    "steps": [
      "判别式为 k²−4×1×(−1)＝k²＋4。",
      "任意实数的平方都不小于 0，所以判别式至少为 4，恒有两个不相等的实数根。"
    ]
  },
  {
    "id": "shanxi-2026-butterfly-production",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 山西中考数学 · 仿生蝴蝶飞行器题",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html"
    },
    "topic": "两次相同增长率",
    "prompt": "一种仿生蝴蝶飞行器 3 月份生产 1200 台，5 月份生产 1600 台。若这两个月产量的月平均增长率为 x，应列哪个方程？",
    "options": [
      "1200(1＋x)＝1600",
      "1200(1＋2x)＝1600",
      "1200(1＋x)²＝1600",
      "1600(1−x)²＝1200"
    ],
    "answer": 2,
    "steps": [
      "4 月产量为 1200(1＋x)，5 月要在这个产量上再乘一次 (1＋x)。",
      "两次增长的基数不同，因此列 1200(1＋x)²＝1600。"
    ]
  },
  {
    "id": "taiwan-2026-two-roots-expression",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 台湾地区初中教育会考数学 · 两根求值题",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html"
    },
    "topic": "提公因式后分辨两根大小",
    "prompt": "方程 2x(x＋7)−10(x＋7)＝0 的两根为 a、b，且 a＞b。求 a＋2b。",
    "options": [
      "−13",
      "−9",
      "−4",
      "−3"
    ],
    "answer": 1,
    "steps": [
      "提取公因式，得到 (x＋7)(2x−10)＝0。",
      "根为 −7 和 5，故 a＝5、b＝−7，所求为 5＋2×(−7)＝−9。"
    ]
  },
  {
    "id": "hubei-2026-league-equation",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 湖北中考数学 · 楚超联赛题",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html"
    },
    "topic": "单循环比赛次数",
    "prompt": "楚超联赛有 n 支球队参赛。常规赛中每两支球队只比赛一场，一共 136 场，应列哪个方程？",
    "options": [
      "n(n−1)/2＝136",
      "n(n−1)＝136",
      "n(n＋1)/2＝136",
      "n(n＋1)＝136"
    ],
    "answer": 0,
    "steps": [
      "每支队的对手有 n−1 支，把各队的场次数相加得 n(n−1)。",
      "同一场在两支球队名下各数了一次，实际场次要除以 2。"
    ]
  },
  {
    "id": "anhui-2026-double-root-ratio",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 安徽中考数学 · 相等实根题",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html"
    },
    "topic": "把判别式化为完全平方",
    "prompt": "一元二次方程 ax²−bx＋b−a＝0（a≠0）有两个相等的实数根，b/a 等于多少？",
    "options": [
      "−2",
      "−1/2",
      "1/2",
      "2"
    ],
    "answer": 3,
    "steps": [
      "有重根时，判别式为 0。这里的判别式是 b²−4a(b−a)＝(b−2a)²。",
      "因此 b＝2a，再由 a≠0 得 b/a＝2。"
    ]
  },
  {
    "id": "bazhong-2026-root-squares-minimum",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 四川巴中中考数学 · 两根平方和题",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html",
      "formatting": "原填空题转选择"
    },
    "topic": "结合韦达定理和判别式求最小值",
    "prompt": "若 x₁、x₂ 是 x²−x＋t＝0 的两个实数根，x₁²＋x₂² 的最小值是多少？",
    "options": [
      "0",
      "1/4",
      "1/2",
      "1"
    ],
    "answer": 2,
    "steps": [
      "由韦达定理，x₁＋x₂＝1、x₁x₂＝t，因此 x₁²＋x₂²＝1−2t。",
      "实根条件给出 1−4t≥0，即 t≤1/4。t 取 1/4 时平方和最小，为 1−2×1/4＝1/2。"
    ]
  },
  {
    "id": "gansu-2026-equation-as-identity",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 甘肃中考数学 · 方程根代数式题",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html",
      "formatting": "原填空题转选择"
    },
    "topic": "用原方程整体代换",
    "prompt": "已知 m 是方程 x²＋2x−3＝0 的一个根。求 2m²＋4m。",
    "options": [
      "−6",
      "6",
      "3",
      "9"
    ],
    "answer": 1,
    "steps": [
      "把根 m 代入方程，得到 m²＋2m＝3。",
      "所求式子恰好是该式左边的两倍，结果为 6。"
    ]
  },
  {
    "id": "qiqihar-2026-solve-by-factoring",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 黑龙江齐齐哈尔中考数学 · 解方程题",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html",
      "formatting": "原解答题转选择"
    },
    "topic": "移项后用因式分解解方程",
    "prompt": "解方程 x²−6＝5x。两根是哪一组？",
    "options": [
      "−1 与 6",
      "1 与 −6",
      "−2 与 3",
      "−3 与 2"
    ],
    "answer": 0,
    "steps": [
      "移项成 x²−5x−6＝0。",
      "因式分解为 (x−6)(x＋1)＝0，故 x＝6 或 x＝−1。"
    ]
  },
  {
    "id": "shandong-2026-other-factor-root",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 山东中考数学 · 分解式方程题",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html",
      "formatting": "原填空题转选择"
    },
    "topic": "从乘积为零读出另一根",
    "prompt": "方程 (x−2)(x−m)＝0 的一个根是 10。它的另一个根是多少？",
    "options": [
      "−10",
      "−2",
      "0",
      "2"
    ],
    "answer": 3,
    "steps": [
      "方程两根可以直接从两个因式读出，为 2 和 m。",
      "10 与 2 不同，所以 10 只能对应 m。另一个根为 2。"
    ]
  },
  {
    "id": "nanchong-2026-double-root-ratio",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 四川南充中考数学 · 方程解答题(2)",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html",
      "formatting": "原解答小问转选择"
    },
    "topic": "用根的倍数关系列方程",
    "prompt": "x₁、x₂ 是 x²−(2k＋1)x＋k²＋k−2＝0 的两根，且 x₁＝2x₂。k 的可能取值是哪组？",
    "options": [
      "−4 或 5",
      "只能是 4",
      "4 或 −5",
      "2 或 −3"
    ],
    "answer": 2,
    "steps": [
      "设 x₂＝u，则 x₁＝2u。两根之和给出 3u＝2k＋1，两根之积给出 2u²＝k²＋k−2。",
      "代入 u＝(2k＋1)/3，整理成 k²＋k−20＝0。",
      "分解为 (k−4)(k＋5)＝0，得到 4 或 −5。此方程对任意 k 的原判别式都等于 9，两个值均满足实根条件。"
    ]
  },
  {
    "id": "shangcheng-2025-ruled-paper",
    "chapter": 3,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江杭州上城区中考一模 · 横格纸题",
      "site": "二一教育 · 浙江中考一模相似题汇编",
      "url": "https://zy.21cnjy.com/23166372",
      "formatting": "原图的横格间隔用文字写出"
    },
    "topic": "等距平行线截斜线段",
    "prompt": "横格纸上的相邻横线间距相等。线段 AC 穿过多条横线，A、B、C 依次在其中三条线上。原图中，从 A 到 B 跨过的格数与从 A 到 C 跨过的格数之比为 2∶5。若 AC＝10，求 AB。",
    "options": [
      "2",
      "4",
      "6",
      "8"
    ],
    "answer": 1,
    "steps": [
      "每相邻两条横线截得的斜线段等长，因此 AB∶AC 等于横线间隔数之比。",
      "AB＝10×2/5＝4。"
    ]
  },
  {
    "id": "guangdong-2025-homothety-grid",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2025 广东中考数学 · 位似填空题",
      "site": "夜雨聆风 · 2025 中考相似真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/622199.html",
      "formatting": "原填空题转选择，格点距离用文字写出"
    },
    "topic": "从图中对应线段读相似比",
    "prompt": "格纸上将 △AOB 放大后得到 △COD，对应顶点是 A→C、O→O、B→D，从图中读得 OB＝2、OD＝6。求原三角形与新三角形的相似比。",
    "options": [
      "1∶2",
      "1∶3",
      "1∶4",
      "1∶9"
    ],
    "answer": 1,
    "steps": [
      "按顶点对应关系，原图的 OB 对应新图的 OD。",
      "原图比新图的比例为 2∶6＝1∶3。"
    ]
  },
  {
    "id": "qinghai-2025-similar-parallel-segment",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2025 青海中考数学 · 平行截线填空题",
      "site": "夜雨聆风 · 2025 中考相似真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/622199.html",
      "formatting": "原填空题转选择，用等价的对应边比例表述"
    },
    "topic": "由分段长求对应边比",
    "prompt": "在 △ABC 中，D、E 分别在 AB、AC 上，且 DE∥BC。若 AD＝3，DB＝2，求小三角形 △ADE 与大三角形 △ABC 的对应边之比。",
    "options": [
      "2∶3",
      "2∶5",
      "3∶5",
      "3∶2"
    ],
    "answer": 2,
    "steps": [
      "DE∥BC，故 △ADE∽△ABC，对应边的比可用 AD∶AB 求出。",
      "AB＝AD＋DB＝5，所以小图与大图的边长比为 3∶5。"
    ]
  },
  {
    "id": "qiantang-2025-proportional-mean",
    "chapter": 3,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江杭州钱塘区中考一模 · 比例线段题(2)",
      "site": "二一教育 · 浙江中考一模相似题汇编",
      "url": "https://zy.21cnjy.com/23166372",
      "formatting": "原解答小问转选择"
    },
    "topic": "求两线段的比例中项",
    "prompt": "线段 a、b 满足 a∶b＝4∶1，并且 a−2b＝6。如果线段 c 是 a 与 b 的比例中项，c 等于多少？",
    "options": [
      "6",
      "3",
      "9",
      "12"
    ],
    "answer": 0,
    "steps": [
      "由 a＝4b 代入 a−2b＝6，得 b＝3、a＝12。",
      "比例中项满足 a∶c＝c∶b，故 c²＝36，长度 c＝6。"
    ]
  },
  {
    "id": "xiaoshan-2025-golden-section",
    "chapter": 3,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江杭州萧山区中考一模 · 黄金分割作图题(2)",
      "site": "二一教育 · 浙江中考一模相似题汇编",
      "url": "https://zy.21cnjy.com/23166372",
      "formatting": "原解答小问转选择，附前一问结论"
    },
    "topic": "黄金比与相似的结合",
    "prompt": "P 是线段 AB 的黄金分割点，AP＞PB。以 B 为圆心、AP 为半径所作圆弧经过 C。连接 AC、PC、BC。已知 PC＝2，并且前一问已证 △BCP∽△BAC，求 AC。",
    "options": [
      "√5−1",
      "2",
      "√5",
      "√5＋1"
    ],
    "answer": 3,
    "steps": [
      "作图给出 BC＝AP，且 AP/AB＝(√5−1)/2。",
      "相似关系给出 PC/AC＝BC/BA＝(√5−1)/2。",
      "用 PC＝2 代入并化简，得 AC＝4/(√5−1)＝√5＋1。"
    ]
  },
  {
    "id": "linan-2025-equilateral-extension",
    "chapter": 3,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江杭州临安区中考一模 · 等边三角形题",
      "site": "二一教育 · 浙江中考一模相似题汇编",
      "url": "https://zy.21cnjy.com/23166372",
      "formatting": "原填空题转选择"
    },
    "topic": "相似三角形与斜边中线",
    "prompt": "边长为 6 的等边三角形 ABC 中，D 在 AB 的延长线上，且 AB∶AD＝3∶5。过 D 作 DE⊥直线 CB，垂足为 E；F 是 DC 的中点。求 EF。",
    "options": [
      "√13",
      "√19",
      "2√19",
      "4√3"
    ],
    "answer": 1,
    "steps": [
      "作 AH⊥BC，得 BH＝3、AH＝3√3。由 AD＝10 得 BD＝4。",
      "△DEB∽△AHB，相似比 BD∶AB＝2∶3，故 BE＝2、DE＝2√3。E 在 CB 的延长线上，CE＝6＋2＝8。",
      "CD＝√(8²＋(2√3)²)＝2√19。在直角三角形 CDE 中，EF 是斜边 CD 的中线，故 EF＝√19。"
    ]
  },
  {
    "id": "jieyang-2025-bridge-ratio",
    "chapter": 3,
    "source": {
      "type": "模拟卷",
      "label": "2025 广东揭阳中考一模 · 电桥比例题",
      "site": "夜雨聆风 · 相似三角形模拟题解析",
      "url": "https://www.yeyulingfeng.com/wendang/375276.html",
      "formatting": "节录原图对应的比例条件"
    },
    "topic": "在测量情境中用比例式求值",
    "prompt": "电流表读数为 0 时满足 Rᵧ/R₁＝R₂/Rₓ。已知 R₁＝2 Ω，R₂＝8 Ω。当 Rₓ＝4 Ω 时读数为 0。若将 Rᵧ 减小 3 Ω，要让读数再次为 0，Rₓ 应如何变化？",
    "options": [
      "增大 12 Ω",
      "增大 8 Ω",
      "减小 3 Ω",
      "减小 1 Ω"
    ],
    "answer": 0,
    "steps": [
      "把初始值代入比例式，得到 Rᵧ/2＝8/4，因此初始 Rᵧ＝4 Ω。",
      "Rᵧ 变为 1 Ω 后，1/2＝8/Rₓ，得新的 Rₓ＝16 Ω。比原来增加 12 Ω。"
    ]
  },
  {
    "id": "xinchang-2025-lens-focal-length",
    "chapter": 3,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江新昌中考一模 · 凸透镜题(2)",
      "site": "二一教育 · 浙江中考一模相似题汇编",
      "url": "https://zy.21cnjy.com/23166372",
      "formatting": "原解答小问转选择，用文字交代原图光路"
    },
    "topic": "用光路中的两组相似三角形求焦距",
    "prompt": "光具座上，发光箭头 AB 与倒立清晰像 A′B′ 都垂直于主光轴。物距 OC＝32 cm，像距 OD＝12.8 cm，O 为透镜光心，C、D 是箭头与像在主光轴上的投影点。通过 O 的光线不偏折；与主光轴平行的光线折射后经过像侧焦点 F。求 OF。",
    "options": [
      "32/5 cm",
      "64/7 cm",
      "12.8 cm",
      "16 cm"
    ],
    "answer": 1,
    "steps": [
      "过光心的对应光线构成相似直角三角形，故像的一侧高度与物的对应高度之比为 12.8/32＝2/5。",
      "平行入射光到达透镜时离轴距离等于物的对应高度。折射线经过 F 后形成的两组直角三角形相似，故 (12.8−OF)/OF＝2/5。",
      "解得 OF＝12.8×5/7＝64/7 cm。"
    ]
  },
  {
    "id": "quzhou-2025-point-after-homothety",
    "chapter": 3,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江衢州中考一模 · 位似坐标题",
      "site": "二一教育 · 浙江中考一模相似题汇编",
      "url": "https://zy.21cnjy.com/23166372",
      "formatting": "原图的同侧关系写入题干，选项整理"
    },
    "topic": "先求位似比，再放大坐标",
    "prompt": "OA、OA′ 为同一条射线，以原点 O 为中心的位似使线段 A′B′ 对应 AB。已知 A′(2，3)、B′(4，3)，而 AB＝3。求 A 的坐标。",
    "options": [
      "(3，9/2)",
      "(6，9)",
      "(4，9)",
      "(−3，−9/2)"
    ],
    "answer": 0,
    "steps": [
      "A′、B′ 纵坐标相同，故 A′B′＝4−2＝2。由 A′B′ 到 AB 的放大倍数为 3/2。",
      "由同向位似，A′ 的横、纵坐标都乘 3/2，得到 A(3，9/2)。"
    ]
  },
  {
    "id": "yuyao-2025-bisector-side-ratio",
    "chapter": 3,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江余姚中考一模 · 直角三角形题第一个空",
      "site": "二一教育 · 浙江中考一模相似题汇编",
      "url": "https://zy.21cnjy.com/23166372",
      "formatting": "取原填空题第一个比值转选择"
    },
    "topic": "角平分线所分线段的比例",
    "prompt": "在 △ABC 中，∠C＝90°。D 在 BC 上，且 ∠ABC＝2∠CAD；∠ABC 的平分线交 AC 于 E，交 AD 于 F。已知 AF＝2DF，求 AB/BD。",
    "options": [
      "1/2",
      "3/2",
      "2",
      "3"
    ],
    "answer": 2,
    "steps": [
      "因为 D 在 BC 上，BF 也是 △ABD 中顶角 ∠ABD 的平分线。",
      "角平分线定理给出 AB/BD＝AF/FD＝2。"
    ]
  },
  {
    "id": "zhejiang-2025-hexagonal-prism-top",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2025 浙江中考数学 · 第4题",
      "site": "浙考通 · 2025 浙江中考卷解析",
      "url": "https://zhekaotong.cn/papers/b2c089b1-7aef-40ec-9c4c-2c2a2960dff5",
      "formatting": "根据原题摆放方式将图形选项文字化"
    },
    "topic": "正六棱柱的俯视轮廓",
    "prompt": "一个底面为正六边形的直棱柱竖直放在桌面上。从正上方观察，它的俯视图是什么？",
    "options": [
      "正六边形",
      "有一条内部竖线的长方形",
      "正三角形",
      "正八边形"
    ],
    "answer": 0,
    "steps": [
      "俯视图沿竖直方向观察。直棱柱的各条侧棱都沿这个方向，投影在各底面顶点上。",
      "上下两个底面的投影完全重合，所以只看到正六边形。"
    ]
  },
  {
    "id": "liupanshui-2023-tower-ordinary-shadow",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2023 贵州六盘水中考二模 · 乌蒙铁塔题",
      "site": "夜雨聆风 · 投影与三视图真题及模拟卷",
      "url": "https://www.yeyulingfeng.com/wendang/495747.html"
    },
    "topic": "太阳高度与影长的变化",
    "prompt": "晴天时，六盘水人民广场上的乌蒙铁塔从早晨到傍晚，太阳下的影长怎样变化？",
    "options": [
      "保持不变",
      "一直变长",
      "先变短后变长",
      "一直变短"
    ],
    "answer": 2,
    "steps": [
      "上午太阳逐渐升高，同样高的塔在地面上的影子变短。",
      "中午附近太阳高度最大；下午太阳降低，塔影又逐渐变长。"
    ]
  },
  {
    "id": "suihua-2025-two-views-minimum-cubes",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2025 黑龙江绥化中考一模 · 小正方体填空题",
      "site": "二一教育 · 投影与视图模拟考试题",
      "url": "https://zy.21cnjy.com/25229600",
      "formatting": "原填空题转选择，视图中的层数与列数写出"
    },
    "topic": "由两个视图确定最少块数",
    "prompt": "用完全相同的小正方体搭几何体。原题两个视图显示：从正面看，底层占 3 列，其中一列高 2 层；从左面看也只有一列达到 2 层。要搭出这两个视图，至少需要几块？",
    "options": [
      "3",
      "4",
      "5",
      "6"
    ],
    "answer": 1,
    "steps": [
      "主视图的底层有三个不同的列，因此至少有 3 块底层方块。",
      "用同一块上层方块满足两个视图的两层高度。其下有底层方块支撑，所以只需再加 1 块，至少 4 块。"
    ]
  },
  {
    "id": "liangzhou-2025-cone-total-area",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2025 甘肃武威凉州区中考二模 · 三视图表面积题",
      "site": "二一教育 · 投影与视图模拟考试题",
      "url": "https://zy.21cnjy.com/25229600",
      "formatting": "原填空题转选择，三视图尺寸写出并重绘"
    },
    "topic": "识读直径和高并求全面积",
    "prompt": "某几何体的主、左视图都是高 12、底边长 10 的等腰三角形，俯视轮廓是直径为 10 的圆。求几何体的全面积。",
    "options": [
      "65π",
      "80π",
      "85π",
      "90π"
    ],
    "answer": 3,
    "steps": [
      "等腰三角形的侧边对应圆锥母线。半径为 5，高为 12，母线长为 √(5²＋12²)＝13。",
      "侧面积为 π×5×13＝65π，底面积为 25π。两部分相加为 90π。"
    ],
    "diagram": {
      "src": "diagrams/views-cone-10.svg",
      "alt": "主视图与左视图都是底 10、高 12 的等腰三角形。俯视图是直径 10 的圆。"
    }
  },
  {
    "id": "yuncheng-2023-triangular-prism-width",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2023 山西运城中考二模 · 三棱柱三视图题",
      "site": "夜雨聆风 · 投影与三视图真题及模拟卷",
      "url": "https://www.yeyulingfeng.com/wendang/495747.html",
      "formatting": "根据原图观察方向写出底边和方向的关系"
    },
    "topic": "找出左视图与俯视图的共同宽度",
    "prompt": "某直三棱柱的俯视图为边长 2 的等边三角形，其中一条边与主视图的水平长度方向平行。求左视图沿水平方向的宽度。",
    "options": [
      "2",
      "√3",
      "1.7",
      "1.8"
    ],
    "answer": 1,
    "steps": [
      "左视图的水平方向对应俯视图的前后深度，这个深度就是等边三角形的高。",
      "高把一条长 2 的边分成两段长 1 的线段。用勾股定理得高为 √(2²−1²)＝√3。"
    ]
  },
  {
    "id": "zhejiang-2023-square-based-cuboid-edges",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2023 浙江中考三模 · 长方体棱长题",
      "site": "夜雨聆风 · 投影与三视图真题及模拟卷",
      "url": "https://www.yeyulingfeng.com/wendang/495747.html",
      "formatting": "原卷三视图中的尺寸用文字写出"
    },
    "topic": "从俯视图对角线还原棱长",
    "prompt": "某长方体的俯视图是一个对角线长为 3√2 的正方形。主视图上，竖直的高度标为 4。长方体的所有棱长之和是多少？",
    "options": [
      "48",
      "40",
      "24√2＋16",
      "28"
    ],
    "answer": 1,
    "steps": [
      "正方形的对角线是边长的 √2 倍，因此底面边长为 3。",
      "上下底面有八条长为 3 的棱，另有四条长为 4 的竖棱，所以总长是 8×3＋4×4＝40。"
    ]
  },
  {
    "id": "baotou-2023-prism-projected-depth",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2023 内蒙古包头中考模拟 · 三棱柱三视图题",
      "site": "夜雨聆风 · 投影与三视图真题及模拟卷",
      "url": "https://www.yeyulingfeng.com/wendang/495747.html",
      "formatting": "将原卷视图中的对应方向用文字写出"
    },
    "topic": "由俯视图斜边算主视图宽度",
    "prompt": "某三棱柱的俯视图为 △EFG，EF＝8 cm，EG＝12 cm，∠EFG＝45°。在原卷给定的观察方向中，主视图的标注长度 AB 等于点 E 到直线 FG 的垂直距离。AB 等于多少？",
    "options": [
      "4 cm",
      "6 cm",
      "4√2 cm",
      "8√2 cm"
    ],
    "answer": 2,
    "steps": [
      "向 FG 作垂线，垂足为 Q。由视图对应关系，要求的是 EQ。",
      "在直角三角形 EFQ 中，斜边为 8 cm，F 处锐角为 45°，所以 EQ＝8/√2＝4√2 cm。"
    ]
  },
  {
    "id": "xian-2023-stepped-cylinder-volume",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2023 陕西西安中考三模 · 车床工件题",
      "site": "夜雨聆风 · 投影与三视图真题及模拟卷",
      "url": "https://www.yeyulingfeng.com/wendang/495747.html",
      "formatting": "原解答题转选择，三视图尺寸写出并重绘"
    },
    "topic": "用三视图还原两个同轴圆柱",
    "prompt": "一个工件的主视图和左视图都是下面宽 4 cm、高 4 cm 的矩形，接上面居中的宽 2 cm、高 1 cm 的矩形；俯视图是对应的两个同心圆。求工件的体积。",
    "options": [
      "17π cm³",
      "18π cm³",
      "20π cm³",
      "24π cm³"
    ],
    "answer": 0,
    "steps": [
      "两个同心圆与阶梯形主视图说明工件由同轴圆柱叠成，半径分别为 2 cm 和 1 cm，高分别为 4 cm 和 1 cm。",
      "用底面积乘高后相加，体积为 π×2²×4＋π×1²×1＝17π cm³。"
    ],
    "diagram": {
      "src": "diagrams/views-stepped-cylinder.svg",
      "alt": "主视图与左视图为宽 4 高 4 的矩形，上面各接宽 2 高 1 的矩形。俯视图为直径 4 和直径 2 的同心圆。"
    }
  },
  {
    "id": "wuxi-2023-cube-liquid-volume",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2023 江苏无锡校联考中考模拟 · 容器液体题",
      "site": "夜雨聆风 · 投影与三视图真题及模拟卷",
      "url": "https://www.yeyulingfeng.com/wendang/495747.html",
      "formatting": "原填空题转选择，保留本问三视图的尺寸关系"
    },
    "topic": "从斜面三视图求液体体积",
    "prompt": "把装水的正方体容器倾斜后，水形成直三棱柱。图中三角形截面 BCQ 在 B 处成直角，BC＝4 dm、CQ＝5 dm；垂直这个截面的棱长是 4 dm。水的体积是多少？",
    "options": [
      "12 dm³",
      "20 dm³",
      "24 dm³",
      "48 dm³"
    ],
    "answer": 2,
    "steps": [
      "在 △BCQ 中，BQ＝√(5²−4²)＝3 dm。",
      "截面面积为 4×3÷2＝6 dm²，乘以棱柱的高 4 dm，得到 24 dm³。"
    ]
  },
  {
    "id": "huizhou-2025-box-joint-area",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2025 广东惠州中考一模 · 纸盒拼装题(1)",
      "site": "二一教育 · 投影与视图模拟考试题",
      "url": "https://zy.21cnjy.com/25229600",
      "formatting": "原探究题第(1)问的结论转选择"
    },
    "topic": "比较三种拼接的表面积",
    "prompt": "两个相同的长方体纸盒各长 16 cm、宽 6 cm、高 2 cm。用它们恰好拼成一个大长方体，最小表面积是多少？",
    "options": [
      "368 cm²",
      "496 cm²",
      "536 cm²",
      "560 cm²"
    ],
    "answer": 0,
    "steps": [
      "两个纸盒的总表面积固定，拼接后要减去两块互相贴合的面。贴合的面越大，最后的外表面积越小。",
      "最大的面是 16×6 cm²，让这两个面贴合后，组合成长 16、宽 6、高 4 的长方体。",
      "表面积是 2(16×6＋16×4＋6×4)＝368 cm²。"
    ]
  },
  {
    "id": "xinchang-2025-parabola-parameters",
    "chapter": 5,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江新昌中考一模 · 二次函数题(1)①",
      "site": "二一教育 · 浙江中考一模二次函数题",
      "url": "https://zy.21cnjy.com/23101768",
      "formatting": "原解答小问转选择"
    },
    "topic": "由交点确定系数",
    "prompt": "抛物线 y＝x²＋bx＋c 经过 (2，0)，并且 b＋c＝−6。b、c 分别是多少？",
    "options": [
      "2，−8",
      "−2，−4",
      "4，−10",
      "−8，2"
    ],
    "answer": 0,
    "steps": [
      "代入 (2，0) 得 2b＋c＝−4。",
      "两式相减得 b＝2，再求出 c＝−8。"
    ]
  },
  {
    "id": "jiaxing-2025-shift-vertex-mock",
    "chapter": 5,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江嘉兴中考模拟 · 二次函数题(1)②",
      "site": "二一教育 · 浙江中考一模二次函数题",
      "url": "https://zy.21cnjy.com/23101768",
      "formatting": "原解答小问转选择"
    },
    "topic": "平移后顶点落在直线上",
    "prompt": "抛物线 y＝−x²＋bx＋c 经过 (3，0) 和 (0，−3)。把它向左平移 m 个单位后，顶点落在直线 y＝−2x−3 上。求 m。",
    "options": [
      "1",
      "2",
      "4",
      "6"
    ],
    "answer": 2,
    "steps": [
      "由两点得 c＝−3、b＝4，原抛物线为 y＝−(x−2)²＋1。",
      "新顶点 (2−m，1) 在线上，故 1＝−2(2−m)−3，解得 m＝4。"
    ]
  },
  {
    "id": "ningbo-2025-parabola-distance",
    "chapter": 5,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江宁波中考一模 · 二次函数题(2)",
      "site": "二一教育 · 浙江中考一模二次函数题",
      "url": "https://zy.21cnjy.com/23101768",
      "formatting": "原解答小问转选择"
    },
    "topic": "交点与三角形面积",
    "prompt": "抛物线 y＝ax²−2ax＋a−1 上有且只有三个点到 x 轴的距离是 1。这三个点围成的三角形面积为 3，求 a。",
    "options": [
      "−8/9",
      "2/9",
      "3/2",
      "8/9"
    ],
    "answer": 3,
    "steps": [
      "写成 y＝a(x−1)²−1。直线 y＝−1 只与它交于顶点，另两个点在 y＝1 上，因此 a＞0。",
      "三角形高为 2，面积等于底边长。设 y＝1 上两个交点到对称轴的水平距离为 d，则 2d＝3。",
      "把 d＝3/2 代入 ad²−1＝1，得 a＝8/9。"
    ]
  },
  {
    "id": "hangzhou-2025-vertex-on-axis",
    "chapter": 5,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江杭州中考一模 · 二次函数题(1)",
      "site": "二一教育 · 浙江中考一模二次函数题",
      "url": "https://zy.21cnjy.com/23101768",
      "formatting": "原解答小问转选择"
    },
    "topic": "顶点在 x 轴上的条件",
    "prompt": "抛物线 y＝ax²＋4x＋3（a＞0）的顶点在 x 轴上。哪一个式子是这条抛物线的解析式？",
    "options": [
      "y＝¾x²＋4x＋3",
      "y＝(4/3)x²＋4x＋3",
      "y＝x²＋4x＋3",
      "y＝2x²＋4x＋3"
    ],
    "answer": 1,
    "steps": [
      "顶点在 x 轴上，说明 ax²＋4x＋3＝0 有一个重根。",
      "令判别式 16−12a＝0，得 a＝4/3。"
    ]
  },
  {
    "id": "qiantang-2025-shifted-point-minimum",
    "chapter": 5,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江杭州钱塘区中考一模 · 二次函数题(2)",
      "site": "二一教育 · 浙江中考一模二次函数题",
      "url": "https://zy.21cnjy.com/23101768",
      "formatting": "原解答小问转选择"
    },
    "topic": "两条抛物线的顶点与最值",
    "prompt": "抛物线 y＝x²＋2tx＋t−3 经过 y＝−x²＋2x 的顶点，并经过点 (m＋1，n＋1)。n 的最小值是多少？",
    "options": [
      "−4",
      "−3",
      "−2",
      "1"
    ],
    "answer": 0,
    "steps": [
      "后一条抛物线为 y＝−(x−1)²＋1，顶点是 (1，1)。代入前一条抛物线，得 1＝3t−2，所以 t＝1。",
      "前一条函数为 y＝(x＋1)²−3，最低纵坐标为 −3。于是 n＋1 的最小值为 −3，n 的最小值为 −4。"
    ]
  },
  {
    "id": "lucheng-2025-parabola-root-ratio",
    "chapter": 5,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江温州鹿城区中考一模 · 二次函数题(2)",
      "site": "二一教育 · 浙江中考一模二次函数题",
      "url": "https://zy.21cnjy.com/23101768",
      "formatting": "原解答小问转选择"
    },
    "topic": "平移与两个零点的比例",
    "prompt": "二次函数 y＝x²＋bx−3 经过 (1，−4)。图象上移 m 个单位后与 x 轴交于 A、B，A 在原点左侧，且 AO∶BO＝1∶4。求 m。",
    "options": [
      "7/9",
      "16/9",
      "11/9",
      "3"
    ],
    "answer": 2,
    "steps": [
      "将 (1，−4) 代入得 b＝−2。平移后函数为 y＝x²−2x＋m−3。",
      "设 A 的横坐标为 −s，则 B 的横坐标为 4s。两交点横坐标之和为 2，得 s＝2/3。",
      "交点横坐标的积为 −16/9，等于 m−3，所以 m＝11/9。"
    ]
  },
  {
    "id": "zhejiang-2025-pingpong-trajectory",
    "chapter": 5,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江中考模拟 · 乒乓球轨迹任务一",
      "site": "二一教育 · 浙江中考一模二次函数题",
      "url": "https://zy.21cnjy.com/23101768",
      "formatting": "原模拟卷建模小问转选择，节录本问所需条件"
    },
    "topic": "二次函数的运动模型",
    "prompt": "乒乓球从距桌面 25 cm 的出球口离开。以出球口投影为原点，水平距离为 x、高度为 y，运动轨迹是抛物线。球在距出球口水平 100 cm 处到达最高点，离桌面 45 cm。落桌前的函数式是什么？",
    "options": [
      "y＝(x−100)²/500＋45",
      "y＝−(x−100)²/50＋45",
      "y＝−(x＋100)²/500＋45",
      "y＝−(x−100)²/500＋45"
    ],
    "answer": 3,
    "steps": [
      "最高点 (100，45) 是顶点，设 y＝a(x−100)²＋45。",
      "代入出球点 (0，25) 得 10000a＝−20，a＝−1/500。"
    ]
  },
  {
    "id": "xiaoshan-2025-parabola-root-gap",
    "chapter": 5,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江杭州萧山区中考模拟 · 二次函数题(3)",
      "site": "二一教育 · 浙江中考一模二次函数题",
      "url": "https://zy.21cnjy.com/23101768",
      "formatting": "原解答小问转选择"
    },
    "topic": "根据零点间距判断参数",
    "prompt": "y＝ax²＋bx＋1（a＞0）的图象经过 (−2，1)，它与 x 轴的两交点横坐标之差大于 1 且小于 2。求 a 的范围。",
    "options": [
      "a＞1",
      "a＞4/3",
      "1＜a＜4/3",
      "a≥4/3"
    ],
    "answer": 1,
    "steps": [
      "代入 (−2，1) 得 b＝2a，所以 y＝a(x＋1)²＋1−a。",
      "在 x 轴交点处 (x＋1)²＝1−1/a。间距为 2√(1−1/a)。",
      "间距大于 1 要求 1−1/a＞1/4，即 a＞4/3。由于 a＞0，根号内小于 1，间距自然小于 2。"
    ]
  },
  {
    "id": "dongtou-2025-parabola-symmetry-move",
    "chapter": 5,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江温州洞头区中考模拟 · 二次函数题(2)",
      "site": "二一教育 · 浙江中考一模二次函数题",
      "url": "https://zy.21cnjy.com/23101768",
      "formatting": "原解答小问转选择"
    },
    "topic": "轴对称与水平移动",
    "prompt": "抛物线 y＝x²＋bx＋c 经过 A(0，−5)、B(2，7)。B 上移 9 个单位得到 B₁，把 B₁ 关于抛物线的对称轴反射得到 B₂，再把 B₂ 向左移动 m 个单位，恰好落到抛物线上。求 m。",
    "options": [
      "1",
      "2",
      "7",
      "9"
    ],
    "answer": 0,
    "steps": [
      "由 A、B 得 y＝x²＋4x−5＝(x＋2)²−9，对称轴为 x＝−2。",
      "B₁＝(2，16)，反射得到 B₂＝(−6，16)。在 y＝16 处抛物线的横坐标是 −7 和 3。",
      "由 −6 向左只会到 −7，因此 m＝1。"
    ]
  },
  {
    "id": "zhuji-2025-two-parameters",
    "chapter": 5,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江诸暨中考二模 · 第23题(3)",
      "site": "二一教育 · 诸暨中考二模原卷及解析",
      "url": "https://zy.21cnjy.com/23220849",
      "formatting": "原解答小问转选择"
    },
    "topic": "按开口方向讨论区间最大值",
    "prompt": "二次函数 y＝mx²−mx−12m（m≠0）在 −4≤x≤1 上的最大值是 7。m 的所有可能值是哪组？",
    "options": [
      "只有 7/8",
      "只有 −4/7",
      "7/8 或 −4/7",
      "−7/8 或 4/7"
    ],
    "answer": 2,
    "steps": [
      "对称轴为 x＝1/2。若 m＞0，离对称轴较远的端点 x＝−4 处最大，于是 8m＝7。",
      "若 m＜0，在区间内的顶点取最大值，代 x＝1/2 得 −49m/4＝7。",
      "两种情况分别给出 m＝7/8、m＝−4/7，都满足对应的符号条件。"
    ]
  },
  {
    "id": "ningbo-2025-choose-box",
    "chapter": 6,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江宁波中考模拟 · 三盒摸球题",
      "site": "二一教育 · 各地中考模拟概率题",
      "url": "https://zy.21cnjy.com/23142804",
      "formatting": "选项按网页格式整理"
    },
    "topic": "先选盒再抽球",
    "prompt": "甲盒有 2 个白球，乙盒有 3 个白球，丙盒有 3 个白球和 1 个黑球。等可能选一个盒子，再随机摸出 1 球。摸到黑球的概率是？",
    "options": [
      "1/3",
      "1/4",
      "1/12",
      "1/9"
    ],
    "answer": 2,
    "steps": [
      "摸到黑球必须先选中丙盒，该步骤概率为 1/3。",
      "丙盒中黑球占 1/4，两步都满足的概率是 (1/3)×(1/4)＝1/12。"
    ]
  },
  {
    "id": "shenzhen-2025-qr-colors-mock",
    "chapter": 6,
    "source": {
      "type": "模拟卷",
      "label": "2025 广东深圳中考模拟 · 二维码涂色题",
      "site": "二一教育 · 各地中考模拟概率题",
      "url": "https://zy.21cnjy.com/23142804",
      "formatting": "原填空题转选择"
    },
    "topic": "三步试验的等可能结果",
    "prompt": "二维码图案中的三个小方格分别随机涂成黑色或白色。恰好有 2 个白格和 1 个黑格的概率是多少？",
    "options": [
      "1/8",
      "1/4",
      "1/2",
      "3/8"
    ],
    "answer": 3,
    "steps": [
      "三个位置分别有两种颜色，共 2×2×2＝8 种等可能结果。",
      "只有一个黑格时，黑格位置可放在任一格，共 3 种。概率为 3/8。"
    ]
  },
  {
    "id": "huangyan-2025-zodiac-stamps",
    "chapter": 6,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江台州黄岩中考二模 · 生肖邮票题",
      "site": "二一教育 · 各地中考模拟概率题",
      "url": "https://zy.21cnjy.com/23142804",
      "formatting": "选项按网页格式整理"
    },
    "topic": "不放回抽固定一组",
    "prompt": "桌上有龙、蛇、虎三张生肖邮票，背面相同。随机抽两张，恰好抽到龙和蛇的概率是多少？",
    "options": [
      "1/6",
      "1/3",
      "1/2",
      "2/3"
    ],
    "answer": 1,
    "steps": [
      "忽略先后，三个等可能的组合是龙蛇、龙虎、蛇虎。",
      "其中只有龙蛇符合，所以是 1/3。"
    ]
  },
  {
    "id": "longnan-2025-even-product",
    "chapter": 6,
    "source": {
      "type": "模拟卷",
      "label": "2025 甘肃陇南中考模拟 · 两数乘积题",
      "site": "二一教育 · 各地中考模拟概率题",
      "url": "https://zy.21cnjy.com/23142804",
      "formatting": "原填空题转选择"
    },
    "topic": "通过奇偶性数结果",
    "prompt": "从 2、9、11 中随机选两个不同的数，乘积恰为偶数的概率是？",
    "options": [
      "2/3",
      "1/3",
      "1/2",
      "1/6"
    ],
    "answer": 0,
    "steps": [
      "只有 2 是偶数，因此选中的两数必须含 2。",
      "三种等可能的组合里，(2，9)、(2，11) 都符合，而 (9，11) 不符合。概率为 2/3。"
    ]
  },
  {
    "id": "dinghai-2025-red-frequency",
    "chapter": 6,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江舟山定海中考模拟 · 玻璃球估计题",
      "site": "二一教育 · 各地中考模拟概率题",
      "url": "https://zy.21cnjy.com/23142804",
      "formatting": "原填空题转选择"
    },
    "topic": "用频率估计红球数量",
    "prompt": "袋内共有 200 个红、黄、蓝玻璃球，除颜色外无差别。大量重复随机摸球后，摸到红球的频率稳定在 0.2 左右。估计红球有几个？",
    "options": [
      "20",
      "25",
      "40",
      "50"
    ],
    "answer": 2,
    "steps": [
      "可用稳定的频率 0.2 估计红球所占比例。",
      "计算 200×0.2＝40。"
    ]
  },
  {
    "id": "shenzhen-2025-intangible-same-mock",
    "chapter": 6,
    "source": {
      "type": "模拟卷",
      "label": "2025 广东深圳中考一模 · 非遗宣传题",
      "site": "二一教育 · 用列举法求概率真题与模拟",
      "url": "https://zy.21cnjy.com/25257633",
      "formatting": "原填空题转选择"
    },
    "topic": "分别选择同一项目",
    "prompt": "小聪和小颖各自随机选一项深圳非遗作宣传，备选是上川黄连胜醒狮舞、大船坑舞麒麟、潮俗皮影戏、沙头角鱼灯舞。两人选中同一项的概率是多少？",
    "options": [
      "1/16",
      "1/8",
      "1/4",
      "1/2"
    ],
    "answer": 2,
    "steps": [
      "按小聪、小颖的顺序列表，四乘四有 16 种等可能结果。",
      "每个项目各对应一种两人相同的结果，一共 4 种，概率 4/16＝1/4。"
    ]
  },
  {
    "id": "taihu-2025-even-two-digit",
    "chapter": 6,
    "source": {
      "type": "模拟卷",
      "label": "2025 安徽安庆太湖县中考三模 · 组成两位数题",
      "site": "二一教育 · 用列举法求概率真题与模拟",
      "url": "https://zy.21cnjy.com/25257633",
      "formatting": "原填空题转选择，写清原卷采用的等可能结果"
    },
    "topic": "十位不能是零的列举",
    "prompt": "从 0、1、2、3 中取两个不同数字，组成一个两位数。若所有可组成的两位数等可能，这个数是偶数的概率为多少？",
    "options": [
      "1/2",
      "4/9",
      "2/3",
      "5/9"
    ],
    "answer": 3,
    "steps": [
      "十位可为 1、2、3，个位每次有 3 个选择，共 9 个两位数。",
      "偶数的个位为 0 或 2。具体是 10、20、30、12、32，共 5 个。"
    ]
  },
  {
    "id": "taizhou-2025-certain-event",
    "chapter": 6,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江台州中考二模 · 随机事件题",
      "site": "二一教育 · 浙江中考概率真题与模拟",
      "url": "https://zy.21cnjy.com/25167574"
    },
    "topic": "识别必然事件",
    "prompt": "下列哪件事在给定条件下一定发生？",
    "options": [
      "下周二不带伞出门，结果被雨淋湿",
      "篮球运动员单次投篮命中",
      "任取一点，总能过该点作已知直线的平行线",
      "把实心铁球放入水中，铁球下沉"
    ],
    "answer": 3,
    "steps": [
      "淋雨、投中都有可能发生，也有可能不发生。",
      "如果所取点就在已知直线上，就不能再作一条过该点的平行线。",
      "通常条件下实心铁球的密度大于水的密度，放入水中会下沉。"
    ]
  },
  {
    "id": "ningbo-2025-marble-statements",
    "chapter": 6,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江宁波中考模拟预测 · 放回摸球题",
      "site": "二一教育 · 浙江中考概率真题与模拟",
      "url": "https://zy.21cnjy.com/25167574",
      "formatting": "选项按网页格式整理"
    },
    "topic": "放回后概率保持相同",
    "prompt": "盒内只有 1 个白球、2 个红球，球除颜色外无差别。每次随机摸一个，记录后放回摇匀。判断：①摸到黑球不可能；②摸到白球或红球是必然事件；③单次摸到红球更容易；④若前三次都红，第四次白球更容易。哪些说法正确？",
    "options": [
      "①②④",
      "①②③",
      "②③④",
      "①③④"
    ],
    "answer": 1,
    "steps": [
      "盒中没有黑球，只有红球、白球，所以 ①、② 都对。",
      "红球占 2/3，白球占 1/3，故 ③ 正确。放回后袋内比例没有变，前三次结果不会改变第四次概率，④ 错。"
    ]
  },
  {
    "id": "zhejiang-2024-multiples",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2024 浙江中考数学 · 第14题",
      "site": "二一教育 · 统计与概率中考真题课件",
      "url": "https://zy.21cnjy.com/25256950",
      "formatting": "原填空题转选择"
    },
    "topic": "数出满足倍数条件的卡片",
    "prompt": "八张卡片分别写着 1 到 8。随机抽一张，卡片上的数是 4 的整数倍的概率是多少？",
    "options": [
      "1/4",
      "1/8",
      "3/8",
      "1/2"
    ],
    "answer": 0,
    "steps": [
      "八张卡片都同样可能被抽到。",
      "其中 4 和 8 是 4 的倍数，共 2 张，所以概率为 2/8＝1/4。"
    ]
  },
  {
    "id": "meishan-2026-rhombus-minimum",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2026 四川眉山中考数学 · 第8题",
      "site": "人人文库 · 四川中考四边形真题解析",
      "url": "https://www.renrendoc.com/paper/535854268.html",
      "formatting": "选项按网页格式整理"
    },
    "topic": "将两垂足的距离转成点到直线",
    "prompt": "菱形 ABCD 的对角线 AC、BD 交于 O，AC＝6 cm，BD＝8 cm。P 在线段 BC 内部，M、N 分别为 P 在 AC、BD 上的垂足。MN 的最小值是多少？",
    "options": [
      "5/4 cm",
      "12/5 cm",
      "5/2 cm",
      "3 cm"
    ],
    "answer": 1,
    "steps": [
      "菱形的对角线互相垂直。由两条垂线可知 OMPN 是矩形，所以 MN＝OP。",
      "当 OP⊥BC 时 OP 最短。直角三角形 BOC 的直角边为 4、3，斜边为 5。",
      "用面积算斜边上的高，最小值为 4×3÷5＝12/5 cm。"
    ]
  },
  {
    "id": "luzhou-2026-rectangle-midpoint-perimeter",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2026 四川泸州中考数学 · 矩形中点填空题",
      "site": "二一教育 · 四川泸州中考卷与解析",
      "url": "https://zy.21cnjy.com/25964853",
      "formatting": "原填空题转选择"
    },
    "topic": "矩形对角线和中位线",
    "prompt": "矩形的一条对角线长 6。依次连接四条边的中点，所得四边形周长是多少？",
    "options": [
      "6",
      "9",
      "12",
      "24"
    ],
    "answer": 2,
    "steps": [
      "每条新边是以一条原对角线为第三边的三角形的中位线。",
      "两条原对角线都长 6，因此四条新边都长 3，周长为 12。"
    ]
  },
  {
    "id": "panzhihua-2026-rhombus-midline",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2026 四川攀枝花中考数学 · 第7题",
      "site": "人人文库 · 四川中考四边形真题解析",
      "url": "https://www.renrendoc.com/paper/535854268.html",
      "formatting": "选项按网页格式整理"
    },
    "topic": "先判定等边三角形再取中位线",
    "prompt": "菱形 ABCD 中，AC、BD 相交于 O；M、N 分别为 BC、BO 的中点。已知 AB＝4，∠ABC＝60°，求 MN。",
    "options": [
      "1/2",
      "1",
      "3/2",
      "2"
    ],
    "answer": 1,
    "steps": [
      "AB＝BC 且夹角为 60°，所以 △ABC 是等边三角形，AC＝4，OC＝2。",
      "在 △BCO 中，MN 是中位线，因此 MN＝OC/2＝1。"
    ]
  },
  {
    "id": "heping-2025-rhombus-auxiliary-rectangle",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 和平区中考二模 · 菱形外接矩形题",
      "site": "二一教育 · 特殊平行四边形真题与模拟汇编",
      "url": "https://zy.21cnjy.com/25030261",
      "formatting": "选项按网页格式整理"
    },
    "topic": "用已知平行关系构造矩形",
    "prompt": "菱形 ABCD 的对角线 AC、BD 交于 O，AC＝6，BD＝8；作 DE∥AC、CE∥BD，两线交于 E。求 OE。",
    "options": [
      "4",
      "5",
      "7",
      "10"
    ],
    "answer": 1,
    "steps": [
      "由平行关系，OCED 为平行四边形。又 OC⊥OD，所以 OCED 是矩形。",
      "OE＝CD。直角三角形 OCD 的两直角边为 3 和 4，故 CD＝5。"
    ]
  },
  {
    "id": "cangwu-2025-diagonal-distances",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 广西梧州苍梧县中考一模 · 矩形动点题",
      "site": "二一教育 · 特殊平行四边形真题与模拟汇编",
      "url": "https://zy.21cnjy.com/25030261",
      "formatting": "原填空题转选择"
    },
    "topic": "用面积恒定求距离和",
    "prompt": "矩形 ABCD 的 AB＝6、BC＝8，P 在 AD 上。点 P 到两条对角线 AC、BD 的距离之和是多少？",
    "options": [
      "4.8",
      "5",
      "6.4",
      "9.6"
    ],
    "answer": 0,
    "steps": [
      "设对角线交点为 O。四个以矩形边为底、O 为顶点的三角形等面积，故 △AOD 面积为 48÷4＝12。",
      "OA＝OD＝5。由 △AOP 与 △DOP 面积相加，得到 12＝(5/2)(d₁＋d₂)。",
      "所以距离和为 24/5＝4.8，与 P 在边 AD 上的位置无关。"
    ]
  },
  {
    "id": "dongying-2025-rectangle-condition",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 山东东营中考数学 · 矩形判定题",
      "site": "二一教育 · 特殊平行四边形真题与模拟汇编",
      "url": "https://zy.21cnjy.com/25030261"
    },
    "topic": "分辨菱形条件和矩形条件",
    "prompt": "O 是 △ABC 的 AC 边中点，延长 BO 至 D，使 DO＝BO。还需加条件判定 ABCD 是矩形。哪一个条件无法确保它是矩形？",
    "options": [
      "AB＝BC",
      "∠ABC＝90°",
      "∠ABD＝∠ACD",
      "OB＝OC"
    ],
    "answer": 0,
    "steps": [
      "AC、BD 互相平分，ABCD 已是平行四边形。邻边相等只可推出菱形。",
      "一个内角为直角可判定矩形；OB＝OC 可推出两对角线等长。",
      "C 中用 AB∥CD 把 ∠ABD 换成 ∠CDO，得到 OC＝OD，也可推出对角线等长。"
    ]
  },
  {
    "id": "wuxi-2025-rhombus-extended-side",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 江苏无锡中考数学 · 菱形辅助线题",
      "site": "二一教育 · 特殊平行四边形真题与模拟汇编",
      "url": "https://zy.21cnjy.com/25030261",
      "formatting": "原填空题转选择"
    },
    "topic": "用平行四边形和等边三角形求长度",
    "prompt": "菱形 ABCD 的边长为 2，∠ABC＝60°，AC 与 BD 交于 M。过 D 作 AC 的平行线，交 BC 的延长线于 N。求 MN。",
    "options": [
      "2",
      "√5",
      "√7",
      "3"
    ],
    "answer": 2,
    "steps": [
      "△ABC 为等边三角形，CM＝1。作 MH⊥BC，则 CH＝1/2、MH＝√3/2。",
      "由 DN∥AC 和 AD∥CN，得 ACND 为平行四边形，所以 CN＝AD＝2，NH＝5/2。",
      "在直角三角形 MNH 中，MN＝√(25/4＋3/4)＝√7。"
    ]
  },
  {
    "id": "congjiang-2025-square-bisector",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 贵州从江中考二模 · 正方形角平分线题",
      "site": "二一教育 · 四边形专题模拟试卷汇编",
      "url": "https://zy.21cnjy.com/23782528",
      "formatting": "原填空题转选择"
    },
    "topic": "用角平分线到两边等距",
    "prompt": "正方形 ABCD 的边长为 4，E 是 CD 的中点。AF 平分 ∠BAE 并交 BC 于 F。求 CF。",
    "options": [
      "√5−1",
      "2√5−2",
      "6−2√5",
      "4−√5"
    ],
    "answer": 2,
    "steps": [
      "取 A(0，0)、B(4，0)、C(4，4)，则 E(2，4)，直线 AE 为 y＝2x。设 F(4，t)。",
      "F 在角平分线上，到 AB 的距离 t 等于到 AE 的距离 (8−t)/√5，解得 t＝2√5−2。",
      "CF＝4−t＝6−2√5。"
    ]
  },
  {
    "id": "qianshan-2025-rectangle-construction",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 辽宁鞍山千山区中考模拟 · 尺规作角平分线题",
      "site": "二一教育 · 四边形专题模拟试卷汇编",
      "url": "https://zy.21cnjy.com/23782528",
      "formatting": "原填空题转选择，将尺规步骤写成等效条件"
    },
    "topic": "用角平分线定理求分段",
    "prompt": "矩形 ABCD 中 AB＝6、AD＝8，连接 AC。用尺规作 ∠CAD 的角平分线，交 CD 于 H。求 CH。",
    "options": [
      "8/3",
      "10/3",
      "4",
      "5"
    ],
    "answer": 1,
    "steps": [
      "尺规作图给出 AH 平分 ∠CAD。先用勾股定理得 AC＝√(6²＋8²)＝10。",
      "在 △ACD 中，CH∶HD＝AC∶AD＝5∶4。CD＝6，因此 CH＝6×5/9＝10/3。"
    ]
  },
  {
    "id": "zhejiang-2025-square-half-angle",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江中考一模 · 正方形半角题",
      "site": "二一教育 · 特殊平行四边形真题与模拟汇编",
      "url": "https://zy.21cnjy.com/25030261",
      "formatting": "选项按网页格式整理"
    },
    "topic": "旋转后把两段长度相加",
    "prompt": "边长为 6 的正方形 ABCD 中，E 是 CD 中点，F 在 BC 上，∠EAF＝45°。求 BF。",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": 1,
    "steps": [
      "把 △ABF 绕 A 旋转 90°，使 B 到 D、F 到 CD 延长线上的 G。于是 AF＝AG、BF＝DG。",
      "因 ∠EAF＝45°，有 ∠EAG＝45°，由边角边得 EF＝EG。令 BF＝x，则 EF＝3＋x，CF＝6−x。",
      "在直角三角形 ECF 中，(3＋x)²＝3²＋(6−x)²，得到 x＝2。"
    ]
  },
  {
    "id": "shanghai-2026-no-real-equation",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 上海中考数学 · 实根判断题",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html"
    },
    "topic": "用平方非负判断实根",
    "prompt": "下列哪一个方程没有实数根？",
    "options": [
      "x²−2x＝0",
      "x²−2＝0",
      "x²＋2x＝0",
      "x²＋2＝0"
    ],
    "answer": 3,
    "steps": [
      "A、C 可提取 x，至少都有根 0；B 可写成 x²＝2，有两个实根。",
      "D 要求 x²＝−2，与实数平方非负矛盾。"
    ]
  },
  {
    "id": "guangyuan-2026-double-root-values",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 四川广元中考数学 · 判别式题",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html"
    },
    "topic": "重根对应两个参数值",
    "prompt": "方程 x²＋bx＋3＝0 有两个相等的实数根。b 的取值是什么？",
    "options": [
      "2√3",
      "±2√3",
      "√3",
      "±√3"
    ],
    "answer": 1,
    "steps": [
      "两根相等时，判别式为 0，所以 b²−12＝0。",
      "对 b²＝12 开平方，正、负两种取值都满足条件。"
    ]
  },
  {
    "id": "heilongjiang-2026-rice-growth",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 黑龙江中考数学 · 水稻产量题",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html"
    },
    "topic": "两次增长的基数",
    "prompt": "某基地每公顷水稻产量从 2023 年的 7000 kg 增至 2025 年的 8470 kg。把年平均增长率记为 x，哪一个方程正确？",
    "options": [
      "7000(1＋2x)＝8470",
      "7000(1＋x)²＝8470",
      "7000＋7000(1＋x)＋7000(1＋x)²＝8470",
      "14000(1＋x)＝8470"
    ],
    "answer": 1,
    "steps": [
      "2024 年产量按 7000(1＋x) 计算。",
      "2025 年在新的基数上继续增长，因而再乘一次 (1＋x)。"
    ]
  },
  {
    "id": "henan-2026-equation-known-root",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 河南中考数学 · 已知方程的根",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html",
      "formatting": "选项按网页格式整理"
    },
    "topic": "代入已知根",
    "prompt": "若 x＝2 是方程 x²−mx＝6 的根，m 是多少？",
    "options": [
      "−2",
      "−1",
      "1",
      "5"
    ],
    "answer": 1,
    "steps": [
      "将 2 代入两个含 x 的位置，得到 4−2m＝6。",
      "移项得 −2m＝2，因此 m＝−1。"
    ]
  },
  {
    "id": "neijiang-2026-star-operation",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 四川内江中考数学 · 新定义运算题",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html",
      "formatting": "选项顺序按网页格式整理"
    },
    "topic": "先翻译运算再求判别式",
    "prompt": "规定 a☆b＝ab²−ab。关于 x 的方程 2☆x＝3 有怎样的实数根？",
    "options": [
      "没有实数根",
      "两个相等的实数根",
      "两个不相等的实数根",
      "无法确定"
    ],
    "answer": 2,
    "steps": [
      "按定义代入，得到 2x²−2x＝3，移项为 2x²−2x−3＝0。",
      "判别式为 4＋24＝28＞0，所以有两个不同的实根。"
    ]
  },
  {
    "id": "suihua-2026-vieta-linear-combination",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 黑龙江绥化中考数学 · 两根代数式题",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html",
      "formatting": "选项按网页格式整理"
    },
    "topic": "使用根的和与积",
    "prompt": "若 x₁、x₂ 是方程 x²＋2x−9＝0 的两根，x₁＋x₂−2x₁x₂ 等于多少？",
    "options": [
      "−20",
      "−16",
      "16",
      "20"
    ],
    "answer": 2,
    "steps": [
      "两根的和是 −2，积是 −9。",
      "按原式计算 −2−2×(−9)＝16，注意减去负数要变为加法。"
    ]
  },
  {
    "id": "meishan-2026-vieta-cubic",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 四川眉山中考数学 · 两根代数式题",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html",
      "formatting": "原填空题转选择"
    },
    "topic": "提公因式后换成根和根积",
    "prompt": "x₁、x₂ 是 x²−4x−3＝0 的两根。求 x₁²x₂＋x₁x₂²。",
    "options": [
      "−12",
      "−7",
      "7",
      "12"
    ],
    "answer": 0,
    "steps": [
      "提取公因式 x₁x₂，原式等于 x₁x₂(x₁＋x₂)。",
      "由根与系数的关系，两根积为 −3、和为 4，代入得 −12。"
    ]
  },
  {
    "id": "liangshan-2026-vieta-squares",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 四川凉山中考数学 · 两根平方和题",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html",
      "formatting": "原填空题转选择"
    },
    "topic": "用完全平方换算平方和",
    "prompt": "x₁、x₂ 是 x²＋4x−3＝0 的两根。求 x₁²＋x₂²。",
    "options": [
      "10",
      "13",
      "16",
      "22"
    ],
    "answer": 3,
    "steps": [
      "x₁＋x₂＝−4，x₁x₂＝−3。",
      "x₁²＋x₂²＝(x₁＋x₂)²−2x₁x₂＝16＋6＝22。"
    ]
  },
  {
    "id": "lianyungang-2026-factor-equation",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 江苏连云港中考数学 · 解方程题",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html",
      "formatting": "原解答题转选择"
    },
    "topic": "移项后保留两个因式",
    "prompt": "解方程 x(x−1)＝8x−8。全部实数根是哪一组？",
    "options": [
      "1 和 8",
      "只有 8",
      "−1 和 8",
      "0 和 8"
    ],
    "answer": 0,
    "steps": [
      "右边是 8(x−1)，移项得 x(x−1)−8(x−1)＝0。",
      "提取公因式得 (x−1)(x−8)＝0，所以 x＝1 或 8。直接约去 (x−1) 会漏根。"
    ]
  },
  {
    "id": "suqian-2024-star-discriminant",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2024 江苏宿迁中考数学 · 新定义方程题",
      "site": "人人文库 · 一元二次方程真题汇编",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "选项按网页格式整理"
    },
    "topic": "同时检查判别式和二次项",
    "prompt": "定义 [a,b]★c＝ac＋b。关于 x 的方程 [x,x＋1]★(mx)＝0 有两个不相等的实数根。m 的范围是什么？",
    "options": [
      "m≥1/4",
      "m≤1/4",
      "m＜1/4",
      "m＜1/4 且 m≠0"
    ],
    "answer": 3,
    "steps": [
      "按规则展开得到 mx²＋x＋1＝0。要有两个实根，首先 m≠0。",
      "两个实根不相等要求 1−4m＞0，于是 m＜1/4，还要排除 m＝0。"
    ]
  },
  {
    "id": "guizhou-2026-flagpole-alignment",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 贵州中考数学 · 测旗杆题",
      "site": "夜雨聆风 · 2026 中考相似真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91417916.html",
      "formatting": "原图中的共线关系用文字写出"
    },
    "topic": "用共线的杆顶列比例",
    "prompt": "A、E、B 依次在同一水平线上。标杆 ED 和旗杆 BC 都竖直，A、D、C 共线。DE＝3 m，AE＝6 m，EB＝18 m，旗杆 BC 高多少？",
    "options": [
      "9 m",
      "12 m",
      "18 m",
      "24 m"
    ],
    "answer": 1,
    "steps": [
      "两根竖杆平行，故 △ADE∽△ACB。",
      "AB＝6＋18＝24 m，所以 BC＝3×24÷6＝12 m。"
    ]
  },
  {
    "id": "suihua-2026-rotate-then-dilate",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 黑龙江绥化中考数学 · 旋转与位似题",
      "site": "夜雨聆风 · 2026 中考相似真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91417916.html",
      "formatting": "原图的观察位置写入题干"
    },
    "topic": "按顺序处理两次变换",
    "prompt": "直角等腰 △OAB 中，∠A＝90°、OB＝2√2，以原点 O 顺时针旋转 45° 得 △OA′B′。原图中旋转后 OA′ 沿 x 轴正向，B′ 在第一象限。再以 O 为中心同向放大到原来的 3 倍，B″ 的坐标是？",
    "options": [
      "(6，6)",
      "(6，2)",
      "(6，6√2)",
      "(6√2，6)"
    ],
    "answer": 0,
    "steps": [
      "两条直角边均为 2，旋转不改变边长。A′ 在 x 轴上，A′B′⊥OA′，所以 B′(2，2)。",
      "同向放大 3 倍，两个坐标各乘 3，得 (6，6)。"
    ]
  },
  {
    "id": "hebei-2026-folded-trapezoid",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 河北中考数学 · 梯形翻折题",
      "site": "夜雨聆风 · 2026 中考相似真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91417916.html"
    },
    "topic": "折叠后用平行线求面积比",
    "prompt": "梯形 ABCD 中，AD∥BC、BC＝3AD。作 AE∥DC 交 BC 于 E。将 △ABE 沿 AE 翻折得 △AB′E，B′A、B′E 分别与直线 DC 交于 M、N。求 △MB′N 与 △ABE 的面积比。",
    "options": [
      "1/2",
      "1/3",
      "1/4",
      "1/8"
    ],
    "answer": 2,
    "steps": [
      "AECD 为平行四边形，CE＝AD，所以 BE＝2CE。折叠后 B′E＝BE。",
      "由 AE∥NC，与折叠得到的 ∠AEB＝∠AEB′，可知 △ENC 的 ∠ENC＝∠NCE，因此 EN＝CE。",
      "N 是 B′E 中点，MN∥AE，故小三角形相似比为 1∶2，面积比为 1∶4。"
    ]
  },
  {
    "id": "neijiang-2026-parallel-area-scale",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 四川内江中考数学 · 相似面积题",
      "site": "夜雨聆风 · 2026 中考相似真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91417916.html"
    },
    "topic": "由对应边比求面积比",
    "prompt": "△ABC 中，D 在 AB 上、E 在 AC 上，DE∥BC。已知 AD∶AB＝1∶3，求 △ADE 与 △ABC 的面积比。",
    "options": [
      "1∶2",
      "1∶3",
      "1∶4",
      "1∶9"
    ],
    "answer": 3,
    "steps": [
      "由 DE∥BC 得两组角对应相等，所以 △ADE∽△ABC。",
      "面积比是对应边之比的平方，因此为 1∶9。"
    ]
  },
  {
    "id": "yunnan-2026-trapezoid-opposite-triangles",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 云南中考数学 · 对角线面积比题",
      "site": "夜雨聆风 · 2026 中考相似真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91417916.html",
      "formatting": "选项按网页格式整理"
    },
    "topic": "识别交叉相似三角形",
    "prompt": "四边形 ABCD 的对角线 AC、BD 交于 O，AB∥CD 且 CD∶AB＝2∶3。求 △COD 与 △AOB 的面积比。",
    "options": [
      "2/5",
      "3/7",
      "4/9",
      "2/3"
    ],
    "answer": 2,
    "steps": [
      "两底平行给出内错角相等，交点处还有对顶角，因此 △COD∽△AOB。",
      "对应的底为 CD、AB，相似比为 2∶3，面积比为 4∶9。"
    ]
  },
  {
    "id": "jilin-2026-arc-parallel-side",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 吉林中考数学 · 尺规与相似填空题",
      "site": "夜雨聆风 · 2026 中考相似真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91417916.html",
      "formatting": "原填空题转选择"
    },
    "topic": "把整边写成未知量加固定段",
    "prompt": "△ABC 中，AC＞AB。D 在 AB 上，AD＝2、BD＝1；以 C 为圆心，以 AD 为半径的弧交 AC 于 E。若 DE∥BC，求 AE。",
    "options": [
      "2",
      "3",
      "4",
      "6"
    ],
    "answer": 2,
    "steps": [
      "圆弧给出 CE＝AD＝2，另有 AB＝3。",
      "由 DE∥BC 得 AE/AC＝AD/AB。设 AE＝x，得 x/(x＋2)＝2/3，解得 x＝4。"
    ]
  },
  {
    "id": "shenzhen-2026-equivalent-ratio",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 广东深圳中考数学 · 比例式填空题",
      "site": "夜雨聆风 · 2026 中考相似真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91417916.html",
      "formatting": "原填空题转选择"
    },
    "topic": "拆分整体比例式",
    "prompt": "已知 (2a＋b)/b＝7，求 a/b。",
    "options": [
      "2",
      "3",
      "6",
      "7/2"
    ],
    "answer": 1,
    "steps": [
      "分母 b 不为 0，可以把左边拆成 2(a/b)＋1。",
      "于是 2(a/b)＝6，所以 a/b＝3。"
    ]
  },
  {
    "id": "meishan-2026-parallel-full-segment",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 四川眉山中考数学 · 三条平行线填空题",
      "site": "夜雨聆风 · 2026 中考相似真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91417916.html",
      "formatting": "原填空题转选择"
    },
    "topic": "区分相邻线段与全长",
    "prompt": "三条平行线依次截一条直线于 A、B、C，截另一条于 D、E、F。AB＝3、BC＝6、DE＝5，DF 等于多少？",
    "options": [
      "10",
      "12",
      "15",
      "20"
    ],
    "answer": 2,
    "steps": [
      "平行线所截的对应线段成比例，EF/DE＝BC/AB＝6/3＝2。",
      "EF＝10。题目求整段 DF，因此还要加上 DE，得 15。"
    ]
  },
  {
    "id": "luzhou-2026-isosceles-golden-area",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 四川泸州中考数学 · 两个等腰三角形题",
      "site": "夜雨聆风 · 2026 中考相似真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91417916.html"
    },
    "topic": "由相似比推出黄金比与面积比",
    "prompt": "△ABC 中，AB＝AC；D 在 AC 内部，且 AD＝BC＝BD。求 △BCD 与 △ABC 的面积比。",
    "options": [
      "(√5−1)/4",
      "(3−√5)/2",
      "(4−√5)/5",
      "(√5−1)/2"
    ],
    "answer": 1,
    "steps": [
      "△ABC 和 △BDC 都是等腰三角形，共有 C 处底角，所以 △ABC∽△BDC。",
      "把 AD、BC、BD 都记为 1，令 AC＝t。由相似得 BC/AC＝DC/BC，即 1/t＝t−1，得 t＝(1＋√5)/2。",
      "两个三角形以 AC 所在直线为底时共用 B 到这条线的高，面积比为 DC/AC＝(t−1)/t＝(3−√5)/2。"
    ]
  },
  {
    "id": "chongqing-2026-square-area-ratio",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 重庆中考数学 · 正方形内两个三角形题",
      "site": "夜雨聆风 · 2026 中考相似真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91417916.html"
    },
    "topic": "用坐标列长度和面积的比例",
    "prompt": "正方形 ABCD 中，E 在 BC 上，CE＝2BE。过 A 作 AF⊥DE，垂足为 F。延长 BF 交 CD 于 G。求 △BEF 与 △CFG 的面积之比。",
    "options": [
      "7/9",
      "3/4",
      "5/7",
      "2/3"
    ],
    "answer": 1,
    "steps": [
      "可按比例取 BE＝1，置 A(0，0)、B(3，0)、C(3，3)、D(0，3)、E(3，1)。DE 的方程为 y＝3−2x/3，AF 为 y＝3x/2，交于 F(18/13，27/13)。",
      "直线 BF 的方程为 y＝−9(x−3)/7。令 y＝3 得 G(2/3，3)，所以 CG＝7/3。",
      "两三角形分别以 BE、CG 为底，对应高为 21/13、12/13，面积比等于 (1×21)/((7/3)×12)＝3/4。"
    ]
  },
  {
    "id": "nanchong-2026-pinhole-image",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2026 四川南充中考数学 · 小孔成像题",
      "site": "夜雨聆风 · 2026 中考相似真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91417916.html",
      "formatting": "原图点位用文字写出并重绘示意图"
    },
    "topic": "中心投影和互补的两组相似",
    "prompt": "物体 AB 的倒立像为 A′B′，光线 AA′、BB′ 相交于小孔 P。A′、B 位于同一直线上的两个端点，AB 和 A′B′ 都垂直于 A′B；P 到 A′B 的垂足 Q 在两端之间。若 AB＝10 cm、PQ＝6 cm，求 A′B′。",
    "options": [
      "12 cm",
      "13.5 cm",
      "15 cm",
      "18 cm"
    ],
    "answer": 2,
    "steps": [
      "由于 PQ、AB、A′B′ 平行，有 A′Q/A′B＝PQ/AB，BQ/A′B＝PQ/A′B′。",
      "两个分数的分子加起来等于 A′B，故两比例的和为 1。于是 6/10＋6/A′B′＝1，得到 A′B′＝15 cm。"
    ],
    "diagram": {
      "src": "diagrams/round4-pinhole.svg",
      "alt": "左侧 A′ 在基线上，右侧 B 在基线上。A 与 A′、B 与 B′ 分别连线，交于小孔 P。Q 是垂足。"
    }
  },
  {
    "id": "bijie-2021-lamp-height",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2021 贵州毕节中考数学 · 路灯测高题",
      "site": "夜雨聆风 · 投影与视图历年真题讲解",
      "url": "https://www.yeyulingfeng.com/wendang/360232.html",
      "formatting": "原填空题转选择"
    },
    "topic": "灯下影长与照射距离",
    "prompt": "一个身高 1.7 m 的人从路灯正下方沿水平地面走 8 m，测得此处影长 2 m。灯泡离地面多高？",
    "options": [
      "6.8 m",
      "8 m",
      "8.5 m",
      "10 m"
    ],
    "answer": 2,
    "steps": [
      "影尖到人的距离是 2 m，影尖到灯底的距离为 8＋2＝10 m。",
      "人体、灯杆均垂直地面，从影尖看到的两个直角三角形相似。灯高＝1.7×10÷2＝8.5 m。"
    ]
  },
  {
    "id": "hangzhou-2022-solar-flag",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2022 浙江杭州中考数学 · 测旗杆题",
      "site": "夜雨聆风 · 投影与视图历年真题讲解",
      "url": "https://www.yeyulingfeng.com/wendang/360232.html",
      "formatting": "原填空题转选择"
    },
    "topic": "平行光下比较两个影长",
    "prompt": "同一时刻，水平地面上的旗杆影长是 8.72 m，竖直标杆影长是 2.18 m。标杆高 2.47 m，旗杆高多少？",
    "options": [
      "8.72 m",
      "9.88 m",
      "10.90 m",
      "12.35 m"
    ],
    "answer": 1,
    "steps": [
      "太阳光近似平行，旗杆和标杆所成的两个三角形相似，物高之比等于影长之比。",
      "旗杆影长为标杆影长的 8.72÷2.18＝4 倍，故旗杆高为 2.47×4＝9.88 m。"
    ]
  },
  {
    "id": "xuzhou-2022-slope-shadow",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2022 江苏徐州中考数学 · 坡面上的影子题",
      "site": "夜雨聆风 · 投影与视图历年真题讲解",
      "url": "https://www.yeyulingfeng.com/wendang/360232.html",
      "formatting": "原解答题转选择并重绘示意图"
    },
    "topic": "把折在坡上的影子投回水平面",
    "prompt": "公园立柱垂直于水平地面。它的影子先沿水平地面延伸 120 cm，再沿与地面成 30° 的上坡延伸 180 cm。同一时刻，60 cm 高的竖直木杆在水平地面影长为 90 cm。求立柱高度。",
    "options": [
      "200 cm",
      "(170＋60√3) cm",
      "(170＋90√3) cm",
      "(120＋60√3) cm"
    ],
    "answer": 1,
    "steps": [
      "把坡上 180 cm 一段分解为水平距离 90√3 cm 和竖直升高 90 cm。",
      "木杆给出太阳光的竖直变化量与水平距离之比为 60/90。把同一束光从坡上影尖再延伸至水平地面，需再走 90×90/60＝135 cm。",
      "于是立柱的水平等效影长为 120＋90√3＋135，乘 60/90 得 170＋60√3 cm。"
    ],
    "diagram": {
      "src": "diagrams/round4-slope.svg",
      "alt": "立柱的影子先沿水平地面延伸 120 厘米，再沿 30 度上坡延伸 180 厘米。"
    }
  },
  {
    "id": "xian-2019-two-streetlights-spacing",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2019 陕西西安中考模拟 · 两盏路灯题(1)",
      "site": "夜雨聆风 · 投影与视图真题及模拟题",
      "url": "https://www.yeyulingfeng.com/wendang/475831.html",
      "formatting": "原解答小问转选择，写明两次投影的光源"
    },
    "topic": "利用两个中心投影反推间距",
    "prompt": "两盏路灯 A、B 都高 9.6 m。身高 1.6 m 的小华从 A 向 B 走，到 P 时 B 灯下的影尖正好到 A 灯底；再向前走 12 m 到 Q，A 灯下的影尖正好到 B 灯底。AP＝QB，求两灯的距离。",
    "options": [
      "14.4 m",
      "16 m",
      "18 m",
      "24 m"
    ],
    "answer": 2,
    "steps": [
      "设灯底间距为 d。由相似三角形，AP/d＝1.6/9.6＝1/6，另一侧也有 QB＝d/6。",
      "中间一段 PQ＝d−d/6−d/6＝2d/3，令其等于 12 m，解得 d＝18 m。"
    ]
  },
  {
    "id": "guangzhou-2023-cone-side-view",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2023 广东广州中考一模 · 圆锥三视图题",
      "site": "夜雨聆风 · 投影与三视图真题及模拟卷",
      "url": "https://www.yeyulingfeng.com/wendang/495747.html",
      "formatting": "原填空题转选择"
    },
    "topic": "由俯视面积求左视面积",
    "prompt": "圆锥的主视图是等边三角形，俯视图是面积为 4π 的圆。它的左视图面积是多少？",
    "options": [
      "2√3",
      "4√3",
      "8√3",
      "4π"
    ],
    "answer": 1,
    "steps": [
      "俯视圆面积为 4π，半径为 2，所以主视图和左视图中的三角形底边均为 4。",
      "圆锥关于竖直轴对称，左视图与主视图一样，等边三角形高为 2√3，面积为 4√3。"
    ]
  },
  {
    "id": "ningbo-2023-carton-left-view",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2023 浙江宁波中考一模 · 包装盒三视图题(2)",
      "site": "夜雨聆风 · 投影与三视图真题及模拟卷",
      "url": "https://www.yeyulingfeng.com/wendang/495747.html",
      "formatting": "原作图小问转选择，网格给出的尺寸用文字写出"
    },
    "topic": "通过前后深度和高度画左视图",
    "prompt": "一个长方体包装盒的主视图是横边 4、竖边 2 的矩形；俯视图沿同一横向长 4、前后方向宽 5。左视图是哪种图形？",
    "options": [
      "横边 5、竖边 2 的矩形",
      "横边 4、竖边 2 的矩形",
      "横边 4、竖边 5 的矩形",
      "横边 2、竖边 5 的矩形"
    ],
    "answer": 0,
    "steps": [
      "左视图的横向距离对应物体的前后深度，与俯视图的宽一致，等于 5。",
      "竖直方向与主视图同高，为 2。所以左视图横边为 5、竖边为 2。"
    ]
  },
  {
    "id": "fushun-2023-painted-composite",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2023 辽宁抚顺中考三模 · 游乐园组合体题(2)",
      "site": "夜雨聆风 · 投影与三视图真题及模拟卷",
      "url": "https://www.yeyulingfeng.com/wendang/495747.html",
      "formatting": "原三视图综合解答小问转选择"
    },
    "topic": "从组合体中识别外露面",
    "prompt": "一个直立圆柱放在正方体上。正方体棱长、圆柱底面直径和圆柱高都是 2 m。给外露面刷漆，每平方米 50 元，地面接触处和两个立体的接合处均不刷。π 取 3.14，费用是多少？",
    "options": [
      "1000 元",
      "1471 元",
      "1628 元",
      "1785 元"
    ],
    "answer": 2,
    "steps": [
      "立方体底面不刷，另外五个面原有面积 20 m²，其中顶面要扣除被圆柱覆盖的底圆。",
      "圆柱的上底圆正好补回同样的面积，所以还要相加的只剩圆柱侧面积 π×2×2＝4π m²。",
      "刷漆费用为 (20＋4×3.14)×50＝1628 元。"
    ]
  },
  {
    "id": "huaibei-2023-six-prism-volume",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2023 安徽淮北中考模拟 · 三视图体积题",
      "site": "夜雨聆风 · 投影与三视图真题及模拟卷",
      "url": "https://www.yeyulingfeng.com/wendang/495747.html",
      "formatting": "原图尺寸用文字说明"
    },
    "topic": "从俯视轮廓求底面积",
    "prompt": "一个直棱柱的俯视图是边长为 5 的正六边形，主视图显示其竖直高度为 2。这个几何体的体积是多少？",
    "options": [
      "125√3",
      "100√3",
      "75√3",
      "30√3"
    ],
    "answer": 2,
    "steps": [
      "将正六边形从中心连到各顶点，分成 6 个边长 5 的等边三角形。",
      "一个三角形的面积为 25√3/4，底面积为 6×25√3/4。再乘棱柱的高 2，得 75√3。"
    ]
  },
  {
    "id": "handan-2024-round-table-shadow",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2024 河北邯郸中考一模 · 圆桌影子题",
      "site": "教习网 · 投影专题与邯郸一模题",
      "url": "https://jx.panqjy.cn/doc-17760730.html",
      "formatting": "原图的左右位置用文字写出，选项按网页格式整理"
    },
    "topic": "用点光源的放大比求另一端坐标",
    "prompt": "点光源 A 距地面 2 m，一张水平圆桌高 0.8 m，沿题图所在截面，桌面直径 BC 为 1 m。地面影子的左端 D 坐标为 (2，0)，右端 E 的坐标是什么？",
    "options": [
      "(11/3，0)",
      "(3，0)",
      "(18/5，0)",
      "(4，0)"
    ],
    "answer": 0,
    "steps": [
      "桌面与地面平行，影子的放大倍数等于灯到地面与灯到桌面的距离之比，即 2/(2−0.8)＝5/3。",
      "DE＝1×5/3。由 D 向右加 5/3，得到 E(11/3，0)。"
    ]
  },
  {
    "id": "chengdu-2026-table-quadratic",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 四川成都中考数学 · 函数表格题",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（一）",
      "url": "https://www.yeyulingfeng.com/wendang/91413609.html"
    },
    "topic": "从表格确定对称轴及系数",
    "prompt": "二次函数 y＝ax²＋bx＋c 在 x＝−2、−1、0、1、3 时的函数值依次为 3、4、3、0、−12。哪一个说法错误？",
    "options": [
      "图象开口向下",
      "对称轴是 x＝−1",
      "2a＋c＝0",
      "b²−4ac＞0"
    ],
    "answer": 2,
    "steps": [
      "x＝−2 与 x＝0 的函数值相等，所以对称轴为 x＝−1，顶点是 (−1，4)。",
      "由 (0，3) 得 y＝−(x＋1)²＋4，故 a＝−1、c＝3，2a＋c＝1。",
      "图象开口向下且最高点在 x 轴上方，故与 x 轴有两个交点，判别式为正。"
    ]
  },
  {
    "id": "neimenggu-2026-parabola-intercepts",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 内蒙古中考数学 · 抛物线交点题",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（一）",
      "url": "https://www.yeyulingfeng.com/wendang/91413609.html"
    },
    "topic": "由两个零点求距离",
    "prompt": "抛物线 y＝x²−9 与 x 轴交于 A、B，AB 的长度是多少？",
    "options": [
      "3",
      "6",
      "9",
      "18"
    ],
    "answer": 1,
    "steps": [
      "令 y＝0，得 x²＝9，所以两交点横坐标分别为 −3 和 3。",
      "交点在同一水平轴上，距离为 3−(−3)＝6。"
    ]
  },
  {
    "id": "shaanxi-2026-fish-water-height",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 陕西中考数学 · 射水鱼题",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（一）",
      "url": "https://www.yeyulingfeng.com/wendang/91413609.html"
    },
    "topic": "用顶点求水流最大高度",
    "prompt": "一次捕食中，射水鱼射出的水流高度 y（cm）与水平距离 x（cm）的关系是 y＝−0.1x²＋6x。水流达到的最高高度是多少？",
    "options": [
      "9 cm",
      "30 cm",
      "90 cm",
      "360 cm"
    ],
    "answer": 2,
    "steps": [
      "配方得 y＝−0.1(x−30)²＋90。",
      "平方项的系数为负，x＝30 时取最大值 90 cm。"
    ]
  },
  {
    "id": "bazhong-2026-quadratic-claims",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 四川巴中中考数学 · 二次函数四结论题",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（一）",
      "url": "https://www.yeyulingfeng.com/wendang/91413609.html"
    },
    "topic": "综合判断象限、增减与交点",
    "prompt": "关于 y＝x²/4−x：①图象经过第一、二、三象限；②x＞3 时，y 随 x 增大而增大；③图象可由 y＝x²/4 向右平移 2，再向下平移 1 得到；④直线 y＝kx＋1 与它始终有两个交点。正确的有几个？",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": 2,
    "steps": [
      "函数可写成 y＝(x−2)²/4−1，有 0、4 两个零点，经过第一、二、四象限，①错。",
      "对称轴为 x＝2，右侧递增，所以②对；由顶点式知③对。",
      "联立得 x²/4−(1＋k)x−1＝0，判别式为 (1＋k)²＋1，恒正，所以④对。"
    ]
  },
  {
    "id": "ganzi-2026-parabola-axis",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 四川甘孜中考数学 · 顶点式判断题",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（一）",
      "url": "https://www.yeyulingfeng.com/wendang/91413609.html"
    },
    "topic": "由顶点式读图象性质",
    "prompt": "对抛物线 y＝3(x−5)²−4，下列哪项正确？",
    "options": [
      "开口向下",
      "对称轴为 x＝5",
      "顶点为 (5，4)",
      "x＞5 时 y 随 x 增大而减小"
    ],
    "answer": 1,
    "steps": [
      "平方项系数 3＞0，图象开口向上。平方项在 x＝5 时为 0，顶点是 (5，−4)。",
      "故对称轴为 x＝5，右侧递增。"
    ]
  },
  {
    "id": "fujian-2026-quadratic-signs",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 福建中考数学 · 两点符号题",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（一）",
      "url": "https://www.yeyulingfeng.com/wendang/91413609.html"
    },
    "topic": "利用两坐标异号约束参数",
    "prompt": "抛物线 y＝x²−2nx 经过 A(3，a)、B(5，b)。若 a＜b 且 ab＜0，n 可以取什么值？",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answer": 2,
    "steps": [
      "异号且 a＜b 说明 a＜0＜b。代入两点得到 a＝9−6n，b＝25−10n。",
      "两式的符号给出 3/2＜n＜5/2，只有 2 符合。"
    ]
  },
  {
    "id": "nanjing-2026-negative-coefficient",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 江苏南京中考数学 · 参数范围填空题",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（二）",
      "url": "https://www.yeyulingfeng.com/wendang/91413622.html",
      "formatting": "原填空题转选择"
    },
    "topic": "利用纵坐标的和求二次项系数",
    "prompt": "二次函数 y＝ax²＋bx（a＜0）经过 (−1，m)、(1，m＋2)。m 的范围是？",
    "options": [
      "m＜−2",
      "m≤−1",
      "m＞−1",
      "m＜−1"
    ],
    "answer": 3,
    "steps": [
      "代入两点分别得 a−b＝m、a＋b＝m＋2，两式相加得 a＝m＋1。",
      "a＜0，所以 m＜−1，等号会使二次项系数为零。"
    ]
  },
  {
    "id": "suzhou-2026-square-on-parabola",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 江苏苏州中考数学 · 抛物线内正方形题",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（二）",
      "url": "https://www.yeyulingfeng.com/wendang/91413622.html",
      "formatting": "原填空题转选择，原函数写成等价顶点式"
    },
    "topic": "把宽和高写成同一个量",
    "prompt": "直线 y＝a 与抛物线 y＝(x−m)²＋1 交于 A、B。自 A、B 向顶点所在的水平线作垂线，垂足为 M、N。若 ABNM 是正方形，a 是多少？",
    "options": [
      "3",
      "4",
      "5",
      "9"
    ],
    "answer": 2,
    "steps": [
      "顶点所在水平线为 y＝1。令正方形高 h＝a−1＞0。",
      "两交点横坐标距 x＝m 均为 √h，所以宽为 2√h。令 h＝2√h，得 h＝4，因而 a＝5。"
    ]
  },
  {
    "id": "nanchong-2026-quadratic-gap",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 四川南充中考数学 · 零点距离题",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（二）",
      "url": "https://www.yeyulingfeng.com/wendang/91413622.html",
      "formatting": "原填空题转选择"
    },
    "topic": "把根差平方化成判别式",
    "prompt": "抛物线 y＝x²＋mx＋m−2 与 x 轴交于 A、B，两点距离为 √5。m 有哪些可能值？",
    "options": [
      "1 或 3",
      "只有 1",
      "−1 或 −3",
      "2 或 4"
    ],
    "answer": 0,
    "steps": [
      "首项系数为 1 时，由求根公式，两根的差的绝对值为 √Δ。",
      "于是 m²−4(m−2)＝5，得到 m²−4m＋3＝0，解得 1、3。"
    ]
  },
  {
    "id": "taiwan-2026-maximum-two-claims",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 台湾地区初中教育会考数学 · 抛物线判断题",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（二）",
      "url": "https://www.yeyulingfeng.com/wendang/91413622.html"
    },
    "topic": "用最大值排除不可能的纵坐标",
    "prompt": "对于 y＝−(x＋5)²−20，甲说图象上有纵坐标为 −15 的点，乙说图象上有纵坐标为 25 的点。谁的说法正确？",
    "options": [
      "两人都对",
      "两人都错",
      "只有甲对",
      "只有乙对"
    ],
    "answer": 1,
    "steps": [
      "因为 (x＋5)²≥0，所以 y≤−20，且 x＝−5 时取到 −20。",
      "−15 和 25 都大于 −20，均不能成为该函数的值。"
    ]
  },
  {
    "id": "wuhan-2026-impossible-pair",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 湖北武汉中考数学 · 摸球事件题",
      "site": "二一教育 · 2026 武汉数学中考卷",
      "url": "https://zy.21cnjy.com/26816777",
      "formatting": "选项措辞按网页格式整理"
    },
    "topic": "通过球的数量判断能否发生",
    "prompt": "袋中仅有 2 个红球和 1 个黑球。一次取出两个球，哪一种结果不可能发生？",
    "options": [
      "两个都是黑球",
      "两个都是红球",
      "至少一个是红球",
      "一红一黑"
    ],
    "answer": 0,
    "steps": [
      "黑球只有一个，因此不能同时取出两个黑球。",
      "红红和红黑都能实际取到，而且两种结果都至少有一个红球。"
    ]
  },
  {
    "id": "beijing-2026-red-ball-one-draw",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 北京中考数学 · 单次摸球题",
      "site": "二一教育 · 2026 北京数学中考卷",
      "url": "https://zy.21cnjy.com/26183370",
      "formatting": "选项按网页格式整理"
    },
    "topic": "先用总数反推出红球数",
    "prompt": "袋里有 5 个除颜色外完全相同的球。其中一个白球、一个黄球，其余为红球。随机取一球，抽中红球的概率是多少？",
    "options": [
      "1/5",
      "2/5",
      "1/2",
      "3/5"
    ],
    "answer": 3,
    "steps": [
      "红球数等于总数扣掉白球和黄球，5−1−1＝3。",
      "五个球等可能，所求概率为 3/5。"
    ]
  },
  {
    "id": "hunan-2026-opera-card",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 湖南中考数学 · 戏曲卡片题",
      "site": "二一教育 · 2026 湖南数学中考卷",
      "url": "https://zy.21cnjy.com/26022207",
      "formatting": "选项按网页格式整理"
    },
    "topic": "等可能单次抽取",
    "prompt": "四张卡片分别印着湘剧、花鼓戏、阳戏、祁剧。随机抽一张，抽到湘剧的概率是多少？",
    "options": [
      "1/2",
      "1/3",
      "1/4",
      "3/4"
    ],
    "answer": 2,
    "steps": [
      "共有四种等可能的抽取结果。",
      "符合条件的卡片只有一张，所以概率等于 1/4。"
    ]
  },
  {
    "id": "shaanxi-2026-at-least-one-book",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 陕西中考数学 · 读书分享会题(2)",
      "site": "二一教育 · 2026 陕西数学中考卷",
      "url": "https://zy.21cnjy.com/26152965",
      "formatting": "原解答题转选择，保留放回规则"
    },
    "topic": "用对立事件计算至少一次",
    "prompt": "四本书分别对应盒中四个相同大小的球，其中一个球对应《红星照耀中国》。小智随机取球、记录后放回，小慧再随机抽取。至少一人抽到这本书的概率是多少？",
    "options": [
      "7/16",
      "1/16",
      "3/8",
      "1/2"
    ],
    "answer": 0,
    "steps": [
      "每人没抽到这本书的概率为 3/4，两次都没抽到的概率为 9/16。",
      "用 1 减去两人都没抽到的概率，就包含只有一人抽到和两人都抽到的情况，结果为 7/16。"
    ]
  },
  {
    "id": "nanjing-2026-compare-two-color-probabilities",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 江苏南京中考数学 · 摸球比较题",
      "site": "人人文库 · 2026 南京数学中考卷与解析",
      "url": "https://www.renrendoc.com/paper/532252842.html",
      "formatting": "选项按网页格式整理"
    },
    "topic": "同一事件在两种构成中的概率",
    "prompt": "甲袋有 1 红 1 白，乙袋有 10 红 20 白。每袋分别做放回摸球两次，记甲、乙两袋摸得不同颜色的概率为 P₁、P₂。哪一项正确？",
    "options": [
      "P₁＜P₂",
      "P₁＝P₂",
      "P₁＞P₂",
      "两者都为 1"
    ],
    "answer": 2,
    "steps": [
      "不同色分红白、白红两种顺序。甲袋概率是 2×(1/2)×(1/2)＝1/2。",
      "乙袋相应概率为 2×(1/3)×(2/3)＝4/9，所以 P₁＞P₂。"
    ]
  },
  {
    "id": "guizhou-2026-cap-opening-frequency",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 贵州中考数学 · 抛瓶盖频率题",
      "site": "出卷网 · 2026 贵州数学中考卷",
      "url": "https://www.chujuan.cn/paper/view-8019577.shtml",
      "formatting": "选项按网页格式整理"
    },
    "topic": "比较两个估计概率",
    "prompt": "某小组累计抛掷同一瓶盖 100、200、400、800、1600 次，盖口朝上的频率分别为 0.62、0.61、0.63、0.64、0.64。估计盖口朝上、朝下哪一个概率更大？",
    "options": [
      "朝下较大",
      "朝上较大",
      "两者相等",
      "两者都为 0"
    ],
    "answer": 1,
    "steps": [
      "大量重复试验中，可用结果相对稳定的频率估计概率。",
      "较大样本的朝上频率约为 0.64，所以朝下约为 1−0.64＝0.36，朝上的概率较大。"
    ]
  },
  {
    "id": "yangzhou-2026-quality-frequency",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 江苏扬州中考数学 · 零件质检题",
      "site": "人人文库 · 2026 扬州数学中考卷与解析",
      "url": "https://www.renrendoc.com/paper/528556300.html",
      "formatting": "原频率表改为文字说明，选项整理"
    },
    "topic": "用稳定频率估计随机抽检",
    "prompt": "质检人员多次从一批零件中随机抽样。抽样数增加后，优等品频率稳定在 0.93 附近。估计随机取一个零件，它是优等品的概率约为多少？",
    "options": [
      "0.07",
      "0.50",
      "0.90",
      "0.93"
    ],
    "answer": 3,
    "steps": [
      "估计的是抽中优等品的概率，应看优等品出现的频率。",
      "大样本的频率已稳定在 0.93 附近，概率估计值为 0.93。"
    ]
  },
  {
    "id": "qiqihar-2026-same-word-twice",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 黑龙江齐齐哈尔中考数学 · 热爱与奔赴题",
      "site": "教习网 · 2026 齐齐哈尔数学中考卷",
      "url": "https://jx.panqjy.cn/doc-18544958.html",
      "formatting": "选项按网页格式整理"
    },
    "topic": "放回摸球的两步结果",
    "prompt": "袋里两个球分别标有「热爱」「奔赴」，其余相同。随机摸一个，记下结果后放回，再随机摸一次。两次都摸到「热爱」的概率是多少？",
    "options": [
      "1/2",
      "1/3",
      "1/4",
      "3/4"
    ],
    "answer": 2,
    "steps": [
      "放回后两次各有两种可能，因此一共有四种等可能的有序结果。",
      "符合条件的只有「热爱、热爱」，概率是 1/4。"
    ]
  },
  {
    "id": "suihua-2026-one-boy-one-girl",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 黑龙江绥化中考数学 · E 类学生抽样题",
      "site": "四季读书网 · 2026 中考概率真题摘录",
      "url": "https://sjds.net/817515.html",
      "formatting": "节录原解答题本问条件，转选择"
    },
    "topic": "列举不放回的二人组合",
    "prompt": "某项调查中，E 类学生共有两名女生和一名男生。从这三人中随机抽两人，求恰好一男一女的概率。",
    "options": [
      "1/3",
      "1/2",
      "2/3",
      "1"
    ],
    "answer": 2,
    "steps": [
      "把女生分别记成甲和乙，三种等可能组合是甲乙、甲和男生、乙和男生。",
      "其中两组符合条件，因此概率为 2/3。"
    ]
  },
  {
    "id": "chengdu-2025-probability-real-roots",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2025 四川成都中考数学 · 实根概率题",
      "site": "人人文库 · 一元二次方程真题汇编",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "原填空题转选择"
    },
    "topic": "先列参数搭配再检验判别式",
    "prompt": "从 −1、1、2 中等可能地依次取两个不同的数，分别作为 a、b。方程 ax²＋bx＋1＝0 有实根的概率是多少？",
    "options": [
      "1/6",
      "1/3",
      "1/2",
      "2/3"
    ],
    "answer": 2,
    "steps": [
      "有 3×2＝6 种等可能的有序数对。实根条件为 b²−4a≥0。",
      "a＝−1 可配 b＝1、2，a＝1 只可配 b＝2，a＝2 无一符合。",
      "共 3 种符合，所以概率为 3/6＝1/2。"
    ]
  },
  {
    "id": "zhejiang-2025-rhombus-diagonal-sine",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 浙江中考 · 菱形三角函数题",
      "site": "二一教育 · 特殊平行四边形真题与模拟汇编",
      "url": "https://zy.21cnjy.com/25030261",
      "formatting": "按原题条件整理"
    },
    "topic": "菱形对角线与锐角正弦",
    "prompt": "在菱形 ABCD 中，AB＝5，AC＝8。求 sin∠BAC。",
    "options": [
      "3/5",
      "4/5",
      "3/4",
      "4/3"
    ],
    "answer": 0,
    "steps": [
      "设对角线交于 O，则 AO＝4，且 BO⊥AO。",
      "Rt△AOB 的斜边 AB＝5，故 BO＝√(25－16)＝3。",
      "∠BAC＝∠BAO，对边是 BO，因此 sin∠BAC＝3/5。"
    ]
  },
  {
    "id": "hongkou-2025-rectangle-false-diagnosis",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 上海虹口二模 · 矩形判定题",
      "site": "二一教育 · 特殊平行四边形真题与模拟汇编",
      "url": "https://zy.21cnjy.com/25030261",
      "formatting": "原选择题，题干整理"
    },
    "topic": "矩形判定与反例",
    "prompt": "平行四边形 ABCD 的两条对角线在 O 点相交。下列哪项条件无法单独推出 ABCD 为矩形？",
    "options": [
      "AC＝BD",
      "OA＝OB",
      "∠DAC＝∠BAC",
      "∠ABC＝∠BAD"
    ],
    "answer": 2,
    "steps": [
      "AC＝BD 是矩形的判定条件。由于平行四边形的对角线互相平分，OA＝OB 也能推出 AC＝BD。",
      "D 中两个相邻内角互补而且相等，因此都是 90°。",
      "菱形的 AC 平分∠DAB，但没有直角的菱形仍满足 C，因此 C 无法保证它是矩形。"
    ]
  },
  {
    "id": "chaoyang-2025-midpoint-rectangle",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 朝阳模拟 · 四边形判定题",
      "site": "二一教育 · 四边形专题模拟试卷汇编",
      "url": "https://zy.21cnjy.com/23782528",
      "formatting": "原题转单选"
    },
    "topic": "中点与矩形判定",
    "prompt": "△ABC 中，AC＝BC，D、E 分别为 AB、AC 的中点。延长 DE 至 F，使 EF＝DE。四边形 ADCF 一定具有哪种更具体的形状？",
    "options": [
      "正方形",
      "矩形",
      "菱形",
      "等腰梯形"
    ],
    "answer": 1,
    "steps": [
      "AC 和 DF 互相平分于 E，所以 ADCF 是平行四边形。",
      "AC＝BC，D 又是 AB 的中点，由等腰三角形三线合一可得 CD⊥AB，∠ADC＝90°。",
      "有一个直角的平行四边形是矩形。"
    ]
  },
  {
    "id": "yucheng-2025-rhombus-foot-rectangle",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 河南虞城二模 · 汇编第11题",
      "site": "二一教育 · 四边形专题模拟试卷汇编",
      "url": "https://zy.21cnjy.com/23782528",
      "formatting": "原填空题转单选"
    },
    "topic": "菱形内接矩形的周长",
    "prompt": "菱形 ABCD 边长为 4，∠ABC＝60°。由中心 O 向 AB、BC 作垂线，垂足依次为 E、F，延长两垂线分别交 CD、DA 于 G、H。求 EFGH 的周长。",
    "options": [
      "4√3＋6",
      "12",
      "8＋2√3",
      "6＋2√3"
    ],
    "answer": 3,
    "steps": [
      "BD 平分∠ABC，且△ABC 为等边三角形。BO 是它的高，BO＝2√3，∠EBO＝30°。",
      "在 Rt△BEO 中，OE＝√3、BE＝3。同理 BF＝3，再由∠EBF＝60° 得 EF＝3。",
      "对称性给出 OG＝OH＝√3，且∠FOG＝60°，所以 FG＝√3。由中心对称，周长为 2(3＋√3)。"
    ]
  },
  {
    "id": "wangcang-2025-square-moving-distance",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 四川旺苍一模 · 汇编第13题",
      "site": "二一教育 · 四边形专题模拟试卷汇编",
      "url": "https://zy.21cnjy.com/23782528",
      "formatting": "原填空题转单选"
    },
    "topic": "正方形与距离最小值",
    "prompt": "Rt△ABC 中，∠C＝90°，BC＝2，AC＝4。D 在 AC 上移动，在直线 BD 的 A 侧以 BD 为边作正方形 BDEF。当 AE 最短时，BD 多长？",
    "options": [
      "2",
      "√5",
      "√6",
      "2√2"
    ],
    "answer": 1,
    "steps": [
      "取 C＝(0，0)、A＝(4，0)、B＝(0，2)，设 D＝(t，0)，其中 0≤t≤4。",
      "将向量 BD＝(t，－2) 逆时针转 90° 得 (2，t)。由正方形的放置方向，向量 DE＝(2，t)，所以 E＝(t＋2，t)。",
      "因此 AE²＝(t－2)²＋t²＝2(t－1)²＋2，在 t＝1 取最小，此时 BD＝√(1²＋2²)＝√5。"
    ]
  },
  {
    "id": "dali-2025-midpoint-rectangle",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 云南大理州二模 · 汇编第17题（1）",
      "site": "二一教育 · 特殊平行四边形真题与模拟汇编",
      "url": "https://zy.21cnjy.com/25030261",
      "formatting": "原证明题的判定转单选"
    },
    "topic": "新四边形的对角线判定",
    "prompt": "平行四边形 ABCD 的对角线交于 O，且 BD＝2AC。E、F 分别是 BO、DO 的中点。顺次连接 A、E、C、F，所得四边形一定是下列哪种？",
    "options": [
      "菱形",
      "等腰梯形",
      "矩形",
      "正方形"
    ],
    "answer": 2,
    "steps": [
      "O 平分 AC，也平分 EF，因为 OE＝OF＝BD/4。故 AECF 是平行四边形。",
      "EF＝BD/2＝AC，平行四边形 AECF 的两条对角线相等，所以它一定是矩形。"
    ]
  },
  {
    "id": "linan-2025-square-equal-segments",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江临安一模 · 汇编第19题（2）",
      "site": "二一教育 · 特殊平行四边形真题与模拟汇编",
      "url": "https://zy.21cnjy.com/25030261",
      "formatting": "原探究题转单选"
    },
    "topic": "正方形中的一线三垂直",
    "prompt": "在正方形 ABCD 中，E 在 BC 上，F 在 DC 上，BE＝DF。过 F 作 AE 的垂线，交 AB 于 H。AH 与 BE 有什么数量关系？",
    "options": [
      "AH＝BE",
      "AH＝2BE",
      "AH＝BE/2",
      "AH＋BE＝AB"
    ],
    "answer": 1,
    "steps": [
      "过 F 作 FM⊥AB，M 在 AB 上。FM＝AB，AM＝DF＝BE。",
      "由于 AE⊥HF，AB⊥FM，故∠BAE＝∠MFH。又∠ABE＝∠FMH＝90°，所以 Rt△ABE≌Rt△FMH，得 MH＝BE。",
      "按题设点的位置，M 在 A 与 H 之间，故 AH＝AM＋MH＝2BE。"
    ]
  },
  {
    "id": "jingning-2025-square-extension-lengths",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江景宁二模 · 汇编第21题（1）",
      "site": "二一教育 · 特殊平行四边形真题与模拟汇编",
      "url": "https://zy.21cnjy.com/25030261",
      "formatting": "截取原证明题的结论转单选"
    },
    "topic": "正方形旋转与三角形全等",
    "prompt": "正方形 ABCD 中，E 在 BC 边上，点 F 在 CD 越过 D 的延长线上，且 DF＝BE。AE、AF 的长度关系是什么？",
    "options": [
      "AE＝2AF",
      "AF＝2AE",
      "AE＋AF＝2AB",
      "AE＝AF"
    ],
    "answer": 3,
    "steps": [
      "△ABE 与△ADF 都是直角三角形。两个直角边分别满足 AB＝AD、BE＝DF。",
      "两三角形按 SAS 全等，故对应斜边 AE＝AF。"
    ]
  },
  {
    "id": "guangzhou-2025-rhombus-perpendicular-diagonal",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 广东广州中考 · 菱形边长与面积题",
      "site": "二一教育 · 特殊平行四边形真题与模拟",
      "url": "https://zy.21cnjy.com/24782241",
      "formatting": "截取原题核心计算转单选"
    },
    "topic": "菱形对角线与面积",
    "prompt": "菱形的两条对角线为 10 和 24。边长及面积分别是多少？",
    "options": [
      "13，120",
      "13，240",
      "17，120",
      "26，240"
    ],
    "answer": 0,
    "steps": [
      "菱形两条对角线互相垂直平分，半长分别为 5、12。边长是以这两个数为直角边的斜边，为 13。",
      "面积等于两条对角线长度乘积的一半，即 10×24÷2＝120。"
    ]
  },
  {
    "id": "tianyuan-2025-special-parallelogram",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 湖南天元区校级模拟 · 汇编第3题",
      "site": "二一教育 · 四边形专题模拟试卷汇编",
      "url": "https://zy.21cnjy.com/23782528",
      "formatting": "原选择题，补充相对位置文字"
    },
    "topic": "平行四边形特殊情形",
    "prompt": "A、D 分处直线 BC 两侧，Rt△ABC≌Rt△DCB，∠ABC＝90°，AB＝3，BC＝4。BC 的中点为 O，过 O 的直线交 AC、BD 于 E、F。下列结论哪一项错误？",
    "options": [
      "BECF 总是平行四边形",
      "BF＝3.5 时 BECF 为矩形",
      "BF＝2.5 时 BECF 为菱形",
      "BECF 无法成为正方形"
    ],
    "answer": 1,
    "steps": [
      "E、F 关于 O 中心对称，因此 BC、EF 互相平分。令 B=(0，0)、C=(4，0)、D=(4，－3)，设 BF＝5t，则 F=(4t，－3t)。",
      "若 BECF 为矩形，须 EF＝BC，即 OF＝2。代入得到 (4t－2)²＋9t²＝4，非退化解为 t＝16/25，因此 BF＝3.2，非 3.5。",
      "若 BECF 为菱形，则 EF⊥BC，故 4t＝2，即 BF＝2.5。两个成立条件不同，无法同时成为正方形。"
    ]
  },
  {
    "id": "ganzi-2026-parameter-unequal-roots",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 四川甘孜州中考 · 判别式填空题",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html",
      "formatting": "原填空题转单选"
    },
    "topic": "两不等实根与参数",
    "prompt": "关于 x 的方程 x²－4x＋a＝0 有两个不相等的实数根。a 的范围是什么？",
    "options": [
      "a≤4",
      "a＞4",
      "a＜4",
      "a≥4"
    ],
    "answer": 2,
    "steps": [
      "二次项系数为 1，判别式 Δ＝(－4)²－4a＝16－4a。",
      "两实根不同要求 Δ＞0，因此 16－4a＞0，解得 a＜4。"
    ]
  },
  {
    "id": "leshan-2026-root-product-constant",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 四川乐山中考 · 根与系数关系题",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html",
      "formatting": "原填空题转单选"
    },
    "topic": "直接使用韦达定理",
    "prompt": "设 x₁、x₂ 是 x²－4x＋3＝0 的两个根，x₁x₂ 等于多少？",
    "options": [
      "－3",
      "4",
      "－4",
      "3"
    ],
    "answer": 3,
    "steps": [
      "韦达定理给出 x₁x₂＝c/a，这里的 c＝3、a＝1。",
      "所以 x₁x₂＝3。也可分解为 (x－1)(x－3)＝0，验证两根乘积。"
    ]
  },
  {
    "id": "guangdong-2026-known-root-constant",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 广东中考 · 已知一根填空题",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html",
      "formatting": "原填空题转单选"
    },
    "topic": "根代入求常数项",
    "prompt": "已知 1 是 x²＋3x＋c＝0 的一个根，c 的值是多少？",
    "options": [
      "－4",
      "－2",
      "2",
      "4"
    ],
    "answer": 0,
    "steps": [
      "把 x＝1 代入原方程，得到 1＋3＋c＝0。",
      "整理得 c＝－4，代回可验证左端为 0。"
    ]
  },
  {
    "id": "yantai-2026-souvenir-profit-target",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 山东烟台中考 · 文创销售题（2）",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html",
      "formatting": "原解答题转单选，原图数据已写入题干"
    },
    "topic": "利润方程与实际取值",
    "prompt": "一款文创产品每件成本 20 元。售价 x（元）与日销售量 y（件）满足一次函数，且售价 30 元时日售 40 件，售价 40 元时日售 30 件。要使日利润为 525 元，并尽量降低售价，每件应卖多少元？",
    "options": [
      "30 元",
      "35 元",
      "45 元",
      "55 元"
    ],
    "answer": 1,
    "steps": [
      "由两组数据求得 y＝70－x。每件利润为 x－20，所以 (x－20)(70－x)＝525。",
      "整理成 x²－90x＋1925＝0，即 (x－35)(x－55)＝0。",
      "35 和 55 均可使利润达标。按让利条件取较低的 35 元。"
    ]
  },
  {
    "id": "guancheng-2025-possible-discriminant",
    "chapter": 2,
    "source": {
      "type": "模拟卷",
      "label": "2025 河南管城区模拟 · 判别式选择题",
      "site": "夜雨聆风 · 一元二次方程试卷汇编",
      "url": "https://www.yeyulingfeng.com/wendang/633195.html",
      "formatting": "原选择题，题干整理"
    },
    "topic": "由判别式筛选参数",
    "prompt": "一元二次方程 x²＋m＝6x 有两个不同的实数解。m 可能取下列哪个数？",
    "options": [
      "8",
      "9",
      "10",
      "11"
    ],
    "answer": 0,
    "steps": [
      "移项为 x²－6x＋m＝0，Δ＝36－4m。",
      "要求 Δ＞0，解得 m＜9。四个备选数中只有 8 小于 9。"
    ]
  },
  {
    "id": "tianjin-2025-leading-coefficient-roots-mock",
    "chapter": 2,
    "source": {
      "type": "模拟卷",
      "label": "2025 天津模拟 · 判别式参数题",
      "site": "二一教育 · 方程与不等式真题及模拟题",
      "url": "https://zy.21cnjy.com/24725514",
      "formatting": "原解答题转单选"
    },
    "topic": "判别式与二次项系数限制",
    "prompt": "一元二次方程 kx²－2x－4＝0 有两个不同的实数根。k 可以取哪些值？",
    "options": [
      "k≥－1/4",
      "k＞－1/4",
      "k＞－1/4 且 k≠0",
      "k≠0"
    ],
    "answer": 2,
    "steps": [
      "由 Δ＝(－2)²－4k×(－4)＝4＋16k＞0，可得 k＞－1/4。",
      "题目还要求它是一元二次方程，二次项系数 k 不得为 0，须把 0 排除。"
    ]
  },
  {
    "id": "sichuan-2025-all-parameters-discriminant-mock",
    "chapter": 2,
    "source": {
      "type": "模拟卷",
      "label": "2025 四川二模 · 根与系数关系题（1）",
      "site": "二一教育 · 方程与不等式真题及模拟题",
      "url": "https://zy.21cnjy.com/24725514",
      "formatting": "原证明题转单选"
    },
    "topic": "配方判断判别式恒正",
    "prompt": "已知方程 x²－(k＋2)x＋2k－1＝0，k 为实数。对于任意 k，它的实数根情况如何？",
    "options": [
      "有一个实数根",
      "总有两个相等的实数根",
      "没有实数根",
      "总有两个不同的实数根"
    ],
    "answer": 3,
    "steps": [
      "Δ＝(k＋2)²－4(2k－1)＝k²－4k＋8。",
      "配方得 Δ＝(k－2)²＋4≥4，始终严格大于 0。"
    ]
  },
  {
    "id": "hebei-2025-sign-copy-real-roots-mock",
    "chapter": 2,
    "source": {
      "type": "模拟卷",
      "label": "2025 河北一模 · 抄错一次项系数题",
      "site": "夜雨聆风 · 一元二次方程试卷汇编",
      "url": "https://www.yeyulingfeng.com/wendang/633195.html",
      "formatting": "原选择题，选项次序调整"
    },
    "topic": "根代入与判别式联用",
    "prompt": "小明将 2mx²－nx＋2＝0（m≠0）误抄成 2mx²＋nx＋2＝0，解得误抄方程的一个根是－2。原方程的实数根情况如何？",
    "options": [
      "没有实数根",
      "必有两个实数根，可能相等",
      "必有两个不相等的实数根",
      "必有两个相等的实数根"
    ],
    "answer": 1,
    "steps": [
      "把－2 代入误抄方程，得到 8m－2n＋2＝0，即 4m＝n－1。",
      "原方程 Δ＝n²－16m＝n²－4(n－1)＝(n－2)²≥0。",
      "n＝2 时两实根相等，n≠2 时不相等，这两种情况均可能。"
    ]
  },
  {
    "id": "xining-2024-parking-area-equation",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2024 青海西宁中考 · 停车场面积题",
      "site": "人人文库 · 一元二次方程真题汇编",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "原选择题，图示等量关系文字化"
    },
    "topic": "拼合面积列二次方程",
    "prompt": "60 m×22 m 的场地规划停车位。按图扣除两侧各宽 x m 的道路及中间宽 2x m 的道路，车位可拼成边长为 (60－2x) m 与 (22－2x) m 的矩形。总面积为 600 m²，化简后 x 满足哪个方程？",
    "options": [
      "x²－41x＋180＝0",
      "x²－41x＋225＝0",
      "x²－41x＋30＝0",
      "x²－41x－270＝0"
    ],
    "answer": 0,
    "steps": [
      "把车位面积写成 (60－2x)(22－2x)＝600。",
      "展开移项为 4x²－164x＋720＝0。各项同除以 4，得到 x²－41x＋180＝0。"
    ]
  },
  {
    "id": "tianjin-2025-moving-points-area-equation",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2025 天津中考 · 梯形动点题第③项",
      "site": "人人文库 · 一元二次方程真题汇编",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "截取原组合选择题第③项转单选"
    },
    "topic": "分段面积与舍根",
    "prompt": "直角梯形 ABCD 中 AD∥BC，∠B＝90°，AB＝8 cm，AD＝10 cm，BC＝16 cm。M 自 B 以 2 cm/s 沿 B→A→D 运动，N 同时自 C 以 1 cm/s 沿 C→B 运动。有一方到终点即同时停止。△BMN 的面积为 39 cm² 时，运动时间有几个不同值？",
    "options": [
      "0 个",
      "1 个",
      "2 个",
      "3 个"
    ],
    "answer": 2,
    "steps": [
      "0≤t≤4 时，BM＝2t，BN＝16－t，面积为 t(16－t)。令它等于 39 得 t＝3 或 13，这一段仅 t＝3 合适。",
      "4≤t≤9 时，M 到 BC 的距离恒为 8，面积为 4(16－t)。令其等于 39，得 t＝25/4，符合这一段。",
      "一共得到两个合法时刻。"
    ]
  },
  {
    "id": "suzhou-2026-perpendicular-segments-maximum",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 江苏苏州中考 · 矩形垂线选择题",
      "site": "夜雨聆风 · 2026 中考相似真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91417916.html",
      "formatting": "原选择题，题干整理"
    },
    "topic": "相似与线段和最大值",
    "prompt": "矩形 ABCD 中 AB＝3、BC＝2。E 在 AB 内部，经过 E 作 CE 的垂线，与 AD 相交于 F。AE＋AF 的最大值为多少？",
    "options": [
      "21/8",
      "3",
      "25/8",
      "27/8"
    ],
    "answer": 2,
    "steps": [
      "∠EAF＝∠CBE＝90°，而 AE⊥BC、EF⊥CE，故∠AEF＝∠BCE，△AEF∽△BCE。",
      "设 AE＝t，则 AF/BE＝AE/BC，得到 AF＝t(3－t)/2。",
      "AE＋AF＝(5t－t²)/2＝25/8－(t－5/2)²/2。t＝5/2 时 F 落在 AD 上，最大值为 25/8。"
    ]
  },
  {
    "id": "gansu-2026-homothety-side-from-coordinates",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 甘肃中考 · 位似图形选择题",
      "site": "夜雨聆风 · 2026 中考相似真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91417916.html",
      "formatting": "原选择题，题干整理"
    },
    "topic": "位似中心、坐标与边长",
    "prompt": "四边形 ABCD 与 A′B′C′D′ 以原点 O 为位似中心。B′＝(2，0)，B＝(4，0)，且 A′B′＝√5。求 AB。",
    "options": [
      "3",
      "2√5",
      "4",
      "3√5"
    ],
    "answer": 1,
    "steps": [
      "OB＝4，OB′＝2，原图与新图对应长度比为 4:2＝2:1。",
      "AB 与 A′B′ 是对应边，因此 AB＝2A′B′＝2√5。"
    ]
  },
  {
    "id": "liangshan-2026-rotated-triangles-similarity",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 四川凉山州中考 · 旋转与相似选择题",
      "site": "夜雨聆风 · 2026 中考相似真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91417916.html",
      "formatting": "原选择题，补充原图交点位置"
    },
    "topic": "旋转关系与相似反例",
    "prompt": "△ABC 绕 B 逆时针旋转为 △A′BC′。AC 与 A′C′ 相交于 E，AC 与 BC′ 相交于 F。按原图，E、F 在 AC 上，F 在 BC′ 上，E 在 A′C′ 上。下列哪一项不一定成立？",
    "options": [
      "AE＝EF",
      "∠ABA′＝∠CBC′",
      "△ABC≌△A′BC′",
      "△BCF∽△EC′F"
    ],
    "answer": 0,
    "steps": [
      "B、C 两项来自旋转角相同和旋转前后全等。∠BFC＝∠EFC′，∠BCF＝∠EC′F，因此 D 可由两角判定。",
      "反例取 A＝(－1，1)、B＝(0，0)、C＝(1，0)，逆时针转 90°。沿 AC 从 A 到 C，E 位于全长的 2/5 处，F 位于 1/2 处。",
      "因此 AE＝(2/5)AC，EF＝(1/10)AC，二者不等。"
    ]
  },
  {
    "id": "taiwan-2026-parallel-similar-length",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 台湾中考（国中教育会考）· 相似三角形选择题",
      "site": "夜雨聆风 · 2026 中考相似真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91417916.html",
      "formatting": "原选择题，补充原图相对位置"
    },
    "topic": "平行与相似的多段比",
    "prompt": "E 在 AB 上，D 与 C 分处直线 AB 两侧，且∠ADE＝∠DEA＝∠EAC＝∠ACB＝65°。F 在 BC 上，直线 DE 与 AF 交于 P。已知 BF＝5，FC＝8，BE＝6。AP:AF 是多少？",
    "options": [
      "4:5",
      "5:6",
      "6:7",
      "7:8"
    ],
    "answer": 3,
    "steps": [
      "∠EAC＝∠ACB，所以 AB＝BC＝13，AE＝7。△ADE 中等角对等边，又得 AD＝AE＝7。",
      "设 DE 与 BC 交于 H。由等角得到 DH∥AC、AD∥BC，故 ACHD 为平行四边形，CH＝AD＝7，FH＝13－5－7＝1。",
      "因 AD∥FH，△APD∽△FPH，所以 AP:FP＝7:1，而 AF＝AP＋FP，故 AP:AF＝7:8。"
    ]
  },
  {
    "id": "chengdu-2026-right-median-and-angle",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 四川成都中考 · 直角三角形中线填空题",
      "site": "夜雨聆风 · 2026 中考相似真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91417916.html",
      "formatting": "原填空题转单选"
    },
    "topic": "角关系转为边长方程",
    "prompt": "Rt△ABC 中，∠C＝90°，AD 是中线。E 在 AC 上，AE＝5、CE＝2，并且∠ADE＝∠B。求斜边 AB。",
    "options": [
      "7√33/3",
      "7√3/2",
      "7√5/2",
      "14√3/3"
    ],
    "answer": 0,
    "steps": [
      "设 CD＝BD＝t，则 BC＝2t，AC＝7，tan∠B＝7/(2t)。",
      "∠ADE＝∠ADC－∠EDC。由正切差角公式，tan∠ADE＝((7/t)－(2/t))/(1＋14/t²)＝5t/(t²＋14)。",
      "两角相等，故 10t²＝7t²＋98，得到 t²＝98/3。AB＝√(49＋4t²)＝7√33/3。"
    ]
  },
  {
    "id": "guangdong-2026-right-triangle-geometric-mean",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 广东中考 · 垂足与面积比综合题（2）",
      "site": "夜雨聆风 · 2026 中考相似真题汇编（二）",
      "url": "https://www.yeyulingfeng.com/wendang/91417927.html",
      "formatting": "截取原综合题第（2）问转单选"
    },
    "topic": "直角三角形相似的乘积关系",
    "prompt": "Rt△ABC 中，∠BAC＝90°，AC＝2√5。D 在 AB 上，BD＝3AD。过 A 向 CD 作垂线，垂足为 E，且 AE＝2。求 BD²/(DE·DC)。",
    "options": [
      "3",
      "6",
      "9",
      "12"
    ],
    "answer": 2,
    "steps": [
      "△DAE 和△DCA 都是直角三角形，并有相同的 D 角，所以△DAE∽△DCA。",
      "由 DE/DA＝DA/DC，得到 DA²＝DE·DC。由于 BD＝3AD，平方后 BD²＝9AD²，故比值为 9。"
    ]
  },
  {
    "id": "nanjing-2026-perpendicular-pair-similarity",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 江苏南京中考 · 双垂线相似证明题（1）",
      "site": "夜雨聆风 · 2026 中考相似真题汇编（二）",
      "url": "https://www.yeyulingfeng.com/wendang/91417927.html",
      "formatting": "原证明题转单选"
    },
    "topic": "直角与互余角判定相似",
    "prompt": "Rt△ABC 中，∠C＝90°。F、G 分别在 AC、BC 上。由 F、G 分别向 AB 作垂线，垂足为 D、E。与△ADF 相似且顶点顺序对应的是哪一个三角形？",
    "options": [
      "△BEG",
      "△GEB",
      "△BGE",
      "△EGB"
    ],
    "answer": 1,
    "steps": [
      "∠ADF＝∠GEB＝90°，所以 D 对应 E。",
      "∠DAF＝∠CAB＝90°－∠ABC，而∠EGB＝90°－∠EBG＝90°－∠ABC，故 A 对应 G。",
      "剩余顶点 F 对应 B，因此△ADF∽△GEB。"
    ]
  },
  {
    "id": "shaanxi-2026-river-similar-baselines",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 陕西中考 · 渭河宽度实践题（方案二）",
      "site": "夜雨聆风 · 2026 中考相似真题汇编（二）",
      "url": "https://www.yeyulingfeng.com/wendang/91417927.html",
      "formatting": "截取原解答题方案二转单选"
    },
    "topic": "平行截线与测距",
    "prompt": "用岸上的平行线段测渭河宽度。A 是对岸参照点，B、C 是近岸测点，D、E 分别在 AB、AC 越过 B、C 的延长线上，DE∥BC。BC＝120 m，DE＝150 m，两平行线相距 20 m。A 到 BC 的距离是多少？",
    "options": [
      "60 m",
      "75 m",
      "80 m",
      "100 m"
    ],
    "answer": 2,
    "steps": [
      "两底边平行，故△ABC∽△ADE，对应高的比等于对应底边的比。",
      "设 A 到 BC 的距离为 h，则 A 到 DE 的距离为 h＋20，因此 h/(h＋20)＝120/150＝4/5。",
      "交叉相乘得 5h＝4h＋80，故河宽为 80 m。"
    ]
  },
  {
    "id": "shaanxi-2026-angle-bisector-area-to-sides",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 陕西中考 · 农田问题探究题（1）",
      "site": "夜雨聆风 · 2026 中考相似真题汇编（二）",
      "url": "https://www.yeyulingfeng.com/wendang/91417927.html",
      "formatting": "截取原填空小问转单选"
    },
    "topic": "角平分线与面积比",
    "prompt": "AD 是△ABC 的内角平分线，D 在 BC 上。若 S△ABD:S△ACD＝3:2，求 AB:AC。",
    "options": [
      "3:2",
      "2:3",
      "9:4",
      "√3:√2"
    ],
    "answer": 0,
    "steps": [
      "从 D 向 AB、AC 作垂线。由于 D 在∠BAC 的平分线上，D 到两边的距离相同。",
      "分别用 AB、AC 作底，两三角形的高相等，所以面积比就是 AB:AC＝3:2。"
    ]
  },
  {
    "id": "qiqihar-2026-rotated-rectangles-ratio",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 黑龙江齐齐哈尔中考 · 矩形旋转综合题（2）",
      "site": "夜雨聆风 · 2026 中考相似真题汇编（二）",
      "url": "https://www.yeyulingfeng.com/wendang/91417927.html",
      "formatting": "截取原解答题第（2）问转单选"
    },
    "topic": "夹角相等与两边成比例",
    "prompt": "矩形 ABCD 与 EBFG 共顶点 B，BA＝2，BE＝1，BC/BA＝BF/BE＝√3。把第二个矩形的 BE、BF 分别与 BA、BC 对齐后，再绕 B 顺时针旋转 α（0°＜α＜90°）。旋转后 CF:AE 为多少？",
    "options": [
      "1:1",
      "1:√3",
      "3:1",
      "√3:1"
    ],
    "answer": 3,
    "steps": [
      "BA、BC 夹角为直角，BE、BF 也相互垂直。旋转后∠ABE＝∠CBF，都是旋转角 α。",
      "两夹角的邻边分别满足 BC/BA＝BF/BE＝√3，故△CBF∽△ABE。",
      "对应边 CF:AE＝BC:BA＝√3:1。"
    ]
  },
  {
    "id": "projection-2026-horizontal-shadow-coordinates-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2026 中考投影与视图考前模拟 · 第6题",
      "site": "二一教育 · 2026 中考投影与视图考前预测卷",
      "url": "https://zy.21cnjy.com/25875803",
      "formatting": "原选择题，题干整理"
    },
    "topic": "坐标系中的中心投影",
    "prompt": "点光源位于 P＝(2，2)，木杆的两端是 A＝(0，1)、B＝(3，1)。木杆在 x 轴上的投影长是多少？",
    "options": [
      "3",
      "5",
      "6",
      "7"
    ],
    "answer": 2,
    "steps": [
      "杆 AB 与 x 轴平行。点 P 到杆所在直线的距离为 1，到 x 轴的距离为 2。",
      "把两端分别沿 PA、PB 投影到 x 轴，得到两组相似三角形，影长是 AB 的 2 倍。",
      "AB＝3，所以影长等于 6。"
    ]
  },
  {
    "id": "projection-2026-equal-lamps-two-shadows-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2026 中考投影与视图考前模拟 · 第8题",
      "site": "二一教育 · 2026 中考投影与视图考前预测卷",
      "url": "https://zy.21cnjy.com/25875803",
      "formatting": "原选择题，图示情境文字化"
    },
    "topic": "等高点光源的双影之和",
    "prompt": "同一条直线路上有两盏等高的路灯，人从一盏路灯走向另一盏，始终在两灯之间。两盏灯各形成一段影子，两段影长之和怎样变化？",
    "options": [
      "先变长后变短",
      "先变短后变长",
      "保持不变",
      "先变短，再变长，再变短"
    ],
    "answer": 2,
    "steps": [
      "设人体高 h、灯高 H，人到左灯的水平距离为 x、到右灯的距离为 d－x。",
      "由相似三角形，每段影长与相应的灯到人的距离成正比。两段影长分别是 hx/(H－h) 和 h(d－x)/(H－h)。",
      "两式相加得 hd/(H－h)，与人的位置 x 无关。"
    ]
  },
  {
    "id": "projection-2026-annular-shadow-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2026 中考投影与视图考前模拟 · 第9题",
      "site": "二一教育 · 2026 中考投影与视图考前预测卷",
      "url": "https://zy.21cnjy.com/25875803",
      "formatting": "原选择题，题干整理"
    },
    "topic": "圆环影的放大比例",
    "prompt": "点光源在圆桌的正上方，离地 2 m。水平桌面离地 1 m，直径为 2 m，正中有一个直径为 1 m 的圆洞。求地面上圆环形阴影的面积。",
    "options": [
      "2π m²",
      "3π m²",
      "6π m²",
      "12π m²"
    ],
    "answer": 1,
    "steps": [
      "光源到地面与到桌面的垂直距离之比为 2:1，因此所有半径在地面投影时均放大至 2 倍。",
      "影子的外半径为 2 m，内半径为 1 m。圆环面积等于 π×2²－π×1²＝3π m²。"
    ]
  },
  {
    "id": "projection-2026-tilting-rod-shadow-maximum-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2026 中考投影与视图考前模拟 · 第12题",
      "site": "二一教育 · 2026 中考投影与视图考前预测卷",
      "url": "https://zy.21cnjy.com/25875803",
      "formatting": "原填空题转单选，位置关系文字化"
    },
    "topic": "木杆旋转时的影长极值",
    "prompt": "路灯底部 E 与木杆的固定端 A 相距 5 m。木杆在远离路灯的一侧绕 A 从直立转到平放，影长最小为 3 m（平放时），最大为 5 m。最大时，木杆 AB 与穿过其端点 B 的光线垂直，影子末端 C 在 EA 越过 A 的延长线上。路灯高多少？",
    "options": [
      "5 m",
      "6 m",
      "7.5 m",
      "8 m"
    ],
    "answer": 2,
    "steps": [
      "木杆平放时影长等于杆长，所以 AB＝3。影长最大时 AC＝5，∠ABC＝90°，故 BC＝4。",
      "设灯顶是 F。△CBA 与△CEF 在 C 点的角相同，且 B、E 分别为直角，因此两三角形相似，AB/EF＝BC/EC。",
      "EC＝EA＋AC＝10，因此 3/EF＝4/10，得 EF＝7.5 m。"
    ]
  },
  {
    "id": "projection-2026-square-base-prism-surface-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2026 中考投影与视图考前模拟 · 第13题",
      "site": "二一教育 · 2026 中考投影与视图考前预测卷",
      "url": "https://zy.21cnjy.com/25875803",
      "formatting": "原填空题转单选，图中尺寸文字化"
    },
    "topic": "平面视图还原长方体表面积",
    "prompt": "一个直立长方体的俯视图是正方形，对角线长为 3√2。由其他视图读出长方体的高为 4。它的表面积是多少？",
    "options": [
      "42",
      "48",
      "60",
      "66"
    ],
    "answer": 3,
    "steps": [
      "正方形对角线长等于边长乘 √2，所以底面边长为 3。",
      "两底面共 2×3²＝18，四个侧面共 4×3×4＝48，表面积为 66。"
    ]
  },
  {
    "id": "projection-2026-right-board-central-shadow-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2026 中考投影与视图考前模拟 · 第14题",
      "site": "二一教育 · 2026 中考投影与视图考前预测卷",
      "url": "https://zy.21cnjy.com/25875803",
      "formatting": "原填空题转单选，明确投影面与三角板平行"
    },
    "topic": "中心投影与勾股定理",
    "prompt": "直角三角板 ABC 的直角在 C，BC＝12 cm、AC＝8 cm，它与承接影子的平面平行。点光源下，BC 的投影 B₁C₁ 长 24 cm。AB 的投影 A₁B₁ 长多少？",
    "options": [
      "4√13 cm",
      "8√13 cm",
      "16√2 cm",
      "24 cm"
    ],
    "answer": 1,
    "steps": [
      "勾股定理给出 AB＝√(12²＋8²)＝4√13 cm。",
      "三角板与投影面平行，原图与中心投影相似。放大倍数为 24/12＝2，所以 A₁B₁＝8√13 cm。"
    ]
  },
  {
    "id": "projection-2026-composite-prism-cylinder-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2026 中考投影与视图考前模拟 · 第17题（2）",
      "site": "二一教育 · 2026 中考投影与视图考前预测卷",
      "url": "https://zy.21cnjy.com/25875803",
      "formatting": "原解答题转单选，图中尺寸文字化"
    },
    "topic": "组合体视图与体积",
    "prompt": "组合体的下部是长方体、上部是直立圆柱。由原题视图读得长方体三边长为 8、5、2；圆柱底面直径为 2，高为 6。组合体体积是多少？",
    "options": [
      "80＋6π",
      "80＋12π",
      "80＋24π",
      "40＋6π"
    ],
    "answer": 0,
    "steps": [
      "下部体积为 8×5×2＝80。",
      "上部底面半径为 1，体积为 π×1²×6＝6π。相加得 80＋6π。"
    ]
  },
  {
    "id": "zigong-2024-flagpole-mirror",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2024 四川自贡中考 · 测量旗杆第（2）问",
      "site": "夜雨聆风 · 投影与视图真题及模拟题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/354562.html",
      "formatting": "原解答题转单选"
    },
    "topic": "镜面反射的相似模型",
    "prompt": "小李借助平放在地面的镜子看到旗杆顶端。眼睛距地 1.5 m，人与镜子的水平距离为 2 m，镜子与旗杆的水平距离为 16 m。旗杆高多少？",
    "options": [
      "8 m",
      "10 m",
      "12 m",
      "16 m"
    ],
    "answer": 2,
    "steps": [
      "入射角与反射角相等。眼睛、镜子所在的直角三角形与旗杆、镜子所在的直角三角形相似。",
      "设旗杆高为 h，则 h/16＝1.5/2，解得 h＝12 m。"
    ]
  },
  {
    "id": "hangzhou-2024-swept-shadow-ring-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2024 浙江杭州三模 · 路灯影长第（2）问",
      "site": "夜雨聆风 · 投影与视图真题及模拟题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/354562.html",
      "formatting": "原解答题转单选"
    },
    "topic": "移动人影扫过的圆环",
    "prompt": "在 9 m 高的点光源路灯下，身高 1.5 m 的女孩沿半径 5 m 的圆周绕灯脚走完一圈。取 π＝3.14。地面上影子扫过的面积是多少？",
    "options": [
      "34.54 m²",
      "28.26 m²",
      "78.50 m²",
      "113.04 m²"
    ],
    "answer": 0,
    "steps": [
      "设影长为 x。由相似得 x/(5＋x)＝1.5/9，解得 x＝1 m。",
      "整段影子绕行扫出圆环，内半径为 5 m，外半径为 6 m。面积为 (6²－5²)×3.14＝34.54 m²。"
    ]
  },
  {
    "id": "nantong-2024-cone-from-three-views",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2024 江苏南通中考 · 第4题",
      "site": "夜雨聆风 · 投影与视图真题及模拟题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/354562.html",
      "formatting": "原选择题，三视图文字化"
    },
    "topic": "由三视图还原几何体",
    "prompt": "某直立几何体的主视图、左视图都是相同的等腰三角形，俯视图为一个带中心点的圆。这个几何体是什么？",
    "options": [
      "长方体",
      "圆柱",
      "三棱柱",
      "圆锥"
    ],
    "answer": 3,
    "steps": [
      "俯视图为圆，说明从上方看到一个圆形轮廓。",
      "主、左视图从底边收向同一个顶端。圆锥的圆形底面和尖顶正好形成这组视图。"
    ]
  },
  {
    "id": "guangyuan-2026-parabola-sliding-interval",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 四川广元中考 · 区间最小值选择题",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（一）",
      "url": "https://www.yeyulingfeng.com/wendang/91413609.html",
      "formatting": "原图像选择题转分段表达式单选"
    },
    "topic": "移动区间最值的分段讨论",
    "prompt": "函数 y＝x²－2x＋3 在区间 a≤x≤a＋2 上的最小值记为 t。下列哪一项正确地依次给出 a＜－1、－1≤a≤1、a＞1 三种情况下的 t？",
    "options": [
      "(a－1)²＋2，2，(a＋1)²＋2",
      "(a＋1)²＋2，2，(a－1)²＋2",
      "(a＋1)²，2，(a－1)²",
      "(a＋1)²＋2，3，(a－1)²＋2"
    ],
    "answer": 1,
    "steps": [
      "配方得 y＝(x－1)²＋2。让 y 最小，就是在区间内找一个离 x＝1 最近的点。",
      "当 a＜－1，整个区间在 1 左边，取右端 x＝a＋2；当 a＞1，取左端 x＝a。",
      "当－1≤a≤1，区间内含 x＝1，最小值为 2。"
    ]
  },
  {
    "id": "shaanxi-2026-shifted-parabola-width",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 陕西中考 · 二次函数作图题（3）",
      "site": "夜雨聆风 · 2026 陕西中考数学真题解析",
      "url": "https://www.yeyulingfeng.com/wendang/91855077.html",
      "formatting": "截取原解答题第（3）问转单选"
    },
    "topic": "抛物线平移与交点距离",
    "prompt": "抛物线 y＝(x－1)²－4 整体向下平移 6 个单位，平移后的图像与 x 轴交于 A、B 两点。AB 等于多少？",
    "options": [
      "√10",
      "2√6",
      "4",
      "2√10"
    ],
    "answer": 3,
    "steps": [
      "下移 6 个单位是在原函数值上减 6，所以新式为 y＝(x－1)²－10。",
      "令 y＝0，可得两交点横坐标为 1－√10 和 1＋√10。二者相减得 AB＝2√10。"
    ]
  },
  {
    "id": "yantai-2026-parabola-from-axis-and-line",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 山东烟台中考 · 抛物线与直线综合题（1）",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（四）",
      "url": "https://www.yeyulingfeng.com/wendang/91413629.html",
      "formatting": "截取原解答题第（1）问转单选"
    },
    "topic": "对称轴、截距与交点式",
    "prompt": "直线 y＝－x－6 分别与 x、y 轴交于 A、C。抛物线经过 A、C，且对称轴为 x＝－3/2。它的函数式是什么？",
    "options": [
      "y＝(x＋6)(x－3)/3",
      "y＝－(x＋6)(x－3)/3",
      "y＝(x＋6)(x＋3)/3",
      "y＝(x－6)(x＋3)/3"
    ],
    "answer": 0,
    "steps": [
      "直线的截距给出 A＝(－6，0)、C＝(0，－6)。另一个 x 轴交点与 A 关于 x＝－3/2 对称，横坐标为 3。",
      "写成 y＝a(x＋6)(x－3)，再代入 C 得－18a＝－6，所以 a＝1/3。"
    ]
  },
  {
    "id": "lianyungang-2026-two-shifts-and-line",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 江苏连云港中考 · 平移综合题（1）",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（四）",
      "url": "https://www.yeyulingfeng.com/wendang/91413629.html",
      "formatting": "截取原解答题第（1）问后半问转单选"
    },
    "topic": "由两次平移确定对称轴",
    "prompt": "抛物线 y＝(x－m)²－m 与 x 轴交于 A、B，A 在 B 左侧，与 y 轴交于 C。把原抛物线右移 1 个单位或左移 3 个单位，所得图像都经过 (3，0)。求直线 BC 的函数式。",
    "options": [
      "y＝－6x＋12",
      "y＝－2x＋6",
      "y＝－2x＋12",
      "y＝2x－12"
    ],
    "answer": 2,
    "steps": [
      "右移后经过 (3，0)，说明原图经过 (2，0)。左移后经过 (3，0)，说明原图也经过 (6，0)。",
      "对称轴是 x＝4，故 m＝4。B＝(6，0)，令 x＝0 得 C＝(0，12)。",
      "BC 的斜率为 (0－12)/(6－0)＝－2，故 y＝－2x＋12。"
    ]
  },
  {
    "id": "yangzhou-2026-two-points-vertex",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 江苏扬州中考 · 抛物线综合题（1）",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（四）",
      "url": "https://www.yeyulingfeng.com/wendang/91413629.html",
      "formatting": "截取原解答题第（1）问的顶点计算转单选"
    },
    "topic": "待定系数法与顶点式",
    "prompt": "已知抛物线 y＝ax²＋bx＋1 经过 (2，1) 和 (4，－7)。它的顶点坐标是什么？",
    "options": [
      "(－1，2)",
      "(1，2)",
      "(2，1)",
      "(1，－2)"
    ],
    "answer": 1,
    "steps": [
      "代入两点，得到 4a＋2b＝0、16a＋4b＝－8。解得 a＝－1，b＝2。",
      "于是 y＝－x²＋2x＋1＝－(x－1)²＋2，顶点为 (1，2)。"
    ]
  },
  {
    "id": "guangxi-2026-vertex-minimum-26",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 广西中考 · 二次函数最值填空题",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（二）",
      "url": "https://www.yeyulingfeng.com/wendang/91413622.html",
      "formatting": "原填空题转单选"
    },
    "topic": "由顶点式读出最小值",
    "prompt": "二次函数 y＝(x－20)²＋26 的最小值是多少？",
    "options": [
      "20",
      "46",
      "－26",
      "26"
    ],
    "answer": 3,
    "steps": [
      "平方项 (x－20)² 始终大于或等于 0，只有 x＝20 时取 0。",
      "因此函数的最小值为 0＋26＝26。"
    ]
  },
  {
    "id": "beijing-2026-compare-positive-abscissas",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 北京中考 · 抛物线增减性填空题",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（二）",
      "url": "https://www.yeyulingfeng.com/wendang/91413622.html",
      "formatting": "原填空题转单选"
    },
    "topic": "在对称轴同侧比较函数值",
    "prompt": "函数 y＝x²＋4x＋4 的图像经过 (m，y₁) 和 (m＋1，y₂)，且 m＞0。y₁、y₂ 的大小关系是什么？",
    "options": [
      "y₁＝y₂",
      "y₁＞y₂",
      "y₁＜y₂",
      "随 m 而变，无法确定"
    ],
    "answer": 2,
    "steps": [
      "y＝(x＋2)²，因此抛物线开口向上、对称轴为 x＝－2。",
      "m＋1＞m＞0，两个横坐标都在对称轴右侧，函数值随 x 增大而增大，所以 y₁＜y₂。"
    ]
  },
  {
    "id": "dazhou-2026-table-claims",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 四川达州中考 · 二次函数表格选择题",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（二）",
      "url": "https://www.yeyulingfeng.com/wendang/91413622.html",
      "formatting": "原选择题，表格数据文字化"
    },
    "topic": "读表推断开口方向和零点",
    "prompt": "二次函数 y＝ax²＋bx＋c 中 c＜0，且 f(－2)＝0、f(0)＝f(2)＝c。以下说法有几个正确？\n① a＞0。② 2a＋b＝0。③ x＜1 时，y 随 x 增大而增大。④ 零点是－2 和 4。",
    "options": [
      "1 个",
      "2 个",
      "3 个",
      "4 个"
    ],
    "answer": 2,
    "steps": [
      "f(0)＝f(2) 说明对称轴是 x＝1，且代入 f(2)＝c 得 4a＋2b＝0，②正确。",
      "从 x＝－2 移到 x＝0，是从对称轴远处走向对称轴，函数值从 0 降到 c＜0，图像开口向上。故①正确，③错误。",
      "－2 的对称点横坐标为 4，所以另一零点为 4，④正确。"
    ]
  },
  {
    "id": "shanxi-2026-wheat-total-maximum",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 山西中考 · 麦田施氮与产量综合题",
      "site": "教习网 · 2026 山西中考数学真题解析",
      "url": "https://jx.panqjy.cn/doc-18514670.html",
      "formatting": "截取原应用题的最值设问，函数关系写入题干"
    },
    "topic": "二次函数相加后求最大值",
    "prompt": "同样的每亩施氮量 x（0≤x≤28）下，中肥力与高肥力麦田的小麦每亩产量分别为 y₁＝－(3/2)(x－18)²＋646 和 y₂＝－(x－13)²＋309。各取一亩，两块麦田产量之和的最大值是多少？",
    "options": [
      "915 kg",
      "930 kg",
      "940 kg",
      "955 kg"
    ],
    "answer": 2,
    "steps": [
      "相加后展开得 y₁＋y₂＝－(5/2)x²＋80x＋300。",
      "配方为 y₁＋y₂＝－(5/2)(x－16)²＋940。",
      "16 落在许可区间内，故两亩产量之和的最大值为 940 kg。"
    ]
  },
  {
    "id": "suzhou-2026-absorbing-linear-function",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 江苏苏州中考 · 吸收函数题（1）",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（四）",
      "url": "https://www.yeyulingfeng.com/wendang/91413629.html",
      "formatting": "原解答题第（1）问转单选"
    },
    "topic": "交点式反求一次函数系数",
    "prompt": "把 y＝x² 和 y＝mx＋n 的函数值相加，得新函数 y＝x²＋mx＋n。它的图像与 x 轴的交点为 (－2，0)、(4，0)。m、n 分别为多少？",
    "options": [
      "－2，－8",
      "2，－8",
      "－2，8",
      "2，8"
    ],
    "answer": 0,
    "steps": [
      "把 x 轴上两交点的横坐标作为零点，新函数的首项系数是 1，可以写成 y＝(x＋2)(x－4)。",
      "展开为 y＝x²－2x－8，与 x²＋mx＋n 对照得 m＝－2，n＝－8。"
    ]
  },
  {
    "id": "fujian-2026-colored-numbered-balls",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 福建中考 · 第21题（2）",
      "site": "人人文库 · 2026 福建中考数学真题及答案",
      "url": "https://www.renrendoc.com/paper/528089032.html",
      "formatting": "原解答题转单选"
    },
    "topic": "不放回抽取与双重条件",
    "prompt": "盒中有 4 个大小、质地相同的球。0 号是黄球，1、2 号是红球，3 号是白球。随机摸出两球，第一次摸出的球不放回。两球颜色不同且标号和小于 4 的概率是多少？",
    "options": [
      "1/4",
      "1/3",
      "1/2",
      "2/3"
    ],
    "answer": 2,
    "steps": [
      "无放回抽出两球，不计先后顺序，共有 6 对等可能结果。",
      "合格的只有 {0，1}、{0，2}、{0，3}。{1，2} 虽然和小于 4，但同为红球；另外两对的和不小于 4。",
      "符合 3 对，因此所求概率为 3/6＝1/2。"
    ]
  },
  {
    "id": "lianyungang-2026-two-blind-boxes",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 江苏连云港中考 · 地域特产盲盒题（2）",
      "site": "教习网 · 2026 连云港中考数学原卷及答案",
      "url": "https://jx.panqjy.cn/doc-18638726.html",
      "formatting": "原解答题转单选"
    },
    "topic": "不放回抽取两个指定对象",
    "prompt": "4 个玩具盲盒分别装着云雾茶、豆丹、沙光鱼、东海水晶，每盒一款。随机抽取两个，刚好抽中豆丹和东海水晶的概率是多少？",
    "options": [
      "1/4",
      "1/6",
      "1/8",
      "1/12"
    ],
    "answer": 1,
    "steps": [
      "按先后顺序计算，第一次有 4 种选择，第二次有 3 种，一共 12 种等可能结果。",
      "豆丹→东海水晶和东海水晶→豆丹都合格，因此概率为 2/12＝1/6。"
    ]
  },
  {
    "id": "yantai-2026-luggage-last-digit",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 山东烟台中考 · 第6题",
      "site": "教习网 · 2026 烟台中考数学卷与解析",
      "url": "https://jx.panqjy.cn/doc-18516997.html",
      "formatting": "原选择题，题干整理"
    },
    "topic": "一位数字的等可能概率",
    "prompt": "一个三位数行李箱密码的前两位已知，最后一位忘了。末位可取 0 到 9 的任一数字，随机试一次，猜中完整密码的概率是多少？",
    "options": [
      "1/2",
      "1/3",
      "1/9",
      "1/10"
    ],
    "answer": 3,
    "steps": [
      "前两位已经确定，只需考虑末位，0 到 9 共 10 个等可能的选项。",
      "其中仅一个是正确密码的末位，所以一次成功的概率是 1/10。"
    ]
  },
  {
    "id": "guizhou-2026-both-red-study",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 贵州中考 · 第8题",
      "site": "出卷网 · 2026 贵州数学中考卷",
      "url": "https://www.chujuan.cn/paper/view-8019577.shtml",
      "formatting": "原选择题，题干整理"
    },
    "topic": "两步试验中的指定同选",
    "prompt": "某校有红色研学和科技探秘两项活动。小红、小星各自随机选择一项，两项被选到的机会相同。两人都选红色研学的概率是多少？",
    "options": [
      "1/2",
      "1/3",
      "1/4",
      "3/4"
    ],
    "answer": 2,
    "steps": [
      "按两人分别选择的先后列出四种结果：红红、红科、科红、科科。",
      "只有红红符合要求，四种结果等可能，所以概率为 1/4。"
    ]
  },
  {
    "id": "shenzhen-2026-opera-mask-blue",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 广东深圳中考 · 说唱脸谱概率填空题",
      "site": "人人文库 · 2026 中考概率真题汇编（一）",
      "url": "https://www.renrendoc.com/paper/533815651.html",
      "formatting": "原填空题转单选"
    },
    "topic": "同名卡片仍按张数计数",
    "prompt": "老师备好 5 张大小一致的脸谱卡，其中红脸有 2 张，白脸、蓝脸、黑脸各 1 张。随机抽一张，抽中蓝脸的概率是多少？",
    "options": [
      "1/5",
      "1/4",
      "2/5",
      "1/2"
    ],
    "answer": 0,
    "steps": [
      "随机抽卡时，每张实体卡被抽中的机会一样，所以总结果数是 5。",
      "蓝脸只有一张，满足条件的结果数为 1，故概率为 1/5。"
    ]
  },
  {
    "id": "heilongjiang-2026-number-words-in-poem",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 黑龙江中考 · 诗句中的数词概率题",
      "site": "人人文库 · 2026 中考概率真题汇编（一）",
      "url": "https://www.renrendoc.com/paper/533815651.html",
      "formatting": "原填空题转单选"
    },
    "topic": "文字情境中的等可能计数",
    "prompt": "从「七八个星天外，两三点雨山前」中随机抽取一个汉字，标点不计。抽到数词的概率是多少？",
    "options": [
      "1/4",
      "1/3",
      "2/5",
      "1/2"
    ],
    "answer": 1,
    "steps": [
      "两句各 6 个字，标点不计，随机抽到的等可能结果有 12 个。",
      "表示数目的字是七、八、两、三，共 4 个，概率为 4/12＝1/3。"
    ]
  },
  {
    "id": "neimenggu-2026-saxaul-survival",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 内蒙古中考 · 梭梭成活率选择题",
      "site": "人人文库 · 2026 中考概率真题汇编（一）",
      "url": "https://www.renrendoc.com/paper/533815651.html",
      "formatting": "原选择题，题干整理"
    },
    "topic": "从概率判断一次结果是否确定",
    "prompt": "内蒙古阿拉善人工种植的梭梭成活率约为 90%。下列说法哪一项正确？",
    "options": [
      "种 10 棵必有 9 棵成活",
      "种 9 棵必有 1 棵成活",
      "种 1 棵一定不能成活",
      "种 1 棵存在没有成活的可能"
    ],
    "answer": 3,
    "steps": [
      "90% 描述的是大量种植时的成活比例。单看一棵，成活概率大，仍可能没有成活，所以 D 正确，C 错误。",
      "种植 10 棵或 9 棵时，成活棵数会随实际结果变化，因此 A、B 都不能当成必然结论。"
    ]
  },
  {
    "id": "chengdu-2026-four-card-halves-same-color",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 四川成都中考 · 剪卡片概率填空题",
      "site": "人人文库 · 2026 中考概率真题汇编（一）",
      "url": "https://www.renrendoc.com/paper/533815651.html",
      "formatting": "原填空题转单选"
    },
    "topic": "同时抽取时的无序计数",
    "prompt": "两张只有颜色不同的卡片各剪成两片，得到四片大小、形状相同的卡片。混匀后同时取出两片，两片同色的概率是多少？",
    "options": [
      "1/2",
      "2/3",
      "1/3",
      "1/6"
    ],
    "answer": 2,
    "steps": [
      "把一种颜色的两片记为 A₁、A₂，另一种记为 B₁、B₂；从四片中选两片共有 6 个等可能组合。",
      "只选 A₁、A₂ 或只选 B₁、B₂ 才同色。2 个合格组合除以 6，得到 1/3。"
    ]
  },
  {
    "id": "beijing-2025-white-ball-single-draw",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2025 北京中考 · 摸白球选择题",
      "site": "二一教育 · 河北中考复习概率真题汇编",
      "url": "https://zy.21cnjy.com/25223881",
      "formatting": "原选择题，题干整理"
    },
    "topic": "简单等可能事件的概率",
    "prompt": "一个不透明袋子内有红球 3 个、黄球 2 个、白球 1 个，除颜色外各球相同。随机取一个，取到白球的概率是多少？",
    "options": [
      "1/6",
      "1/5",
      "1/3",
      "1/2"
    ],
    "answer": 0,
    "steps": [
      "取球的所有等可能结果数等于球的个数，即 3＋2＋1＝6。",
      "白球只有 1 个，所以有利结果数是 1，所求概率为 1/6。"
    ]
  },
  {
    "id": "chongqing-2026-certain-random-impossible",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 重庆中考 · 事件类型选择题",
      "site": "人人文库 · 2026 中考概率真题汇编（一）",
      "url": "https://www.renrendoc.com/paper/533815651.html",
      "formatting": "原选择题，题干整理"
    },
    "topic": "辨别必然事件",
    "prompt": "下面哪件事一定发生？",
    "options": [
      "从只装白球的袋中摸出一个白球",
      "明天下雨",
      "随手翻开一本书，翻到的页码是偶数",
      "掷一枚常规六面骰子，朝上的点数为 7"
    ],
    "answer": 0,
    "steps": [
      "A 中袋内每个球都是白球，因此摸到白球一定发生。",
      "天气是否下雨、翻到的页码是否为偶数都可能有不同结果。普通六面骰只有 1 到 6 点，掷到 7 是不可能事件。"
    ]
  },
  {
    "id": "henan-2026-rectangle-translation-center",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2026 河南中考 · 矩形平移选择题",
      "site": "夜雨聆风 · 2026 河南中考真题与解析",
      "url": "https://www.yeyulingfeng.com/wendang/91855060.html",
      "formatting": "原选择题，原图坐标关系文字化"
    },
    "topic": "矩形的对角线与平移",
    "prompt": "矩形 OABC 在第一象限，O 为原点，OC 在 x 轴上。已知 OA＝2、OC＝4，两条对角线交于 P。将矩形水平左移，直到 P 的对应点落在 y 轴上。A 的对应点坐标是什么？",
    "options": [
      "(0，2)",
      "(－2，2)",
      "(－2，1)",
      "(2，2)"
    ],
    "answer": 1,
    "steps": [
      "由两边长可知 A＝(0，2)、B＝(4，2)。由于矩形的对角线互相平分，P＝(2，1)。",
      "P 横坐标为 2，左移 2 个单位后才在 y 轴上。同样移动 A，得到 (－2，2)。"
    ]
  },
  {
    "id": "yantai-2026-alternating-rhombi-index",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2026 山东烟台中考 · 第15题",
      "site": "夜雨聆风 · 2026 烟台中考真题与解析",
      "url": "https://www.yeyulingfeng.com/wendang/91855020.html",
      "formatting": "原填空题转单选，按原图说明标号"
    },
    "topic": "菱形平移与周期坐标",
    "prompt": "沿 x 轴依次作边长为 2 的全等菱形。第一组为 OA₁A₂A₃，O＝(0，0)，A₃＝(2，0)，菱形在 x 轴上方且∠A₁OA₃＝60°。第二组 A₄A₅A₆A₇ 从 (4，0) 起，在轴下方，A₇＝(6，0)，A₅ 在 A₄ 的左下方，∠A₅A₄A₇＝120°。之后各组每次向右跨 4 个单位，上下交替。求 A₁₂₆ 的坐标。",
    "options": [
      "(125，√3)",
      "(126，－√3)",
      "(125，－√3)",
      "(127，－√3)"
    ],
    "answer": 2,
    "steps": [
      "第一组 A₁ 的水平位移是 2cos60°＝1，高为 2sin60°＝√3。第二组中 A₅ 比 A₄ 向左 1、向下 √3，故 A₅＝(3，－√3)。菱形对边 A₅A₆ 与 A₄A₇ 平行且等长，得到 A₆＝(5，－√3)。",
      "每两组标号加 8、横坐标加 8，且 126＝6＋15×8。故 A₁₂₆＝(125，－√3)。"
    ]
  },
  {
    "id": "dongguan-2025-square-perpendicular-midline-mock",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 广东东莞三模 · 正方形判定题（2）",
      "site": "二一教育 · 特殊平行四边形真题与模拟",
      "url": "https://zy.21cnjy.com/24782241",
      "formatting": "原解答题转单选"
    },
    "topic": "正方形与线段垂直平分",
    "prompt": "平行四边形 ABCD 中，AB＝BC 且 AB⊥BC。E 在 CD 越过 D 的延长线上，过 C 作 CF⊥AE 于 F。若 F 是 AE 的中点、CE＝8√2，ABCD 的面积是多少？",
    "options": [
      "16",
      "32",
      "64",
      "128"
    ],
    "answer": 2,
    "steps": [
      "邻边相等且有直角，故 ABCD 是正方形。",
      "CF 是 AE 的垂直平分线，所以 CA＝CE＝8√2。",
      "正方形的对角线 CA＝8√2，它的面积是 CA²/2＝64。"
    ]
  },
  {
    "id": "tianhe-2025-rhombus-moving-point-mock",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 广州天河区校级四模 · 汇编第14题",
      "site": "二一教育 · 四边形专题模拟试卷汇编",
      "url": "https://zy.21cnjy.com/23782528",
      "formatting": "原填空题转单选"
    },
    "topic": "菱形中的动点最短距离",
    "prompt": "菱形 ABCD 的边长为 4，∠ABC＝60°。E 在 BC 上，F 为 AE 中点，G 在 DE 上且 FG＝FE（G 与 E 不重合）。CG 的最小值是多少？",
    "options": [
      "2",
      "2√3",
      "√3＋2",
      "2√3－2"
    ],
    "answer": 3,
    "steps": [
      "FA＝FE＝FG，因此 A、E、G 在以 AE 为直径的圆上，AG 垂直于 GE，也垂直于 GD。",
      "于是 G 在以 AD 为直径的圆上。设圆心 O 是 AD 中点，半径为 2。△ACD 为等边三角形，CO＝2√3。",
      "连线 CO 与圆靠近 C 的交点可取得。以 AD 为水平轴、A 为原点时，G＝(2，2)，直线 DG 与 BC 的交点横坐标为 4－2√3，在 BC 上。此时 CG＝CO－2。"
    ]
  },
  {
    "id": "nanan-2025-square-line-midpoint-mock",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 重庆南岸区校级二模 · 汇编第5题",
      "site": "二一教育 · 四边形专题模拟试卷汇编",
      "url": "https://zy.21cnjy.com/23782528",
      "formatting": "原选择题，题干整理"
    },
    "topic": "正方形坐标与垂线",
    "prompt": "正方形 ABCD 的边长为 3。E 在对角线 AC 上，经 E 作 BE 的垂线，与 CD 交于 F，与 BC 越过 C 的延长线交于 G。若 F 是 EG 的中点，则 EG 多长？",
    "options": [
      "4",
      "2√5",
      "5",
      "3√2"
    ],
    "answer": 1,
    "steps": [
      "设置 A＝(0，0)、B＝(3，0)、C＝(3，3)、D＝(0，3)，设 E＝(t，t)。",
      "G 的横坐标为 3，F 的纵坐标为 3，故由中点条件得 G＝(3，6－t)，直线 EG 的斜率为 2。",
      "BE 的斜率 t/(t－3)＝－1/2，故 t＝1，E＝(1，1)、G＝(3，5)，EG＝2√5。"
    ]
  },
  {
    "id": "lishui-2025-four-right-triangles-area-mock",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江丽水一模 · 正方形分割选择题",
      "site": "二一教育 · 特殊平行四边形真题与模拟汇编",
      "url": "https://zy.21cnjy.com/25030261",
      "formatting": "原选择题，分割关系文字化"
    },
    "topic": "正方形边长与同底三角形面积",
    "prompt": "一个大正方形 ABCD 由四个全等的直角三角形和中央的小正方形拼成。△ABE 是其中一个，AB 为斜边，AE＝4，BE＝3，E 位于大正方形内。求△CDE 的面积。",
    "options": [
      "6",
      "13/2",
      "15/2",
      "25/2"
    ],
    "answer": 1,
    "steps": [
      "AB＝√(4²＋3²)＝5，故正方形的边长为 5。△ABE 面积为 6。",
      "取 AB 为底，E 到 AB 的距离为 2×6/5＝12/5。于是 E 到 CD 的距离为 5－12/5＝13/5。",
      "S△CDE＝(1/2)×5×13/5＝13/2。"
    ]
  },
  {
    "id": "neijiang-2025-square-fold-point",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 四川内江中考 · 正方形折叠坐标题",
      "site": "二一教育 · 特殊平行四边形真题与模拟",
      "url": "https://zy.21cnjy.com/24782241",
      "formatting": "原填空题转单选，补写原图方位"
    },
    "topic": "折叠前后距离不变",
    "prompt": "正方形 ABCD 在 x 轴上方，A、B 在 x 轴上且 A 在 B 左边，B＝(1，0)。取 CD 上的点 E，沿 AE 折叠，D 落到 F＝(0，3)。求 E 的坐标。",
    "options": [
      "(－4，5)",
      "(－2，5)",
      "(－3/2，5)",
      "(－3/2，4)"
    ],
    "answer": 2,
    "steps": [
      "设边长 s，则 A＝(1－s，0)，AD＝AF 给出 s²＝(s－1)²＋9，得 s＝5，因此 D＝(－4，5)。",
      "设 E＝(u，5)。由 ED＝EF 得 (u＋4)²＝u²＋4，解得 u＝－3/2。"
    ]
  },
  {
    "id": "huangyan-2025-two-squares-equal-area-mock",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江黄岩二模 · 正方形与矩形面积填空题",
      "site": "二一教育 · 特殊平行四边形真题与模拟汇编",
      "url": "https://zy.21cnjy.com/25030261",
      "formatting": "原填空题转单选"
    },
    "topic": "用正方形对角线表示面积",
    "prompt": "边长为 4 的正方形 ABCD 中，M 在 AD 上，N 在 BC 上，MN∥AB，F 是 MN 中点。以 F、C 为对角顶点的正方形面积与矩形 ABNM 面积相等。求 AM。",
    "options": [
      "8－2√11",
      "4－√5",
      "2√11－4",
      "2"
    ],
    "answer": 0,
    "steps": [
      "设 AM＝x，矩形 ABNM 面积是 4x。F 到 C 的水平、竖直距离分别为 2 和 4－x。",
      "以 FC 为对角线的正方形面积为 FC²/2，故 [4＋(4－x)²]/2＝4x。",
      "整理得 x²－16x＋20＝0，根为 8±2√11。由 0≤x≤4，取 8－2√11。"
    ]
  },
  {
    "id": "jiangyin-2025-parallelogram-cross-extension-mock",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 江苏江阴一模 · 汇编第18题（2）",
      "site": "二一教育 · 四边形专题模拟试卷汇编",
      "url": "https://zy.21cnjy.com/23782528",
      "formatting": "截取原解答题第（2）问转单选"
    },
    "topic": "中点与平行四边形",
    "prompt": "四边形 ABCD 中，DC∥AB，E 是 AD 中点。延长 CE 至 BA 越过 A 的延长线，交于 F。若 AD∥BC 且 AE＝2，BC 等于多少？",
    "options": [
      "2",
      "3",
      "4",
      "8"
    ],
    "answer": 2,
    "steps": [
      "两组对边分别平行，所以 ABCD 是平行四边形，BC＝AD。",
      "E 为 AD 中点，因此 AD＝2AE＝4，BC＝4。此小问所需长度可直接由平行四边形性质得出。"
    ]
  },
  {
    "id": "ningbo-2025-rectangle-dual-angle-bisectors-mock",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江宁波模拟 · 双角平分线选择题",
      "site": "二一教育 · 特殊平行四边形真题与模拟汇编",
      "url": "https://zy.21cnjy.com/25030261",
      "formatting": "原选择题，题干整理"
    },
    "topic": "矩形中的等腰三角形面积",
    "prompt": "矩形 ABCD 中，∠BAD 的角平分线交 BC 于 E，且 ED 平分∠AEC。若 AB＝2，求△ADE 的面积。",
    "options": [
      "2",
      "2√2",
      "4",
      "4√2"
    ],
    "answer": 1,
    "steps": [
      "AE 平分矩形的直角，故△ABE 是等腰直角三角形，BE＝AB＝2，AE＝2√2。",
      "∠AEC＝135°，ED 平分后∠AED＝67.5°。又∠DAE＝45°，所以∠ADE＝67.5°，从而 AD＝AE＝2√2。",
      "E 到 AD 的距离等于 AB＝2，故△ADE 面积为 (1/2)×2√2×2＝2√2。"
    ]
  },
  {
    "id": "liangshan-2026-home-away-match-count",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 四川凉山州中考 · 足球联赛选择题",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html",
      "formatting": "原选择题，题干整理"
    },
    "topic": "双循环比赛的计数方程",
    "prompt": "城市足球联赛的决赛阶段有 x 支球队，每两队之间进行两场比赛，共 72 场。哪个方程符合题意？",
    "options": [
      "x(x－1)/2＝72",
      "x(x－1)＝72",
      "x(x＋1)＝72",
      "x(x＋1)/2＝72"
    ],
    "answer": 1,
    "steps": [
      "每支球队有 x－1 个对手，因此两两配对共有 x(x－1)/2 对。",
      "每对安排两场，比赛总数为 2×x(x－1)/2＝x(x－1)，与 72 相等。"
    ]
  },
  {
    "id": "shanghai-2026-quadratic-system-two-solutions",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 上海中考 · 二元方程组解答题",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html",
      "formatting": "原解答题转单选"
    },
    "topic": "消元后解一元二次方程",
    "prompt": "方程组同时满足 y²－2x＝7 和 x－y＝4。它的全部解 (x，y) 是什么？",
    "options": [
      "(9，5) 或 (－1，－5)",
      "(1，－3) 或 (5，9)",
      "(9，5) 或 (1，－3)",
      "只有 (9，5)"
    ],
    "answer": 2,
    "steps": [
      "由 x－y＝4 得 x＝y＋4。代入第一式得到 y²－2y－15＝0。",
      "分解为 (y－5)(y＋3)＝0，故 y＝5 或 y＝－3，代回 x＝y＋4 得 x＝9 或 x＝1。"
    ]
  },
  {
    "id": "xiangyang-2023-vieta-and-discriminant",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2023 湖北襄阳中考 · 含参方程题（2）",
      "site": "夜雨聆风 · 方程与不等式真题综合汇编",
      "url": "https://www.yeyulingfeng.com/wendang/346761.html",
      "formatting": "原解答题转单选"
    },
    "topic": "韦达定理与参数筛选",
    "prompt": "关于 x 的方程 x²＋2x＋3－k＝0 有两个不相等的实数根 α、β，且 k²＝αβ＋3k。求 k。",
    "options": [
      "－1",
      "1",
      "2",
      "3"
    ],
    "answer": 3,
    "steps": [
      "两根不同要求 Δ＝4－4(3－k)＝4k－8＞0，所以 k＞2。",
      "由韦达定理 αβ＝3－k，代入得 k²＝3＋2k，即 (k－3)(k＋1)＝0。",
      "两候选值为 3 和－1，只有 3 满足 k＞2。"
    ]
  },
  {
    "id": "heilongjiang-2025-electric-car-month-growth",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2025 黑龙江中考 · 新能源汽车销量题",
      "site": "夜雨聆风 · 2023–2025 一元二次方程真题与解析",
      "url": "https://www.yeyulingfeng.com/wendang/618995.html",
      "formatting": "原选择题，题干整理"
    },
    "topic": "连续两个月的增长率",
    "prompt": "某品牌新能源汽车月销量从 1 月的 8000 辆增长到 3 月的 12000 辆。若两次月增长率相同，均记为 x，正确方程是哪一个？",
    "options": [
      "8000(1＋x)²＝12000",
      "8000(1＋2x)＝12000",
      "12000(1－x)²＝8000",
      "8000(1＋x)＝12000"
    ],
    "answer": 0,
    "steps": [
      "2 月销量是在 1 月基础上乘 (1＋x)，为 8000(1＋x)。",
      "3 月再用 2 月销量乘一次 (1＋x)，因此 8000(1＋x)²＝12000。"
    ]
  },
  {
    "id": "quzhou-2023-two-transmission-rounds-model",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2023 浙江衢州中考 · 两轮增长列式题",
      "site": "人人文库 · 一元二次方程历年真题及答案",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "原选择题，题干整理"
    },
    "topic": "分清新增量与累计量",
    "prompt": "最初有 1 人患流感。简化模型中，每轮开始时已患病的每个人平均传给 x 位此前未患病的人。两轮结束累计 36 人。以下哪项是对应的方程？",
    "options": [
      "x＋(1＋x)＝36",
      "2(1＋x)＝36",
      "1＋x＋x(1＋x)＝36",
      "1＋x＋x²＝36"
    ],
    "answer": 2,
    "steps": [
      "第一轮新增 x 人，结束时累计 1＋x 人。",
      "第二轮开始时有 1＋x 人，因此再新增 x(1＋x) 人。把两部分相加，可得 1＋x＋x(1＋x)＝36。"
    ]
  },
  {
    "id": "jiangxi-2026-three-rectangle-area-solutions",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 江西中考 · 第12题",
      "site": "出卷网 · 2026 江西中考数学真题",
      "url": "https://www.chujuan.cn/paper/view-6669348.shtml",
      "formatting": "原填空题转单选"
    },
    "topic": "绝对值方程与实根个数",
    "prompt": "点 P 在直线 y＝－x＋b（b＞0）上。过 P 作坐标轴的垂线，它们与两轴围出的矩形面积为 1。满足条件的 P 恰有三个。三点的横坐标是什么？",
    "options": [
      "1，2－√2，2＋√2",
      "1，1－√2，1＋√2",
      "－1，1－√2，1＋√2",
      "0，1－√2，1＋√2"
    ],
    "answer": 1,
    "steps": [
      "面积为 |xy|＝1，所以有 x²－bx＋1＝0 和 x²－bx－1＝0 两种情况，根不会重复计入。",
      "第二个方程的判别式 b²＋4＞0，始终贡献两个不同的根。恰共三个解，故第一个方程必须有一个双根，即 b²－4＝0。",
      "b＞0，所以 b＝2。两式分别解出 x＝1 及 x＝1±√2。"
    ]
  },
  {
    "id": "nanchong-2026-discriminant-constant-nine",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 四川南充中考 · 含参方程题（1）",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html",
      "formatting": "截取原证明题第（1）问转单选"
    },
    "topic": "参数平方项抵消后的判别式",
    "prompt": "k 为任意实数。关于 x 的方程 x²－(2k＋1)x＋k²＋k－2＝0 有怎样的实数根情况？",
    "options": [
      "总有两个相等的实数根",
      "总无实数根",
      "随 k 变化，可能无实数根",
      "总有两个不同的实数根"
    ],
    "answer": 3,
    "steps": [
      "判别式 Δ＝(2k＋1)²－4(k²＋k－2)。",
      "展开并约去含 k 的项，得 Δ＝4k²＋4k＋1－4k²－4k＋8＝9，恒大于 0。"
    ]
  },
  {
    "id": "deyang-2025-negative-coefficient-double-root",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2025 四川德阳中考 · 第4题",
      "site": "考试卷网 · 2025 德阳中考数学真题",
      "url": "https://kaosj.com/papers/2025/07/2025-zhongkao-math-sichuan-deyang-23656f9dcb-paper/",
      "formatting": "原选择题，题干整理"
    },
    "topic": "负二次项系数下的判别式",
    "prompt": "方程－2x²＋4x＋k＝0 有两个相等的实数根。k 等于多少？",
    "options": [
      "－4",
      "－2",
      "2",
      "4"
    ],
    "answer": 1,
    "steps": [
      "这里 a＝－2，b＝4，c＝k，所以 Δ＝4²－4×(－2)×k＝16＋8k。",
      "两根相等时 Δ＝0，解得 k＝－2。"
    ]
  },
  {
    "id": "shandong-2026-two-explicit-linear-factors",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 山东中考 · 已知一根填空题",
      "site": "夜雨聆风 · 2026 中考方程真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91400896.html",
      "formatting": "原填空题转单选"
    },
    "topic": "因式分解直接读根",
    "prompt": "方程 (x－2)(x－m)＝0 的一个根为 10。它的另一个根是哪个数？",
    "options": [
      "10",
      "－10",
      "－2",
      "2"
    ],
    "answer": 3,
    "steps": [
      "由两个因式相乘为 0，可知两根分别是 2 与 m。",
      "已知 10≠2，所以 10 必等于 m，另一个根是 2。"
    ]
  },
  {
    "id": "dongying-2025-degenerate-no-real-root-range",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2025 山东东营中考 · 无实根参数题",
      "site": "夜雨聆风 · 一元二次方程真题演练与解析",
      "url": "https://www.yeyulingfeng.com/wendang/639664.html",
      "formatting": "原填空题转单选"
    },
    "topic": "二次项退化时分类讨论",
    "prompt": "关于 x 的方程 (k²－1)x²＋(k＋1)x＋1/4＝0 无实根。k 的取值范围是什么？",
    "options": [
      "k＜－1",
      "k≥－1",
      "k≤－1",
      "－1＜k＜1"
    ],
    "answer": 2,
    "steps": [
      "若 k≠±1，方程是二次的。判别式 Δ＝(k＋1)²－(k²－1)＝2k＋2。无实根要求 Δ＜0，即 k＜－1。",
      "k＝1 时得 2x＋1/4＝0，有实根。k＝－1 时只剩 1/4＝0，无解，故要把 k＝－1 纳入。"
    ]
  },
  {
    "id": "jiangxi-2026-external-parallel-triangles",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 江西中考 · 反向延长线相似计算题",
      "site": "夜雨聆风 · 2026 中考相似真题汇编（二）",
      "url": "https://www.yeyulingfeng.com/wendang/91417927.html",
      "formatting": "原解答题转单选"
    },
    "topic": "平行线与相似三角形",
    "prompt": "在△ABC 中，分别将 BA、CA 越过 A 延长到 D、E，使 DE∥BC。已知 AD＝3、AB＝5、DE＝5，求 BC。",
    "options": [
      "3",
      "5",
      "25/3",
      "9"
    ],
    "answer": 2,
    "steps": [
      "∠DAE 与∠BAC 是对顶角，且 DE∥BC，所以△ADE∽△ABC。",
      "对应边满足 DE/BC＝AD/AB＝3/5，故 BC＝5×5/3＝25/3。"
    ]
  },
  {
    "id": "guangxi-2026-two-mirror-positions",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 广西中考 · 广告牌测量题（2）",
      "site": "夜雨聆风 · 2026 中考相似真题汇编（二）",
      "url": "https://www.yeyulingfeng.com/wendang/91417927.html",
      "formatting": "原解答题转单选，原图位置文字化"
    },
    "topic": "用两组相似三角形测高度差",
    "prompt": "广告牌上下端为 M、N，它们在地面点 A 的正上方。光源 B 在地面点 C 上方 1.5 m，AC＝12 m。地面点依次为 C、D、E、A，CD＝2 m、DE＝2 m。平面镜放在 D 时把 B 的光反射到 M，放在 E 时反射到 N。求 MN。",
    "options": [
      "3 m",
      "4.5 m",
      "6 m",
      "7.5 m"
    ],
    "answer": 1,
    "steps": [
      "镜面水平，光线在镜面两侧与水平面的锐夹角相等。因此△BCD∽△MAD，△BCE∽△NAE。",
      "在点 D 反射时，MA＝1.5×10/2＝7.5 m。在点 E 反射时，NA＝1.5×8/4＝3 m。",
      "两端的高度差即广告牌高度，为 7.5－3＝4.5 m。"
    ]
  },
  {
    "id": "shanghai-2026-rhombus-intersecting-diagonals",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 上海中考 · 菱形相似证明题（1）",
      "site": "夜雨聆风 · 2026 中考相似真题汇编（二）",
      "url": "https://www.yeyulingfeng.com/wendang/91417927.html",
      "formatting": "原证明题的数量结论转单选"
    },
    "topic": "一组平行边对应长度",
    "prompt": "在菱形 ABCD 中，E 在 CD 上，且∠EBC＝∠CAB。设 BE 与 AC 交于 F。若 AF＝2CF，则 CE/CD 等于多少？",
    "options": [
      "1/3",
      "2/3",
      "3/4",
      "1/2"
    ],
    "answer": 3,
    "steps": [
      "由于 AB∥CE，且∠AFB＝∠CFE，故△ABF∽△CEF。",
      "由对应边成比例可得 AB/CE＝AF/CF＝2。又菱形的 AB＝CD，故 CE/CD＝1/2。"
    ]
  },
  {
    "id": "hunan-2026-parallelogram-similarity-moving-point",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 湖南中考 · 拼接三角形综合题（3）",
      "site": "夜雨聆风 · 2026 中考相似真题汇编（二）",
      "url": "https://www.yeyulingfeng.com/wendang/91417927.html",
      "formatting": "原解答题转单选"
    },
    "topic": "两组相似分割同一条边",
    "prompt": "在平行四边形 ABCD 中，P 在 AD 内部。把△ADQ 拼在 AD 的外侧，使∠DAQ＝∠ABP、∠ADQ＝∠DCP。过 Q 作 QS∥AB，交 AD 于 S，且 S 在 AD 上。下列哪项恒成立？",
    "options": [
      "DS＝DP",
      "DS＝AP",
      "DS＝2DP",
      "DS＝DP/2"
    ],
    "answer": 1,
    "steps": [
      "由题设的等角及 QS∥AB∥DC，得到 △ASQ∽△BAP、△DSQ∽△CDP。",
      "所以 AS/BA＝SQ/AP，DS/CD＝SQ/DP。由 BA＝CD，消去 SQ 得 AS:DS＝DP:AP。",
      "AS＋DS＝AP＋DP＝AD，因此 DS＝AP。"
    ]
  },
  {
    "id": "yantai-2026-rotated-similar-triangles-distance",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 山东烟台中考 · 相似旋转题（2）①",
      "site": "夜雨聆风 · 2026 中考相似真题汇编（二）",
      "url": "https://www.yeyulingfeng.com/wendang/91417927.html",
      "formatting": "截取原解答题第（2）问①转单选"
    },
    "topic": "等角与两边成比例",
    "prompt": "△ABC∽△ADE，AB:AC＝2:3，开始时 D 在 AB 上、E 在 AC 上。将△ADE 绕 A 逆时针旋转同一个角度，B、C 不动。旋转后 BD:CE 等于多少？",
    "options": [
      "3:2",
      "4:9",
      "2:3",
      "1:1"
    ],
    "answer": 2,
    "steps": [
      "旋转后∠BAD 和∠CAE 都是同一个旋转角。相似条件给出 AB/AC＝AD/AE＝2/3。",
      "因此△ABD∽△ACE，对应的第三边也按 2:3 缩放，即 BD:CE＝2:3。"
    ]
  },
  {
    "id": "anhui-2026-parallelogram-perpendicular-distances",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 安徽中考 · 平行四边形综合题（2）②",
      "site": "夜雨聆风 · 2026 中考相似真题汇编（二）",
      "url": "https://www.yeyulingfeng.com/wendang/91417927.html",
      "formatting": "原解答题转单选，引用上一问结论"
    },
    "topic": "用垂线长度表示线段比例",
    "prompt": "平行四边形 ABCD 中，CD＝2AD，M 为 CD 中点。P 在线段 AM 上，PE⊥CD、PF⊥BC、MN⊥BC，垂足分别为 E、F、N。已知上一问得到 PF－PE＝MN。若 PF＝4PE，求 AP:PM。",
    "options": [
      "3:1",
      "2:1",
      "1:2",
      "1:3"
    ],
    "answer": 1,
    "steps": [
      "由 PF－PE＝MN 及 PF＝4PE 得 PE＝MN/3。",
      "M 到直线 BC 的距离 MN 等于 A 到直线 CD 的距离。以 CD 为水平线看，CM＝AD，且 BC∥AD，两段的高都为 AD 与 CD 夹角正弦值乘以 AD。",
      "由相似三角形，PE/MN＝PM/AM＝1/3，故 AP:PM＝2:1。"
    ]
  },
  {
    "id": "guangyuan-2026-minimum-right-sided-triangle",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 四川广元中考 · 直角三角形最值填空题",
      "site": "夜雨聆风 · 2026 中考相似真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91417916.html",
      "formatting": "原填空题转单选"
    },
    "topic": "由方向关系与二次式求最短线段",
    "prompt": "在 Rt△ABC 中，∠C＝90°，AC＝3、BC＝4。D、E、F 分别在 AB、AC、BC 上，满足 DE⊥DF，且 AD＝AE。求 EF 的最小值。",
    "options": [
      "√5",
      "6√5/5",
      "3√5/2",
      "12/5"
    ],
    "answer": 1,
    "steps": [
      "取 C＝(0，0)、A＝(0，3)、B＝(4，0)，设 AD＝AE＝u。因 AB＝5，D＝(4u/5，3－3u/5)，E＝(0，3－u)。",
      "DE 的斜率为 1/2，故 DF 的斜率是－2。令 DF 上的纵坐标为 0 得 F＝((u＋3)/2，0)。",
      "EF²＝(u＋3)²/4＋(3－u)²＝(5/4)(u－9/5)²＋36/5。u＝9/5 可取，故 EF 最短为 6√5/5。"
    ]
  },
  {
    "id": "qinghai-2024-crossing-lines-similarity-criterion",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2024 青海中考 · 添加相似条件填空题",
      "site": "夜雨聆风 · 2023–2025 相似三角形真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/620737.html",
      "formatting": "原开放式填空题转单选"
    },
    "topic": "夹角相同与两边对应成比例",
    "prompt": "线段 AC、BD 交于 O。下列哪一项单独加上后，就能保证△AOB∽△COD（顶点按字母顺序对应）？",
    "options": [
      "AO＝CO",
      "AB＝CD",
      "AO/CO＝BO/DO",
      "AO/DO＝BO/CO"
    ],
    "answer": 2,
    "steps": [
      "已知∠AOB＝∠COD，这是两三角形中夹在 AO、BO 和 CO、DO 之间的一对等角。",
      "C 保证这对夹角的邻边按规定顺序成比例，由 SAS 可判定△AOB∽△COD。D 对应的是另一种交换 C、D 的顺序。"
    ]
  },
  {
    "id": "luzhou-2026-square-midpoints-three-lines",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 四川泸州中考 · 正方形截线填空题",
      "site": "夜雨聆风 · 2026 中考相似真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91417916.html",
      "formatting": "原填空题转单选"
    },
    "topic": "用平行与坐标求对角线上的截距",
    "prompt": "边长为 4 的正方形 ABCD 中，E、F、G 分别是 AB、BC、CD 的中点。AF 与 DE 交于 M，BD 与 AF、MG 分别交于 N、P。求 NP。",
    "options": [
      "4√2/9",
      "2√2/3",
      "8√2/9",
      "4√2/3"
    ],
    "answer": 2,
    "steps": [
      "按 A＝(0，0)、B＝(4，0)、C＝(4，4)、D＝(0，4) 建系。AF 为 y＝x/2，DE 为 y＝4－2x，得 M＝(8/5，4/5)。",
      "直线 BD 为 y＝4－x。与 AF 联立得 N＝(8/3，4/3)。MG 经过 (2，4) 且斜率为 8，式子为 y＝8x－12，与 BD 联立得 P＝(16/9，20/9)。",
      "N、P 的两坐标差的绝对值均为 8/9，所以 NP＝8√2/9。"
    ]
  },
  {
    "id": "weifang-2025-midline-median-similarity",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2025 山东潍坊中考 · 中位线综合证明题（2）",
      "site": "夜雨聆风 · 2025 中考相似真题与解析",
      "url": "https://www.yeyulingfeng.com/wendang/622199.html",
      "formatting": "原证明题的对应关系转单选"
    },
    "topic": "相似缩短边长，再用全等判定",
    "prompt": "△ABC 中，D、E、G 分别为 AB、AC、BC 的中点，DE 与 AG 交于 F，且 AG＝AC。下列哪项所列的三角形与△ADF 一定全等，且顶点按顺序对应？",
    "options": [
      "△CFE",
      "△CEF",
      "△FCE",
      "△EFC"
    ],
    "answer": 0,
    "steps": [
      "DE∥BC，△ADF∽△ABG，△AEF∽△ACG。故 AF＝AG/2＝AC/2＝CE，DF＝BG/2，EF＝CG/2。G 是 BC 中点，所以 DF＝EF。",
      "由 AG＝AC 可得∠AGC＝∠ACG。用 DE∥BC 转换角度，得∠AFD、∠CEF 分别等于这两角的补角，因而相等。",
      "结合 AF＝CE、DF＝EF 及对应的夹角，由 SAS 得△ADF≌△CFE。"
    ]
  },
  {
    "id": "dongguan-2022-tree-shadow-on-wall-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2022 广东东莞三模 · 树影测高题",
      "site": "夜雨聆风 · 投影与视图真题及地区模拟题",
      "url": "https://www.yeyulingfeng.com/wendang/384808.html",
      "formatting": "原填空题转单选"
    },
    "topic": "墙上和地上的两段影子",
    "prompt": "同一时刻，竖直 1 m 的标杆在水平地面的影长是 0.5 m。一棵树的影子从树脚沿地面延伸 4 m 到墙脚，又在竖直墙上留下 1 m 高的影子。树高多少？",
    "options": [
      "7 m",
      "8 m",
      "9 m",
      "10 m"
    ],
    "answer": 2,
    "steps": [
      "阳光可看成平行光。标杆给出的高度与水平影长之比为 1/0.5＝2。",
      "阳光水平走过 4 m 时下降 8 m。树顶光线到墙的位置仍高 1 m，因此树高为 8＋1＝9 m。"
    ]
  },
  {
    "id": "wenzhou-2023-windmill-center-height-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2023 浙江温州二模 · 风车影长题首问",
      "site": "夜雨聆风 · 投影与视图真题及地区模拟题",
      "url": "https://www.yeyulingfeng.com/wendang/384808.html",
      "formatting": "截取原填空题首问转单选"
    },
    "topic": "平行投影保持中点",
    "prompt": "风车四个相同叶片均匀分布，旋转中心 O 的地面垂足为 M。原图中最外两端在地面上的影子为 C、D，依次位于 M 右侧。MC＝8.5 m，CD＝13 m。同一时刻竖直木棒的高度与影长之比为 2:3。求 OM。",
    "options": [
      "8.5 m",
      "13 m",
      "15 m",
      "10 m"
    ],
    "answer": 3,
    "steps": [
      "最外两端关于 O 对称。平行投影保持中点，因此 O 的影子是 CD 的中点 H。",
      "MH＝8.5＋13/2＝15 m。用同一时刻的高度与影长比得 OM＝15×2/3＝10 m。"
    ]
  },
  {
    "id": "chengdu-2022-three-rods-radial-shadows-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2022 四川成都二模 · 同圆木杆影方向题",
      "site": "夜雨聆风 · 投影与视图真题及地区模拟题",
      "url": "https://www.yeyulingfeng.com/wendang/384808.html",
      "formatting": "原图形选择题转文字选项"
    },
    "topic": "点光源在同一圆心时的影线",
    "prompt": "三根等高木杆竖直立在同一个圆的圆周上，圆心正上方有一盏高于木杆的点光源。从上方看，下列哪一项能描述三根木杆的地面影子？",
    "options": [
      "影子相互平行，而且等长",
      "影子均指向圆心，而且等长",
      "影子向圆外延伸，长短随方位变化",
      "影子沿各自半径方向向圆外延伸，而且等长"
    ],
    "answer": 3,
    "steps": [
      "每根杆的影子在光源、杆顶所确定的投影直线上。从上方看，它沿圆心经过杆脚的方向向外。",
      "点光源高度、杆高和杆到圆心的距离均一样，三个投影的相似比相同，所以影长也相同。"
    ]
  },
  {
    "id": "handan-2023-moving-wall-shadow-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2023 河北邯郸一模 · 探照灯和墙影题",
      "site": "夜雨聆风 · 投影与视图真题及地区模拟题",
      "url": "https://www.yeyulingfeng.com/wendang/384808.html",
      "formatting": "原选择题，题干整理"
    },
    "topic": "固定墙上的中心投影大小",
    "prompt": "探照灯放在地面上，人直立在灯与竖直墙之间，沿地面从灯的方向走向墙。墙上完整的人影会怎样变化？",
    "options": [
      "越来越小",
      "越来越大",
      "保持不变",
      "先变小后变大"
    ],
    "answer": 0,
    "steps": [
      "墙到灯的距离固定。设人到灯的距离为 x，灯到墙的距离为 L，经过人头的光线和地面构成两组相似直角三角形。",
      "影高是人高的 L/x 倍。人走向墙时 x 增大，L/x 减小，墙上的影子变小。"
    ]
  },
  {
    "id": "yangzhou-2024-candle-pinhole-screen",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2024 江苏扬州中考 · 第16题",
      "site": "参考网 · 2024 扬州中考原题引录与解析",
      "url": "https://m.fx361.com/news/2025/0424/26933361.html",
      "formatting": "原填空题转单选"
    },
    "topic": "小孔成像的长宽比例",
    "prompt": "一支 36 cm 高的蜡烛与屏幕均竖直摆放，小孔 O 到蜡烛所在竖直线的距离是 30 cm。烛焰与烛底对应的像相距 24 cm。小孔到屏幕有多远？",
    "options": [
      "18 cm",
      "20 cm",
      "24 cm",
      "45 cm"
    ],
    "answer": 1,
    "steps": [
      "过小孔的光线连起物体和倒立的像，像所在直线与蜡烛平行，所以两侧三角形相似。",
      "小孔两侧距离之比等于物高与像高之比。设小孔到屏幕为 d，则 d/30＝24/36，所以 d＝20 cm。"
    ]
  },
  {
    "id": "neimenggu-2026-canopy-shadow-front-height",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2026 内蒙古中考 · 主席台遮阳棚题（2）",
      "site": "人人文库 · 2026 中考投影与视图真题及解析",
      "url": "https://www.renrendoc.com/paper/539296442.html",
      "formatting": "原解答题转单选，写入原图数据及上一问解析式"
    },
    "topic": "从侧面投影求主视图的高度",
    "prompt": "遮阳棚正面长方形边框的一段竖边为 MN。M、N、A、B 自上而下在同一竖线上，地台高度 AB＝1 m。侧面下沿经过 N，函数是 y＝－(x＋8)²/32＋7（A 的坐标为 (－10，0)）。M 的影子落在与 B 齐平的地面 H 点，BH＝7.5 m，太阳光与地面的夹角为 49°。取 tan49°≈1.15。求 MN。",
    "options": [
      "0.625 m",
      "1 m",
      "0.75 m",
      "1.75 m"
    ],
    "answer": 2,
    "steps": [
      "N 和 A 横坐标都是－10。代入侧面曲线，得 NA＝7－4/32＝6.875 m。",
      "在直角三角形 MBH 中，MB＝7.5×tan49°≈8.625 m。",
      "MN＝MB－AB－NA＝8.625－1－6.875＝0.75 m。"
    ]
  },
  {
    "id": "suihua-2026-three-cubes-exposed-area",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2026 黑龙江绥化中考 · 三视图表面积填空题",
      "site": "人人文库 · 2026 中考投影与视图真题及解析",
      "url": "https://www.renrendoc.com/paper/539296442.html",
      "formatting": "原填空题转单选，依据原视图写出相接关系"
    },
    "topic": "还原组合体后扣去重合面",
    "prompt": "按原题的主、左、俯三视图还原，组合体有 3 个棱长为 1 cm 的小正方体，依次有两个整面相接处。求组合体的表面积。",
    "options": [
      "12 cm²",
      "14 cm²",
      "16 cm²",
      "18 cm²"
    ],
    "answer": 1,
    "steps": [
      "三个小立方体分开时总表面积为 3×6＝18 cm²。",
      "每一个接合处都遮住来自两个立方体的各一面。两个接合处共减掉 4 cm²，所以露在外面的面积为 14 cm²。"
    ]
  },
  {
    "id": "yunnan-2026-square-top-view-solid",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2026 云南中考 · 俯视图选择题",
      "site": "人人文库 · 2026 中考投影与视图真题及解析",
      "url": "https://www.renrendoc.com/paper/539296442.html",
      "formatting": "原图形选择题转文字选项"
    },
    "topic": "基础立体图形的俯视轮廓",
    "prompt": "比较原题中的几个立体图形。平放时，哪一个从正上方看是正方形？",
    "options": [
      "直立圆锥",
      "直立圆柱",
      "球",
      "正方体"
    ],
    "answer": 3,
    "steps": [
      "正方体上方的面是正方形，沿正上方往下看，外轮廓与这个面一致。",
      "题中的圆锥、圆柱、球从正上方看到的外轮廓均为圆。"
    ]
  },
  {
    "id": "qingdao-2023-six-bricks-area-minimum-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2023 山东青岛二模 · 长方体积木题",
      "site": "夜雨聆风 · 投影与三视图真题及模拟卷",
      "url": "https://www.yeyulingfeng.com/wendang/495747.html",
      "formatting": "原填空题转单选"
    },
    "topic": "由体积反推表面积最小的尺寸",
    "prompt": "用 6 块尺寸均为 2 cm×3 cm×4 cm 的长方体积木拼出一个大长方体。按原题沿棱对齐拼放，大长方体的最小表面积是多少？",
    "options": [
      "168 cm²",
      "156 cm²",
      "176 cm²",
      "192 cm²"
    ],
    "answer": 0,
    "steps": [
      "体积固定为 6×2×3×4＝144 cm³。设三条棱是正整数 a≤b≤c，那么 a≤5，且 a 整除 144。",
      "a＝1、2 或 3 时，半表面积 bc＋a(b＋c)≥144/a＋2√(144a)，代入这三个值都大于 84。a＝5 不能整除 144。",
      "a＝4 时，bc＝36，4≤b≤6，只可能取 b＝4 或 6。其中 4×6×6 的面积最小，为 2(24＋24＋36)＝168。六块积木可沿 2 cm 的方向排 3 块、沿 3 cm 的方向排 2 块，拼出这组尺寸。"
    ]
  },
  {
    "id": "hubei-2022-mascot-solar-shadow-ratio-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2022 湖北一模 · 冬奥吉祥物影长题",
      "site": "夜雨聆风 · 投影与视图真题及地区模拟题",
      "url": "https://www.yeyulingfeng.com/wendang/384808.html",
      "formatting": "原填空题转单选"
    },
    "topic": "平行投影的高度与影长比",
    "prompt": "同一地面、同一时刻，165 cm 高的「冰墩墩」玩偶在阳光下影长为 55 cm。「雪容融」玩偶影长为 60 cm。「雪容融」有多高？",
    "options": [
      "170 cm",
      "175 cm",
      "180 cm",
      "195 cm"
    ],
    "answer": 2,
    "steps": [
      "阳光的方向相同，两个由玩偶高度、地面影子与太阳光构成的直角三角形相似。",
      "玩偶高度是影长的 165/55＝3 倍，因此第二个玩偶高 60×3＝180 cm。"
    ]
  },
  {
    "id": "hubei-2026-horizontal-intersection",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 湖北中考 · 抛物线综合题（2）",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（三）",
      "url": "https://www.yeyulingfeng.com/wendang/91413616.html",
      "formatting": "原解答题转单选"
    },
    "topic": "直线与抛物线的等高点",
    "prompt": "抛物线 y＝x²－2x＋c 经过 A＝(－1，0)，与 x 轴的另一个交点为 B，与 y 轴交于 C。P 在线 BC 上且横坐标为 1。抛物线上位于第四象限的 H 和 P 等高，求 H。",
    "options": [
      "(1＋√2，－2)",
      "(1－√2，－2)",
      "(1＋√3，－2)",
      "(2，－2)"
    ],
    "answer": 0,
    "steps": [
      "将 A 代入，得 c＝－3。于是抛物线是 y＝(x＋1)(x－3)，B＝(3，0)，C＝(0，－3)。",
      "BC 的式子为 y＝x－3，所以 P＝(1，－2)。令抛物线的 y 为－2，得 (x－1)²＝2。",
      "两个解中只有 1＋√2 为正，故 H＝(1＋√2，－2)。"
    ]
  },
  {
    "id": "jilin-2026-two-parabola-segments",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 吉林中考 · 两段抛物线综合题（2）①",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（三）",
      "url": "https://www.yeyulingfeng.com/wendang/91413616.html",
      "formatting": "截取原解答题第（2）问①转单选"
    },
    "topic": "平移后识别各段增减性",
    "prompt": "G₁ 是 y＝(x＋1)²－1 在－3≤x≤0 的图像。将这段图像右移 3 个单位、再下移 3 个单位，得到 G₂。对每段单独看，合起来的图像在哪些区间随 x 增大而下降？",
    "options": [
      "仅－3≤x≤－1",
      "仅 0≤x≤2",
      "－3≤x≤－1 或 0≤x≤2",
      "－1≤x≤0 或 2≤x≤3"
    ],
    "answer": 2,
    "steps": [
      "G₁ 开口向上，对称轴为 x＝－1，所以它在－3≤x≤－1 下降。",
      "平移保留单调性。把这段的两个端点都加 3，得到 G₂ 的下降区间 0≤x≤2。这里的 x＝0 端点按各自的图像分支理解。"
    ]
  },
  {
    "id": "qiqihar-2026-parabola-line-vertical-gap",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 黑龙江齐齐哈尔中考 · 综合与探究题（2）",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（三）",
      "url": "https://www.yeyulingfeng.com/wendang/91413616.html",
      "formatting": "截取原解答题第（2）问转单选"
    },
    "topic": "抛物线与直线的最大竖直距离",
    "prompt": "抛物线 y＝ax²＋bx＋4 与 x 轴交于 A＝(－2，0)、B＝(4，0)，与 y 轴交于 C。第一象限内抛物线上一点 P 所在的竖线交 BC 于 E。PE 的最大值是多少？",
    "options": [
      "1",
      "2",
      "4",
      "9/2"
    ],
    "answer": 1,
    "steps": [
      "抛物线可写为 a(x＋2)(x－4)。代入 C＝(0，4) 得 a＝－1/2，于是 y＝－x²/2＋x＋4。",
      "BC 为 y＝4－x。P 在第一象限，对应 0＜x＜4。竖直距离 PE＝－x²/2＋2x。",
      "配方为 PE＝－(x－2)²/2＋2，x＝2 时取最大值 2。"
    ]
  },
  {
    "id": "heilongjiang-2026-root-form-polynomial",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 黑龙江中考 · 抛物线综合题（1）",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（三）",
      "url": "https://www.yeyulingfeng.com/wendang/91413616.html",
      "formatting": "截取原解答题第（1）问转单选"
    },
    "topic": "由已知零点写出解析式",
    "prompt": "抛物线 y＝－x²＋bx＋c 经过 (－1，0) 和 (3，0)。该抛物线的解析式是哪一个？",
    "options": [
      "y＝－x²－2x＋3",
      "y＝－x²＋2x－3",
      "y＝x²－2x－3",
      "y＝－x²＋2x＋3"
    ],
    "answer": 3,
    "steps": [
      "两个零点是－1 和 3，因此可写成 y＝a(x＋1)(x－3)。",
      "已知首项系数是－1，展开－(x＋1)(x－3) 得－x²＋2x＋3。"
    ]
  },
  {
    "id": "hebei-2026-maximum-at-either-end",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 河北中考 · 二次函数综合题（2）",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（三）",
      "url": "https://www.yeyulingfeng.com/wendang/91413616.html",
      "formatting": "原解答题转单选"
    },
    "topic": "区间最大值与端点筛选",
    "prompt": "已知 y＝(x－t)(x－3t)，其中 t＞0。若 y 在 3≤x≤6 上的最大值为 9，t 的所有可能值是什么？",
    "options": [
      "4 或 4＋√7",
      "4－√7 或 4",
      "4－√7 或 4＋√7",
      "只有 4"
    ],
    "answer": 1,
    "steps": [
      "抛物线开口向上，区间最大值在端点。令 f(3)＝9，得到 t＝0 或 4。t＝0 被条件排除，t＝4 时 f(6)＝－12，符合。",
      "令 f(6)＝9，得到 t＝4±√7。此时 f(3)－f(6)＝12t－27。",
      "当 t＝4＋√7，f(3)＞9，故舍去。t＝4－√7 时 f(3)＜9，符合。"
    ]
  },
  {
    "id": "guangxi-2026-corrected-sprint-times",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 广西中考 · 风速与百米成绩题（4）",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（三）",
      "url": "https://www.yeyulingfeng.com/wendang/91413616.html",
      "formatting": "原解答题转单选"
    },
    "topic": "二次函数在实际评估中的应用",
    "prompt": "百米比赛的风速用 w 表示，顺风为正、逆风为负。零风速成绩 T₀ 与实测成绩 T 的差为 T₀－T＝－0.004w²＋0.07w。某运动员先在 w＝2 时跑出 11.12 秒，再在 w＝－1 时跑出 11.30 秒。按该模型校正后，结果如何？",
    "options": [
      "11.244 秒、11.226 秒，第二次略快",
      "11.244 秒、11.374 秒，第二次略慢",
      "10.996 秒、11.226 秒，第二次略慢",
      "11.244 秒、11.244 秒，两次相同"
    ],
    "answer": 0,
    "steps": [
      "w＝2 时，T₀－T＝－0.016＋0.14＝0.124，所以 T₀＝11.244 秒。",
      "w＝－1 时，T₀－T＝－0.004－0.070＝－0.074，所以 T₀＝11.226 秒。",
      "百米成绩用时越少越快。第二次校正后快 0.018 秒。"
    ]
  },
  {
    "id": "xinjiang-2026-fountain-basin-diameter",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 新疆中考 · 喷水池改造题（2）",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（三）",
      "url": "https://www.yeyulingfeng.com/wendang/91413616.html",
      "formatting": "原解答题转单选"
    },
    "topic": "抛物线平移与落点",
    "prompt": "圆形喷水池原直径为 16 m。水管竖立在池心，喷头高 0.8 m，水柱剖面是开口向下的抛物线，在距水管 3.5 m 处最高，原水柱落到池沿地面。将喷头升高 1 m，水柱抛物线整体上移。水池直径至少需多少米？",
    "options": [
      "16",
      "17",
      "18",
      "20"
    ],
    "answer": 2,
    "steps": [
      "以池心为原点，设改造前 y＝ax²＋bx＋0.8。轴为 x＝3.5，故 b＝－7a。",
      "原落点 (8，0) 在图像上，代入得 a＝－0.1，b＝0.7。上移后函数式为 y＝－0.1x²＋0.7x＋1.8。",
      "令 y＝0，得 (x－9)(x＋2)＝0。取正根 9 m 作为半径，所以最小直径是 18 m。"
    ]
  },
  {
    "id": "yibin-2026-axis-chord-isosceles-right",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 四川宜宾中考 · 抛物线综合题（2）",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（三）",
      "url": "https://www.yeyulingfeng.com/wendang/91413616.html",
      "formatting": "原证明题转单选"
    },
    "topic": "对称轴与坐标构造的三角形",
    "prompt": "抛物线与 x 轴交于 A＝(－1，0)、B＝(2，0)，与 y 轴交于 C＝(0，－2)。直线 BC 交抛物线的对称轴于 D。△ABD 属于哪一种？",
    "options": [
      "等边三角形",
      "等腰直角三角形",
      "等腰钝角三角形",
      "三边互不相等的三角形"
    ],
    "answer": 1,
    "steps": [
      "A、B 的横坐标平均为 1/2，故对称轴是 x＝1/2。BC 为 y＝x－2，得 D＝(1/2，－3/2)。",
      "设 AB 中点为 O，则 OA＝OB＝OD＝3/2，且 OD⊥AB。",
      "△AOD 与△BOD 都是等腰直角三角形，拼成的△ABD 在 D 处成直角，且 AD＝BD。"
    ]
  },
  {
    "id": "henan-2026-paired-equal-height-on-quadratic",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 河南中考 · 黄金搭档点题（2）①",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（三）",
      "url": "https://www.yeyulingfeng.com/wendang/91413616.html",
      "formatting": "截取原解答题第（2）问①转单选"
    },
    "topic": "由等高点的位置反求横坐标",
    "prompt": "已知抛物线 y＝x²＋bx＋c 经过 (0，－3) 和 (3，12)。图像上 M 和 N 的纵坐标相等，N 的横坐标比 M 的横坐标大 3。M、N 的横坐标依次是多少？",
    "options": [
      "－5/2，1/2",
      "－3/2，3/2",
      "－1/2，5/2",
      "－3，0"
    ],
    "answer": 0,
    "steps": [
      "由 (0，－3) 得 c＝－3，代入 (3，12) 得 9＋3b－3＝12，所以 b＝2。",
      "对称轴是 x＝－1，纵坐标相等的两点关于它对称。横坐标之差为 3，故两点分别是－1－3/2 和－1＋3/2。"
    ]
  },
  {
    "id": "neijiang-2026-max-quadrilateral-area",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 四川内江中考 · 抛物线综合题（2）",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（三）",
      "url": "https://www.yeyulingfeng.com/wendang/91413616.html",
      "formatting": "原解答题转单选"
    },
    "topic": "将四边形面积拆成固定部分与二次函数",
    "prompt": "抛物线经过 A＝(－3，0)、B＝(1，0)、C＝(0，－3)。D 在抛物线上、直线 AC 下方。四边形 ABCD 的面积最大是多少？",
    "options": [
      "27/8",
      "6",
      "69/8",
      "75/8"
    ],
    "answer": 3,
    "steps": [
      "抛物线是 y＝(x＋3)(x－1)，AC 是 y＝－x－3。令 D 的横坐标为 t，则 D 到 AC 的竖直差为－t²－3t，在 t＝－3/2 时最大，值为 9/4。",
      "以 AC 为底，垂直距离等于竖直差除以 √2。AC 长 3√2，△ACD 的最大面积为 (1/2)×3×9/4＝27/8。",
      "固定的△ABC 面积为 (1/2)×4×3＝6，总面积的最大值为 75/8。"
    ]
  },
  {
    "id": "shanxi-2026-two-puzzle-bookmarks",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 山西中考 · 第13题",
      "site": "夜雨聆风 · 2026 山西中考数学真题解析",
      "url": "https://www.yeyulingfeng.com/wendang/91855025.html",
      "formatting": "原填空题转单选"
    },
    "topic": "无放回抽到两张指定书签",
    "prompt": "三张书签的图案分别是燕式七巧板、曲线七巧板和心形九巧板。从中随机抽两张，第一张抽出后不放回。恰好抽中曲线七巧板与心形九巧板的概率是多少？",
    "options": [
      "1/6",
      "1/3",
      "1/2",
      "2/3"
    ],
    "answer": 1,
    "steps": [
      "把三张书签分别记为 A、B、C，顺序抽两张有 3×2＝6 种等可能结果。",
      "抽中 B、C 包括先 B 后 C 和先 C 后 B 两种，因此概率是 2/6＝1/3。"
    ]
  },
  {
    "id": "panzhihua-2026-two-parallel-switch-groups",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 四川攀枝花中考 · 电路概率填空题",
      "site": "夜雨聆风 · 2026 四川中考统计与概率真题",
      "url": "https://www.yeyulingfeng.com/wendang/91406462.html",
      "formatting": "原填空题转单选，电路图文字化"
    },
    "topic": "把通路条件转化为有利组合",
    "prompt": "开关 A、B 并联成一组，C、D 并联成另一组，两组再和灯泡、电源串联。等可能地闭合四个开关中的任意两个。灯泡能亮的概率是多少？",
    "options": [
      "1/3",
      "1/2",
      "2/3",
      "3/4"
    ],
    "answer": 2,
    "steps": [
      "串联的两组都要接通。因此选出的两个开关必须分别来自左右两组。",
      "任选四个中的两个有 6 个组合，能通电的有 AC、AD、BC、BD 这 4 个，所以概率为 4/6＝2/3。"
    ]
  },
  {
    "id": "luzhou-2026-two-cards-sum-multiple-three",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 四川泸州中考 · 第16题",
      "site": "二一教育 · 四川泸州中考卷与解析",
      "url": "https://zy.21cnjy.com/25964853",
      "formatting": "原填空题转单选"
    },
    "topic": "从无序数对筛选整数倍",
    "prompt": "相同规格的四张卡片上分别写着 1、2、3、4。随机抽出两张，数字之和为 3 的整数倍的概率是多少？",
    "options": [
      "1/6",
      "1/4",
      "1/2",
      "1/3"
    ],
    "answer": 3,
    "steps": [
      "不计抽取顺序，一共有 6 对等可能组合。",
      "其中 1＋2＝3、2＋4＝6 满足条件，其余组合的和均不是 3 的整数倍。故概率是 2/6＝1/3。"
    ]
  },
  {
    "id": "suzhou-2026-red-ball-least-probable",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 江苏苏州中考 · 第11题",
      "site": "夜雨聆风 · 2026 苏州中考数学真题解析",
      "url": "https://www.yeyulingfeng.com/wendang/91855050.html",
      "formatting": "原开放式填空题转单选"
    },
    "topic": "比较同一次抽取的各颜色概率",
    "prompt": "袋中有 4 个白球、3 个黄球和 n 个红球，除颜色外各球相同。若要让红球在三种颜色中最难摸到，下列哪个正整数可以作为 n？",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": 0,
    "steps": [
      "三种颜色的概率都除以同一个总球数 7＋n，所以比较概率就等于比较球数。",
      "要让红球概率严格最小，须 n＜3 且 n＜4。在这些选项中只可能取 2。"
    ]
  },
  {
    "id": "shenzhen-2026-museum-satisfaction-frequency",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 广东深圳中考 · 半天研学统计题（2）",
      "site": "夜雨聆风 · 2026 中考统计真题汇编（二）",
      "url": "https://www.yeyulingfeng.com/wendang/91424522.html",
      "formatting": "截取原统计填空题，原图频数文字化"
    },
    "topic": "由样本频数计算频率",
    "prompt": "深圳某校对博物馆研学活动进行满意度调查，随机抽取 10 名参与者评分。从原题折线图读出，其中 4 人的得分至少 8 分。则该样本中满意度达到 8 分及以上的频率是多少？",
    "options": [
      "0.25",
      "0.40",
      "0.60",
      "0.80"
    ],
    "answer": 1,
    "steps": [
      "“至少 8 分”包括 8 分本身。达到这一标准的评分频数为 4。",
      "用频数除以样本量，得到 4÷10＝0.40。"
    ]
  },
  {
    "id": "changsha-2026-cube-activity",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 湖南长沙中考 · 第13题",
      "site": "二一教育 · 2026 长沙数学中考卷",
      "url": "https://zy.21cnjy.com/26782277",
      "formatting": "原填空题转单选"
    },
    "topic": "从六项活动中随机抽一项",
    "prompt": "学校开展六项数学活动，包括玩转魔方、数独、速算 24 点、七巧板、鲁班锁和华容道。随机抽取一项进行展示，抽到玩转魔方的概率是多少？",
    "options": [
      "1/3",
      "1/4",
      "1/5",
      "1/6"
    ],
    "answer": 3,
    "steps": [
      "六项活动各对应一个结果，并且随机抽取时视为等可能。",
      "只有玩转魔方这一个结果符合条件，所以概率是 1/6。"
    ]
  },
  {
    "id": "zhenjiang-2026-music-spinners",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 江苏镇江中考 · 随机旋律生成器题（2）",
      "site": "二一组卷 · 2026 镇江中考数学真题",
      "url": "https://zujuan.21cnjy.com/paper/view/8014329",
      "formatting": "原解答题转单选，用文字指代原卷的音符符号"
    },
    "topic": "两个独立转盘的组合概率",
    "prompt": "旋律生成器有两个转盘。第一个平均分成 A、B 两格，第二个平均分成三格，分别标着三种不同的音符。各转一次。求第一个转盘落到 B、同时第二个转盘落到原题指定的那一种音符区域的概率。",
    "options": [
      "1/3",
      "1/6",
      "1/5",
      "2/3"
    ],
    "answer": 1,
    "steps": [
      "每个音名分别可以配上三种音符，所以共有 2×3＝6 种等可能结果。",
      "音名 B 和那一种指定音符的搭配仅占一种，所以概率是 1/6。"
    ]
  },
  {
    "id": "probability-2026-frequency-identify-experiment-mock",
    "chapter": 6,
    "source": {
      "type": "模拟卷",
      "label": "2026 中考概率考前模拟 · 第6题",
      "site": "二一教育 · 2026 中考概率考前预测卷",
      "url": "https://zy.21cnjy.com/25875659",
      "formatting": "原选择题，折线图稳定值文字化"
    },
    "topic": "从稳定频率反推试验",
    "prompt": "大量重复试验后，某事件的频率在 0.33 附近上下波动。下列哪个事件与这组数据最吻合？",
    "options": [
      "从 3 红 2 黄的等规格球中摸一球，恰好是红球",
      "掷一次均匀六面骰，点数为偶数",
      "独立掷两次均匀硬币，两次都反面朝上",
      "独立掷两次均匀六面骰，点数之和为 7 或超过 9"
    ],
    "answer": 3,
    "steps": [
      "前三个事件的理论概率依次为 3/5＝0.60、1/2＝0.50、1/4＝0.25。",
      "两次掷骰有 36 种等可能的有序结果。和为 7 有 6 种；和为 10、11、12 分别有 3、2、1 种。",
      "第四个事件的概率为 12/36＝1/3，最接近 0.33。"
    ]
  },
  {
    "id": "probability-2026-die-as-ones-digit-mock",
    "chapter": 6,
    "source": {
      "type": "模拟卷",
      "label": "2026 中考概率考前模拟 · 第7题",
      "site": "二一教育 · 2026 中考概率考前预测卷",
      "url": "https://zy.21cnjy.com/25875659",
      "formatting": "原选择题，题干整理"
    },
    "topic": "用数字组成新数再判断整除",
    "prompt": "用 3 作为十位数字，掷一枚均匀六面骰，以朝上的点数作个位数字。得到的两位数是 3 的倍数的概率是多少？",
    "options": [
      "1/2",
      "1/3",
      "1/6",
      "2/3"
    ],
    "answer": 1,
    "steps": [
      "可以得到 31、32、33、34、35、36，六个结果的机会相同。",
      "能被 3 整除的只有 33、36，所以概率为 2/6＝1/3。"
    ]
  },
  {
    "id": "nanchong-2026-two-compound-formulas",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 四川南充中考 · 化学式卡片填空题",
      "site": "夜雨聆风 · 2026 四川中考统计与概率真题",
      "url": "https://www.yeyulingfeng.com/wendang/91406462.html",
      "formatting": "原填空题转单选"
    },
    "topic": "两张卡片同时满足分类条件",
    "prompt": "三张同规格卡片分别写着 CO₂、H₂O 和 Fe。随机抽两张，两个化学式所对应的物质都属于化合物的概率是多少？",
    "options": [
      "1/4",
      "1/2",
      "1/3",
      "2/3"
    ],
    "answer": 2,
    "steps": [
      "CO₂、H₂O 都由不止一种元素组成，属于化合物。Fe 只含铁元素，属于单质。",
      "从三张中抽两张，有三对等可能组合。只有 CO₂ 与 H₂O 这一组同时符合条件，故概率为 1/3。"
    ]
  },
  {
    "id": "hunan-2025-perpendicular-bisecting-diagonals",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 湖南中考 · 四边形判定选择题",
      "site": "二一教育 · 特殊平行四边形真题与模拟",
      "url": "https://zy.21cnjy.com/24782241",
      "formatting": "原选择题，题干整理"
    },
    "topic": "对角线垂直平分与菱形周长",
    "prompt": "四边形 ABCD 的两条对角线 AC、BD 互相垂直平分。若 AB＝3，四边形 ABCD 的周长是多少？",
    "options": [
      "6",
      "9",
      "12",
      "18"
    ],
    "answer": 2,
    "steps": [
      "两条对角线互相平分，所以 ABCD 是平行四边形。",
      "再用 AC⊥BD 判定它是菱形。四条边都等于 3，周长为 12。"
    ]
  },
  {
    "id": "zhanjiang-2025-parallelogram-perimeter-mock",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 广东湛江模拟 · 平行四边形坐标题（2）",
      "site": "二一教育 · 特殊平行四边形真题与模拟",
      "url": "https://zy.21cnjy.com/24782241",
      "formatting": "原解答题转单选"
    },
    "topic": "反比例函数与对角线中点",
    "prompt": "平行四边形 OABC 中，O 是原点，C 在 x 轴正半轴。对角线交于 M。点 A＝(3，4)，A、M 同在反比例函数 y＝k/x 的图像上。求 OABC 的周长。",
    "options": [
      "18",
      "22",
      "26",
      "28"
    ],
    "answer": 3,
    "steps": [
      "A 给出 k＝12。M 是 AC 的中点，故 y_M＝(4＋0)/2＝2，代入 y＝12/x 得 x_M＝6。",
      "由 (3＋x_C)/2＝6 得 x_C＝9。OA＝√(3²＋4²)＝5，OC＝9。",
      "平行四边形周长为 2(5＋9)＝28。"
    ]
  },
  {
    "id": "wenzhou-2025-rhombus-midpoint-sine-mock",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江温州模拟 · 菱形边中点填空题",
      "site": "二一教育 · 特殊平行四边形真题与模拟汇编",
      "url": "https://zy.21cnjy.com/25030261",
      "formatting": "原填空题转单选"
    },
    "topic": "用菱形的高求正弦",
    "prompt": "菱形 ABCD 中，∠DAB＝60°，E 是 AB 中点。sin∠DCE 等于多少？",
    "options": [
      "√21/7",
      "2√7/7",
      "√3/2",
      "√7/7"
    ],
    "answer": 0,
    "steps": [
      "求角的正弦与整个图形的缩放无关，可令边长为 2。取 A＝(0，0)、B＝(2，0)，则 D＝(1，√3)、C＝(3，√3)、E＝(1，0)。",
      "E 到 CD 所在直线的距离为 √3，CE＝√(2²＋(√3)²)＝√7。故 sin∠DCE＝√3/√7＝√21/7。"
    ]
  },
  {
    "id": "guangdong-2025-parallelogram-two-triangle-areas-mock",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 广东模拟 · 汇编第15题",
      "site": "二一教育 · 四边形专题模拟试卷汇编",
      "url": "https://zy.21cnjy.com/23782528",
      "formatting": "原填空题转单选，点明阴影区域"
    },
    "topic": "平行四边形内外的等面积转换",
    "prompt": "O 是平行四边形 ABCD 内的点。过 A 作 AE∥BO，过 D 作 DE∥CO，两线交于 E。若 ABCD 的面积为 24，△AOD 和△AED 的面积之和为多少？",
    "options": [
      "6",
      "8",
      "12",
      "16"
    ],
    "answer": 2,
    "steps": [
      "AD＝BC，且 AD∥BC、AE∥BO、DE∥CO，由两角及夹边可得△AED≌△BOC。",
      "△AOD、△BOC 分别以 AD、BC 为底，它们的高相加等于平行四边形的高。两面积之和等于平行四边形面积的一半。",
      "将△BOC 换成等面积的△AED，答案仍为 24÷2＝12。"
    ]
  },
  {
    "id": "nanshan-2025-rhombus-sixty-rotation-mock",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 深圳南山一模 · 汇编第20题（1）①",
      "site": "二一教育 · 四边形专题模拟试卷汇编",
      "url": "https://zy.21cnjy.com/23782528",
      "formatting": "原证明题转单选"
    },
    "topic": "菱形中的等边三角形与旋转",
    "prompt": "平行四边形 ABCD 满足 AB＝BC＝4、∠ABC＝60°。E 在 BC 上且 BE＝1。过 A 作射线 AF，使∠EAF＝60°且射线交 CD 于 F。△EAF 的三条边有什么关系？",
    "options": [
      "仅 AE＝EF",
      "AE＝AF＝EF",
      "仅 AF＝EF",
      "EF＝2AE"
    ],
    "answer": 1,
    "steps": [
      "由 AB＝BC、∠ABC＝60°知△ABC 为等边三角形。同时 ABCD 是菱形，AC 平分∠BCD，所以∠ACF＝∠ACB＝60°。",
      "绕 A 将射线 AE 转到 AF 的同时，射线 AB 转到 AC。由这组旋转关系可得∠BAE＝∠CAF。",
      "又∠ABE＝∠ACF＝60°，AB＝AC，所以△ABE≌△ACF，得 AE＝AF。它们夹角为 60°，因此△EAF 是等边三角形。"
    ]
  },
  {
    "id": "quzhou-2025-perpendicular-bisector-rhombus-mock",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江衢州三模 · 汇编第18题（1）",
      "site": "二一教育 · 特殊平行四边形真题与模拟汇编",
      "url": "https://zy.21cnjy.com/25030261",
      "formatting": "原证明题转单选"
    },
    "topic": "由对角线判定菱形",
    "prompt": "Rt△ABC 中，∠ACB＝90°，D 是 AB 的中点。过 D 作 AB 的垂线交 BC 于 E，在 DE 越过 D 的延长线上取 F，使 DF＝DE。四边形 AEBF 一定是什么图形？",
    "options": [
      "一般的等腰梯形",
      "一定是正方形",
      "一定是矩形",
      "一定是菱形"
    ],
    "answer": 3,
    "steps": [
      "D 同时是 AB、EF 的中点。因此 AEBF 的两条对角线互相平分，AEBF 是平行四边形。",
      "又有 AB⊥EF，对角线互相垂直的平行四边形是菱形。"
    ]
  },
  {
    "id": "xiaoshan-2022-square-diagonal-perpendicular-mock",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2022 浙江萧山模拟 · 汇编第20题（2）",
      "site": "二一教育 · 特殊平行四边形真题与模拟汇编",
      "url": "https://zy.21cnjy.com/25030261",
      "formatting": "原解答题转单选"
    },
    "topic": "对角线建系求垂线截距",
    "prompt": "边长为 4 的菱形 ABCD 中，∠CAD＝∠DBC。对角线交于 O，E 在 OB 上且 BE＝1。由 D 作 CE 的垂线，交 OC 于 F。求 OF。",
    "options": [
      "√2",
      "2√2－1",
      "2√2＋1",
      "2"
    ],
    "answer": 1,
    "steps": [
      "菱形的对角线平分顶角，题给的半角相等，故∠DAB＝∠ABC。相邻角互补，所以都是 90°，ABCD 是正方形。",
      "取 O 为原点，OD、OC 为正轴。令 d＝2√2，则 D＝(d，0)、C＝(0，d)、E＝(－(d－1)，0)。",
      "CE 斜率为 d/(d－1)，过 D 的垂线斜率为－(d－1)/d，其纵截距为 d－1，故 OF＝2√2－1。"
    ]
  },
  {
    "id": "xiaoyi-2025-square-fold-isosceles-mock",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 山西孝义三模 · 汇编第21题（1）",
      "site": "二一教育 · 四边形专题模拟试卷汇编",
      "url": "https://zy.21cnjy.com/23782528",
      "formatting": "原证明题转单选"
    },
    "topic": "折叠对称与等腰三角形判定",
    "prompt": "正方形 ABCD 中，E 是 AD 中点，F 在 CD 上。把△DEF 沿 EF 折叠，D 落到 D′。射线 FD′ 与 AB 交于 G，且 D′ 位于 F、G 之间。三角形 AGD′ 的哪两边相等？",
    "options": [
      "AG＝GD′",
      "AD′＝GD′",
      "AG＝AD′",
      "三边都相等"
    ],
    "answer": 0,
    "steps": [
      "由折叠知 ED′＝ED，再由 E 是 AD 中点知 EA＝ED＝ED′，故∠AD′D＝90°。因 EF 也垂直 DD′，所以 AD′∥EF。",
      "由平行和折叠得到∠AD′G＝∠D′FE＝∠DFE。又∠GAD′＝90°－∠DAD′＝90°－∠DEF＝∠DFE。",
      "因此∠GAD′＝∠AD′G，其对边相等，即 GD′＝AG。"
    ]
  },
  {
    "id": "changyi-2025-two-squares-common-vertex-mock",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 山东昌邑校级三模 · 汇编第22题（2）",
      "site": "二一教育 · 四边形专题模拟试卷汇编",
      "url": "https://zy.21cnjy.com/23782528",
      "formatting": "原探究题转单选"
    },
    "topic": "共顶点正方形的同向旋转",
    "prompt": "正方形 ABCD 和正方形 AEFG 共用顶点 A。沿各自的顺序绕行时方向相同。将较小的正方形绕 A 转过一个角度后，线段 BE 和 DG 的关系是什么？",
    "options": [
      "BE＝2DG",
      "DG＝2BE",
      "BE＝DG",
      "只有两正方形边长相等时才相等"
    ],
    "answer": 2,
    "steps": [
      "在两个正方形中，从射线 AB 转至 AD、从射线 AE 转至 AG，都是同一方向的 90°。",
      "所以以 A 为中心作这个 90° 旋转，B 映到 D，E 映到 G。旋转保长度，因此 BE＝DG。"
    ]
  },
  {
    "id": "shaanxi-2025-equilateral-in-parallelogram",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 陕西中考 · 平行四边形内等边三角形题",
      "site": "二一教育 · 特殊平行四边形真题与模拟",
      "url": "https://zy.21cnjy.com/24782241",
      "formatting": "原填空题转单选"
    },
    "topic": "动点可行区间与面积最大值",
    "prompt": "平行四边形 ABCD 中，AB＝6、AD＝8、∠ABC＝60°。M、N 分别在 AB、AD 上且 AM＝AN。以 MN 为边作等边三角形 MNP，P 在平行四边形内部或边上。△MNP 的面积最大时，DN 等于多少？",
    "options": [
      "2",
      "4",
      "5",
      "6"
    ],
    "answer": 2,
    "steps": [
      "以 A 为原点、AB 为水平正方向，记 t＝AM＝AN。由∠DAB＝120°可得 M＝(t，0)、N＝(－t/2，√3t/2)。",
      "按 60° 旋转向量 MN，选取在平行四边形一侧的等边三角形顶点，得到 P＝(t，√3t)。它可以看成沿 AB 方向走 2t，再沿 AD 方向走 2t 所到的点。",
      "P 留在图形内必须有 2t≤6、2t≤8。MN＝√3t，面积随 t 增大而增大，故取 t＝3，DN＝8－3＝5。"
    ]
  },
  {
    "id": "luzhou-2026-right-triangle-inradius-from-roots",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 四川泸州中考 · 第10题",
      "site": "二一教育 · 四川泸州中考卷与解析",
      "url": "https://zy.21cnjy.com/25964853",
      "formatting": "原选择题，题干整理"
    },
    "topic": "韦达定理与直角三角形内切圆",
    "prompt": "一直角三角形的两条直角边长是方程 x²－6x＋2＝0 的两个根。求这个三角形的内切圆半径。",
    "options": [
      "3－2√2",
      "3－√2",
      "2√2－2",
      "√2－1"
    ],
    "answer": 0,
    "steps": [
      "设直角边长为 a、b。由根与系数的关系，a＋b＝6，ab＝2。",
      "设斜边长为 c。勾股定理给出 c²＝a²＋b²＝36－4＝32，所以 c＝4√2。",
      "从同一点引出的两条切线段等长，直角顶点到两个切点的距离均为半径 r，因此 a＋b－c＝2r，得 r＝3－2√2。"
    ]
  },
  {
    "id": "luzhou-2025-root-polynomial-expression",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2025 四川泸州中考 · 方程两根代入求值",
      "site": "人人文库 · 一元二次方程历年真题及答案",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "原题转单选"
    },
    "topic": "利用根的定义降次",
    "prompt": "设 α、β 为方程 2x²－6x－1＝0 的两个实根，求 2α²－3α＋3β。",
    "options": [
      "7",
      "9",
      "10",
      "19"
    ],
    "answer": 2,
    "steps": [
      "把 α 代入原方程，得到 2α²＝6α＋1。",
      "所求式变为 3(α＋β)＋1。由根与系数的关系得 α＋β＝3，所以结果是 10。"
    ]
  },
  {
    "id": "suqian-2025-shifted-root-product",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2025 江苏宿迁中考 · 两根降次求积",
      "site": "夜雨聆风 · 2025 各地中考方程真题",
      "url": "https://www.yeyulingfeng.com/wendang/372181.html",
      "formatting": "原填空题转单选"
    },
    "topic": "把高次代数式化为两根的和与积",
    "prompt": "方程 x²－2024x－2025＝0 的两根为 m、n。求 (m²－2023m－2026)(n²－2023n－2026)。",
    "options": [
      "－4050",
      "－4048",
      "－2025",
      "4048"
    ],
    "answer": 1,
    "steps": [
      "m²＝2024m＋2025，因此第一个因式可化成 m－1，同理第二个因式可化成 n－1。",
      "乘开得 mn－(m＋n)＋1。m＋n＝2024、mn＝－2025，代入得到－4048。"
    ]
  },
  {
    "id": "changsha-2026-line-counting-bright-points",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 湖南长沙中考 · 第25题（2）",
      "site": "二一教育 · 2026 长沙数学中考卷",
      "url": "https://zy.21cnjy.com/26782277",
      "formatting": "原解答题分问转单选"
    },
    "topic": "新定义转化与含参判别式",
    "prompt": "将满足 x＋y＝xy 的点 (x，y) 叫作「靓点」。直线 y＝kx＋m 中，k＞0、m 为任意实数。问这条直线上有几个靓点？",
    "options": [
      "始终没有",
      "始终有 1 个",
      "始终有 2 个",
      "由 m 的取值决定，可能有 0、1 或 2 个"
    ],
    "answer": 2,
    "steps": [
      "代入 y＝kx＋m，把 x＋y＝xy 改写成 kx²＋(m－k－1)x－m＝0。",
      "判别式为 (m－k－1)²＋4km，整理为 (m＋k－1)²＋4k。因为 k＞0，判别式恒正。",
      "两个相异实根给出两个不同的横坐标。直线上每个横坐标唯一确定一个点，故有两个靓点。"
    ]
  },
  {
    "id": "meishan-2026-sesame-cakes-growth",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 四川眉山中考 · 芝麻糕销售题（1）",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（三）",
      "url": "https://www.yeyulingfeng.com/wendang/91413616.html",
      "formatting": "原解答题第（1）问转单选"
    },
    "topic": "相同增长率下连续增长两次",
    "prompt": "某店 4 月售出芝麻糕 2000 盒，6 月售出 2880 盒。从 4 月到 6 月，每个月的销量都按相同的增长率增加。这个月增长率是多少？",
    "options": [
      "10%",
      "44%",
      "22%",
      "20%"
    ],
    "answer": 3,
    "steps": [
      "设月增长率为 x。5 月销量为 2000(1＋x)，6 月销量为 2000(1＋x)²。",
      "代入 2880 得 (1＋x)²＝1.44。增长后销量为正，所以取 1＋x＝1.2，得 x＝20%。"
    ]
  },
  {
    "id": "jingmen-2023-distinct-roots-nonzero-leading",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2023 湖北荆门中考 · 判别式与二次项系数",
      "site": "夜雨聆风 · 一元二次方程真题演练与解析",
      "url": "https://www.yeyulingfeng.com/wendang/639664.html",
      "formatting": "取自原题，改排选项"
    },
    "topic": "同时满足 Δ＞0 与首项系数非零",
    "prompt": "关于 x 的一元二次方程 kx²＋2x＋1＝0 有两个不相等的实根。实数 k 应满足什么条件？",
    "options": [
      "k≤1",
      "k＜1",
      "k≤1 且 k≠0",
      "k＜1 且 k≠0"
    ],
    "answer": 3,
    "steps": [
      "两根不相等要求 Δ＝4－4k＞0，解得 k＜1。k＝1 时两根相等。",
      "题目要求方程为一元二次方程，二次项系数 k 必须非零。所以 k＜1 且 k≠0。"
    ]
  },
  {
    "id": "liangshan-2024-root-zero-leading-condition",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2024 四川凉山州中考 · 第9题",
      "site": "考试卷网 · 2024 凉山州数学中考卷",
      "url": "https://kaosj.com/papers/2024/07/2024-zhongkao-math-sichuan-ea4371331d-paper/",
      "formatting": "原选择题，题干整理"
    },
    "topic": "已知一根为零且方程仍为二次",
    "prompt": "关于 x 的一元二次方程 (a＋2)x²＋x＋a²－4＝0 有一个根为 0。求 a。",
    "options": [
      "－2",
      "2",
      "±2",
      "4"
    ],
    "answer": 1,
    "steps": [
      "把 x＝0 代入，得到 a²－4＝0，所以 a 的候选值为 2 或－2。",
      "原方程的二次项系数是 a＋2。a＝－2 时这个系数为零，应排除，故 a＝2。"
    ]
  },
  {
    "id": "guizhou-2026-nested-negative-root-intervals",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2026 贵州中考 · 两个二次方程的根序",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（二）",
      "url": "https://www.yeyulingfeng.com/wendang/91413622.html",
      "formatting": "原选择题，改排选项"
    },
    "topic": "用根的符号与抛物线位置比较参数",
    "prompt": "方程 ax²＋2x＋1＝0 的两根是 x₁、x₂，方程 mx²＋2x＋1＝0 的两根是 x₃、x₄，且 x₁＜x₃＜x₄＜x₂＜0。下列哪项成立？",
    "options": [
      "0＜a＜m＜1",
      "0＜m＜a＜1",
      "a＜m＜0",
      "1＜a＜m"
    ],
    "answer": 0,
    "steps": [
      "每个方程都有两个负根，根的积为正，故 1/a＞0、1/m＞0，即 a、m 均大于零。",
      "两个判别式均为正，故 4－4a＞0、4－4m＞0，得到 a＜1、m＜1。",
      "x₃ 位于开口朝上的函数 f(x)＝ax²＋2x＋1 的两个零点之间，所以 f(x₃)＜0。而 mx₃²＋2x₃＋1＝0，两式相减得 (a－m)x₃²＜0，所以 a＜m。"
    ]
  },
  {
    "id": "chifeng-2024-isosceles-side-roots",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2024 内蒙古赤峰中考 · 等腰三角形与方程根",
      "site": "二一教育 · 历年中考一元二次方程真题",
      "url": "https://zy.21cnjy.com/22231451",
      "formatting": "原题题干整理为单选"
    },
    "topic": "结合两边和大于第三边筛选腰长",
    "prompt": "一个等腰三角形的两种边长分别是方程 x²－10x＋21＝0 的两个实根。这个三角形的周长是多少？",
    "options": [
      "13",
      "14",
      "17",
      "21"
    ],
    "answer": 2,
    "steps": [
      "因式分解得 (x－3)(x－7)＝0，两个根分别为 3、7。",
      "若腰长为 3，便有 3＋3＜7，无法组成三角形。腰长只能为 7，周长为 7＋7＋3＝17。"
    ]
  },
  {
    "id": "liaoning-2025-yang-hui-field-equation",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2025 辽宁中考 · 杨辉矩形田地题",
      "site": "夜雨聆风 · 2025 各地中考方程真题",
      "url": "https://www.yeyulingfeng.com/wendang/372181.html",
      "formatting": "原选择题，保留原数据并调整选项顺序"
    },
    "topic": "用长与宽的和及面积建立方程",
    "prompt": "杨辉的田亩问题给出一块矩形田地，面积为 864 平方步，长与宽的和为 60 步。若设宽为 x 步，下面哪个方程符合题意？",
    "options": [
      "x(x－60)＝864",
      "x(60＋x)＝864",
      "x(60－x)＝864",
      "2[x＋(x＋60)]＝864"
    ],
    "answer": 2,
    "steps": [
      "宽为 x，长和宽合起来是 60 步，所以长是 60－x。",
      "矩形面积为长乘宽，故 x(60－x)＝864。"
    ]
  },
  {
    "id": "beijing-2026-tangents-chord-intersection",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 北京中考 · 圆的切线综合题（2）",
      "site": "夜雨聆风 · 2026 中考相似真题汇编（二）",
      "url": "https://www.yeyulingfeng.com/wendang/91417927.html",
      "formatting": "原解答题转单选，引用上一问结论"
    },
    "topic": "用相似传递两条直角边的比",
    "prompt": "由 P 向⊙O 作切线 PA、PB，切点为 A、B，AC 是直径。过 B 作 AC 的垂线交 AC 于 E、交圆于 D，PC 与 BD 交于 F。已知 CE＝2、tan∠ACD＝√2，且上一问已证∠POA＝∠ACD。求 BF。",
    "options": [
      "1",
      "√2",
      "2",
      "2√2"
    ],
    "answer": 1,
    "steps": [
      "在 Rt△CED 中，DE＝CE·tan∠ACD＝2√2。直径 AC 平分弦 BD，所以 BE＝DE。",
      "设 OA＝R。由切线 PA⊥AC 及∠POA＝∠ACD，得 PA＝√2R。又 AC＝2R，故 PA/AC＝√2/2。",
      "由于 EF∥PA，△CEF∽△CAP，EF＝CE·PA/AC＝√2。F 位于 E、B 之间，故 BF＝2√2－√2＝√2。"
    ]
  },
  {
    "id": "ganzi-2026-parallelogram-link-constant",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 四川甘孜州中考 · 平行四边形连杆题（2）",
      "site": "夜雨聆风 · 2026 中考相似真题汇编（二）",
      "url": "https://www.yeyulingfeng.com/wendang/91417927.html",
      "formatting": "原解答题转单选，连杆图的点位文字化"
    },
    "topic": "利用同角与夹边比例确定参数",
    "prompt": "在△ABC 中，点 F 在 AB 上，点 E 在 AC 上，AFDE 是平行四边形。已知 AB＝10、AC＝15，且 CE/AE＝AF/BF＝k。若∠AEF＝∠ABC，应取 k 多少？",
    "options": [
      "2/3",
      "3/2",
      "4/9",
      "9/4"
    ],
    "answer": 3,
    "steps": [
      "由∠EAF＝∠BAC 和∠AEF＝∠ABC，得△AEF∽△ABC。因此 AE/AB＝AF/AC。",
      "题给比例推出 AE＝15/(1＋k)，AF＝10k/(1＋k)。代入对应边比可得 15²＝10²k，所以 k＝9/4。"
    ]
  },
  {
    "id": "shaanxi-2026-isosceles-exchanged-adjacent-sides",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 陕西中考 · 农田问题探究题（2）",
      "site": "夜雨聆风 · 2026 中考相似真题汇编（二）",
      "url": "https://www.yeyulingfeng.com/wendang/91417927.html",
      "formatting": "截取原探究题第（2）问转单选"
    },
    "topic": "从边的乘积识别夹角相似",
    "prompt": "等腰△ABC 中，AB＝AC，∠BAC＝80°。点 D、E 在 BC 上，从 B 到 C 的顺序为 B、D、E、C。若 BE·CD＝AB²，求∠DAE。",
    "options": [
      "30°",
      "40°",
      "50°",
      "60°"
    ],
    "answer": 2,
    "steps": [
      "两个底角都为 (180°－80°)/2＝50°。又由 BE·CD＝AB·AC 得 BE/AC＝AB/CD。",
      "两组比例边夹角分别为∠B 与∠C，故△ABE∽△DCA，得到∠BEA＝∠CAD。",
      "由外角关系，∠BEA＝∠EAC＋∠C；同时∠CAD＝∠EAC＋∠DAE。因此∠DAE＝∠C＝50°。"
    ]
  },
  {
    "id": "shaoxing-2025-parallelogram-three-intersections-mock",
    "chapter": 3,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江绍兴一模 · 平行四边形相似填空题",
      "site": "二一教育 · 图形相似与位似各地模拟题汇编",
      "url": "https://zy.21cnjy.com/23166372",
      "formatting": "原填空题转单选"
    },
    "topic": "两次平行截线求线段比",
    "prompt": "平行四边形 ABCD 中，E 在 BC 越过 C 的延长线上。AE 与 BD 交于 F，与 CD 交于 G。若 BF＝2DF，FG/EG 等于多少？",
    "options": [
      "1/3",
      "1/2",
      "2/3",
      "3/4"
    ],
    "answer": 0,
    "steps": [
      "由 AD∥BE 得△ADF∽△EBF，所以 BE＝2AD＝2BC，进而 CE＝BC。",
      "过 F 作 FH∥BC，交 CD 于 H。在△DBC 中，DF/DB＝1/3，所以 FH/BC＝1/3。",
      "FH∥CE，于是△FHG∽△ECG，故 FG/EG＝FH/CE＝1/3。"
    ]
  },
  {
    "id": "taizhou-2025-square-four-sided-perimeter-mock",
    "chapter": 3,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江台州一模 · 正方形垂线题（1）",
      "site": "二一教育 · 图形相似与位似各地模拟题汇编",
      "url": "https://zy.21cnjy.com/23166372",
      "formatting": "截取原解答题第（1）问后半问转单选"
    },
    "topic": "利用垂线与相似求四边形周长",
    "prompt": "正方形 ABCD 的边长为 4，E 在 BC 上且 BE＝2。过 E 作 EA 的垂线，与 CD 交于 F。点 G 在 AE 上且 EG＝EB。四边形 GECF 的周长是多少？",
    "options": [
      "7",
      "8",
      "9",
      "10"
    ],
    "answer": 1,
    "steps": [
      "EA⊥EF，AB⊥BC，所以∠BAE＝∠CEF。两三角形在 B、C 都是直角，故△ABE∽△ECF。",
      "EC＝2，对应比 EC/AB＝1/2，故 CF＝BE/2＝1，EF＝AE/2＝√5。",
      "在 Rt△GEF 中，GF＝√(EG²＋EF²)＝3。因此周长为 GE＋EC＋CF＋FG＝2＋2＋1＋3＝8。"
    ]
  },
  {
    "id": "jiashan-2025-gougu-puzzle-area-ratio-mock",
    "chapter": 3,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江嘉善一模 · 赵爽弦图面积填空题",
      "site": "二一教育 · 图形相似与位似各地模拟题汇编",
      "url": "https://zy.21cnjy.com/23166372",
      "formatting": "原填空题转单选，拼图点位文字化"
    },
    "topic": "三等分与相似求大小正方形面积比",
    "prompt": "赵爽弦图中，大正方形 ABCD 由四个全等直角三角形 ABH、BCE、CDF、DAG 及小正方形 EFGH 组成。直线 FH 交 BC、AD 于 M、N，线段 NM 上依次为 N、H、F、M，且 H、F 为三等分点。求两正方形的面积比。",
    "options": [
      "9:1",
      "(9＋4√2):1",
      "(6＋9√2):1",
      "(9＋6√2):1"
    ],
    "answer": 3,
    "steps": [
      "把小正方形边长取为 1，并令 E＝(0，0)、F＝(1，0)、H＝(0，1)。设 EB＝x，则 B＝(0，－x)，由拼图中短边相等、长边相等得 C＝(x＋1，0)。",
      "由 H、F、M 依次均匀分布，得 M＝(2，－1)。B、M、C 共线，故 (x－1)/2＝x/(x＋1)，解得正根 x＝1＋√2。",
      "大正方形边长的平方为 x²＋(x＋1)²＝9＋6√2，小正方形面积为 1。"
    ]
  },
  {
    "id": "hubei-2026-rotated-right-triangle-cross-ratio",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 湖北中考 · 直角三角形旋转题（1）②",
      "site": "夜雨聆风 · 2026 中考相似真题汇编（二）",
      "url": "https://www.yeyulingfeng.com/wendang/91417927.html",
      "formatting": "截取原解答题第（1）问②转单选"
    },
    "topic": "用两组相似传递一条边的比例",
    "prompt": "Rt△ABC 的直角在 B。绕 C 顺时针旋转，A、B 分别变为 E、D，且 AD＝AE、AD∥CE。设 DE 与 AC 交于 F。按原图 F 在 D、E 之间。求 EF/DF。",
    "options": [
      "1/2",
      "√2",
      "2",
      "3"
    ],
    "answer": 2,
    "steps": [
      "过 A 向 DE 作垂线，垂足为 M。由于 AD＝AE，M 是 DE 的中点。",
      "旋转给出∠EDC＝90°，结合 AD∥CE 得△ADM∽△CED，故 CE/AD＝DE/DM＝2。",
      "再用 AD∥CE，△AFD∽△CFE，从而 EF/DF＝CE/AD＝2。"
    ]
  },
  {
    "id": "hunan-2026-hyperbola-midpoint-height-ratio",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 湖南中考 · 反比例函数综合题（2）",
      "site": "夜雨聆风 · 2026 中考相似真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91417916.html",
      "formatting": "截取原填空题第（2）问转单选"
    },
    "topic": "横坐标成比例时比较对应高度",
    "prompt": "A、B 在反比例函数 y＝k/x 的第一象限分支上，k＞0。AD⊥x 轴于 D，E 是 OA 的中点，其中 O 为原点。直线 BE 与 y 轴平行。若 BE＝m·AD，求 m。",
    "options": [
      "1/2",
      "1",
      "2",
      "3/2"
    ],
    "answer": 3,
    "steps": [
      "设 A＝(u，v)，则 E＝(u/2，v/2)，且 AD＝v。",
      "B 的横坐标与 E 相同。反比例函数的横坐标减半时纵坐标变为两倍，故 B＝(u/2，2v)。",
      "于是 BE＝2v－v/2＝3v/2，得到 m＝3/2。"
    ]
  },
  {
    "id": "fuyang-2025-square-half-angle-similar-right-triangles-mock",
    "chapter": 3,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江富阳一模 · 正方形相似题（2）",
      "site": "二一教育 · 图形相似与位似各地模拟题汇编",
      "url": "https://zy.21cnjy.com/23166372",
      "formatting": "原证明题转单选"
    },
    "topic": "两组锐角与直角判定相似",
    "prompt": "正方形 ABCD 的对角线交于 O。CE 平分∠BCA 并交 BD 于 E。过 D 作 CE 的垂线，依次交 AC、BC 于 G、H。与△DOG 相似且顶点次序对应的是哪一个？",
    "options": [
      "△DCH",
      "△DHC",
      "△CDH",
      "△CHD"
    ],
    "answer": 0,
    "steps": [
      "两对角线垂直，所以∠DOG＝90°。CD⊥CB，∠DCH 也是 90°。",
      "∠BCA＝45°，其一半为 22.5°。DH⊥CE 且 CD⊥BC，故∠CDH＝22.5°。又∠CDO＝45°，所以∠ODG＝45°－22.5°＝22.5°。",
      "相等的两组角给出△DOG∽△DCH。"
    ]
  },
  {
    "id": "panzhihua-2026-isosceles-circle-angles",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2026 四川攀枝花中考 · 等腰三角形结论选择题摘选",
      "site": "夜雨聆风 · 2026 中考相似真题汇编",
      "url": "https://www.yeyulingfeng.com/wendang/91417916.html",
      "formatting": "截取原组合选择题的第②项转单选"
    },
    "topic": "用圆半径相等与等腰三角形追角",
    "prompt": "等腰△ABC 中 AB＝AC、∠BAC＝120°，AD⊥BC 于 D。O 位于 AD 内部，P 在 BA 越过 A 的延长线上，并且 OP＝OC。求 ∠APO＋∠DCO。",
    "options": [
      "20°",
      "30°",
      "45°",
      "60°"
    ],
    "answer": 1,
    "steps": [
      "AD 是 BC 的垂直平分线，所以 OB＝OC＝OP，△BOP 的两个底角相等。",
      "从 P 看，A、B 在同一条射线上，故∠APO＝∠BPO＝∠OBP。由于 O 位于对称轴上，∠OBC＝∠DCO。",
      "BO 在∠ABC 内，所以所求角和等于∠OBP＋∠OBC＝∠ABC＝30°。"
    ]
  },
  {
    "id": "chuzhou-2022-shadow-walk-telescoping-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2022 安徽滁州一模 · 路灯影长题（3）",
      "site": "夜雨聆风 · 投影与视图真题及地区模拟题",
      "url": "https://www.yeyulingfeng.com/wendang/384808.html",
      "formatting": "原解答题最后一空转单选"
    },
    "topic": "中心投影下的影长变化规律",
    "prompt": "身高 1.6 m 的小明距路灯脚 6 m 时影长为 3 m。他向灯脚走，第一步走剩余路程的 1/2，第二步走剩余路程的 1/3，依此类推。第 n 步走剩余路程的 1/(n＋1)。走完第 n 步后，影长是多少？",
    "options": [
      "3/n m",
      "3/(n＋1) m",
      "6/(n＋1) m",
      "3/2ⁿ m"
    ],
    "answer": 1,
    "steps": [
      "人高与灯高不变。设人距灯脚 d、影长 s、灯高 H，由相似可得 s/(d＋s)＝1.6/H，整理出 s 与 d 成正比。",
      "每走一步，距离分别乘 1/2、2/3、3/4，直到 n/(n＋1)。这些因子的乘积为 1/(n＋1)。",
      "影长也缩为原来的 1/(n＋1)，即 3/(n＋1) m。"
    ]
  },
  {
    "id": "shapingba-2023-rectangular-pyramid-views-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2023 重庆沙坪坝区校级模拟 · 由三视图还原几何体题",
      "site": "夜雨聆风 · 投影与视图真题及地区模拟题",
      "url": "https://www.yeyulingfeng.com/wendang/384808.html",
      "formatting": "原图形选择题，视图文字化"
    },
    "topic": "识别四棱锥的可见棱",
    "prompt": "某几何体的主视图与左视图都是三角形。俯视图的外轮廓是矩形，两条对角线都用实线画出。原题给出的几何体为哪一个？",
    "options": [
      "四棱柱",
      "三棱锥",
      "三棱柱",
      "四棱锥"
    ],
    "answer": 3,
    "steps": [
      "俯视轮廓是四边形，说明底面有四个顶点。底面中心到四角的实线可以来自同一个上方顶点与四角相连的四条侧棱。",
      "从正面和左面看，顶部都收成一点，与四棱锥的视图相符。四棱柱的两个侧向外轮廓会是矩形。"
    ]
  },
  {
    "id": "xicheng-2022-pentagonal-prism-three-views-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2022 北京西城一模 · 由三视图还原几何体题",
      "site": "夜雨聆风 · 投影与视图真题及地区模拟题",
      "url": "https://www.yeyulingfeng.com/wendang/384808.html",
      "formatting": "原选择题，视图文字化"
    },
    "topic": "从端面与侧面识别五棱柱",
    "prompt": "某几何体从正面看是一个正五边形。从左侧和上方看，外轮廓为矩形，矩形中可看到相应的棱线。这个几何体是什么？",
    "options": [
      "五棱柱",
      "五棱锥",
      "圆柱",
      "长方体"
    ],
    "answer": 0,
    "steps": [
      "正面可直接看到五边形端面，其他两个方向是矩形轮廓，说明它沿前后方向等截面延伸。",
      "底面为五边形、侧面沿同一方向延伸的几何体是五棱柱。若为五棱锥，侧向会收成尖顶。"
    ]
  },
  {
    "id": "ganzi-2026-bolt-top-view",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2026 四川甘孜州中考 · 第2题",
      "site": "二一教育 · 2026 甘孜州数学中考真题",
      "url": "https://zy.21cnjy.com/26225823",
      "formatting": "原图形选择题转文字选项"
    },
    "topic": "螺栓组合体的俯视轮廓",
    "prompt": "一只竖放的螺栓，下部为正六棱柱头，上部为较细的圆柱杆，圆柱杆位于正六边形的中心。从正上方看，哪个图形符合这只螺栓？",
    "options": [
      "一个圆，圆内有正六边形",
      "只有一个正六边形",
      "一个正六边形，中间有一个圆",
      "两个同心圆"
    ],
    "answer": 2,
    "steps": [
      "从上往下看，正六棱柱头的外轮廓是正六边形。",
      "上方圆柱的顶面仍可以看见，并投影成轮廓内的一个圆。所以视图是正六边形里套一个圆。"
    ]
  },
  {
    "id": "cangzhou-2023-hexagonal-box-tape-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2023 河北沧州模拟 · 正六棱柱礼盒绑带题",
      "site": "夜雨聆风 · 投影与视图真题及地区模拟题",
      "url": "https://www.yeyulingfeng.com/wendang/384808.html",
      "formatting": "原选择题，绑带走向文字化"
    },
    "topic": "用主视图尺寸还原正六边形宽度",
    "prompt": "正六棱柱礼盒的主视图给出高 15 cm、底面相对顶点之间的距离 40 cm。按原图用胶带绕盒三圈，每圈跨过一对相对侧面的中点，且都经过顶面、底面和两侧面。不计重叠。胶带至少约多长？",
    "options": [
      "207.8 cm",
      "237.8 cm",
      "297.8 cm",
      "395.2 cm"
    ],
    "answer": 2,
    "steps": [
      "底面的相对顶点相距 40 cm，所以正六边形的边长为 20 cm。对边之间的距离为 2×20×sin60°＝20√3 cm。",
      "每圈要跨过顶面、底面各一次，并经过两段竖向的侧面，长度为 2×20√3＋2×15。",
      "三圈总长为 120√3＋90 cm，约为 297.8 cm。"
    ]
  },
  {
    "id": "anqing-2023-prism-side-projection-height-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2023 安徽安庆一模 · 三棱柱投影填空题",
      "site": "夜雨聆风 · 投影与视图真题及地区模拟题",
      "url": "https://www.yeyulingfeng.com/wendang/384808.html",
      "formatting": "原填空题转单选，原图的对应尺寸文字化"
    },
    "topic": "把左视图宽度对应到俯视图",
    "prompt": "三棱柱俯视图中的三角形 EFG 满足 EF＝6 cm，EG＝10 cm，∠EGF＝30°。原图将左视图的宽 AB 与 E 到 FG 的垂直距离对应。AB 长多少？",
    "options": [
      "3 cm",
      "5 cm",
      "5√3 cm",
      "6 cm"
    ],
    "answer": 1,
    "steps": [
      "从 E 向 FG 所在直线作垂线，垂足为 H。Rt△EGH 中 EG＝10 cm，且夹角的正弦为 sin30°。",
      "因此 EH＝10×sin30°＝5 cm。俯视图和左视图的同一深度对应，AB＝EH＝5 cm。"
    ]
  },
  {
    "id": "projection-2026-two-buildings-blind-zone-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2026 中考投影与视图考前模拟 · 第19题（2）",
      "site": "二一教育 · 2026 中考投影与视图考前预测卷",
      "url": "https://zy.21cnjy.com/25875803",
      "formatting": "原解答题转单选，采用原图视点模型"
    },
    "topic": "利用视角和遮挡求行驶距离",
    "prompt": "小明在水平公路上驶近前方一幢 25 m 高的大楼。按原题模型把视点看作在公路地面上。同一条直线上，第一次看楼顶的仰角是 30°，第二次刚好看不到后面的大楼时，看前楼楼顶的仰角是 45°。两次之间车向前开了约多少米？",
    "options": [
      "12.5",
      "18.3",
      "25.0",
      "43.3"
    ],
    "answer": 1,
    "steps": [
      "第一次，视点距前楼楼脚 25/tan30°＝25√3 m。",
      "第二次，视点距前楼楼脚 25/tan45°＝25 m。",
      "向前行驶的距离是两者之差，25(√3－1)≈18.3 m。"
    ]
  },
  {
    "id": "projection-2026-cat-on-step-solar-shadow-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2026 中考投影与视图考前模拟 · 第18题（2）",
      "site": "二一教育 · 2026 中考投影与视图考前预测卷",
      "url": "https://zy.21cnjy.com/25875803",
      "formatting": "截取原解答题第（2）问转单选"
    },
    "topic": "判断阳光遮挡边界落在哪一级",
    "prompt": "一栋楼在太阳光与地面成 60° 时，地面影长为 10 m。楼后一段台阶距楼脚 17.2 m，第一级水平踏面高 0.2 m，小猫就在这一级。光线与地面夹角变为 45° 时，楼影能否遮到小猫所在的踏面？",
    "options": [
      "能，阴影高度超过 0.2 m",
      "能，阴影高度正好等于 0.2 m",
      "不能，阴影边界在台阶处低于 0.2 m",
      "不能用这些数据判断"
    ],
    "answer": 2,
    "steps": [
      "楼高 10tan60°＝10√3≈17.32 m。",
      "光线成 45° 时，经过楼顶的边界光线每向前 1 m 就下降 1 m。到台阶前沿时，边界只剩约 17.32－17.2＝0.12 m 高。",
      "0.12 m 低于踏面 0.2 m。更向后的边界只会更低，所以小猫所在踏面没有被楼影遮到。"
    ]
  },
  {
    "id": "projection-2026-square-tube-top-outline-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2026 中考投影与视图考前模拟 · 第1题",
      "site": "二一教育 · 2026 中考投影与视图考前预测卷",
      "url": "https://zy.21cnjy.com/25875803",
      "formatting": "原图形选择题转文字选项"
    },
    "topic": "空心方管的俯视轮廓",
    "prompt": "一根空心方管竖直立放，管口外缘和内缘都是正方形，孔从顶端贯通到底端。它的俯视图是哪一种？",
    "options": [
      "一个正方形，无内轮廓",
      "一个正方形内有一个圆",
      "两个同心圆",
      "两个对应边平行的正方形，内外轮廓都用实线画"
    ],
    "answer": 3,
    "steps": [
      "俯视图从上面观察，方管管口外边缘的投影是大正方形。",
      "内边缘同样从上方可见，投影是小正方形，并且可见轮廓用实线表示。"
    ]
  },
  {
    "id": "shenzhen-2025-set-square-center-projection-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2025 广东深圳二模 · 三角尺中心投影题",
      "site": "教习网 · 三视图与投影真题及模拟汇编",
      "url": "https://jx.panqjy.cn/doc-18466308.html",
      "formatting": "原选择题，条件与结论文字化"
    },
    "topic": "物体靠近点光源时的影子变化",
    "prompt": "点光源白炽灯位置固定，三角尺始终与水平地面平行。把三角尺在光源与地面之间向光源移动，且始终不接触灯泡。地面上三角尺影子的变化是什么？",
    "options": [
      "形状保持相似，面积增大",
      "形状保持相似，面积减小",
      "形状改变，面积保持相同",
      "形状与面积都保持相同"
    ],
    "answer": 0,
    "steps": [
      "三角尺所在平面平行于地面，所以中心投影前后的三角形相似。",
      "点光源到地面的距离固定，到三角尺的距离变小，所以放大倍数增大。面积按倍数的平方放大。"
    ]
  },
  {
    "id": "tianjin-2026-rectangle-perimeter-motion-areas",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 天津中考 · 矩形动点综合选择题",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（一）",
      "url": "https://www.yeyulingfeng.com/wendang/91413609.html",
      "formatting": "原选择题，题干整理"
    },
    "topic": "分段表示动点三角形的面积",
    "prompt": "矩形 ABCD 中，AB＝5 cm、AD＝7 cm。P、Q 同时从 A 出发，均以 1 cm/s 前进，P 走 A→D→C，Q 走 A→B→C。判断三个结论。\n① t＝6 s 时，APCQ 是平行四边形。\n② △APQ 的最大面积为 35/2 cm²。\n③ △APQ 的面积为 10 cm² 时，t＝2√5 s 或 10 s。",
    "options": [
      "仅①②",
      "仅①③",
      "仅②③",
      "①②③均正确"
    ],
    "answer": 3,
    "steps": [
      "置 A＝(0，0)、B＝(5，0)、D＝(0，7)。t＝6 时 P＝(0，6)、Q＝(5，1)，两条对角线 AC、PQ 的中点相同，①正确。",
      "在 0≤t≤5、5≤t≤7、7≤t≤12 三段，面积依次为 t²/2、5t/2、[35－(t－7)(t－5)]/2。先增后减，在 t＝7 达到 35/2，②正确。",
      "分段令面积＝10，第一段解得 t＝2√5；第二段形式解 t＝4 不在本段；第三段解得 t＝10，另一根 2 不在本段，③正确。"
    ]
  },
  {
    "id": "jiangxi-2026-quadratic-other-root-estimation",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 江西中考 · 二次函数根的估计选择题",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（一）",
      "url": "https://www.yeyulingfeng.com/wendang/91413609.html",
      "formatting": "原选择题，图像信息文字化"
    },
    "topic": "夹逼估根与两根之和",
    "prompt": "由 y＝x²＋3x－3 的图像以及 x＝0.5 时 y＜0，可知方程 x²＋3x－3＝0 的一个根在 0.5 与 1 之间。以下哪个数与另一个根最接近？",
    "options": [
      "－4.5",
      "－4",
      "－3.5",
      "－3"
    ],
    "answer": 1,
    "steps": [
      "两根和为－3。由正根在 0.5 至 1 之间，负根在－4 至－3.5 之间。",
      "要比较－4 与－3.5，只需检验中点－3.75。代入得 f(－3.75)＝－3/16＜0，而 f(－4)＝1＞0，所以负根在－4 与－3.75 之间。",
      "因此它更接近－4。"
    ]
  },
  {
    "id": "leshan-2026-parabola-claims-horizontal-shift",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 四川乐山中考 · 二次函数性质选择题",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（一）",
      "url": "https://www.yeyulingfeng.com/wendang/91413609.html",
      "formatting": "原选择题，保留四项判断的实质"
    },
    "topic": "截距、顶点、函数差值与区间极差",
    "prompt": "对 y＝x²＋bx＋c，有如下判断。\n① 图像与 y 轴交于 (0，c)。② 顶点横坐标为 b/2。③ 若 f(－1)＞f(3)，则 b＞－2。④ 在 1≤x≤2 上，最大值和最小值之差与 c 无关。\n正确的判断有几个？",
    "options": [
      "1 个",
      "2 个",
      "3 个",
      "4 个"
    ],
    "answer": 1,
    "steps": [
      "代入 x＝0 得 (0，c)，①正确。配方可得顶点横坐标为－b/2，因此②错误。",
      "f(－1)－f(3)＝－8－4b。若差为正，应有 b＜－2，故③错误。",
      "改变 c 只会让该区间内的所有函数值整体改变同一个量，最大值与最小值的差不变，④正确。"
    ]
  },
  {
    "id": "anhui-2026-parabola-normalized-intersections",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 安徽中考 · 含参抛物线题（2）①",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（四）",
      "url": "https://www.yeyulingfeng.com/wendang/91413629.html",
      "formatting": "原解答题转单选"
    },
    "topic": "用无量纲比值化简参数",
    "prompt": "抛物线 y＝(3/a²)x(2a－x)，其中 a＞0。A、B 在抛物线上，纵坐标均为 3/2，横坐标分别为 x₁、x₂，且 x₁＜x₂。求 x₁/a。",
    "options": [
      "1－√2/2",
      "√2/2",
      "1＋√2/2",
      "1/2"
    ],
    "answer": 0,
    "steps": [
      "令 u＝x/a。把 y＝3/2 代入，得到 3u(2－u)＝3/2。",
      "移项并配方得 (u－1)²＝1/2。a 为正，所以较小的 x 对应较小的 u，得到 1－√2/2。"
    ]
  },
  {
    "id": "zigong-2026-distance-from-origin-to-parabola",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 四川自贡中考 · 抛物线综合题（2）①",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（四）",
      "url": "https://www.yeyulingfeng.com/wendang/91413629.html",
      "formatting": "截取原解答题第（2）问①转单选"
    },
    "topic": "将到原点的距离平方化为二次函数",
    "prompt": "已知抛物线 y＝－x²/2＋mx＋n 经过 (0，6) 和 (2，4)。第二象限内的点 C 在抛物线上，O 为原点。OC 的最小值是多少？",
    "options": [
      "√6",
      "3",
      "√10",
      "√11"
    ],
    "answer": 3,
    "steps": [
      "代入两点，得 n＝6、m＝0。设 u＝x²，由 C 在第二象限可知 0＜u＜12。",
      "OC²＝u＋(6－u/2)²＝(u－10)²/4＋11。u＝10 落在允许范围内。",
      "距离平方最小为 11，所以 OC 的最小值为 √11。"
    ]
  },
  {
    "id": "luzhou-2026-bounded-maximum-with-parameter",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 四川泸州中考 · 二次函数综合题（3）",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（四）",
      "url": "https://www.yeyulingfeng.com/wendang/91413629.html",
      "formatting": "原解答题转单选"
    },
    "topic": "按对称轴位置分段讨论最大值",
    "prompt": "设 f(x)＝ax²＋x＋1，其中 a≠0，且 f(1)＞f(2)。f 在 0≤x≤1 上的最大值记为 m。m 的取值范围是什么？",
    "options": [
      "1≤m≤5/3",
      "1＜m＜5/3",
      "3/2＜m＜5/3",
      "1＜m≤3/2"
    ],
    "answer": 1,
    "steps": [
      "由 a＋2＞4a＋3 得 a＜－1/3，图像开口向下。对称轴是 x＝－1/(2a)。",
      "若 a≤－1/2，顶点在区间内，最大值是 1－1/(4a)，范围为 1＜m≤3/2。",
      "若－1/2＜a＜－1/3，顶点在区间右侧，最大值是 f(1)＝a＋2，范围为 3/2＜m＜5/3。合并得到 1＜m＜5/3。"
    ]
  },
  {
    "id": "yibin-2026-vertex-and-paired-height-claims",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 四川宜宾中考 · 二次函数选择题摘选",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（一）",
      "url": "https://www.yeyulingfeng.com/wendang/91413609.html",
      "formatting": "截取原组合选择题第①至③项"
    },
    "topic": "由含参顶点式判断结论",
    "prompt": "抛物线 y＝－x²＋2(a－1)x－(a²－1) 的顶点为 P，图像上 A＝(－1，m)、B＝(t，m)，并且 t＞－1。判断三项。\n① P 在 x 轴上时 a＝1。② P 一定位于 y＝2x 上。③ 对所有允许的 a，m＋2t＜1。",
    "options": [
      "仅①正确",
      "仅①②正确",
      "仅②③正确",
      "三项均正确"
    ],
    "answer": 0,
    "steps": [
      "配方得到 P＝(a－1，2－2a)。若纵坐标为 0，a＝1，故①正确。顶点轨迹为 y＝－2x，并非 y＝2x，故②错误。",
      "A、B 关于 x＝a－1 对称，故 t＝2a－1；t＞－1 要求 a＞0。",
      "将 x＝－1 代入得 m＝2－2a－a²。于是 m＋2t＝1－(a－1)²，a＝1 时恰好等于 1，否定③。"
    ]
  },
  {
    "id": "nanjing-2026-arch-bridge-sightline",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 江苏南京中考 · 拱桥综合题（2）",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（二）",
      "url": "https://www.yeyulingfeng.com/wendang/91413622.html",
      "formatting": "截取原解答题第（2）问转单选"
    },
    "topic": "判断直线与抛物线的高低",
    "prompt": "拱桥底端 A、B 相距 20 m，顶部在两端正中上方 10 m。以 A 为原点、AB 为 x 轴，山顶 F＝(364，331)。一人站在拱桥上横坐标为 2 的位置，眼睛比脚高 1.6 m。按原题模型，拱桥本身是否挡住他望向山顶的视线？",
    "options": [
      "会，有一段拱桥高于视线",
      "会，视线与拱桥相切",
      "不会，视线始终在拱桥上方",
      "由给定数据无法判断"
    ],
    "answer": 2,
    "steps": [
      "由零点 0、20 和顶点 (10，10) 得桥面 y＝－x²/10＋2x。眼睛坐标为 (2，3.6＋1.6)＝(2，5.2)。",
      "眼睛与 (364，331) 的连线斜率为 (331－5.2)/(364－2)＝0.9，式子是 y＝0.9x＋3.4。",
      "桥面高度减视线高度等于－0.1(x－5.5)²－0.375，始终小于 0，所以拱桥不会遮挡。"
    ]
  },
  {
    "id": "panzhihua-2026-quadratic-monotone-intervals",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 四川攀枝花中考 · 含参二次函数题（2）",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（三）",
      "url": "https://www.yeyulingfeng.com/wendang/91413616.html",
      "formatting": "原解答题转单选"
    },
    "topic": "用两个单调区间限制对称轴",
    "prompt": "二次函数 y＝3x²－4ax＋4 在 1≤x≤4 上随 x 增大而减小，在 8≤x≤12 上随 x 增大而增大。求 a 的范围。",
    "options": [
      "4≤a≤8",
      "6＜a＜12",
      "6≤a≤12",
      "3/2≤a≤3"
    ],
    "answer": 2,
    "steps": [
      "抛物线开口向上，对称轴是 x＝2a/3。",
      "要让第一段一直下降，对称轴须在 x＝4 或它的右侧。要让第二段一直上升，对称轴须在 x＝8 或它的左侧。",
      "合并成 4≤2a/3≤8，所以 6≤a≤12。端点恰好等于对称轴时，整段仍符合相应的单调性。"
    ]
  },
  {
    "id": "meishan-2026-sesame-cake-profit-maximum",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2026 四川眉山中考 · 芝麻糕促销题（2）",
      "site": "夜雨聆风 · 2026 中考二次函数真题汇编（三）",
      "url": "https://www.yeyulingfeng.com/wendang/91413616.html",
      "formatting": "原解答题转单选"
    },
    "topic": "销量与单件利润的乘积最值",
    "prompt": "工厂原来每天卖出 60 件芝麻糕，每件盈利 30 元。每降价 1 元，日销量就增加 5 件。问降价多少元时日利润最大，最大利润为多少？",
    "options": [
      "6 元，1920 元",
      "9 元，2205 元",
      "12 元，2160 元",
      "15 元，2025 元"
    ],
    "answer": 1,
    "steps": [
      "设每件降价 x 元，则单件利润为 30－x，销量为 60＋5x。",
      "日利润 W＝(30－x)(60＋5x)＝－5x²＋90x＋1800。",
      "配方得 W＝－5(x－9)²＋2205，所以降价 9 元时利润最大，为 2205 元。"
    ]
  },
  {
    "id": "ganzi-2026-three-switch-main-lamp",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 四川甘孜州中考 · 第23题",
      "site": "二一教育 · 2026 甘孜州数学中考真题",
      "url": "https://zy.21cnjy.com/26225823",
      "formatting": "原电路图提供的连线关系文字化，填空题转单选"
    },
    "topic": "从电路通路条件抽象出等可能事件",
    "prompt": "一个电路有三个开关，其中一个是干路总开关，另两个各控制一条并联支路。灯 L₃ 位于干路上。从三个开关中等可能地选两个闭合，求 L₃ 发亮的概率。",
    "options": [
      "1/3",
      "1/2",
      "2/3",
      "1"
    ],
    "answer": 2,
    "steps": [
      "把总开关记作 T，支路开关记作 A、B。所有配对为 TA、TB、AB，三种配对等可能。",
      "要构成通路，必须闭合总开关，并至少闭合一个支路开关。TA 和 TB 都满足，AB 不满足，所以概率为 2/3。"
    ]
  },
  {
    "id": "bazhong-2026-arts-festival-interview-pair",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 四川巴中中考 · 第18题（3）",
      "site": "二一教育 · 2026 巴中数学中考卷",
      "url": "https://zy.21cnjy.com/26095370",
      "formatting": "原统计图的分组人数文字化，解答题分问转单选"
    },
    "topic": "分组抽取与两种异性搭配",
    "prompt": "校园艺术节抽样中，C 类有 2 名男生、2 名女生，D 类有 2 名男生、1 名女生。学校从 C 类随机抽一人，再从 D 类随机抽一人。两人恰为一男一女的概率是多少？",
    "options": [
      "1/3",
      "5/12",
      "1/2",
      "2/3"
    ],
    "answer": 2,
    "steps": [
      "C 类有 4 种选法，D 类有 3 种选法，总共有 4×3＝12 种等可能的配对。",
      "C 男 D 女有 2×1＝2 种，C 女 D 男有 2×2＝4 种，共 6 种，所以概率为 6/12＝1/2。"
    ]
  },
  {
    "id": "zhejiang-2026-lab-bottle-weak-acid",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 浙江中考 · 第4题",
      "site": "二一教育 · 2026 浙江数学中考原卷扫描版",
      "url": "https://zy.21cnjy.com/26290444",
      "formatting": "原选择题，题干整理"
    },
    "topic": "单次等可能抽取",
    "prompt": "实验课有 3 瓶外观相同的溶液，分别呈弱酸性、弱碱性和中性。从这三瓶中随机抽一瓶检测，抽到弱酸性溶液的概率是多少？",
    "options": [
      "1/3",
      "1/4",
      "1/2",
      "2/3"
    ],
    "answer": 0,
    "steps": [
      "按抽到哪一瓶区分结果，有三种等可能的情况。",
      "三瓶中只有一瓶呈弱酸性，所以所求概率是 1/3。"
    ]
  },
  {
    "id": "dazhou-2026-single-working-key",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 四川达州中考 · 随机选钥匙填空题",
      "site": "夜雨聆风 · 2026 四川中考统计与概率真题",
      "url": "https://www.yeyulingfeng.com/wendang/91406462.html",
      "formatting": "原填空题转单选"
    },
    "topic": "等可能结果计数",
    "prompt": "有 6 把钥匙，其中只有 1 把能开这扇门。如果等可能地抽取一把，抽到能开门的钥匙的概率是多少？",
    "options": [
      "1/5",
      "5/6",
      "1/2",
      "1/6"
    ],
    "answer": 3,
    "steps": [
      "每把钥匙都对应一个结果，因此共有 6 种等可能的选法。",
      "钥匙能开门的选法有 1 种，所以概率为 1/6。"
    ]
  },
  {
    "id": "mock-2026-frequency-six-red-white-count",
    "chapter": 6,
    "source": {
      "type": "模拟卷",
      "label": "2026 二一教育中考考前模拟 · 第15题",
      "site": "二一教育 · 2026 中考概率考前预测卷",
      "url": "https://zy.21cnjy.com/25875659",
      "formatting": "原填空题转单选"
    },
    "topic": "用频率估计概率并反求球数",
    "prompt": "袋里装有 6 个红球和若干白球，各球除了颜色都相同。混匀后每次随机摸一球，记色后放回。100 次中有 20 次摸到红球。估计白球约有几个？",
    "options": [
      "18",
      "24",
      "26",
      "30"
    ],
    "answer": 1,
    "steps": [
      "红球出现的频率为 20/100＝1/5，用它估计单次摸到红球的概率。",
      "设白球约有 x 个，则 6/(6＋x)≈1/5，因此总球数约为 30，白球约有 24 个。"
    ]
  },
  {
    "id": "mock-2026-three-card-duel-draw",
    "chapter": 6,
    "source": {
      "type": "模拟卷",
      "label": "2026 二一教育中考考前模拟 · 第16题（2）",
      "site": "二一教育 · 2026 中考概率考前预测卷",
      "url": "https://zy.21cnjy.com/25875659",
      "formatting": "原解答题第（2）问转单选"
    },
    "topic": "列举相同结果并求平局概率",
    "prompt": "甲和乙各有 A、B、C 三张牌，两人各自随机出一张。同牌为平局，异牌时 A 胜 B、B 胜 C、C 胜 A。玩一局出现平局的概率是多少？",
    "options": [
      "1/9",
      "2/9",
      "1/3",
      "1/2"
    ],
    "answer": 2,
    "steps": [
      "甲有 3 种出牌方式，乙也有 3 种，依次记录二人所出牌，共有 9 种等可能结果。",
      "只有 (A，A)、(B，B)、(C，C) 这 3 种结果打平，所以平局概率是 3/9＝1/3。"
    ]
  },
  {
    "id": "mock-2026-scenic-area-entry-exit",
    "chapter": 6,
    "source": {
      "type": "模拟卷",
      "label": "2026 二一教育中考考前模拟 · 第5题",
      "site": "二一教育 · 2026 中考概率考前预测卷",
      "url": "https://zy.21cnjy.com/25875659",
      "formatting": "原选择题，示意图信息文字化"
    },
    "topic": "入口与出口的成对枚举",
    "prompt": "某景区有 A、B 两个入口，C、D、E 三个出口。游客随机选一个入口和一个出口。她从 A 进，并且从 C 或 D 离开的概率是多少？",
    "options": [
      "1/6",
      "1/3",
      "1/2",
      "2/3"
    ],
    "answer": 1,
    "steps": [
      "把入口和出口连起来记，总结果为 AC、AD、AE、BC、BD、BE，共六种。",
      "其中符合条件的是 AC 和 AD 两种，所以概率为 2/6＝1/3。"
    ]
  },
  {
    "id": "mock-2026-deterministic-event-count",
    "chapter": 6,
    "source": {
      "type": "模拟卷",
      "label": "2026 二一教育中考考前模拟 · 第4题",
      "site": "二一教育 · 2026 中考概率考前预测卷",
      "url": "https://zy.21cnjy.com/25875659",
      "formatting": "原选择题，题干整理"
    },
    "topic": "区分必然、不可能和随机事件",
    "prompt": "判断四个事件属于哪一类。① 足球赛中弱队击败强队。② 硬币抛出后正面向上。③ 任取两个正整数，它们的和大于 1。④ 用 3 cm、5 cm、9 cm 的线段拼成一个三角形。题中的确定事件共有几个？",
    "options": [
      "1 个",
      "4 个",
      "3 个",
      "2 个"
    ],
    "answer": 3,
    "steps": [
      "比赛结果和抛币结果都有多种可能，①、②是随机事件。",
      "两个正整数之和至少为 2，③是必然事件。3＋5＜9，无法围成三角形，④是不可能事件。",
      "必然事件和不可能事件都属于确定事件，所以共有 2 个。"
    ]
  },
  {
    "id": "mock-2026-die-forms-multiple-of-three",
    "chapter": 6,
    "source": {
      "type": "模拟卷",
      "label": "2026 二一教育中考考前模拟 · 第7题",
      "site": "二一教育 · 2026 中考概率考前预测卷",
      "url": "https://zy.21cnjy.com/25875659",
      "formatting": "原选择题，题干整理"
    },
    "topic": "枚举骰子结果与三的整除条件",
    "prompt": "掷一次标有 1 至 6 点的均匀骰子。用朝上的点数作个位，十位固定为 3。这样得到的两位数是 3 的倍数的概率是多少？",
    "options": [
      "1/6",
      "1/3",
      "1/2",
      "2/3"
    ],
    "answer": 1,
    "steps": [
      "骰子的点数使所组成的数分别为 31、32、33、34、35、36，每个数的概率相同。",
      "33 和 36 能被 3 整除。符合条件的有 2 个，概率为 2/6＝1/3。"
    ]
  },
  {
    "id": "mock-2026-fair-seat-between-three-players",
    "chapter": 6,
    "source": {
      "type": "模拟卷",
      "label": "2026 二一教育中考考前模拟 · 第9题",
      "site": "二一教育 · 2026 中考概率考前预测卷",
      "url": "https://zy.21cnjy.com/25875659",
      "formatting": "原选择题，题干整理"
    },
    "topic": "公平游戏与到三顶点等距的点",
    "prompt": "三名选手分别站在三角形的三个顶点。抢凳子游戏中，凳子应放在到三人距离相等的位置。它应放在哪里？",
    "options": [
      "三边垂直平分线的交点",
      "三条中线的交点",
      "三条角平分线的交点",
      "三条高所在直线的交点"
    ],
    "answer": 0,
    "steps": [
      "要让三个起点到凳子的路程相等，先让凳子到 A、B 等距，因此它在 AB 的垂直平分线上。",
      "同理，它也在 BC 的垂直平分线上。两条垂直平分线的交点到三个顶点都等距，也在第三边的垂直平分线上。"
    ]
  },
  {
    "id": "taizhou-2023-rectangle-projected-diagonal-distance",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2023 浙江台州中考 · 矩形垂足填空题",
      "site": "二一教育 · 特殊平行四边形真题与模拟汇编",
      "url": "https://zy.21cnjy.com/25030261",
      "formatting": "据原填空题转单选"
    },
    "topic": "用矩形两边与垂足构造相似直角三角形",
    "prompt": "矩形 ABCD 的 AB＝4，AD＝6。E 在 AD 上，且 BE＝BC。从 C 向 BE 作垂线，垂足为 F。求 BF。",
    "options": [
      "√5",
      "4",
      "2√5",
      "2√6"
    ],
    "answer": 2,
    "steps": [
      "矩形有 BC＝AD＝6，故 BE＝6。在 Rt△ABE 中，AE＝√(6²－4²)＝2√5。",
      "BE 与 BC 的夹角等于 BE 与 AD 的夹角，即 ∠CBF＝∠AEB。直角三角形 BFC 与 EAB 相似，BF/AE＝BC/BE＝1。"
    ]
  },
  {
    "id": "zhejiang-2023-rhombus-two-altitudes-angle",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2023 浙江中考 · 菱形双垂线题（2）",
      "site": "二一教育 · 特殊平行四边形真题与模拟汇编",
      "url": "https://zy.21cnjy.com/25030261",
      "formatting": "据原解答题第（2）问转单选"
    },
    "topic": "利用等高三角形确定底角",
    "prompt": "菱形 ABCD 的 ∠ABC＝60°。从 A 向 BC、CD 分别作垂线，垂足依次为 E、F。求 ∠AEF。",
    "options": [
      "30°",
      "45°",
      "60°",
      "75°"
    ],
    "answer": 2,
    "steps": [
      "AB＝AD，∠ABE＝∠ADF＝60°。两个直角三角形 ABE、ADF 全等，因此 AE＝AF，且∠BAE＝∠DAF＝30°。",
      "∠BAD＝120°，所以∠EAF＝120°－30°－30°＝60°。两腰相等且顶角为 60°，△AEF 为等边三角形。"
    ]
  },
  {
    "id": "jinhua-2025-rhombus-outside-rectangle-area-mock",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江金华模拟 · 矩形与菱形面积题（2）",
      "site": "二一教育 · 特殊平行四边形真题与模拟汇编",
      "url": "https://zy.21cnjy.com/25030261",
      "formatting": "据原解答题第（2）问转单选"
    },
    "topic": "用平行四边形的高求面积",
    "prompt": "矩形 ABCD 的对角线交于 O。过 D 作 AC 的平行线、过 C 作 BD 的平行线，两线交于 E。若 AB＝3、AC＝5，求菱形 OCED 的面积。",
    "options": [
      "3",
      "6",
      "10",
      "12"
    ],
    "answer": 1,
    "steps": [
      "由勾股定理，BC＝4。对角线平分给出 O 到 CD 的距离为 BC 的一半，即 2。",
      "OCED 中，OC∥DE、OD∥CE，所以它是平行四边形。它的对角线 CD 将其分成两个等面积的三角形，故面积为 2×(3×2/2)＝6。"
    ]
  },
  {
    "id": "yaan-2024-rectangle-diagonal-fold-cosine",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2024 四川雅安中考 · 矩形沿对角线翻折题",
      "site": "考试卷网 · 2024 四川雅安中考数学卷",
      "url": "https://kaosj.com/papers/2024/07/2024-zhongkao-math-sichuan-944ed3a9a8-paper/",
      "formatting": "据原填空题转单选"
    },
    "topic": "折叠保角与勾股方程",
    "prompt": "把矩形 ABCD 沿 BD 折叠，C 的像为 E。BE 与 AD 交于 F。若 AB＝6、BC＝8，求 cos∠ABF。",
    "options": [
      "3/5",
      "4/5",
      "24/25",
      "7/25"
    ],
    "answer": 2,
    "steps": [
      "折叠给出 ∠DBF＝∠DBC。又 AD∥BC，所以 ∠BDF＝∠DBC，因而 BF＝DF。",
      "令 BF＝x，则 AF＝8－x。在 Rt△ABF 中，6²＋(8－x)²＝x²，得 x＝25/4。",
      "cos∠ABF＝AB/BF＝6÷(25/4)＝24/25。"
    ]
  },
  {
    "id": "beijing-2025-square-foot-area",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 北京中考 · 正方形面积填空题",
      "site": "KMath · 2025 北京中考数学真题及解析",
      "url": "https://kmath.cn/math/papername.aspx?paperid=2029",
      "formatting": "据原填空题转单选"
    },
    "topic": "把直角三角形的边投影成面积的高",
    "prompt": "正方形 ABCD 的边长是 1，E 在 CD 上，∠EBC＝30°。从 C 向 BE 作垂线，垂足为 F。求 △ABF 的面积。",
    "options": [
      "1/8",
      "1/4",
      "√3/4",
      "3/8"
    ],
    "answer": 3,
    "steps": [
      "在 Rt△BCF 中，BF＝BC·cos30°＝√3/2。",
      "因为 AB⊥BC，所以 BF 与 AB 的夹角为 60°。F 到 AB 的距离是 BF·sin60°＝3/4。",
      "以 AB 为底，△ABF 的面积为 1×(3/4)/2＝3/8。"
    ]
  },
  {
    "id": "zigong-2025-square-rotate-about-origin",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 四川自贡中考 · 正方形旋转选择题",
      "site": "二一教育 · 四边形真题解析，收录 2025 自贡原题",
      "url": "https://zy.21cnjy.com/24558138",
      "formatting": "据原选择题将图中方位文字化"
    },
    "topic": "由正方形顶点坐标作 90° 旋转",
    "prompt": "正方形 ABCD 的边长为 5。AB 在 y 轴上，B＝(0，－2)，A 位于 B 上方，正方形在 y 轴右侧。把正方形绕原点逆时针旋转 90°，D 的对应点坐标是什么？",
    "options": [
      "(－3，5)",
      "(3，5)",
      "(－5，3)",
      "(5，－3)"
    ],
    "answer": 0,
    "steps": [
      "由题意，A＝(0，3)。D 在 A 右方 5 个单位，所以 D＝(5，3)。",
      "逆时针旋转 90° 时，坐标 (x，y) 变为 (－y，x)，因此 D 映为 (－3，5)。"
    ]
  },
  {
    "id": "neijiang-2025-rectangle-moving-midsegment",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 四川内江中考 · 矩形动点填空题",
      "site": "二一教育 · 2025 全国中考特殊平行四边形真题",
      "url": "https://zy.21cnjy.com/24356244",
      "formatting": "据原填空题转单选"
    },
    "topic": "用三角形中位线化掉无关动点",
    "prompt": "矩形 ABCD 的 AB＝8、AD＝6。E、F 分别在 AD、CD 上运动，允许取端点。G 是 BE 的中点，H 是 EF 的中点。求 GH 的最大值。",
    "options": [
      "4",
      "5",
      "6",
      "10"
    ],
    "answer": 1,
    "steps": [
      "在△BEF 中，GH 是中位线，所以 GH＝BF/2。E 的位置不会改变这个比例。",
      "由 BC⊥CD，BF²＝BC²＋CF²。当 F 到 D 时，CF 最大为 8，BF 最大为 √(6²＋8²)＝10，因此 GH 最大为 5。"
    ]
  },
  {
    "id": "fujian-2025-rhombus-symmetric-area-sum",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 福建中考 · 菱形面积填空题",
      "site": "夜雨聆风 · 菱形专题解析，收录 2025 福建原题",
      "url": "https://www.yeyulingfeng.com/wendang/441890.html",
      "formatting": "据原填空题转单选"
    },
    "topic": "中心对称把两块面积拼成一个三角形",
    "prompt": "菱形 ABCD 的两条对角线交于 O，OA＝2，OD＝1。过 O 的一条直线与 AB、CD 分别交于 E、F。求 △AOE 与 △DOF 的面积之和。",
    "options": [
      "1/2",
      "1",
      "2",
      "4"
    ],
    "answer": 1,
    "steps": [
      "菱形关于 O 中心对称，A 对应 C、E 对应 F，所以 △AOE 的面积等于 △COF 的面积。",
      "△COF 和△DOF 拼成△COD。对角线垂直，OC＝OA＝2、OD＝1，所以面积之和为 2×1/2＝1。"
    ]
  },
  {
    "id": "deyang-2025-rectangle-from-equal-diagonals",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 四川德阳中考 · 矩形判定选择题",
      "site": "考试卷网 · 2025 德阳中考数学真题",
      "url": "https://kaosj.com/papers/2025/07/2025-zhongkao-math-sichuan-deyang-23656f9dcb-paper/",
      "formatting": "据原选择题整理"
    },
    "topic": "区分矩形与菱形的对角线条件",
    "prompt": "已知 ABCD 是平行四边形。下列哪个附加条件能保证它是矩形？",
    "options": [
      "AB∥CD",
      "AB＝BC",
      "∠B＝∠D",
      "AC＝BD"
    ],
    "answer": 3,
    "steps": [
      "AB∥CD 和 ∠B＝∠D 都是平行四边形已有的性质。邻边等长可以判定菱形。",
      "对角线相等时，△ABC 与△BAD 由三边对应相等而全等。相邻的 ∠ABC 和 ∠BAD 相等且互补，因此均为 90°，平行四边形是矩形。"
    ]
  },
  {
    "id": "luqiao-2025-rectangle-half-diagonal-mock",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 浙江路桥二模 · 矩形对角线选择题",
      "site": "二一教育 · 特殊平行四边形真题与模拟汇编",
      "url": "https://zy.21cnjy.com/25030261",
      "formatting": "据原选择题整理"
    },
    "topic": "先用对角线等长，再取一半",
    "prompt": "矩形 ABCD 的两条对角线交于 O，且 AC＝4。求 OB。",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": 1,
    "steps": [
      "矩形的对角线等长，所以 BD＝AC＝4。",
      "矩形也是平行四边形，O 平分 BD，因此 OB＝BD/2＝2。"
    ]
  },
  {
    "id": "dongying-2024-complete-square-2024",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2024 山东东营中考 · 配方法选择题",
      "site": "人人文库 · 一元二次方程历年真题及答案",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "据原题选取配方步骤，改成单选"
    },
    "topic": "把二次式改写为完全平方",
    "prompt": "把 x²－2x－2023＝0 化成 (x＋m)²＝n 的形式。m 和 n 分别是多少？",
    "options": [
      "m＝1，n＝2024",
      "m＝－1，n＝2024",
      "m＝－1，n＝2023",
      "m＝－2，n＝2027"
    ],
    "answer": 1,
    "steps": [
      "移项得到 x²－2x＝2023。一次项系数为－2，它的一半的平方是 1。",
      "两边同时加 1，得到 (x－1)²＝2024。因此 m＝－1，n＝2024。"
    ]
  },
  {
    "id": "jingzhou-2023-parameter-completing-square-roots",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2023 湖北荆州中考 · 含参方程题（2）",
      "site": "人人文库 · 一元二次方程历年真题及答案",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "据原解答题第（2）问转单选"
    },
    "topic": "代入参数后用配方法求两根",
    "prompt": "关于 x 的方程 kx²－(2k＋4)x＋k－6＝0。若 k＝1，它的两个实数根是什么？",
    "options": [
      "3 和－3",
      "－3＋√14 和－3－√14",
      "3＋√5 和 3－√5",
      "3＋√14 和 3－√14"
    ],
    "answer": 3,
    "steps": [
      "代入 k＝1 后，方程成为 x²－6x－5＝0，移项得 x²－6x＝5。",
      "两边加 9，得 (x－3)²＝14，因此 x＝3±√14。"
    ]
  },
  {
    "id": "xinjiang-2023-square-completion-leading-one",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2023 新疆中考 · 配方法选择题",
      "site": "人人文库 · 一元二次方程历年真题及答案",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "据原选择题重排选项"
    },
    "topic": "在常数项为正时正确移项",
    "prompt": "用配方法整理方程 x²－6x＋8＝0，哪一步等价？",
    "options": [
      "(x－3)²＝1",
      "(x＋3)²＝1",
      "(x－3)²＝17",
      "(x－6)²＝28"
    ],
    "answer": 0,
    "steps": [
      "把 8 移到等式右侧，得 x²－6x＝－8。",
      "一次项系数的一半为－3，两边加 9，得到 (x－3)²＝1。"
    ]
  },
  {
    "id": "weifang-2024-constrained-discriminant",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2024 山东潍坊中考 · 判别式选择题",
      "site": "人人文库 · 一元二次方程历年真题及答案",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "据原选择题整理"
    },
    "topic": "将含参判别式因式合并",
    "prompt": "已知 m－2n＝3。关于 x 的方程 x²－mx－n²＋mn＋1＝0 的实数根是什么情况？",
    "options": [
      "没有实数根",
      "有两个相等的实数根",
      "有两个不相等的实数根",
      "还需要知道 m、n 各自的值"
    ],
    "answer": 2,
    "steps": [
      "判别式 Δ＝m²－4(－n²＋mn＋1)＝m²－4mn＋4n²－4。",
      "整理为 (m－2n)²－4。代入 m－2n＝3 得 Δ＝5，故有两个不相等的实数根。"
    ]
  },
  {
    "id": "anhui-2025-discriminant-compare-four",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2025 安徽中考 · 实数根判断选择题",
      "site": "人人文库 · 一元二次方程历年真题及答案",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "据原选择题整理"
    },
    "topic": "逐个比较四个方程的判别式",
    "prompt": "以下哪个方程有两个不同的实数根？",
    "options": [
      "x²＋1＝0",
      "x²－2x＋1＝0",
      "x²＋x＋1＝0",
      "x²＋x－1＝0"
    ],
    "answer": 3,
    "steps": [
      "A 的判别式是－4，C 的判别式是－3，均无实数根。B 的判别式为 0，只有一个不同的实数根。",
      "D 的判别式为 1²－4×1×(－1)＝5＞0，所以有两个不同的实数根。"
    ]
  },
  {
    "id": "xining-2024-vieta-square-of-root-sum",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2024 青海西宁中考 · 根与系数填空题",
      "site": "人人文库 · 一元二次方程历年真题及答案",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "据原填空题转单选"
    },
    "topic": "把三项式还原为两根和的平方",
    "prompt": "a、b 是方程 x²＋2x－1＝0 的两个根。求 4a²＋8ab＋4b²。",
    "options": [
      "4",
      "8",
      "12",
      "16"
    ],
    "answer": 3,
    "steps": [
      "由根与系数的关系可知 a＋b＝－2。",
      "把所求式分解为 4(a＋b)²，代入得到 4×(－2)²＝16。"
    ]
  },
  {
    "id": "rizhao-2024-reciprocal-roots-sum",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2024 山东日照中考 · 根的倒数选择题",
      "site": "人人文库 · 一元二次方程历年真题及答案",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "据原选择题重排选项"
    },
    "topic": "把两根倒数之和写为和除以积",
    "prompt": "x₁、x₂ 是方程 kx²＋2kx＋1＝0 的两个不同实数根，k≠0。已知 1/x₁＋1/x₂＝2，求 k。",
    "options": [
      "－1",
      "－1/2",
      "1/2",
      "1"
    ],
    "answer": 0,
    "steps": [
      "由韦达定理，x₁＋x₂＝－2、x₁x₂＝1/k。常数项不为零，所以两根的倒数都有定义。",
      "通分后，1/x₁＋1/x₂＝(x₁＋x₂)/(x₁x₂)＝－2k。令－2k＝2 得 k＝－1。",
      "此时方程等价于 x²＋2x－1＝0，确有两个不同实根。"
    ]
  },
  {
    "id": "dazhou-2025-mascot-target-profit-larger-discount",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2025 四川达州中考 · 文创商品利润题（2）",
      "site": "人人文库 · 一元二次方程历年真题及答案",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "据原解答题第（2）问转单选，明确筛根条件"
    },
    "topic": "列利润方程并按目标筛根",
    "prompt": "某文创吉祥物每件成本 30 元，原价 40 元时每日卖 60 件。每降价 1 元，日销量增加 10 件。若要求日利润为 630 元并尽量多让利，应该每件降几元？",
    "options": [
      "1 元",
      "2 元",
      "3 元",
      "4 元"
    ],
    "answer": 2,
    "steps": [
      "设每件降价 x 元，单件利润为 10－x，日销量为 60＋10x。因此 (10－x)(60＋10x)＝630。",
      "展开化简为 x²－4x＋3＝0，分解为 (x－1)(x－3)＝0，得到 1 元或 3 元。",
      "两种降幅都能达到目标利润。根据尽量多让利的要求，选 3 元。"
    ]
  },
  {
    "id": "yunnan-2024-medicine-cost-decrease-equation",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2024 云南中考 · 药品成本选择题",
      "site": "考试卷网 · 2024 云南中考数学卷及解析",
      "url": "https://kaosj.com/papers/2024/07/2024-zhongkao-math-yunnan-f120a2e6b5-paper/",
      "formatting": "据原选择题重排选项"
    },
    "topic": "连续降幅作用于上一年的成本",
    "prompt": "生产 1 kg 某种药品的成本两年前是 80 元，现在是 60 元。若每年的成本下降率均为 x，应列哪个方程？",
    "options": [
      "80(1－2x)＝60",
      "80(1－x)²＝60",
      "80(1－x²)＝60",
      "60(1＋x)²＝80"
    ],
    "answer": 1,
    "steps": [
      "每年降 x，就把上一年的成本乘以 1－x。第一年降后是 80(1－x)。",
      "第二年再乘 1－x，所以现在的成本对应 80(1－x)²＝60。"
    ]
  },
  {
    "id": "hebei-2025-root-sum-product-quadrant",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2025 河北中考 · 两根之和和积选择题",
      "site": "夜雨聆风 · 2025 各地中考方程真题",
      "url": "https://www.yeyulingfeng.com/wendang/372181.html",
      "formatting": "据原选择题整理"
    },
    "topic": "用根与系数判断点所在象限",
    "prompt": "方程 x(x＋2)－3＝0 的两根之和为 m，两根之积为 n。点 (m，n) 在哪个象限？",
    "options": [
      "第一象限",
      "第二象限",
      "第三象限",
      "第四象限"
    ],
    "answer": 2,
    "steps": [
      "将方程写成 x²＋2x－3＝0，根据根与系数的关系，有 m＝－2，n＝－3。",
      "点的横纵坐标均为负，位于第三象限。"
    ]
  },
  {
    "id": "wuxi-2024-final-crossed-right-triangles",
    "chapter": 3,
    "source": {
      "type": "期末真题",
      "label": "2024 江苏无锡秋季期末 · 交叉三角形题",
      "site": "二一教育 · 2025 中考图形相似押题卷与真题选编",
      "url": "https://zy.21cnjy.com/22994434",
      "formatting": "据原期末选择题把图中方位文字化"
    },
    "topic": "两个相似比相加消去底边",
    "prompt": "Rt△ABC 中，∠ACB＝90°，AC＝3。在 B 处向 AC 同侧作 BD⊥BC，BD＝4。CD 与 AB 交于 M，从 M 向 BC 作垂线，垂足为 N。求 MN。",
    "options": [
      "7/12",
      "3/2",
      "12/7",
      "7/4"
    ],
    "answer": 2,
    "steps": [
      "AC、MN、BD 互相平行。由△BMN∽△BAC 得 BN/BC＝MN/3，由△CMN∽△CDB 得 CN/BC＝MN/4。",
      "两式相加，左边是 (BN＋CN)/BC＝1，因此 MN(1/3＋1/4)＝1，得到 MN＝12/7。"
    ]
  },
  {
    "id": "jiading-2025-parallel-four-lines-difference-mock",
    "chapter": 3,
    "source": {
      "type": "模拟卷",
      "label": "2025 上海嘉定一模 · 四条平行线选择题",
      "site": "二一教育 · 2025 中考图形相似押题卷与真题选编",
      "url": "https://zy.21cnjy.com/22994434",
      "formatting": "据原选择题将原图上的点序文字化"
    },
    "topic": "用统一的比例系数比较各段差值",
    "prompt": "两条直线交于 O。四条互相平行的截线在第一条直线上依次交于 A、B、C、D，O 在 A、B 之间，在第二条直线上交于对应的 A₁、B₁、C₁、D₁。若 OA₁＝3、OB₁＝B₁C₁＝2、C₁D₁＝4，哪个差值最大？",
    "options": [
      "BD－AB",
      "OC－OA",
      "OC－CD",
      "CD－OB"
    ],
    "answer": 3,
    "steps": [
      "由平行截线成比例，设两条直线上的对应线段长度之比为 k，则 OA＝3k、OB＝2k、BC＝2k、CD＝4k。",
      "AB＝5k、BD＝6k、OC＝4k。四个差值分别为 k、k、0、2k，故 CD－OB 最大。"
    ]
  },
  {
    "id": "chongqing-2024-final-similar-triangles-partition",
    "chapter": 3,
    "source": {
      "type": "期末真题",
      "label": "2024 重庆秋季期末 · 平行四边形分块面积题",
      "site": "二一教育 · 2025 中考图形相似押题卷与真题选编",
      "url": "https://zy.21cnjy.com/22994434",
      "formatting": "据原期末填空题转单选，仅保留所需的交点"
    },
    "topic": "把面积比换成相似比并换底",
    "prompt": "平行四边形 ABCD 中，O 在 AC 上。过 O 作 MN∥AB，交 AD、BC 于 M、N。过 O 作 OQ∥AD，交 CD 于 Q。若 CN＝3BN 且 △CON 的面积为 9，求四边形 DMOQ 的面积。",
    "options": [
      "2",
      "3",
      "6",
      "9"
    ],
    "answer": 2,
    "steps": [
      "ABNM 是平行四边形，所以 AM＝BN，进而 DM＝CN＝3AM。由于 AM∥CN 且 OM、ON 共线，△AOM∽△CON，线段比为 1∶3，面积比为 1∶9。",
      "由此 △AOM 的面积为 1。四边形 DMOQ 以 DM 为底的高与 △AOM 以 AM 为底的高相同，且底长为三倍，所以面积为 1×2×3＝6。"
    ]
  },
  {
    "id": "lianping-2024-final-homothety-perimeter-ratio",
    "chapter": 3,
    "source": {
      "type": "期末真题",
      "label": "2024 广东连平秋季期末 · 位似选择题",
      "site": "二一教育 · 2025 中考图形相似押题卷与真题选编",
      "url": "https://zy.21cnjy.com/22994434",
      "formatting": "据原期末选择题整理"
    },
    "topic": "用周长比确定对应点到中心的比",
    "prompt": "△ABC 与 △A′B′C′ 的位似中心为 O，A 与 A′ 对应。△ABC 的周长是 △A′B′C′ 周长的 1/4，且 OA＝2。求 OA′。",
    "options": [
      "4",
      "6",
      "8",
      "10"
    ],
    "answer": 2,
    "steps": [
      "相似三角形的周长比等于对应边长的比。因而由原图到像的长度放大倍数为 4。",
      "对应点到位似中心的距离也按此倍数变化，OA′＝4×2＝8。"
    ]
  },
  {
    "id": "hanting-2024-final-paper-triangle-tower-height",
    "chapter": 3,
    "source": {
      "type": "期末真题",
      "label": "2024 山东寒亭秋季期末 · 观光塔测高题",
      "site": "二一教育 · 2025 中考图形相似押题卷与真题选编",
      "url": "https://zy.21cnjy.com/22994434",
      "formatting": "据原期末填空题转单选，纸板和塔的方位文字化"
    },
    "topic": "用手中的小直角三角形测远处高度",
    "prompt": "用直角三角纸板测塔高。△ACB 在 C 处为直角，AC＝24 cm、BC＝18 cm。斜边 AB 水平，观察点 A 离地 1.5 m，射线 AC 指向塔顶 E，塔到 A 的水平距离为 178 m。塔高多少？",
    "options": [
      "133.5 m",
      "135 m",
      "136.5 m",
      "178 m"
    ],
    "answer": 1,
    "steps": [
      "设过 A 的水平线与塔交于 H。由于∠ACB＝∠AHE＝90°，且 A 处的角相同，△CAB∽△HAE。",
      "对应边给出 EH/AH＝BC/AC＝18/24。因此 EH＝178×3/4＝133.5 m。",
      "塔高还要加上 H 离地的 1.5 m，合计 135 m。"
    ]
  },
  {
    "id": "yangpu-2025-altitude-geometric-mean-mock",
    "chapter": 3,
    "source": {
      "type": "模拟卷",
      "label": "2025 上海杨浦一模 · 两组相似证明题（1）",
      "site": "二一教育 · 2025 中考图形相似押题卷与真题选编",
      "url": "https://zy.21cnjy.com/22994434",
      "formatting": "据原证明题第（1）问转单选"
    },
    "topic": "借助两个直角三角形传递角度",
    "prompt": "Rt△ABC 中，∠A＝90°。D 在 AB 内部，延长 CD 越过 D 至 E，使 BE⊥CE。已知 AD·BC＝BE·CD。下列哪项必成立？",
    "options": [
      "BE²＝ED·EC",
      "BE²＝AD·CD",
      "ED²＝BE·EC",
      "CD²＝BC·ED"
    ],
    "answer": 0,
    "steps": [
      "由 AD/CD＝BE/BC，以及两组三角形的直角，得 △ADC∽△EBC，因此 ∠ADC＝∠EBC。",
      "C、D、E 共线且 A、D、B 共线，因此 ∠EDB＝∠ADC。由直角和这组锐角，得 △EBD∽△ECB。",
      "相似给出 BE/EC＝ED/BE，所以 BE²＝ED·EC。"
    ]
  },
  {
    "id": "dazhou-2023-two-golden-section-supports",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2023 四川达州中考 · 乐器弦的黄金分割题",
      "site": "夜雨聆风 · 图形相似真题与原卷解析",
      "url": "https://www.yeyulingfeng.com/wendang/133884.html",
      "formatting": "据原填空题转单选"
    },
    "topic": "用黄金长段减去短段",
    "prompt": "弦 AB 长 80 cm。C 是靠近 B 的黄金分割点，满足 AC²＝AB·BC。D 是靠近 A 的黄金分割点，也是按黄金比确定的。求 C、D 的间距。",
    "options": [
      "40(3－√5) cm",
      "40(√5－1) cm",
      "80(3－√5) cm",
      "80(√5－2) cm"
    ],
    "answer": 3,
    "steps": [
      "长段 AC/AB＝(√5－1)/2，故 AC＝40(√5－1) cm。",
      "两个黄金分割点关于 AB 中点对称，所以 AD＝AB－AC。两点间距 AC－AD＝2AC－80＝80(√5－2) cm。"
    ]
  },
  {
    "id": "bazhong-2024-twelve-similar-right-triangles",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2024 四川巴中中考 · 第11题",
      "site": "教习网 · 2024 中考图形相似原题及解析",
      "url": "https://jx.panqjy.cn/doc-16915060.html",
      "formatting": "据原图把六级相似三角形的次序文字化"
    },
    "topic": "用连续的对应边比计算螺旋长度",
    "prompt": "原题图案中，12 个相似直角三角形绕 O 拼满一周，每个三角形在 O 处的角相等。前六个依次是 △OAB、△OBC、△OCD、△ODE、△OEF、△OFG，这六个三角形的直角顶点依次为 A、B、C、D、E、F。若 OA＝1，求 OG。",
    "options": [
      "27/64",
      "16/9",
      "64/27",
      "8√3/9"
    ],
    "answer": 2,
    "steps": [
      "每个三角形在 O 处的锐角为 360°÷12＝30°。△OAB 中，OA 是这个角的邻直角边，OB 是斜边，OA/OB＝cos30°＝√3/2。",
      "从 OA 到 OG 连续经过六次相同的长度倍率 2/√3。因此 OG＝(2/√3)⁶＝64/27。"
    ]
  },
  {
    "id": "shanxi-2024-calligraphy-golden-division",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2024 山西中考 · 汉字习字格黄金分割题",
      "site": "夜雨聆风 · 图形相似真题与原卷解析",
      "url": "https://www.yeyulingfeng.com/wendang/133884.html",
      "formatting": "据原填空题转单选"
    },
    "topic": "先由正方形确定全长再取黄金段",
    "prompt": "正方形习字格 MNPQ 的边 NP 长 2 cm。A 在 MN 上，B 在 PQ 上，AB∥NP。汉字「晋」的一点落在 AB 的黄金分割点 C 上，且 BC/AB＝(√5－1)/2。求 BC。",
    "options": [
      "(√5－1) cm",
      "(3－√5) cm",
      "(√5＋1) cm",
      "((√5－1)/2) cm"
    ],
    "answer": 0,
    "steps": [
      "AB∥NP，边 AN 和 BP 也互相平行，所以 ABPN 为矩形，AB＝NP＝2 cm。",
      "乘上所给比例，BC＝2×(√5－1)/2＝√5－1 cm。"
    ]
  },
  {
    "id": "weihai-2024-parallelogram-proportional-parallel",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2024 山东威海中考 · 平行四边形组合选择题摘选",
      "site": "教习网 · 2024 中考图形相似原题及解析",
      "url": "https://jx.panqjy.cn/doc-16915060.html",
      "formatting": "摘取原组合选择题的结论 A，改成独立单选"
    },
    "topic": "由夹角及两组对应边判定相似",
    "prompt": "平行四边形 ABCD 中，E、F 分别在 BC、CD 的内部。若 CE/CF＝AD/AB，以下哪条结论一定成立？",
    "options": [
      "EF∥AC",
      "EF∥BD",
      "AE＝AF",
      "EF⊥BD"
    ],
    "answer": 1,
    "steps": [
      "AD＝BC、AB＝CD，所以 CE/CF＝BC/CD，且 ∠ECF＝∠BCD。",
      "两组对应边成比例且夹角相等，得△CEF∽△CBD。因∠CEF＝∠CBD，所以 EF∥BD。"
    ]
  },
  {
    "id": "shijiazhuang-2024-hand-shadow-half-height-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2024 河北石家庄三模 · 投影汇编第1题",
      "site": "夜雨聆风 · 投影与视图历年真题及地区模拟",
      "url": "https://www.yeyulingfeng.com/wendang/134110.html",
      "formatting": "据原选择题将光路图文字化"
    },
    "topic": "墙与光源不动时改变物距",
    "prompt": "点光源、做手影的手和墙面依次排列。手离墙 4 m，光源离手 2 m。光源和墙都固定，手沿原方向移动。若墙上的影高缩成原来的一半，光源到手的距离应怎样变化？",
    "options": [
      "增加 0.5 m",
      "增加 1 m",
      "增加 2 m",
      "减少 1 m"
    ],
    "answer": 2,
    "steps": [
      "光源到墙的距离始终是 6 m。相似三角形给出影高与手势高度之比为 6 除以光源到手的距离。",
      "这个比值原来是 3，要减半就把分母由 2 m 加倍到 4 m，因此距离增加 2 m。"
    ]
  },
  {
    "id": "zigong-2024-statue-two-observations",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2024 四川自贡中考 · 第25题（3）",
      "site": "考试卷网 · 2024 四川自贡中考数学卷及解析",
      "url": "https://kaosj.com/papers/2024/07/2024-zhongkao-math-sichuan-ba17969b94-paper/",
      "formatting": "据原解答题把观测图转为文字单选"
    },
    "topic": "两次观测共用同一个目标高度",
    "prompt": "测量江姐故里广场雕塑。雕塑底与两次观测点等高。第一次视线在离观测点 1.5 m 的竖标上截得 1.8 m 高。观测点沿同一直线远离雕塑 24 m，第二次视线在离新观测点 2 m 的竖标上截得 1.2 m 高。雕塑高约多少米？结果精确到 1 m。",
    "options": [
      "24 m",
      "27 m",
      "29 m",
      "36 m"
    ],
    "answer": 2,
    "steps": [
      "设第一次观测点与雕塑底的水平距离为 d，雕塑高为 H。由两组直角三角形相似，H/d＝1.8/1.5，H/(d＋24)＝1.2/2。",
      "于是 1.2d＝0.6(d＋24)，得 d＝24，H＝28.8 m。精确到 1 m 是 29 m。"
    ]
  },
  {
    "id": "yunnan-2021-cylinder-volume-two-views",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2021 云南中考 · 体积填空题",
      "site": "夜雨聆风 · 投影与视图历年真题及地区模拟",
      "url": "https://www.yeyulingfeng.com/wendang/134110.html",
      "formatting": "据原填空题转单选"
    },
    "topic": "从俯视图和主视图提取圆柱尺寸",
    "prompt": "一个几何体的主视图和左视图都是边长为 2 和 3 的矩形，俯视图是直径为 2 的圆。这个几何体的体积是多少？",
    "options": [
      "3π",
      "4π",
      "6π",
      "12π"
    ],
    "answer": 0,
    "steps": [
      "俯视图是圆，主视图和左视图是矩形，按三视图还原为竖直圆柱。主视图的宽等于底面直径 2，高就是 3。",
      "底面半径为 1，体积为 π×1²×3＝3π。"
    ]
  },
  {
    "id": "xian-2023-flag-on-platform-shadow-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2023 陕西西安模拟 · 升旗台影长题",
      "site": "夜雨聆风 · 投影与视图历年真题及地区模拟",
      "url": "https://www.yeyulingfeng.com/wendang/134110.html",
      "formatting": "据原解答题转单选，斜坡位置关系文字化"
    },
    "topic": "把斜坡投影还原成水平与竖直距离",
    "prompt": "旗杆立在平台上。沿影子方向，旗杆脚到平台边缘的水平距离为 2 m，再沿 30° 的下坡走 2 m 到地面。影子末端距坡脚又有 7 m。同一时刻，水平地面上 1.8 m 的立杆影长为 1.2 m。旗杆有多高？",
    "options": [
      "(12.5＋1.5√3) m",
      "(13.5＋1.5√3) m",
      "(14.5＋1.5√3) m",
      "(9＋√3) m"
    ],
    "answer": 0,
    "steps": [
      "斜坡的水平投影为 2cos30°＝√3 m，竖直降幅为 2sin30°＝1 m。旗杆与影尖的水平距离是 9＋√3 m。",
      "阳光方向一定，竖直高度差与水平长度的比为 1.8/1.2＝1.5。旗杆顶到地面的总高度是 1.5(9＋√3) m。",
      "从总高度减去平台比地面高的 1 m，得旗杆高 (12.5＋1.5√3) m。"
    ]
  },
  {
    "id": "qingdao-2025-twisted-rubik-cross-section-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2025 山东青岛一模 · 三阶魔方面积题",
      "site": "夜雨聆风 · 投影与视图历年真题及地区模拟",
      "url": "https://www.yeyulingfeng.com/wendang/134110.html",
      "formatting": "据原填空题转单选，明确旋转轴与忽略缝隙"
    },
    "topic": "计算正方形错开后新露出的表面",
    "prompt": "一个三阶魔方由 27 个棱长为 1 cm 的小正方体组成。绕竖直中心轴将中间一层旋转 45°，其余两层保持原位。忽略小方块的缝隙，外露表面积增加多少？",
    "options": [
      "(54－36√2) cm²",
      "(108－72√2) cm²",
      "9 cm²",
      "18 cm²"
    ],
    "answer": 1,
    "steps": [
      "相邻层的接触面是两个边长为 3 cm 的正方形，一个转过了 45°。未转正方形露出的四角都是等腰直角三角形，每个直角边长 3－3/√2：中心坐标系中，旋转后边界为 x＋y＝3/√2。",
      "一面四角总面积是 2(3－3/√2)²。每个接合处的两面露出面积相等，上下两个接合处合计形成四份。",
      "所以增加 8(3－3/√2)²＝108－72√2 cm²。"
    ]
  },
  {
    "id": "projection-2026-cone-lateral-from-views-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2026 中考投影与视图考前模拟 · 第4题",
      "site": "二一教育 · 2026 中考投影与视图考前预测卷",
      "url": "https://zy.21cnjy.com/25875803",
      "formatting": "据原选择题将三视图和尺寸文字化"
    },
    "topic": "用视图给出的直径和母线求侧面积",
    "prompt": "某几何体的主视图、左视图都是相同的等腰三角形，底边长 10 cm、腰长 13 cm，俯视图是一个带中心点的圆。几何体的侧面积是多少？",
    "options": [
      "60π cm²",
      "65π cm²",
      "90π cm²",
      "130π cm²"
    ],
    "answer": 1,
    "steps": [
      "由视图还原为直立圆锥。三角形底边是圆锥底面直径，故半径 r＝5 cm，腰长对应圆锥母线 l＝13 cm。",
      "展开圆锥侧面，扇形面积是底面周长乘母线的一半，即 πrl＝65π cm²。"
    ]
  },
  {
    "id": "heilongjiang-2025-five-footprint-two-tall-columns",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2025 黑龙江中考 · 小立方体选择题",
      "site": "夜雨聆风 · 中考投影与三视图真题及解析",
      "url": "https://www.yeyulingfeng.com/wendang/50084.html",
      "formatting": "据原选择题读取视图信息后文字化"
    },
    "topic": "俯视图定底层，主视图定加高列",
    "prompt": "用相同的小正方体堆成一个几何体，同一格中的方块上下叠放，中间没有空层。它的俯视图占 5 格，主视图只有两列高 2 格，其余列高 1 格。至少用了多少个小正方体？",
    "options": [
      "5 个",
      "6 个",
      "7 个",
      "8 个"
    ],
    "answer": 2,
    "steps": [
      "俯视图上的每个占用格都要有一个底层方块，底层共需 5 个。",
      "从正面看有两列达到两层，每一列只需任选一个已有底层方块叠一块。至少再用 2 个，总数为 7。"
    ]
  },
  {
    "id": "guangzhou-2023-cylinder-and-cone-same-footprint",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2023 广东广州中考 · 组合体三视图选择题",
      "site": "夜雨聆风 · 中考投影与三视图真题及解析",
      "url": "https://www.yeyulingfeng.com/wendang/50084.html",
      "formatting": "据原图形选项改成文字单选"
    },
    "topic": "结合侧向形状与共同底面判断组合体",
    "prompt": "某组合体的主视图和左视图都由下方矩形与上方三角形拼成，三角形底边和矩形上边完全重合。俯视图只有一个圆形轮廓，圆心位置有一点。它可能由什么拼成？",
    "options": [
      "上方圆柱、下方圆锥，接合处等宽",
      "上方圆锥、下方圆柱，圆锥底面比圆柱底面小",
      "上方四棱锥、下方圆柱",
      "上方圆锥、下方圆柱，两者底面重合"
    ],
    "answer": 3,
    "steps": [
      "两侧视图下方的矩形和俯视轮廓的圆支持下部是圆柱。上方三角形和俯视图的中心点分别对应圆锥的侧面轮廓和顶点。",
      "三角形底边与矩形上边等宽，俯视图也没有第二个圆形边界，所以圆锥底面与圆柱上底面重合。"
    ]
  },
  {
    "id": "ziyang-2024-three-rectangular-views",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2024 四川资阳中考 · 三视图辨认题",
      "site": "夜雨聆风 · 中考投影与三视图真题及解析",
      "url": "https://www.yeyulingfeng.com/wendang/50084.html",
      "formatting": "据原图形选择题整理为文字选项"
    },
    "topic": "用三个观察方向的轮廓排除形状",
    "prompt": "某几何体的主视图、左视图、俯视图均为矩形，图中没有曲线或内部棱线。从长方体、棱锥、圆锥、球中选出与原题视图符合的一项。",
    "options": [
      "长方体",
      "棱锥",
      "圆锥",
      "球"
    ],
    "answer": 0,
    "steps": [
      "长方体按各面摆正时，三个方向分别看到前面、侧面和上面，边界都是矩形。",
      "圆锥和球都有圆形投影视图，棱锥至少有一个侧向视图显出尖顶。因此原选项中只有长方体符合。"
    ]
  },
  {
    "id": "suining-2024-adjustable-desk-lamp-projection",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2024 四川遂宁中考 · 第19题",
      "site": "考试卷网 · 2024 四川遂宁中考数学卷",
      "url": "https://kaosj.com/papers/2024/07/2024-zhongkao-math-sichuan-945b0aa818-paper/",
      "formatting": "据原解答题把投射方向和位置关系文字化"
    },
    "topic": "先由斜射宽求灯带长度，再求竖直投影",
    "prompt": "台灯的竖直灯柱高 40 cm。灯带从灯柱顶端伸出，与桌面成 9° 时，垂直于灯带的光线在桌面上照出 35 cm 的宽度。灯带绕灯柱顶端上抬至与桌面成 30°，最高点离桌面约多少？取 cos9°≈0.99，保留一位小数。",
    "options": [
      "49.0 cm",
      "55.0 cm",
      "57.3 cm",
      "75.0 cm"
    ],
    "answer": 2,
    "steps": [
      "第一次的两条边界光线平行。把桌面上长 35 cm 的照射底边平移至灯柱顶端，并投影到灯带方向，灯带长为 35cos9°≈34.65 cm。",
      "抬到 30° 时，灯带顶端相对灯柱顶端的竖直升高量为 34.65sin30°＝17.325 cm。",
      "加上灯柱本身的 40 cm，得到 57.325 cm，保留一位小数为 57.3 cm。"
    ]
  },
  {
    "id": "zigong-2024-parabola-two-zeros-vertex",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2024 四川自贡中考 · 第26题（1）",
      "site": "考试卷网 · 2024 四川自贡中考数学卷及解析",
      "url": "https://kaosj.com/papers/2024/07/2024-zhongkao-math-sichuan-ba17969b94-paper/",
      "formatting": "据原解答题第（1）问选取顶点小问"
    },
    "topic": "先用交点式，再化为顶点式",
    "prompt": "抛物线 y＝ax²－(3/2)x＋c 与 x 轴交于 A＝(－1，0)、B＝(4，0)。它的顶点坐标是什么？",
    "options": [
      "(3/2，－25/8)",
      "(3/2，－25/4)",
      "(－3/2，－25/8)",
      "(2，－3)"
    ],
    "answer": 0,
    "steps": [
      "由两个零点，写成 y＝a(x＋1)(x－4)。一次项系数为－3a＝－3/2，得 a＝1/2。",
      "两零点的中点横坐标为 (－1＋4)/2＝3/2。代入交点式得 y＝(1/2)×(5/2)×(－5/2)＝－25/8。"
    ]
  },
  {
    "id": "shenzhen-2024-parabola-width-depth-opening",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2024 广东深圳中考 · 第19题（2）",
      "site": "考试卷网 · 2024 广东深圳中考数学卷",
      "url": "https://kaosj.com/papers/2024/07/2024-zhongkao-math-guangdong-shenzhen-8d2b1fd738-paper/",
      "formatting": "据原探究题将测量图转成文字单选"
    },
    "topic": "用水平跨度与竖直跨度求二次项系数",
    "prompt": "开口朝上的抛物线 y＝a(x－h)²＋k 与一条水平线交于 A、B。水平跨度 AB＝m，水平线比顶点高 n，m、n 均为正。求 a。",
    "options": [
      "n/m²",
      "2n/m²",
      "4n/m²",
      "m²/(4n)"
    ],
    "answer": 2,
    "steps": [
      "A、B 关于 x＝h 对称，所以每个交点与对称轴的水平距离为 m/2。",
      "以 B 为例，代入 x＝h＋m/2、y＝k＋n，得 a(m/2)²＝n。因此 a＝4n/m²。"
    ]
  },
  {
    "id": "deyang-2024-parabola-range-open-left",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2024 四川德阳中考 · 二次函数题（2）",
      "site": "考试卷网 · 2024 四川德阳中考数学卷",
      "url": "https://kaosj.com/papers/2024/07/2024-zhongkao-math-sichuan-deyang-2ee954e6f7-paper/",
      "formatting": "据原解答题第（2）问加入前一问所得常数项"
    },
    "topic": "判断开区间端点是否改变最值",
    "prompt": "二次函数 y＝x²－x－2 的自变量满足 0＜x≤2。求函数值的范围。",
    "options": [
      "－2＜y≤0",
      "－9/4≤y≤0",
      "－9/4＜y≤0",
      "－9/4≤y＜0"
    ],
    "answer": 1,
    "steps": [
      "配方得 y＝(x－1/2)²－9/4。x＝1/2 在所给区间内，最小值为－9/4。",
      "在 0＜x≤2 中，x＝2 到对称轴 x＝1/2 的距离最大，且该端点可以取到。代入得最大值为 0。"
    ]
  },
  {
    "id": "taian-2024-parabola-translation-old-point",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2024 山东泰安中考 · 第25题（2）",
      "site": "考试卷网 · 2024 山东泰安中考数学卷",
      "url": "https://kaosj.com/papers/2024/07/2024-zhongkao-math-shandong-taian-10781a5e14-paper/",
      "formatting": "据原解答题第（2）问转单选"
    },
    "topic": "先定待求系数，再验证平移后点的位置",
    "prompt": "抛物线 y＝ax²＋(4/3)x－4 经过 D＝(1，－1)。将它向右平移 1 个单位，再向上平移 3 个单位。下列哪项同时给出了新抛物线及正确判断？",
    "options": [
      "y＝(5/3)(x－1)²＋(4/3)(x－1)－1，D 在其上",
      "y＝(5/3)(x－1)²＋(4/3)(x－1)－1，D 不在其上",
      "y＝(5/3)(x＋1)²＋(4/3)(x＋1)－1，D 在其上",
      "y＝(5/3)(x－1)²＋(4/3)(x－1)－7，D 不在其上"
    ],
    "answer": 0,
    "steps": [
      "代入 D 得－1＝a＋4/3－4，所以 a＝5/3。",
      "右移 1 个单位，把 x 换成 x－1；上移 3 个单位，把整个函数值加 3。新式的常数部分为－1。",
      "在新式中令 x＝1，带 x－1 的两项都为零，得到 y＝－1，因此 D 也在新图像上。"
    ]
  },
  {
    "id": "weihai-2024-extreme-spread-two-axis-positions",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2024 山东威海中考 · 第24题（3）",
      "site": "考试卷网 · 2024 山东威海中考数学卷",
      "url": "https://kaosj.com/papers/2024/07/2024-zhongkao-math-shandong-weihai-32d0f93bc6-paper/",
      "formatting": "据原解答题第（3）问转单选"
    },
    "topic": "从区间极差反求对称轴的位置",
    "prompt": "函数 y＝x²＋bx＋c（b＜0）在 0≤x≤1 上的最大值与最小值之差为 9/16。b 的全部可能值是什么？",
    "options": [
      "－3/2",
      "－1/2",
      "－3/2 或－1/2",
      "－7/2 或－1/2"
    ],
    "answer": 2,
    "steps": [
      "令对称轴为 x＝t＝－b/2，t＞0。若 t≥1，函数在该区间递减，极差为 2t－1≥1，不合题意。",
      "若 0＜t＜1，顶点给出最小值，最远的端点给出最大值。配方后，两值之差为 max(t²，(1－t)²)。",
      "由最远距离＝3/4，得 t＝3/4 或 1/4。还原得 b＝－3/2 或－1/2。"
    ]
  },
  {
    "id": "ganzi-2024-companion-parabola-vertex-locus",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2024 四川甘孜州中考 · 伴随抛物线题（2）①",
      "site": "考试卷网 · 2024 四川甘孜州中考数学卷",
      "url": "https://kaosj.com/papers/2024/07/2024-zhongkao-math-sichuan-6cd987c3d4-paper/",
      "formatting": "据原解答题第（2）问①转单选"
    },
    "topic": "配方求动顶点的轨迹",
    "prompt": "若抛物线 P 的顶点在抛物线 Q 上，称 P 是 Q 的伴随抛物线。对任意实数 k，y＝x²－2kx＋4k＋5 的图像总是 y＝－x²＋dx＋e 的伴随抛物线。求 d、e。",
    "options": [
      "d＝－4，e＝5",
      "d＝4，e＝－5",
      "d＝5，e＝4",
      "d＝4，e＝5"
    ],
    "answer": 3,
    "steps": [
      "把第一个式子配成 y＝(x－k)²－k²＋4k＋5，其顶点为 (k，－k²＋4k＋5)。",
      "将该顶点代入第二个式子，消去－k²，得 4k＋5＝dk＋e。由于对任意 k 成立，比较一次项与常数项得 d＝4、e＝5。"
    ]
  },
  {
    "id": "bazhong-2024-parabola-vertical-intercept-ratio",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2024 四川巴中中考 · 抛物线综合题（2）",
      "site": "考试卷网 · 2024 四川巴中中考数学卷",
      "url": "https://kaosj.com/papers/2024/07/2024-zhongkao-math-sichuan-21aaa5dbe7-paper/",
      "formatting": "据原解答题第（2）问将坐标图文字化"
    },
    "topic": "用同横坐标的两个纵坐标作差",
    "prompt": "抛物线 y＝ax²＋bx＋3 经过 A＝(－1，0)、B＝(3，0)，与 y 轴交于 C。动点 P 在抛物线上且在直线 BC 上方。过 P 作竖线，交 x 轴于 D、交 BC 于 E。若 PE＝2ED，求 P 的坐标。",
    "options": [
      "(1，4)",
      "(2，3)",
      "(2，1)",
      "(3，0)"
    ],
    "answer": 1,
    "steps": [
      "由零点和常数项，抛物线为 y＝－(x＋1)(x－3)＝－x²＋2x＋3。直线 BC 为 y＝3－x。",
      "设 P 的横坐标为 u。P 在 BC 上方说明 u(3－u)＞0，即 0＜u＜3。此时 PE＝u(3－u)，ED＝3－u。",
      "由 u(3－u)＝2(3－u) 且 3－u＞0，得 u＝2。代回抛物线得 P＝(2，3)。"
    ]
  },
  {
    "id": "suining-2024-adjacent-abscissas-triangle-area",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2024 四川遂宁中考 · 第25题（3）",
      "site": "考试卷网 · 2024 四川遂宁中考数学卷",
      "url": "https://kaosj.com/papers/2024/07/2024-zhongkao-math-sichuan-945b0aa818-paper/",
      "formatting": "据原解答题第（3）问加入前一问的函数式"
    },
    "topic": "把坐标三角形的面积化成二次函数",
    "prompt": "抛物线 y＝x²－2x－3 上有点 P、Q，横坐标分别为 m 和 m＋1。O 为原点，求 △OPQ 面积的最小值。",
    "options": [
      "3/4",
      "11/8",
      "3/2",
      "11/4"
    ],
    "answer": 1,
    "steps": [
      "P、Q 的纵坐标分别为 m²－2m－3 和 m²－4。根据坐标面积公式，2S＝|m(m²－4)－(m＋1)(m²－2m－3)|。",
      "展开绝对值内得到 m²＋m＋3＝(m＋1/2)²＋11/4，恒为正。",
      "取 m＝－1/2 时最小，面积是 (11/4)÷2＝11/8。"
    ]
  },
  {
    "id": "linyi-2023-flower-shop-fit-and-optimize",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2023 山东临沂中考 · 盆栽定价题（3）②",
      "site": "人人文库 · 一元二次方程历年真题及答案",
      "url": "https://www.renrendoc.com/paper/502053960.html",
      "formatting": "据原解答题第（3）问②转单选"
    },
    "topic": "从实测销量建立一次关系与利润函数",
    "prompt": "盆栽进价每盆 15 元。调查发现，售价依次为 18、20、22、26、30 元时，日销量分别为 54、50、46、38、30 盆。按原题的线性销量关系，怎样定价能使日利润最大？",
    "options": [
      "25 元，最大日利润 400 元",
      "28 元，最大日利润 442 元",
      "30 元，最大日利润 450 元",
      "35 元，最大日利润 400 元"
    ],
    "answer": 2,
    "steps": [
      "从数据看，售价每增加 1 元，日销量减少 2 盆。设售价为 x 元，则日销量 y＝90－2x。",
      "日利润 W＝(x－15)(90－2x)＝－2(x－30)²＋450。",
      "平方项系数为负，故定价 30 元时日利润最大，为 450 元。"
    ]
  },
  {
    "id": "suining-2024-hotel-room-revenue-maximum",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2024 四川遂宁中考 · 第20题（2）",
      "site": "考试卷网 · 2024 四川遂宁中考数学卷",
      "url": "https://kaosj.com/papers/2024/07/2024-zhongkao-math-sichuan-945b0aa818-paper/",
      "formatting": "据原解答题第（2）问加入原价并转单选"
    },
    "topic": "用入住数和房价的乘积求最大营业额",
    "prompt": "某酒店有 24 间 A 类客房。每间 200 元时可住满。每涨价 10 元，就少入住 1 间。按 10 元为一档涨价，每间定价多少能使 A 类客房日营业额最大？",
    "options": [
      "200 元",
      "210 元",
      "220 元",
      "240 元"
    ],
    "answer": 2,
    "steps": [
      "设提价 x 档，房价为 200＋10x，入住 24－x 间。日营业额为 (200＋10x)(24－x)。",
      "配方得到－10(x－2)²＋4840。x＝2 是允许取到的整数档位，所以最优定价是 220 元，营业额为 4840 元。"
    ]
  },
  {
    "id": "shanghai-2025-card-overlap",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2025 上海中考 · 卡牌填空题",
      "site": "夜雨聆风 · 2023–2025 全国中考概率真题及解析",
      "url": "https://www.yeyulingfeng.com/wendang/359493.html",
      "formatting": "据原填空题转单选"
    },
    "topic": "用两个集合的交集数有利结果",
    "prompt": "小明的四张牌编号是 1、2、3、4，小杰的四张牌编号是 2、4、6、8。小明等可能地抽取小杰的一张牌。抽到自己已有的编号的概率是多少？",
    "options": [
      "1/8",
      "1/4",
      "1/2",
      "3/4"
    ],
    "answer": 2,
    "steps": [
      "被抽的四张牌都来自小杰，因此分母是 4。",
      "小明已有的编号中，出现在小杰手里的只有 2 和 4，所以概率是 2/4＝1/2。"
    ]
  },
  {
    "id": "panzhihua-2024-seventh-name-slip",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2024 四川攀枝花中考 · 抽签选择题",
      "site": "夜雨聆风 · 2023–2025 全国中考概率真题及解析",
      "url": "https://www.yeyulingfeng.com/wendang/359493.html",
      "formatting": "据原选择题整理题干与选项"
    },
    "topic": "根据已知的抽取结果更新样本空间",
    "prompt": "班上有 15 名女生和 27 名男生，每人的姓名各对应一张纸条。已随机抽出 2 名女生和 4 名男生的纸条，抽出的都留在桌上。此时从盒中抽第 7 张，抽到男生的概率是多少？",
    "options": [
      "23/36",
      "9/14",
      "27/36",
      "4/7"
    ],
    "answer": 0,
    "steps": [
      "已抽走 6 张，盒里剩下 15＋27－6＝36 张。",
      "男生的纸条还剩 27－4＝23 张，第 7 次以剩余的 36 张为样本空间，所以概率为 23/36。"
    ]
  },
  {
    "id": "shanxi-2025-grid-two-moves-return",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2025 山西中考 · 第14题",
      "site": "夜雨聆风 · 2023–2025 全国中考概率真题及解析",
      "url": "https://www.yeyulingfeng.com/wendang/359493.html",
      "formatting": "原图的移动规则文字化，填空题转单选"
    },
    "topic": "列举向左向右走两步的结果",
    "prompt": "程序中的图标从格子 A 出发。按一次按钮，图标就等可能地向左或向右移动一格。从 A 出发走两步时，每一步都有左右两种选择。连按两次后，图标回到 A 的概率是多少？",
    "options": [
      "1/4",
      "1/3",
      "3/4",
      "1/2"
    ],
    "answer": 3,
    "steps": [
      "两步的方向组合有左左、左右、右左、右右，共四种等可能结果。",
      "左右各一次时两次位移抵消。左右、右左符合，概率为 2/4＝1/2。"
    ]
  },
  {
    "id": "qingdao-2024-card-sum-replay-fairness",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2024 山东青岛中考 · 志愿者抽牌题（2）",
      "site": "夜雨聆风 · 2023–2025 全国中考概率真题及解析",
      "url": "https://www.yeyulingfeng.com/wendang/359493.html",
      "formatting": "据原解答题第（2）问转单选"
    },
    "topic": "比较同一轮内的胜负结果",
    "prompt": "小明和小红轮流从编号 1、2、3 的牌中随机抽一张，第一次抽后放回洗匀。两数和大于 4 判小明胜，小于 4 判小红胜，等于 4 就重来。这项规则是否公平？",
    "options": [
      "不公平，小明获胜的机会更大",
      "公平，双方获胜的机会相等",
      "不公平，小红获胜的机会更大",
      "有重抽环节，无法比较胜率"
    ],
    "answer": 1,
    "steps": [
      "一轮有 9 种等可能的有序结果。和大于 4 的是 (2，3)、(3，2)、(3，3)，和小于 4 的是 (1，1)、(1，2)、(2，1)。",
      "两人的当轮获胜机会一样。和为 4 时一律重新开始，因此重抽也不会偏向任何一方。"
    ]
  },
  {
    "id": "enshi-2023-ginkgo-survival-frequency",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2023 湖北恩施中考 · 银杏移植选择题",
      "site": "夜雨聆风 · 2023–2025 全国中考概率真题及解析",
      "url": "https://www.yeyulingfeng.com/wendang/359493.html",
      "formatting": "据原选择题保留统计数据，重排选项"
    },
    "topic": "用大样本的稳定频率作估计",
    "prompt": "某地记录银杏树苗的移植结果。移植 100、300、600、1000、7000、15000 棵时，分别成活 84、279、505、847、6337、13581 棵。估计同等条件下的成活概率，精确到 0.1。",
    "options": [
      "0.7",
      "0.8",
      "0.9",
      "1.0"
    ],
    "answer": 2,
    "steps": [
      "两组大样本的成活频率为 6337/7000≈0.905 和 13581/15000≈0.905，比小样本的比率更稳定。",
      "用约 0.905 作为概率的估计值，再按题意保留一位小数，得到 0.9。"
    ]
  },
  {
    "id": "yangzhou-2023-mung-bean-large-samples",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2023 江苏扬州中考 · 绿豆发芽填空题",
      "site": "夜雨聆风 · 2023–2025 全国中考概率真题及解析",
      "url": "https://www.yeyulingfeng.com/wendang/359493.html",
      "formatting": "节录原题表格，填空题转单选"
    },
    "topic": "比较小样本和大样本的发芽频率",
    "prompt": "同一条件下做绿豆发芽试验。试验粒数为 10、100、1000、2000、3000 时，发芽粒数分别为 9、92、928、1866、2794。估计发芽概率，精确到 0.01。",
    "options": [
      "0.93",
      "0.90",
      "0.92",
      "0.95"
    ],
    "answer": 0,
    "steps": [
      "1000、2000、3000 粒对应的频率约为 0.928、0.933、0.931。",
      "大样本的频率集中在 0.93 左右，因此估计发芽概率为 0.93。"
    ]
  },
  {
    "id": "yaan-2024-rational-number-draw",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2024 四川雅安中考 · 有理数概率填空题",
      "site": "夜雨聆风 · 2023–2025 全国中考概率真题及解析",
      "url": "https://www.yeyulingfeng.com/wendang/359493.html",
      "formatting": "据原填空题转单选"
    },
    "topic": "判断数的类别后统计概率",
    "prompt": "六张卡片各写一个数：－2、8/7、π、0、√2、3.14。随机抽取一张，抽到有理数的概率是多少？",
    "options": [
      "1/3",
      "1/2",
      "5/6",
      "2/3"
    ],
    "answer": 3,
    "steps": [
      "－2 和 0 是整数，8/7 是分数，3.14 是有限小数，四个数都是有理数。π 和 √2 是无理数。",
      "六张卡片等可能，符合要求的有四张，所以概率是 4/6＝2/3。"
    ]
  },
  {
    "id": "anhui-2023-steady-three-digit-number",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2023 安徽中考 · 第7题",
      "site": "夜雨聆风 · 2023–2025 全国中考概率真题及解析",
      "url": "https://www.yeyulingfeng.com/wendang/359493.html",
      "formatting": "据原选择题整理"
    },
    "topic": "按排列枚举并检查相邻数字",
    "prompt": "若一个三位数中每对相邻数字的差的绝对值都不超过 1，就称它为「平稳数」。用 1、2、3 等可能地组成一个无重复数字的三位数，它是「平稳数」的概率是多少？",
    "options": [
      "1/6",
      "1/3",
      "1/2",
      "2/3"
    ],
    "answer": 1,
    "steps": [
      "列出六个数：123、132、213、231、312、321。若 1 和 3 相邻，这对数字相差 2，就不符合要求。",
      "因此 2 必须在中间，只有 123、321 符合，概率为 2/6＝1/3。"
    ]
  },
  {
    "id": "hubei-2024-certain-triangle-interior-angles",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2024 湖北中考 · 必然事件选择题",
      "site": "夜雨聆风 · 2023–2025 全国中考概率真题及解析",
      "url": "https://www.yeyulingfeng.com/wendang/359493.html",
      "formatting": "据原选择题整理"
    },
    "topic": "区分数学定理和随机结果",
    "prompt": "以下哪件事是必然事件？",
    "options": [
      "掷骰子一次，朝上的点数是 3",
      "球员罚球一次，球未进",
      "经过有红绿灯的路口，正好遇到红灯",
      "任画一个平面三角形，内角和为 180°"
    ],
    "answer": 3,
    "steps": [
      "骰子可掷出不同的点数，罚球可能进也可能不进，路口可以遇到不同的灯色，前三项均为随机事件。",
      "任意平面三角形的三个内角和都是 180°，因此 D 是必然事件。"
    ]
  },
  {
    "id": "jinan-2024-red-wheel-one-quadrant",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2024 山东济南中考 · 转盘填空题",
      "site": "夜雨聆风 · 2023–2025 全国中考概率真题及解析",
      "url": "https://www.yeyulingfeng.com/wendang/359493.html",
      "formatting": "据原图整理条件，填空题转单选"
    },
    "topic": "比较等面积扇区以求概率",
    "prompt": "一个可自由转动的转盘有 4 个大小相同的扇形，其中 1 个是红色。忽略指针落在分界线上的情况，问停下后指针落在红色扇形内的概率是多少？",
    "options": [
      "1/4",
      "1/3",
      "1/2",
      "3/4"
    ],
    "answer": 0,
    "steps": [
      "四个扇形是等分转盘得到的，每个区域对应一种等可能结果。",
      "红色区域占其中一份，因此指针落在红色区域的概率为 1/4。"
    ]
  },
  {
    "id": "anhui-2025-parallelogram-four-moving-vertices",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 安徽中考 · 第8题",
      "site": "考试卷网 · 2025 安徽中考数学卷及解析",
      "url": "https://kaosj.com/papers/2025/07/2025-zhongkao-math-anhui-a50193e9b5-paper/",
      "formatting": "据原选择题整理"
    },
    "topic": "用对角线与固定高证明动四边形面积不变",
    "prompt": "平行四边形 ABCD 中，E、G 分别是 AD、BC 的中点。F、H 分别在 AB、CD 内运动，且 AF＝CH。下列哪个量一定不变？",
    "options": [
      "EFGH 的周长",
      "∠EFG 的大小",
      "EFGH 的面积",
      "FH 的长度"
    ],
    "answer": 2,
    "steps": [
      "AD、BC 为一组对边，连接中点 E、G，所得 EG 平行且等于 AB。",
      "以 EG 为共同底边。F、H 分别在两条固定的平行线上，到 EG 的距离固定，等于 ABCD 对应高的一半。两三角形合起来的面积为原平行四边形的一半。"
    ]
  },
  {
    "id": "henan-2025-rhombus-fold-extension-length",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 河南中考 · 第9题",
      "site": "考试卷网 · 2025 河南中考数学卷",
      "url": "https://kaosj.com/papers/2025/07/2025-zhongkao-math-henan-267fa36134-paper/",
      "formatting": "据原选择题将折叠点序文字化"
    },
    "topic": "折叠后原像共线，得到等腰直角三角形",
    "prompt": "菱形 ABCD 的 AB＝6，∠ABC＝45°。E 在 BC 上。将△ABE 沿 AE 折叠，B 的对应点 F 落在 BC 越过 C 的延长线上。求 CF。",
    "options": [
      "2",
      "6－3√2",
      "2√2",
      "6√2－6"
    ],
    "answer": 3,
    "steps": [
      "B、E、F 共线，折痕 AE 垂直平分 BF。所以∠AEB＝90°，且 BE＝EF。",
      "在等腰直角三角形 ABE 中，斜边 AB＝6，所以 BE＝3√2，BF＝6√2。",
      "F 在 C 外侧，CF＝BF－BC＝6√2－6。"
    ]
  },
  {
    "id": "deyang-2025-midpoint-rhombus-side-from-area",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 四川德阳中考 · 第10题",
      "site": "考试卷网 · 2025 德阳中考数学真题",
      "url": "https://kaosj.com/papers/2025/07/2025-zhongkao-math-sichuan-deyang-23656f9dcb-paper/",
      "formatting": "据原选择题整理"
    },
    "topic": "从原四边形的等长对角线推出中点菱形",
    "prompt": "E、F、G、H 分别是四边形 ABCD 的边 AB、BC、CD、DA 的中点。已知 AC＝BD，四边形 EFGH 的面积是 24，FH＝6。求 GH。",
    "options": [
      "4",
      "5",
      "8",
      "10"
    ],
    "answer": 1,
    "steps": [
      "分别在四个三角形中使用中位线定理，得到 EFGH 的四条边分别是 AC 或 BD 的一半，因此 EFGH 是菱形。",
      "由面积公式 24＝EG×6/2，得 EG＝8。",
      "两对角线互相垂直平分，相邻两条半对角线长为 3、4。勾股定理得 GH＝5。"
    ]
  },
  {
    "id": "dongguan-2025-rhombus-midline-ef-mock",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 广东东莞模拟 · 菱形中位线选择题",
      "site": "二一教育 · 广东中考四边形专题真题和模拟",
      "url": "https://zy.21cnjy.com/24725521",
      "formatting": "据原选择题整理"
    },
    "topic": "识别中位线所在的三角形",
    "prompt": "菱形 ABCD 的边长为 4，E、F 分别为 AD 和 BD 的中点。线段 EF 多长？",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": 1,
    "steps": [
      "AD 与 BD 同属于三角形 ADB，E、F 是该三角形两边的中点。",
      "EF 为中位线，长度等于第三边 AB 的一半，即 2。"
    ]
  },
  {
    "id": "shantou-2025-rhombus-right-line-angle-mock",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 广东汕头一模 · 菱形垂线选择题",
      "site": "二一教育 · 广东中考四边形专题真题和模拟",
      "url": "https://zy.21cnjy.com/24725521",
      "formatting": "据原选择题整理"
    },
    "topic": "由菱形顶角求对角线与垂线的夹角",
    "prompt": "菱形 ABCD 中，∠BAD＝118°。过 C 作 CE⊥BC，与对角线 BD 交于 E。求 ∠CEB。",
    "options": [
      "59°",
      "62°",
      "69°",
      "72°"
    ],
    "answer": 0,
    "steps": [
      "菱形相邻内角互补，∠ABC＝180°－118°＝62°。",
      "BD 平分这个内角，故∠CBE＝31°。△CBE 在 C 处成直角，因此∠CEB＝90°－31°＝59°。"
    ]
  },
  {
    "id": "dongguan-2025-rhombus-reshape-square-area-mock",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 广东东莞二模 · 等面积图形填空题",
      "site": "二一教育 · 广东中考四边形专题真题和模拟",
      "url": "https://zy.21cnjy.com/24725521",
      "formatting": "据原填空题转单选"
    },
    "topic": "先算菱形面积再开平方",
    "prompt": "一个菱形的两条对角线分别长 5 cm、8 cm。把它改做成同面积的正方形，正方形的边长是多少？",
    "options": [
      "√10 cm",
      "5 cm",
      "2√5 cm",
      "4√5 cm"
    ],
    "answer": 2,
    "steps": [
      "菱形面积为对角线乘积的一半，5×8/2＝20 cm²。",
      "正方形边长的平方为 20，边长取正值 2√5 cm。"
    ]
  },
  {
    "id": "wuxi-2025-square-rhombus-diagonal-difference-mock",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 江苏无锡一模 · 正方形与菱形区分题",
      "site": "二一教育 · 广东中考四边形专题真题和模拟",
      "url": "https://zy.21cnjy.com/24725521",
      "formatting": "据原选择题调整选项顺序"
    },
    "topic": "在共同性质中找正方形额外满足的条件",
    "prompt": "下面哪条性质对所有正方形都成立，对一般菱形却未必成立？",
    "options": [
      "对边平行且分别相等",
      "相邻的边相等",
      "面积等于两条对角线乘积的一半",
      "两条对角线的长度相等"
    ],
    "answer": 3,
    "steps": [
      "正方形和菱形都有相等的邻边与平行的对边，两者的对角线也都垂直，所以都可用对角线乘积的一半求面积。",
      "正方形还是矩形，故两条对角线等长。菱形没有直角时，两条对角线可以不等长。"
    ]
  },
  {
    "id": "xianyang-2025-perpendicular-parallelogram-square-mock",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 陕西咸阳模拟 · 正方形判定题",
      "site": "二一教育 · 广东中考四边形专题真题和模拟",
      "url": "https://zy.21cnjy.com/24725521",
      "formatting": "据原证明题转单选"
    },
    "topic": "先用两组平行线判矩形，再用邻边相等",
    "prompt": "在平行四边形 ABCD 中，AE⊥BC 于 E、CF⊥AD 于 F，E、F 分别在 BC、AD 上，且 AE＝CE。四边形 AECF 一定是什么图形？",
    "options": [
      "正方形",
      "长方形但不能确定是不是正方形",
      "等腰梯形",
      "菱形但不能确定有没有直角"
    ],
    "answer": 0,
    "steps": [
      "AD∥BC，所以 AF∥EC，AE 与 CF 都垂直于这组平行线，故 AE∥CF。",
      "AECF 有两组对边平行，且 E 处为直角，因此是矩形。邻边 AE＝CE，因此还是正方形。"
    ]
  },
  {
    "id": "dongguan-2025-square-interior-angle-chase-mock",
    "chapter": 1,
    "source": {
      "type": "模拟卷",
      "label": "2025 广东东莞模拟 · 正方形追角选择题",
      "site": "二一教育 · 广东中考四边形专题真题和模拟",
      "url": "https://zy.21cnjy.com/24725521",
      "formatting": "据原选择题整理"
    },
    "topic": "用对角线与顶角拆出目标锐角",
    "prompt": "正方形 ABCD 中，E 在对角线 AC 内，∠AEB＝65°。求 ∠CBE。",
    "options": [
      "15°",
      "20°",
      "25°",
      "45°"
    ],
    "answer": 1,
    "steps": [
      "AC 平分正方形 A 处的直角，因此∠BAE＝45°。",
      "△ABE 中∠ABE＝180°－65°－45°＝70°，故∠CBE＝90°－70°＝20°。"
    ]
  },
  {
    "id": "changzhou-2025-rhombus-short-diagonal",
    "chapter": 1,
    "source": {
      "type": "中考真题",
      "label": "2025 江苏常州中考 · 菱形对角线选择题",
      "site": "二一教育 · 广东中考四边形专题真题和模拟",
      "url": "https://zy.21cnjy.com/24725521",
      "formatting": "据原选择题整理"
    },
    "topic": "利用垂直平分与 30° 角求短对角线",
    "prompt": "菱形 ABCD 的 AB＝5，且 ∠ABD＝30°。对角线 AC 长多少？",
    "options": [
      "4",
      "5",
      "6",
      "10"
    ],
    "answer": 1,
    "steps": [
      "两条对角线相交于 O，互相垂直平分，因此 △ABO 是直角三角形，OA＝OC。",
      "OA 是 30° 角的对边，等于斜边 AB 的一半，为 2.5。故 AC＝2OA＝5。"
    ]
  },
  {
    "id": "hebei-2024-positive-number-square-error",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2024 河北中考 · 正数平方误算题",
      "site": "二一教育 · 河北中考一元二次方程学案与真题",
      "url": "https://zy.21cnjy.com/21872600",
      "formatting": "据原选择题整理"
    },
    "topic": "根据正确值与错误值的差列方程",
    "prompt": "某同学本来要算正数 a 的平方，却算成 a 乘 2，结果比正确值少 1。a 是多少？",
    "options": [
      "1",
      "√2－1",
      "1＋√2",
      "2＋√2"
    ],
    "answer": 2,
    "steps": [
      "正确值为 a²，错误值为 2a，故 a²－2a＝1。",
      "配方为 (a－1)²＝2，得 a＝1±√2。由于 a＞0，只能取 1＋√2。"
    ]
  },
  {
    "id": "hebei-2023-min-of-two-squares",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2023 河北中考 · 最小值符号填空题",
      "site": "二一教育 · 河北中考一元二次方程学案与真题",
      "url": "https://zy.21cnjy.com/21872600",
      "formatting": "据原填空题选取第二空并转单选"
    },
    "topic": "先分别求相等情形，再验另一个量",
    "prompt": "符号 min{u，v} 表示 u、v 中的较小值。若 min{(x－1)²，x²}＝1，x 的全部可能值是什么？",
    "options": [
      "0 或 1",
      "－1 或 2",
      "－1、0 或 2",
      "－1 或 1"
    ],
    "answer": 1,
    "steps": [
      "两数均须不小于 1，其中至少有一个等于 1。由 (x－1)²＝1 得 x＝0 或 2，由 x²＝1 得 x＝－1 或 1。",
      "x＝0、1 时有一个平方为 0，应排除。x＝－1 或 2 时，两项分别为 1 和 4，符合题意。"
    ]
  },
  {
    "id": "hebei-2022-complete-square-negative-constant",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2022 河北中考 · 配方法题（2）",
      "site": "二一教育 · 河北中考一元二次方程学案与真题",
      "url": "https://zy.21cnjy.com/21872600",
      "formatting": "据原解答题第（2）问转单选"
    },
    "topic": "配出平方后得到两根",
    "prompt": "用配方法求解 x²－2x－24＝0。以下哪组是它的两个实数根？",
    "options": [
      "6 和－4",
      "4 和－6",
      "6 和 4",
      "5 和－5"
    ],
    "answer": 0,
    "steps": [
      "把－24 移到右边，然后两边加 1，得到 (x－1)²＝25。",
      "直接开平方得 x－1＝5 或－5，因此 x＝6 或－4。"
    ]
  },
  {
    "id": "hebei-2023-squared-difference-determines-discriminant",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2023 河北中考 · 根的情况选择题",
      "site": "二一教育 · 河北中考一元二次方程学案与真题",
      "url": "https://zy.21cnjy.com/21872600",
      "formatting": "据原选择题重排选项"
    },
    "topic": "从题给不等关系判断判别式始终为正",
    "prompt": "设实数 a、b、c 满足 (a－c)²＞a²＋c²。关于 x 的方程 ax²＋bx＋c＝0 有怎样的实数根？",
    "options": [
      "无实数根",
      "有两个相等的实数根",
      "一定有一根为 0",
      "有两个不同的实数根"
    ],
    "answer": 3,
    "steps": [
      "展开左边并约去 a²、c²，得到－2ac＞0，即 ac＜0，因此 a、c 均非零。",
      "判别式 b²－4ac 中，b²≥0、－4ac＞0，所以 Δ＞0，有两个不同的实数根。"
    ]
  },
  {
    "id": "hebei-2023-discriminant-negative-boundary",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2023 河北中考 · 无实数根选择题",
      "site": "二一教育 · 河北中考一元二次方程学案与真题",
      "url": "https://zy.21cnjy.com/21872600",
      "formatting": "据原选择题整理"
    },
    "topic": "判别式小于零时排除等号",
    "prompt": "关于 x 的方程 x²＋2x＋a＝0 没有实数根。a 的范围是什么？",
    "options": [
      "a＜1",
      "a≤1",
      "a＞1",
      "a≥1"
    ],
    "answer": 2,
    "steps": [
      "这里 a 是常数项。判别式等于 2²－4a。",
      "没有实数根须满足 4－4a＜0，所以 a＞1。若 a＝1，方程有重根，应排除。"
    ]
  },
  {
    "id": "hebei-2024-copied-constant-two-less",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2024 河北中考 · 抄错常数项选择题",
      "site": "二一教育 · 河北中考一元二次方程学案与真题",
      "url": "https://zy.21cnjy.com/21872600",
      "formatting": "据原选择题整理"
    },
    "topic": "先由抄错方程的根反推原常数项",
    "prompt": "某同学解 x²＋4x＋c＝0 时，只把常数项抄小了 2，得到的方程有一个根 x＝－1。原方程的根是什么情况？",
    "options": [
      "没有实数根",
      "有两个相等的实数根",
      "有两个不同的实数根",
      "只有一个实数根且为－1"
    ],
    "answer": 0,
    "steps": [
      "将－1 代入抄错后的方程，得 1－4＋(c－2)＝0，因此 c＝5。",
      "原方程判别式 Δ＝16－20＝－4，所以没有实数根。"
    ]
  },
  {
    "id": "hebei-2024-opposite-roots-sample-mock",
    "chapter": 2,
    "source": {
      "type": "模拟卷",
      "label": "2024 河北中考样题 · 相反数根模拟题",
      "site": "二一教育 · 河北中考一元二次方程学案与真题",
      "url": "https://zy.21cnjy.com/21872600",
      "formatting": "据已发布的中考样题整理"
    },
    "topic": "用根和为零求参数后检验实根",
    "prompt": "方程 x²＋(a²－2a)x＋a－1＝0 有两个实数根，且两根互为相反数。求 a。",
    "options": [
      "1",
      "0",
      "2",
      "0 或 2"
    ],
    "answer": 1,
    "steps": [
      "两根和为 0，故 a²－2a＝0，算出 a＝0 或 2。",
      "当 a＝0 时，方程为 x²－1＝0，根为±1。a＝2 时，方程为 x²＋1＝0，无实数根。"
    ]
  },
  {
    "id": "qinghai-2024-factor-roots-three-one",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2024 青海中考 · 一元二次方程解答题（1）",
      "site": "夜雨聆风 · 全国中考方程真题，收录 2024 青海原题",
      "url": "https://www.yeyulingfeng.com/wendang/380014.html",
      "formatting": "据原解答题选取一元二次方程部分"
    },
    "topic": "识别两个数的和与积来分解",
    "prompt": "解方程 x²－4x＋3＝0，哪一组是它的全部解？",
    "options": [
      "－1 和 3",
      "1 和－3",
      "－1 和－3",
      "1 和 3"
    ],
    "answer": 3,
    "steps": [
      "常数项为 3，一次项系数为－4，所以可分解为 (x－1)(x－3)＝0。",
      "两个因式至少一个为 0，分别求得 x＝1、3。"
    ]
  },
  {
    "id": "xinjiang-2025-three-side-fence-forty",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2025 新疆中考 · 围栏与场地面积选择题",
      "site": "教习网 · 2025 新疆中考数学卷",
      "url": "https://jx.panqjy.cn/doc-17481654.html",
      "formatting": "据原选择题把图中的边向写清"
    },
    "topic": "确定只需围三边的长宽关系",
    "prompt": "用 24 m 的围栏依靠一面足够长的墙围成 40 m² 的矩形场地，靠墙一边不用围栏。若垂直于墙的一边长 x m，下列哪个方程正确？",
    "options": [
      "x(24－x)＝40",
      "2x(24－x)＝40",
      "x(24－2x)＝40",
      "(24－2x)²＝40"
    ],
    "answer": 2,
    "steps": [
      "两条垂直于墙的边各用 x m 围栏，共用 2x m。",
      "与墙平行的另一条边用剩下的 24－2x m，长和宽相乘得到方程 x(24－2x)＝40。"
    ]
  },
  {
    "id": "xizang-2024-mall-investment-next-month",
    "chapter": 2,
    "source": {
      "type": "中考真题",
      "label": "2024 西藏中考 · 第21题",
      "site": "考试卷网 · 2024 西藏中考数学卷",
      "url": "https://kaosj.com/papers/2024/07/2024-zhongkao-math-xizang-589927b763-paper/",
      "formatting": "据原解答题合并两个小问并转单选"
    },
    "topic": "用两期增长率推算下一个月",
    "prompt": "某商场 4 月投入 20 万元，6 月投入 24.2 万元。假定各月投入均按同一增长率增加，7 月预计投入多少万元？",
    "options": [
      "24.42",
      "25.41",
      "26.20",
      "26.62"
    ],
    "answer": 3,
    "steps": [
      "设月增长率为 x。4 月到 6 月经过两次增长，故 20(1＋x)²＝24.2，得到 (1＋x)²＝1.21。",
      "取正的增长倍数 1＋x＝1.1，7 月比 6 月再增加一次，故投入 24.2×1.1＝26.62 万元。"
    ]
  },
  {
    "id": "suihua-2024-rectangle-homothety",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2024 黑龙江绥化中考 · 第9题",
      "site": "考试卷网 · 2024 黑龙江绥化中考卷及原图",
      "url": "https://kaosj.com/papers/2024/07/2024-zhongkao-math-heilongjiang-suihua-74b61b4b13-paper/",
      "formatting": "据原选择题整理"
    },
    "topic": "以原点为中心的位似缩小",
    "prompt": "矩形 OABC 的顶点依次为 O(0，0)、A(3，0)、B(3，2)、C(0，2)。以 O 为位似中心按 1:3 缩小，B 在第一象限的对应点坐标是多少？",
    "options": [
      "(1，2/3)",
      "(1/3，2/3)",
      "(1，3/2)",
      "(－1，－2/3)"
    ],
    "answer": 0,
    "steps": [
      "对应点到原点的距离变成原来的 1/3。对应点在第一象限，与 B 位于同一条射线上。",
      "B 的两个坐标分别乘 1/3，得到 (1，2/3)。"
    ]
  },
  {
    "id": "hunan-2024-midline-square-of-scale",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2024 湖南中考 · 中位线选择题",
      "site": "考试卷网 · 2024 湖南中考数学卷",
      "url": "https://kaosj.com/papers/2024/07/2024-zhongkao-math-hunan-7599321075-paper/",
      "formatting": "据原选择题整理"
    },
    "topic": "区分相似三角形的边长比和面积比",
    "prompt": "在△ABC 中，D、E 分别为 AB、AC 的中点。关于△ADE 与△ABC，下列哪一项错误？",
    "options": [
      "DE∥BC",
      "△ADE∽△ABC",
      "BC＝2DE",
      "△ADE 的面积等于△ABC 面积的一半"
    ],
    "answer": 3,
    "steps": [
      "DE 是三角形的中位线，所以 DE∥BC 且 BC＝2DE。两条平行线给出对应角相等，因此两三角形相似。",
      "小三角形与大三角形的边长比是 1:2，面积比是 1:4，所以最后一项错误。"
    ]
  },
  {
    "id": "yunnan-2024-crossed-similarity-perimeters",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2024 云南中考 · 第18题",
      "site": "考试卷网 · 2024 云南中考数学卷及解析",
      "url": "https://kaosj.com/papers/2024/07/2024-zhongkao-math-yunnan-f120a2e6b5-paper/",
      "formatting": "据原填空题转单选"
    },
    "topic": "由相似三角形周长比求对应边之比",
    "prompt": "AB 与 CD 相交于 O，AC∥BD。已知 (OA＋OC＋AC)/(OB＋OD＋BD)＝1/2，求 AC/BD。",
    "options": [
      "1/4",
      "1/2",
      "√2/2",
      "2"
    ],
    "answer": 1,
    "steps": [
      "由 AC∥BD，得到∠OAC＝∠OBD；再由对顶角相等，得到△OAC∽△OBD。",
      "题中已知的比是两三角形的周长比。相似三角形的周长比等于任一组对应边的比，因此 AC/BD＝1/2。"
    ]
  },
  {
    "id": "hebei-2025-trilobite-photo-scale",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2025 河北中考 · 三叶虫化石测量题",
      "site": "二一教育 · 2025 河北原题收录",
      "url": "https://zy.21cnjy.com/25542041",
      "formatting": "据原选择题整理"
    },
    "topic": "用照片中的已知长度反推实际长度",
    "prompt": "嘉嘉把一支笔放在三叶虫化石旁一起拍照。笔实际长 14 cm，照片上笔长 7 cm、化石长 4 cm。按同一比例换算，化石实际长多少？",
    "options": [
      "2 cm",
      "6 cm",
      "8 cm",
      "10 cm"
    ],
    "answer": 2,
    "steps": [
      "照片尺寸与实际尺寸的比为 7:14，也就是 1:2。",
      "化石实际长为照片上的 2 倍，等于 4×2＝8 cm。"
    ]
  },
  {
    "id": "hangzhou-2024-term-golden-short-section",
    "chapter": 3,
    "source": {
      "type": "期末真题",
      "label": "2024 浙江杭州九上期末 · 黄金分割题",
      "site": "二一教育 · 2025 中考图形相似押题卷与真题选编",
      "url": "https://zy.21cnjy.com/22994434",
      "formatting": "据原期末选择题整理"
    },
    "topic": "由黄金分割定义求较短线段",
    "prompt": "在线段 AC 上，B 是黄金分割点且 AB＞BC。如果 AC＝8 cm，较短的 BC 有多长？",
    "options": [
      "(4√5－4) cm",
      "(12－4√5) cm",
      "(8－4√5) cm",
      "(4√5－8) cm"
    ],
    "answer": 1,
    "steps": [
      "较长段 AB 与全长 AC 的比是 (√5－1)/2，因此 AB＝8×(√5－1)/2＝4√5－4 cm。",
      "BC＝AC－AB＝8－(4√5－4)＝12－4√5 cm。"
    ]
  },
  {
    "id": "guangzhou-2024-square-sas-correspondence",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2024 广东广州中考 · 正方形中相似证明题",
      "site": "二一教育 · 广东中考四边形专题真题和模拟",
      "url": "https://zy.21cnjy.com/24725521",
      "formatting": "据原证明题转单选"
    },
    "topic": "按夹角两边的比例排列对应顶点",
    "prompt": "正方形 ABCD 中，E 在 BC 上，F 在 CD 上，且 BE＝3、EC＝6、CF＝2。以△ABE 为第一项，哪一个相似式的顶点顺序正确？",
    "options": [
      "△ABE∽△CFE",
      "△ABE∽△FCE",
      "△ABE∽△EFC",
      "△ABE∽△ECF"
    ],
    "answer": 3,
    "steps": [
      "AB＝BC＝9，且∠ABE＝∠ECF＝90°，所以 B 对应 C。",
      "夹直角的两组对应边满足 AB/EC＝9/6＝3/2、BE/CF＝3/2。因此 A 对应 E，E 对应 F，写作△ABE∽△ECF。"
    ]
  },
  {
    "id": "shaanxi-2024-two-squares-straight-line-ratio",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2024 陕西中考 · 第7题",
      "site": "考试卷网 · 2024 陕西中考数学卷及解析",
      "url": "https://kaosj.com/papers/2024/07/2024-zhongkao-math-shaanxi-e0b0e8ceb9-paper/",
      "formatting": "据原图补写相对位置并整理选择题"
    },
    "topic": "用两正方形的平行边找到相似三角形",
    "prompt": "正方形 ABCD 与 CEFG 分居直线 CD 两侧，G 在 CD 上。线段 AF 交 CD 于 H。若 AB＝6、CE＝2，则 DH 等于多少？",
    "options": [
      "2",
      "3",
      "5/2",
      "8/3"
    ],
    "answer": 1,
    "steps": [
      "由正方形的性质，AD＝CD＝6、GF＝CG＝2，因此 DG＝4。AD∥GF，且 H 位于 D、G 之间。",
      "利用直角和 H 处的对顶角，得到△ADH∽△FGH，所以 DH/HG＝AD/GF＝3。",
      "DG 被分成 3:1 的两段，DH＝4×3/4＝3。"
    ]
  },
  {
    "id": "yibin-2025-cut-paper-equal-area",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2025 四川宜宾中考 · 三角形纸片等分题",
      "site": "人人文库 · 2025 四川宜宾中考数学卷及解析",
      "url": "https://www.renrendoc.com/paper/441600839.html",
      "formatting": "据原选择题整理"
    },
    "topic": "相似与等高三角形的面积比",
    "prompt": "在一张锐角三角形纸片 ABC 上，D、E 分别在 AB、AC 上，且 AD＝2DB。沿 DE 剪成两块后面积相等。AE/EC 等于多少？",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": 2,
    "steps": [
      "过 D 作 DF∥BC，交 AC 于 F。由于 AD/AB＝2/3，△ADF 与△ABC 的相似比为 2:3，故面积比为 4:9，且 AF/AC＝2/3。",
      "△ADE 的面积占全图一半，故 S△ADE/S△ADF＝(1/2)/(4/9)＝9/8。它们对 AC 所在直线的高相同，所以 AE/AF＝9/8。",
      "于是 AE/AC＝(9/8)×(2/3)＝3/4，剩下 EC 占 1/4，故 AE/EC＝3。"
    ]
  },
  {
    "id": "harbin-2024-three-parallels-in-trapezoid",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2024 黑龙江哈尔滨中考 · 平行线分线段题",
      "site": "二一教育 · 2024 哈尔滨中考原题收录",
      "url": "https://zy.21cnjy.com/25223877",
      "formatting": "据原选择题整理"
    },
    "topic": "用三条平行线得到两条截线的分段比",
    "prompt": "四边形 ABCD 中，AD∥BC。E 在 AB 上，过 E 的平行线 EF 与 CD 相交于 F，且 EF∥AD。若 AE:EB＝1:2、DF＝3，求 FC。",
    "options": [
      "6",
      "3",
      "5",
      "9"
    ],
    "answer": 0,
    "steps": [
      "AD、EF、BC 三条平行线把 AB 和 DC 两条截线分成对应线段。",
      "所以 DF:FC＝AE:EB＝1:2，得到 FC＝2×3＝6。"
    ]
  },
  {
    "id": "hubei-2024-equilateral-extensions-crossing",
    "chapter": 3,
    "source": {
      "type": "中考真题",
      "label": "2024 湖北中考 · 第15题第（2）空（回忆版）",
      "site": "教习网 · 2024 湖北中考回忆版",
      "url": "https://jx.panqjy.cn/doc-16107352.html",
      "formatting": "据回忆版原填空题第（2）空转单选"
    },
    "topic": "等边三角形、垂线与交叉型相似",
    "prompt": "等边△DEF 的边长为 2。依次延长 FD、DE、EF 到 A、B、C，使 DA＝EB＝FC＝2。延长 BF 与 AC 交于 G。求 FG。",
    "options": [
      "√3/5",
      "4√3/3",
      "4√3/5",
      "5√3/4"
    ],
    "answer": 2,
    "steps": [
      "在△EBF 中，EB＝EF，且∠BEF＝120°，所以∠EFB＝30°。再利用等边三角形的 60°，得 AF⊥BF。",
      "过 C 作 CH⊥BF 所在直线于 H，H 在 BF 越过 F 的延长线上。∠CFH＝30°、CF＝2，故 CH＝1、FH＝√3。",
      "△AFG∽△CHG，所以 FG/GH＝AF/CH＝4。G 在 F、H 之间，因此 FG＝4FH/5＝4√3/5。"
    ]
  },
  {
    "id": "weifang-2024-perforated-float-hidden-edges",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2024 山东潍坊中考 · 第3题",
      "site": "考试卷网 · 2024 山东潍坊中考卷及原图",
      "url": "https://kaosj.com/papers/2024/07/2024-zhongkao-math-shandong-67fe105a4c-paper/",
      "formatting": "据原图形选择题将四个视图选项文字化"
    },
    "topic": "用俯视图识别穿孔方向与主视图虚线",
    "prompt": "球形浮漂沿竖直中心轴打了一个贯通的圆柱孔。从正上方看，外轮廓与孔口是两个同心圆。从正面看，哪项描述符合原题中的主视图？",
    "options": [
      "完整的圆，内部没有线",
      "上下截平的圆形轮廓，内部有两条竖直虚线",
      "上下截平的圆形轮廓，内部有两条竖直实线",
      "完整的圆，内部有两条水平虚线"
    ],
    "answer": 1,
    "steps": [
      "正面观察时，两个孔口所在的上、下边缘投影成水平直线段，所以外轮廓的两端截平。",
      "圆柱孔的两条侧向边界被外壁挡住，画成两条竖直虚线。"
    ]
  },
  {
    "id": "suihua-2024-projections-five-cubes",
    "chapter": 4,
    "source": {
      "type": "中考真题",
      "label": "2024 黑龙江绥化中考 · 第3题",
      "site": "考试卷网 · 2024 黑龙江绥化中考卷及原图",
      "url": "https://kaosj.com/papers/2024/07/2024-zhongkao-math-heilongjiang-suihua-74b61b4b13-paper/",
      "formatting": "据原图逐列读数，转成文字选项"
    },
    "topic": "用正、左视图定位最高的一格",
    "prompt": "由同规格的小正方体搭成立体。俯视图占 4 格，主视图的两列高度为 2、1，左视图的三列高度有一列为 2，另外两列为 1。各堆从底部叠放，中间没有空格。立体由几个小正方体组成？",
    "options": [
      "4 个",
      "5 个",
      "6 个",
      "8 个"
    ],
    "answer": 1,
    "steps": [
      "俯视图每一格至少需要一个底层小正方体，所以第一层正好有 4 个。",
      "正面只允许一个横向位置达到两层，侧面也只允许一个前后位置达到两层。只有这两个位置的交点能叠第二层，因此总计 5 个。"
    ]
  },
  {
    "id": "projection-2026-shenzhen-spring-bamboo-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2026 北师大版投影与视图章末模拟 · 第3题",
      "site": "二一教育 · 北师大版投影与视图质量评估卷",
      "url": "https://zy.21cnjy.com/26148229",
      "formatting": "据原图形选择题明确写生图的建模条件"
    },
    "topic": "按原题的柱形模型比较不同视向",
    "prompt": "题图把深圳华润大厦「春笋」画成绕竖直轴对称的形体，建筑高度大于底部宽度。按该写生图比较三视图，下列哪项成立？",
    "options": [
      "主视图与俯视图相同",
      "左视图与俯视图相同",
      "主视图与左视图相同",
      "三个视图都相同"
    ],
    "answer": 2,
    "steps": [
      "正面和左面的观察方向相差 90°，沿竖轴转 90° 后外形相同，所以两个竖向视图相同。",
      "从上方看到的是水平轮廓。它没有正面所显示的建筑高度，且在原题的模型中与两个竖向视图不同。"
    ]
  },
  {
    "id": "projection-2026-guibiao-type-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2026 北师大版投影与视图章末模拟 · 第9题",
      "site": "二一教育 · 北师大版投影与视图质量评估卷",
      "url": "https://zy.21cnjy.com/26148229",
      "formatting": "据原填空题转单选"
    },
    "topic": "解释圭表日影的投影方式",
    "prompt": "古代用圭表记录日影。阳光照在竖直的表上，地面上的圭承接影子。这个影子属于哪种投影？",
    "options": [
      "平行投影",
      "中心投影",
      "一定是正投影",
      "需要先知道表的长度才能判断"
    ],
    "answer": 0,
    "steps": [
      "在圭表的尺度上，太阳光线可近似看作彼此平行，所以产生的是平行投影。",
      "正投影还要求光线垂直于投影面，圭表在一般时刻受到的是斜射的阳光。"
    ]
  },
  {
    "id": "projection-2026-full-square-front-side-extremes-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2026 北师大版投影与视图章末模拟 · 第12题",
      "site": "二一教育 · 北师大版投影与视图质量评估卷",
      "url": "https://zy.21cnjy.com/26148229",
      "formatting": "据原填空题将视图文字化并转单选"
    },
    "topic": "两幅满格视图下确定最少与最多块数",
    "prompt": "同样的小正方体逐层叠放。原题的主视图和左视图都是 2×2 的满格正方形。问立体最少、最多各需要几个小正方体？",
    "options": [
      "最少 2 个，最多 4 个",
      "最少 4 个，最多 6 个",
      "最少 6 个，最多 8 个",
      "最少 4 个，最多 8 个"
    ],
    "answer": 3,
    "steps": [
      "正面两列都要投影出两层。最少可在底面两个横向、纵向都不同的格子各叠 2 块，总共 4 块，同时满足左视图。",
      "底层足迹最多是 2×2 的 4 格，每格最多叠两层。全部填满仍符合两个视图，因此最多 8 块。"
    ]
  },
  {
    "id": "projection-2026-afternoon-building-wall-shadow-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2026 北师大版投影与视图章末模拟 · 第18题（2）",
      "site": "二一教育 · 北师大版投影与视图质量评估卷",
      "url": "https://zy.21cnjy.com/26148229",
      "formatting": "据原解答题第（2）问加入第（1）问求出的楼间距"
    },
    "topic": "在第二时刻把影长转换为墙面影高",
    "prompt": "甲楼高 16 m，两栋楼相距 12 m。下午的阳光下，水平面上物高和影长的比是 1∶2。乙楼足够高，挡住甲楼的一部分影子。乙楼迎光一侧墙上影子高多少？",
    "options": [
      "6 m",
      "8 m",
      "10 m",
      "12 m"
    ],
    "answer": 2,
    "steps": [
      "物高和影长为 1∶2，说明沿阳光的方向每向前 2 m，光线下降 1 m。",
      "穿过甲楼顶的边界光线到达乙楼时已向前 12 m，下降 6 m。因此墙上的阴影边界离地 16－6＝10 m。"
    ]
  },
  {
    "id": "projection-2026-jianghua-hollow-drum-top-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2026 北师大版投影与视图模拟练习 · 第4题",
      "site": "二一教育 · 北师大版投影与视图预习练习卷",
      "url": "https://zy.21cnjy.com/26288678",
      "formatting": "据原图形选择题截取鼓腰轮廓的判断"
    },
    "topic": "辨认空腔轮廓和遮挡的腰线",
    "prompt": "江华长鼓按原图竖放，两端鼓口为圆形、内腔贯通，上方鼓口比中间鼓腰宽。俯视图中，鼓腰的轮廓应如何表示？",
    "options": [
      "正方形，用实线",
      "圆，用虚线",
      "圆，用实线",
      "两条平行直线，用虚线"
    ],
    "answer": 1,
    "steps": [
      "鼓腰截面为圆形，因此沿鼓轴从上方投影，鼓腰的轮廓是一个圆。",
      "鼓腰外缘被上部较宽的鼓身遮住，属于不可直接看到的轮廓，应用虚线画。"
    ]
  },
  {
    "id": "projection-2026-tree-step-edge-shadow-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2026 北师大版投影与视图模拟练习 · 第10题",
      "site": "二一教育 · 北师大版投影与视图预习练习卷",
      "url": "https://zy.21cnjy.com/26288678",
      "formatting": "据原选择题整理台阶图中的位置"
    },
    "topic": "把不同地面高度纳入平行投影",
    "prompt": "同一时刻，竖直 1 m 的竹竿在水平地面上影长 0.9 m。一棵树的影子先在地面延伸 1.1 m，然后落到台阶上，影尖在最高一级踏面的尽头。台阶的水平总宽为 1.6 m、总高为 1 m。树高多少？",
    "options": [
      "3 m",
      "3.7 m",
      "4 m",
      "4.6 m"
    ],
    "answer": 2,
    "steps": [
      "树脚到影尖的总水平距离为 1.1＋1.6＝2.7 m。",
      "利用同一时刻的光线方向，树顶到影尖的高度差为 2.7÷0.9＝3 m。",
      "影尖本身也比树脚高 1 m，因此树高为 4 m。"
    ]
  },
  {
    "id": "projection-2026-puppetry-stage-light-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2026 北师大版投影与视图模拟练习 · 第15题",
      "site": "二一教育 · 北师大版投影与视图预习练习卷",
      "url": "https://zy.21cnjy.com/26288678",
      "formatting": "据原填空题转单选，明确原解析的点光源条件"
    },
    "topic": "从舞台光源判断投射线的关系",
    "prompt": "霍童线狮表演中，用舞台上方的一盏小灯投射狮子的影子。若把灯视作一个点，该影子属于哪种投影？",
    "options": [
      "平行投影",
      "只有垂直照射才有投影",
      "中心投影",
      "要根据狮子的形状判断"
    ],
    "answer": 2,
    "steps": [
      "用于成影的光线从同一个点发散。",
      "以一点作为投射线的共同起点，这种投影叫作中心投影。"
    ]
  },
  {
    "id": "projection-2026-cubes-three-by-two-cap-mock",
    "chapter": 4,
    "source": {
      "type": "模拟卷",
      "label": "2026 北师大版投影与视图模拟练习 · 第13题",
      "site": "二一教育 · 北师大版投影与视图预习练习卷",
      "url": "https://zy.21cnjy.com/26288678",
      "formatting": "据原图两侧的最高层数转成文字单选"
    },
    "topic": "从正、左视图共同限制最高层",
    "prompt": "同样的小正方体叠成一个几何体，堆中无空层。主视图共 3 列，其中 2 列高 2、其余高 1；左视图共 2 列，其中 1 列高 2、另 1 列高 1。最多能用多少个小正方体？",
    "options": [
      "6",
      "7",
      "8",
      "10"
    ],
    "answer": 2,
    "steps": [
      "底层前后两排、左右三列最多可以铺满，共 6 块。",
      "第二层既要落在主视图指定的两个位置之一，也要落在左视图允许的那一排。因此第二层最多 2 块，且两个位置可以同时填上。"
    ]
  },
  {
    "id": "shaanxi-2024-table-axis-of-symmetry",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2024 陕西中考 · 第8题",
      "site": "考试卷网 · 2024 陕西中考数学卷及解析",
      "url": "https://kaosj.com/papers/2024/07/2024-zhongkao-math-shaanxi-e0b0e8ceb9-paper/",
      "formatting": "据原函数表与选择题整理"
    },
    "topic": "由函数值表求对称轴",
    "prompt": "二次函数的图像通过（－4，－24）、（－2，－8）、（0，0）、（3，－3）和（5，－15）。下列哪项成立？",
    "options": [
      "开口向上",
      "在 x＞0 的整个区间上递增",
      "经过第二、三、四象限",
      "对称轴是 x＝1"
    ],
    "answer": 3,
    "steps": [
      "设 y＝ax²＋bx＋c，代入（0，0）得 c＝0。代入（－2，－8）和（3，－3），得 4a－2b＝－8、9a＋3b＝－3。",
      "解得 a＝－1、b＝2，配方得到 y＝－(x－1)²＋1。开口向下，对称轴是 x＝1，且顶点（1，1）在第一象限。"
    ]
  },
  {
    "id": "hubei-2024-vertex-y-intercept-coefficients",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2024 湖北中考 · 第10题",
      "site": "教习网 · 2024 湖北中考数学卷及解析",
      "url": "https://jx.panqjy.cn/doc-16027652.html",
      "formatting": "据原选择题整理"
    },
    "topic": "用顶点式判断系数、代入式与判别式",
    "prompt": "抛物线 y＝ax²＋bx＋c（a≠0）的顶点为（－1，－2），与 y 轴的交点在 x 轴上方。下列哪项成立？",
    "options": [
      "a＜0",
      "c＜0",
      "a－b＋c＝－2",
      "b²－4ac＝0"
    ],
    "answer": 2,
    "steps": [
      "由顶点写成 y＝a(x＋1)²－2。纵截距 c＝a－2＞0，因此 a＞2。",
      "代入 x＝－1 得 a－b＋c＝－2。又因 b＝2a，判别式等于 4a²－4a(a－2)＝8a＞0。"
    ]
  },
  {
    "id": "anhui-2025-parabola-sign-from-graph",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2025 安徽中考 · 第9题",
      "site": "考试卷网 · 2025 安徽中考数学卷及解析",
      "url": "https://kaosj.com/papers/2025/07/2025-zhongkao-math-anhui-a50193e9b5-paper/",
      "formatting": "据原选择题图像转写"
    },
    "topic": "由图像位置与对称轴判断系数关系",
    "prompt": "一条抛物线 y＝ax²＋bx＋c 开口向上，与 y 轴交在负半轴，对称轴为 x＝1/2，且 x＝－1 时图像位于 x 轴上方。哪项成立？",
    "options": [
      "abc＜0",
      "2a＋b＜0",
      "2b－c＜0",
      "a－b＋c＜0"
    ],
    "answer": 2,
    "steps": [
      "图像给出 a＞0、c＜0。由－b/(2a)＝1/2 得 b＝－a＜0，所以 abc＞0、2a＋b＝a＞0。",
      "在 x＝－1 处，a－b＋c＞0；把 a＝－b 代入得 c－2b＞0，即 2b－c＜0。"
    ]
  },
  {
    "id": "fujian-2024-two-ordinates-possible-signs",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2024 福建中考 · 第10题",
      "site": "福州市教育局 · 福建省教育考试院试题与答案",
      "url": "https://jyj.fuzhou.gov.cn/zwgk/cswz/fzygzz/tzgg/202406/t20240621_4847383.htm",
      "formatting": "据原选择题整理"
    },
    "topic": "把点的横坐标代入再判断是否存在",
    "prompt": "抛物线 y＝x²－2ax＋a（a≠0）经过 A(a/2，y₁)、B(3a，y₂)。以下哪项成立？",
    "options": [
      "存在某个 a 使 y₁＞a",
      "每个 a 都使 y₁＞a",
      "存在某个 a 使 y₂＜0",
      "每个 a 都使 y₂＜0"
    ],
    "answer": 2,
    "steps": [
      "将 x＝a/2 代入，得 y₁＝a－3a²/4。只要 a≠0，总有 y₁＜a。",
      "将 x＝3a 代入，得 y₂＝3a²＋a＝a(3a＋1)。当 a＝－1/6，y₂＝－1/12；当 a＝1，y₂＝4。故 y₂ 可以小于零。"
    ]
  },
  {
    "id": "leshan-2024-endpoint-and-vertex-in-moving-interval",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2024 四川乐山中考 · 第9题",
      "site": "人人文库 · 2024 四川乐山中考数学卷及解析",
      "url": "https://www.renrendoc.com/paper/505097543.html",
      "formatting": "据原选择题整理"
    },
    "topic": "由最小值点和最大值点限制区间端点",
    "prompt": "在区间－1≤x≤t－1 上，y＝x²－2x 在 x＝－1 时取得最大值，在 x＝1 时取得最小值。t 的范围是什么？",
    "options": [
      "0＜t≤2",
      "0＜t≤4",
      "2≤t≤4",
      "t≥2"
    ],
    "answer": 2,
    "steps": [
      "由 y＝(x－1)²－1 可知最小值点为 x＝1。它必须包含在区间内，所以 t－1≥1。",
      "x＝－1 距对称轴 x＝1 有 2 个单位，右侧离轴 2 个单位的点为 x＝3。最大值能在 x＝－1 取得，要求 t－1≤3。合起来得 2≤t≤4。"
    ]
  },
  {
    "id": "dazhou-2025-mascot-maximum-profit",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2025 四川达州中考 · 第22题（3）",
      "site": "考试卷网 · 2025 四川达州中考数学卷及解析",
      "url": "https://kaosj.com/papers/2025/07/2025-zhongkao-math-sichuan-dazhou-c7a45ba300-paper/",
      "formatting": "据原解答题第（3）问转单选"
    },
    "topic": "用顶点确定最大利润及对应售价",
    "prompt": "一种文创吉祥物的进价是 30 元，原价 40 元时每天售出 60 件。每降价 1 元，每天多售 10 件。哪一组售价和每日总利润能使每日总利润达到最大？",
    "options": [
      "39 元，630 元",
      "38 元，640 元",
      "37 元，640 元",
      "36 元，600 元"
    ],
    "answer": 1,
    "steps": [
      "设降价 x 元，则每件利润为 10－x 元，每天销量为 60＋10x 件。",
      "总利润 W＝(10－x)(60＋10x)＝－10(x－2)²＋640。平方项的系数为负，所以 x＝2 时得到最大值 640 元，对应售价 38 元。"
    ]
  },
  {
    "id": "sichuan-2024-mock-parabola-triangle-max",
    "chapter": 5,
    "source": {
      "type": "模拟卷",
      "label": "2024 四川中考模拟预测 · 二次函数与三角形第（2）问",
      "site": "夜雨聆风 · 2024 四川考前模拟题收录",
      "url": "https://www.yeyulingfeng.com/wendang/351163.html",
      "formatting": "据已发布模拟卷第（2）问转单选"
    },
    "topic": "用平行与相似写出三角形面积函数",
    "prompt": "抛物线经过 O(0，0)、A(8，4)，对称轴为 x＝3，和 x 轴的另一交点为 B。M 在 OB 上，过 M 作 MN∥AB 交 OA 于 N。△ANM 面积最大时，M 的坐标是多少？",
    "options": [
      "(2，0)",
      "(3，0)",
      "(4，0)",
      "(6，0)"
    ],
    "answer": 1,
    "steps": [
      "由 O、B 关于 x＝3 对称，得 B(6，0)。设 m＝OM，则△OMN 与△OBA 的相似比为 m/6，其面积比为 (m/6)²。",
      "由于 △OAM 与 △OAB 在 x 轴上取底，共用 A 到 x 轴的高，面积比为 m/6。再由 S△OAB＝12，得 S△ANM＝12[m/6－(m/6)²]。",
      "配方得到 S△ANM＝3－(m－3)²/3，故 m＝3，M 为 (3，0)。"
    ]
  },
  {
    "id": "beijing-2025-vertical-gap-increasing",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2025 北京中考 · 第26题（2）②",
      "site": "二一教育 · 2025 北京中考数学卷及答案",
      "url": "https://zy.21cnjy.com/23366730",
      "formatting": "据原解答题第（2）问②转单选"
    },
    "topic": "把两图像的垂直距离写成分段函数",
    "prompt": "抛物线 y＝ax²＋bx＋c（a≠0）过 O(0，0) 和 A(3，3a)。过 P(t，0) 作 x 轴的垂线，分别与抛物线和直线 y＝ax 交于 M、N。P 从 O 到 B(2a，0) 时，若 MN 随 OP 增大而增大，求 a 的范围。",
    "options": [
      "a＜0",
      "0＜a≤3/4",
      "a≤3/4 且 a≠0",
      "a≥3/4"
    ],
    "answer": 2,
    "steps": [
      "代入 O、A 得 c＝0、b＝－2a。因此 MN＝|at²－3at|。",
      "若 a＜0，运动时 t≤0，令 s＝OP＝－t，则 MN＝|a|s(s＋3)，随 s 增大而增大，所有 a＜0 都符合。",
      "若 a＞0，则 t＝OP≥0。MN 在 0≤t≤3 时为 a(3t－t²)，先增至 t＝3/2 再减小。因此整个运动区间要满足 2a≤3/2，得到 0＜a≤3/4。"
    ]
  },
  {
    "id": "yunnan-2024-power-of-root-quadratic-graph",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2024 云南中考 · 第26题（2）",
      "site": "考试卷网 · 2024 云南中考数学卷及解析",
      "url": "https://kaosj.com/papers/2024/07/2024-zhongkao-math-yunnan-f120a2e6b5-paper/",
      "formatting": "据原解答题第（2）问转单选"
    },
    "topic": "利用抛物线零点的方程给高次幂降次",
    "prompt": "抛物线 y＝x²＋bx－1 的对称轴为 x＝3/2。若 m 是抛物线与 x 轴的一个交点横坐标，令 M＝(m⁵－33)/109，M 与 √13/2 的大小关系如何？",
    "options": [
      "M 总小于 √13/2",
      "M 总大于 √13/2",
      "M 总等于 √13/2",
      "取较小零点时 M 较小，取较大零点时 M 较大"
    ],
    "answer": 3,
    "steps": [
      "对称轴给出 b＝－3。由交点处 y＝0，得 m²＝3m＋1。",
      "逐次乘以 m 并降次，得到 m³＝10m＋3、m⁴＝33m＋10、m⁵＝109m＋33，因此 M＝m。",
      "解方程得到 m＝(3±√13)/2。较大根比 √13/2 大 3/2，较小根为负。因此两个零点分别给出小于、大于的结论。"
    ]
  },
  {
    "id": "zhejiang-2024-fixed-spread-variable-endpoint",
    "chapter": 5,
    "source": {
      "type": "中考真题",
      "label": "2024 浙江中考 · 第23题（3）",
      "site": "浙考通 · 2024 浙江中考数学卷及解析",
      "url": "https://zhekaotong.cn/papers/e4bde4b1-a133-479b-8b97-b44d0faea228",
      "formatting": "使用原题第（1）问所得函数，按第（3）问范围要求转单选"
    },
    "topic": "用配方及端点高度确定极差",
    "prompt": "已知 y＝x²＋x＋3，在区间－2≤x≤n 上最大值与最小值之差为 9/4。n 的取值范围是什么？",
    "options": [
      "－1/2≤n≤1",
      "n＝1",
      "－2≤n≤1",
      "n≥－1/2"
    ],
    "answer": 0,
    "steps": [
      "配方得 y＝(x＋1/2)²＋11/4。左端 x＝－2 的函数值是 5，恰好比顶点高 9/4。",
      "若右端 n＜－1/2，整个区间在顶点左侧，最小值大于 11/4，最大值是 5，差小于 9/4。",
      "若 n≥－1/2，最小值就是 11/4。这时要让最大值等于 5，右端必须满足 (n＋1/2)²≤9/4，所以 n≤1。合起来得－1/2≤n≤1。"
    ]
  },
  {
    "id": "guangdong-2026-three-heritage-choices",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 广东中考 · 非遗体验选择题",
      "site": "人人文库 · 2026 中考概率真题汇编（一）",
      "url": "https://www.renrendoc.com/paper/533815651.html",
      "formatting": "据原选择题整理"
    },
    "topic": "枚举两人选到相同项目的组合",
    "prompt": "广东非遗体验设醒狮、广绣、英歌舞三个项目。小晨和小明各自独立、等可能地选一个项目。两人选中同一项目的概率是多少？",
    "options": [
      "1/9",
      "2/9",
      "1/3",
      "2/3"
    ],
    "answer": 2,
    "steps": [
      "两人各有 3 种选法，按先后姓名列出结果，共 3×3＝9 种。",
      "两个选项相同的结果有三种，每个项目各对应一种，因此概率为 3/9＝1/3。"
    ]
  },
  {
    "id": "hubei-2026-famous-towers-draw",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2026 湖北中考 · 名楼游览填空题",
      "site": "人人文库 · 2026 中考概率真题汇编（一）",
      "url": "https://www.renrendoc.com/paper/533815651.html",
      "formatting": "据原填空题转单选"
    },
    "topic": "确定单次随机选择的分母",
    "prompt": "小明在黄鹤楼、岳阳楼、滕王阁、鹳雀楼中随机选一处游览。四处被选到的机会相同，选到黄鹤楼的概率是多少？",
    "options": [
      "1/4",
      "1/3",
      "1/2",
      "3/4"
    ],
    "answer": 0,
    "steps": [
      "有四处景点，每一处对应一种等可能的结果。",
      "符合要求的只有黄鹤楼这一种，所以概率为 1/4。"
    ]
  },
  {
    "id": "henan-2025-oracle-character-cards",
    "chapter": 6,
    "source": {
      "type": "中考真题",
      "label": "2025 河南中考 · 第8题",
      "site": "考试卷网 · 2025 河南中考数学卷",
      "url": "https://kaosj.com/papers/2025/07/2025-zhongkao-math-henan-267fa36134-paper/",
      "formatting": "据原选择题整理"
    },
    "topic": "不放回抽卡并区分指定的两张",
    "prompt": "四张同样的卡片上分别印着甲骨文的美、丽、山、河。背面朝上洗匀后随机抽两张，同时抽到丽和山的概率是多少？",
    "options": [
      "1/12",
      "1/6",
      "1/3",
      "1/4"
    ],
    "answer": 1,
    "steps": [
      "按先后顺序抽取时，第一张有 4 种选择，抽出后第二张有 3 种选择，一共 12 种等可能结果。",
      "符合条件的是先丽后山、先山后丽两种，概率等于 2/12＝1/6。"
    ]
  },
  {
    "id": "wuwei-2025-triangle-from-four-rods-mock",
    "chapter": 6,
    "source": {
      "type": "模拟卷",
      "label": "2025 甘肃武威二模 · 第4题",
      "site": "二一教育 · 2026 中考概率列举法真题与模拟",
      "url": "https://zy.21cnjy.com/25257633",
      "formatting": "据原选择题整理"
    },
    "topic": "枚举三条边并用三角形不等式筛选",
    "prompt": "有四根线段，长度为 3、6、9、11。等可能地选出三根，能围成三角形的概率是多少？",
    "options": [
      "1/4",
      "1/3",
      "2/3",
      "1/2"
    ],
    "answer": 3,
    "steps": [
      "四选三有四组。含 3、6 的两组中，3＋6＝9，既不能与 9 围成三角形，也不能与 11 围成三角形。",
      "另外两组为 (3，9，11)、(6，9，11)，较小两数之和均大于 11。因此概率为 2/4＝1/2。"
    ]
  },
  {
    "id": "liangzhou-2025-signs-absolute-equality-mock",
    "chapter": 6,
    "source": {
      "type": "模拟卷",
      "label": "2025 甘肃凉州区校级二模 · 第3题",
      "site": "二一教育 · 2026 中考概率列举法真题与模拟",
      "url": "https://zy.21cnjy.com/25257633",
      "formatting": "据原选择题整理"
    },
    "topic": "把绝对值的等号条件变成同号计数",
    "prompt": "从－1、2、－3、4 中随机取一个数作 a，再从原来的四个数中随机取一个数作 b，两次互不影响。|a＋b|＝|a|＋|b| 成立的概率是多少？",
    "options": [
      "1/4",
      "1/3",
      "1/2",
      "3/4"
    ],
    "answer": 2,
    "steps": [
      "四个数中没有零，只有 a、b 同号时等号成立。",
      "有 4×4＝16 种有序结果。同为正与同为负各有 2×2＝4 种。因此概率为 8/16＝1/2。"
    ]
  },
  {
    "id": "tianqiao-2025-element-c-among-two-mock",
    "chapter": 6,
    "source": {
      "type": "模拟卷",
      "label": "2025 山东济南天桥区二模 · 第8题",
      "site": "二一教育 · 2026 中考概率列举法真题与模拟",
      "url": "https://zy.21cnjy.com/25257633",
      "formatting": "据原选择题整理"
    },
    "topic": "一组配对里的指定元素是否出现",
    "prompt": "袋中有四个大小相同的小球，分别标着 H、O、C、N。随机取出两个，至少一个标着 C 的概率是多少？",
    "options": [
      "1/2",
      "1/4",
      "1/3",
      "2/3"
    ],
    "answer": 0,
    "steps": [
      "不同的无序二球组合共有 6 种。",
      "含 C 的是 CH、CO、CN，共 3 种，所以概率为 3/6＝1/2。"
    ]
  },
  {
    "id": "zhumadian-2025-both-select-nine-chapters-mock",
    "chapter": 6,
    "source": {
      "type": "模拟卷",
      "label": "2025 河南驻马店模拟 · 第10题",
      "site": "二一教育 · 2026 中考概率列举法真题与模拟",
      "url": "https://zy.21cnjy.com/25257633",
      "formatting": "据原填空题转单选"
    },
    "topic": "区分都抽到指定结果和抽到任意同一本",
    "prompt": "数学阅读月有《九章算术》《孙子算经》《海岛算经》三本选读书。两位同学各自独立随机选一本。两人都选到《九章算术》的概率是多少？",
    "options": [
      "1/3",
      "2/9",
      "1/6",
      "1/9"
    ],
    "answer": 3,
    "steps": [
      "按两位同学的顺序记录，每人有 3 种选择，共 9 种等可能结果。",
      "只有两人同时选中《九章算术》这一种配对符合题意，概率是 1/9。"
    ]
  },
  {
    "id": "sucheng-2025-one-bamboo-painting-mock",
    "chapter": 6,
    "source": {
      "type": "模拟卷",
      "label": "2025 江苏宿城校级一模 · 第17题（2）",
      "site": "二一教育 · 2026 中考概率列举法真题与模拟",
      "url": "https://zy.21cnjy.com/25257633",
      "formatting": "据原解答题第（2）问转单选"
    },
    "topic": "分别计算第一人选中和第二人选中",
    "prompt": "四幅国画的主题是梅、兰、竹、菊，每个主题各一幅。两人依次各随机取一幅临摹，取出后不放回。恰好一人取到竹的概率是多少？",
    "options": [
      "1/4",
      "1/2",
      "2/3",
      "3/4"
    ],
    "answer": 1,
    "steps": [
      "共有 4×3＝12 种等可能的有序选法。若第一人选竹，第二人有 3 种选法。",
      "若第二人选竹，第一人也有 3 种选法。因为只有一幅竹，两种情况不会重叠，合计概率 6/12＝1/2。"
    ]
  },
  {
    "id": "xinbin-2025-different-ball-colors-mock",
    "chapter": 6,
    "source": {
      "type": "模拟卷",
      "label": "2025 辽宁新宾模拟 · 第1题",
      "site": "二一教育 · 2026 中考概率列举法真题与模拟",
      "url": "https://zy.21cnjy.com/25257633",
      "formatting": "据原选择题整理"
    },
    "topic": "放回抽取并分别计算两种颜色的顺序",
    "prompt": "一个盒子里有 1 个黑球、2 个白球。每次随机摸一球，记颜色后放回并混匀，再摸第二次。两次摸到的颜色不同的概率是多少？",
    "options": [
      "2/9",
      "1/3",
      "5/9",
      "4/9"
    ],
    "answer": 3,
    "steps": [
      "把两个白球分别编号，每次都可摸到三个球之一，因此两次有 9 种等可能结果。",
      "先黑后白有 2 种，先白后黑也有 2 种，共 4 种，所以概率为 4/9。"
    ]
  },
  {
    "id": "shibei-2025-uneven-spinners-parity-fair-mock",
    "chapter": 6,
    "source": {
      "type": "模拟卷",
      "label": "2025 山东青岛市北区校级二模 · 第21题（2）",
      "site": "二一教育 · 2026 中考概率列举法真题与模拟",
      "url": "https://zy.21cnjy.com/25257633",
      "formatting": "据原解答题将转盘示意图文字化并转单选"
    },
    "topic": "处理不等面积的扇区并判断游戏公平",
    "prompt": "均匀转盘 A 有四个等面积扇区，标 1、2、3、4。均匀转盘 B 的 240° 扇区标 5，120° 扇区标 6。各转一次，数字和为奇数算小红赢，为偶数算小明赢。指针落在分界线须重转。哪项判断成立？",
    "options": [
      "公平，双方胜率各为 1/2",
      "不公平，小红胜率为 2/3",
      "不公平，小明胜率为 2/3",
      "只有两盘都等分成四块才公平"
    ],
    "answer": 0,
    "steps": [
      "把 B 的 240° 扇区看作两块 120° 扇区。两盘合计有 4×3＝12 种等可能的细分结果。",
      "B 的每个细分扇区对应 A 的两个奇数、两个偶数。无论 B 停在 5 还是 6，奇数和与偶数和各两种，所以两人各有 6 种获胜结果。"
    ]
  }
];
