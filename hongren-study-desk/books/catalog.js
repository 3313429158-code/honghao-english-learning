'use strict';

const classroomBooks = {
  english: {
    name: '六上英语', edition: '沪教牛津 · 彩色手搓版', sheets: 95,
    front: ['封面', '扉页', '致同学', '目录（上）', '目录（下）'],
    // Each run starts with a scan number, a printed page number and its increment.
    numbering: [[6, 1, 1]],
    chapters: [
      [1, '封面与扉页'], [3, '致同学'], [4, '原书目录'],
      [6, 'Unit 1 · 搬到新地方', 'Why do people move to new places?'],
      [18, 'Unit 2 · 艺术', 'Why do we make art?'],
      [30, 'Unit 3 · 保护自己', 'How should we protect ourselves?'],
      [42, 'Unit 4 · 力与运动', 'What makes things move?'],
      [54, 'Unit 5 · 发明', 'How do inventions change our lives?'],
      [66, 'Unit 6 · 城市', 'What is a city?'],
      [78, 'Project 1 · 发明海报'], [80, 'Project 2 · 一日游'],
      [82, '单元自查'], [83, '单词表'], [85, '不规则动词表'], [86, '语法复习表']
    ]
  },
  math: {
    name: '六上数学', edition: '北师大版', sheets: 124,
    front: ['扉页', '版权页', '致同学', '目录（上）', '目录（下）'],
    // The scan contains two copies of p. 93. Its four appendix sheets use odd numbers.
    numbering: [[6, 2, 1], [98, 93, 1], [121, 117, 2]],
    chapters: [
      [1, '扉页与版权页'], [3, '致同学'], [4, '原书目录'],
      [6, '第一单元 · 分数除法'], [15, '第二单元 · 圆'],
      [37, '第三单元 · 用字母表示数（二）'], [48, '综合实践 · 制订节水方案'],
      [53, '第四单元 · 分数的应用'], [61, '第五单元 · 比的认识'],
      [71, '第六单元 · 确定位置'], [77, '数学好玩 · 五子棋'],
      [79, '第七单元 · 百分数的认识与应用（一）'], [90, '第八单元 · 观察物体（二）'],
      [95, '第九单元 · 数据的表示和分析（三）'], [108, '综合实践 · 制订营养食谱'],
      [113, '总复习'], [121, '附页 1'], [122, '附页 2'], [123, '附页 3'], [124, '附页 4']
    ]
  }
};
