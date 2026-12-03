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
  }
};
