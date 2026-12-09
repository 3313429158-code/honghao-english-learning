'use strict';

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

function inversePrompt(quantity, label, index) {
  if (quantity) {
    return [
      `计算${quantity}，下列哪一项的结果是 ${label}？`,
      `分别求出${quantity}。哪一项正好得到 ${label}？`,
      `按各项所给的条件求${quantity}，哪一项能得到 ${label}？`,
    ][index];
  }
  return [
    `下列哪一项直接体现「${label}」？`,
    `要找与「${label}」相符的例子，应该选哪一项？`,
    `按题中所述的条件，哪项可以判断为「${label}」？`,
  ][index];
}

function createTopicQuestions(chapter, { topic, hint, categories }) {
  const calculation = calculationNotes.get(topic);
  const quantity = calculation?.quantity;
  const directPrompt = quantity ? `${quantity}是多少？` : topicGuidance[topic];
  const labelOptions = categories.map(category => category.label);
  const noteFor = (categoryIndex, caseIndex) =>
    calculation?.rows[categoryIndex][caseIndex] ??
    topicCaseNotes[topic]?.[categoryIndex][caseIndex] ??
    categories[categoryIndex].reason;

  for (const [groupIndex, category] of categories.entries()) {
    const otherGroups = categories.map((_, index) => index).filter(index => index !== groupIndex);
    const distractorLabels = labelOptions.filter(label => label !== category.label);
    const labelNotes = calculation ? undefined : [category.reason, ...otherGroups.map(i => categories[i].reason)];

    function add(level, stem, options, explanation, optionNotes) {
      chapter.questions.push({
        id: `${chapter.id}-${chapter.questions.length + 1}`,
        chapter: chapter.id,
        topic: topicReviewName[topic] ?? topic,
        level,
        stem,
        conditions: calculation?.conditions,
        options,
        hint,
        explanation,
        optionNotes,
      });
    }

    category.cases.forEach((example, index) => {
      const alternatives = otherGroups.map((other, order) => ({
        group: other,
        index: (index + groupIndex + order) % categories[other].cases.length,
      }));
      const choices = alternatives.map(other => categories[other.group].cases[other.index]);
      const wrongNotes = alternatives.map(other => {
        const note = noteFor(other.group, other.index);
        return calculation ? note : `对应「${categories[other.group].label}」。${note}`;
      });
      const explanation = noteFor(groupIndex, index);
      add(
        '基础',
        `${example}\n${directPrompt}`,
        [category.label, ...distractorLabels],
        explanation,
        labelNotes,
      );
      add(
        '提升',
        inversePrompt(quantity, category.label, index),
        [example, ...choices],
        explanation,
        [explanation, ...wrongNotes],
      );

      const related = (index + 1) % category.cases.length;
      const relatedNote = noteFor(groupIndex, related);
      const compare = quantity
        ? `比较「${quantity}」，哪个选项与下列情境的计算结果相同？`
        : `按「${topicReviewName[topic] ?? topic}」的判断标准，哪一项和下面情境属于同一类？`;
      const comparison = calculation
        ? `先算题干：${explanation}\n再算正确选项：${relatedNote}`
        : explanation === relatedNote
          ? `题干和正确选项都体现「${category.label}」。${explanation}`
          : `题干：${explanation}\n正确选项：${relatedNote}`;
      add(
        '提升',
        `${compare}\n${example}`,
        [category.cases[related], ...choices],
        comparison,
        [relatedNote, ...wrongNotes],
      );
    });
  }
}

const topicReviewName = {
  '等密度下比较质量或体积': '质量、体积与密度的变化',
};
