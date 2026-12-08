'use strict';

const inverseWording = [
  label => `下列哪一个情境符合「${label}」？`,
  label => `要找一个「${label}」的例子，应该选择哪项？`,
  label => `逐项判断，哪一项可以归入「${label}」？`,
];

const sameWording = [
  '与下列情境归为同一类的是哪项？',
  '比较判断依据，与下列情境相同的是哪项？',
  '哪项与下面情境对应同一个判断结果？',
];

function appendTopicQuestions(chapterList, text) {
  let chapter;
  let group;

  for (const line of text.trim().split('\n')) {
    if (!line.trim()) continue;
    const [title, ...rest] = line.split('|');
    if (title.startsWith('#')) {
      chapter = chapterList[Number(title.slice(1)) - 1];
    } else if (title.startsWith('@')) {
      group = { topic: title.slice(1), hint: rest[0], categories: [] };
    } else {
      const [reason, ...cases] = rest;
      group.categories.push({ label: title, reason, cases });
      if (group.categories.length === 4) createTopicQuestions(chapter, group);
    }
  }
}

function createTopicQuestions(chapter, { topic, hint, categories }) {
  const numeric = /^[\d]/.test(categories[0].label);
  const labels = categories.map(category => category.label);
  for (const [groupIndex, category] of categories.entries()) {
    const distractorCategories = categories.filter(other => other !== category);
    const labelDistractors = labels.filter(label => label !== category.label);

    function add(level, prompt, correct, distractors, explanation) {
      chapter.questions.push({
        id: `${chapter.id}-${chapter.questions.length + 1}`,
        chapter: chapter.id,
        topic,
        level,
        stem: `【${topic}】${prompt}`,
        options: [correct, ...distractors],
        hint,
        explanation,
      });
    }

    category.cases.forEach((example, index) => {
      const comparableCases = distractorCategories.map((other, otherIndex) =>
        other.cases[(index + groupIndex + otherIndex) % other.cases.length],
      );
      const explanation = `${category.reason} 本题对应「${category.label}」。`;
      const resultQuestion = numeric ? '按题中条件计算，答案是多少？' : '按题干所问，下列哪一项最贴切？';
      add('基础', `${example} ${resultQuestion}`, category.label, labelDistractors, explanation);
      add('提升', inverseWording[index](category.label), example, comparableCases, explanation);
      const relatedExample = category.cases[(index + 1) % category.cases.length];
      add(
        '提升',
        `${sameWording[index]} ${example}`,
        relatedExample,
        comparableCases,
        `两种情境都对应「${category.label}」。${category.reason}`,
      );
    });
  }
}
