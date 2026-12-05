# 教学资料库

按学生查找课堂、作业和学科专题。共用的物理实验、英语小游戏、工作台和独立网页在各自的目录中。

| 分类 | 资料 |
| --- | --- |
| [宏浩 · 初三](honghao/README.md) | 英语日常课、听写与深圳中考真题，数学计算、几何、二次函数与学习工作台 |
| [宏仁 · 六年级](hongren/README.md) | 英语单元复习、写作与测试，数学课内专题、试卷讲评与学习工作台 |
| [梦梦 · 五年级](mengmeng/README.md) | 英语写作、数学应用题、五天闯关与作业讲评 |
| [初中物理](physics/README.md) | 按章节查找实验、互动演示和深圳中考专项 |
| [英语小游戏](games/README.md) | 小游戏合集、单词密库与单词宝库 |
| [工作台](workbenches/README.md) | 花笺内容运营、拼豆图纸制作与学生学习工作台 |
| [独立网页](other-projects/README.md) | 穿戴甲、蛋糕店与猫猫屋 |

## 上课入口

- [按学生和学科浏览全部课件](catalog.html)
- [宏浩课程记录](index.html)
- [打开原来的上课网站](https://yuan17377374946-cpu.github.io/honghao-english-learning/)

## 本地运行

在仓库根目录运行以下命令。打开 `http://localhost:8000/catalog.html` 可使用带音频、题库和互动内容的完整课堂网页。

```bash
python -m http.server 8000
```

## 维护资料

- [宏浩学习工作台说明](docs/STUDY-DESK.md)
- [Supabase 数据表](shared/supabase-schema.sql)
- [题库维护工具](tools/)和[已有测试](tests/)
