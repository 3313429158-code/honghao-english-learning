'use strict';

window.HongrenRewards = (() => {
  const key = 'hongren.spirit-garden.v1';
  const event = 'hongren-rewards-change';
  const dailyPoints = 20;
  const diamondInterval = 3;
  const perfectMathReward = Object.freeze({ points: 20, diamonds: 1 });
  const tasks = {
    paper: '提交一组语法题或一大题试卷',
    words: '玩完一轮单词邮局或生词修理铺',
    review: '做完一道工作台错题重练',
    city: '完成第六单元城市探险队的一站'
  };
  const foods = [
    { id: 'dew', name: '甜露冻', icon: '🍮', currency: 'points', cost: 5, growth: 2 },
    { id: 'berry', name: '晴露莓', icon: '🫐', currency: 'points', cost: 10, growth: 4 },
    { id: 'melon', name: '蜜糖瓜', icon: '🍈', currency: 'points', cost: 15, growth: 7 },
    { id: 'cake', name: '蜂蜜松饼', icon: '🥞', currency: 'points', cost: 20, growth: 10 },
    { id: 'fruit', name: '星芒果', icon: '⭐', currency: 'diamonds', cost: 1, growth: 18 },
    { id: 'apple-chip', name: '苹果脆片', icon: '🍎', currency: 'points', cost: 3, growth: 2 },
    { id: 'carrot-roll', name: '胡萝卜卷', icon: '🥕', currency: 'points', cost: 6, growth: 3 },
    { id: 'seaweed-bun', name: '海苔饭团', icon: '🍙', currency: 'points', cost: 8, growth: 4 },
    { id: 'blueberry-yogurt', name: '蓝莓酸奶', icon: '🥛', currency: 'points', cost: 11, growth: 5 },
    { id: 'bamboo-cookie', name: '竹叶饼干', icon: '🥠', currency: 'points', cost: 13, growth: 6 },
    { id: 'peach-jelly', name: '蜜桃果冻', icon: '🍑', currency: 'points', cost: 16, growth: 8 },
    { id: 'corn-bowl', name: '玉米浓汤', icon: '🌽', currency: 'points', cost: 18, growth: 9 },
    { id: 'moon-parfait', name: '月光芭菲', icon: '🍨', currency: 'diamonds', cost: 1, growth: 18 }
  ];
  const pets = [
    { id: 'sprout', name: '芽芽', species: '叶翼兽', icon: '🌱', accent: '#d9edb2', cost: 0, favorite: 'berry' },
    { id: 'bunny', name: '雪球', species: '云朵兔', icon: '🐰', accent: '#f6dce8', cost: 0, favorite: 'carrot-roll' },
    { id: 'otter', name: '啵啵', species: '海浪水獭', icon: '🦦', accent: '#cdecef', cost: 12, favorite: 'seaweed-bun' },
    { id: 'fox', name: '橘灯', species: '火尾狐', icon: '🦊', accent: '#f8dfbc', cost: 20, favorite: 'peach-jelly' },
    { id: 'panda', name: '团团', species: '竹影熊猫', icon: '🐼', accent: '#dfe8c1', cost: 28, favorite: 'bamboo-cookie' },
    { id: 'owl', name: '月羽', species: '月光猫头鹰', icon: '🦉', accent: '#e8dcf5', cost: 36, favorite: 'blueberry-yogurt' }
  ];
  const decorations = [
    { id: 'lamp', name: '蘑菇夜灯', icon: '🍄', currency: 'points', cost: 15, description: '在草地左边亮起一盏小灯' },
    { id: 'chime', name: '星星风铃', icon: '🌟', currency: 'diamonds', cost: 1, description: '挂在树枝上，风一吹就摇起来' },
    { id: 'pond', name: '荷叶池', icon: '🪷', currency: 'points', cost: 25, description: '在草地右边放一口小池塘' }
  ];
  const stages = [
    { name: '灵兽蛋', min: 0, description: '蛋壳上长出了两片小叶子。' },
    { name: '破壳', min: 10, description: '刚从蛋壳钻出来，额头有两片嫩芽。' },
    { name: '幼年', min: 30, description: '背上长出了叶翼，尾巴也变长了。' },
    { name: '成年', min: 70, description: '戴上金叶冠，成为森林守护兽。' }
  ];
  const petBadges = [
    { id: 'hatch', name: '破壳之星', stage: 1 },
    { id: 'favorite', name: '默契之心' },
    { id: 'adult', name: '成年守护', stage: 3 }
  ];
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit'
  });
  const dayKey = () => {
    const parts = Object.fromEntries(formatter.formatToParts(new Date()).map(({ type, value }) => [type, value]));
    return parts.year + '-' + parts.month + '-' + parts.day;
  };
  const shiftDay = (day, offset) => {
    const date = new Date(day + 'T00:00:00Z');
    date.setUTCDate(date.getUTCDate() + offset);
    return date.toISOString().slice(0, 10);
  };
  const get = () => ({
    points: 0, diamonds: 0, growth: 0, bag: {}, days: {}, petName: '芽芽', owned: [], placed: [],
    ...JSON.parse(localStorage.getItem(key) ?? 'null')
  });

  function streak(days, day = dayKey()) {
    if (!days[day]?.checked) day = shiftDay(day, -1);
    let length = 0;
    while (days[day]?.checked) {
      length++;
      day = shiftDay(day, -1);
    }
    return length;
  }
  const announce = () => window.dispatchEvent(new Event(event));
  window.addEventListener('storage', (e) => {
    if (e.key === key || e.key === null) announce();
  });

  async function update(mutate) {
    const save = () => {
      const state = get();
      const result = mutate(state);
      if (result) {
        localStorage.setItem(key, JSON.stringify(state));
        announce();
      }
      return result;
    };
    return navigator.locks ? navigator.locks.request(key, save) : save();
  }
  function markTask(task) {
    if (!Object.hasOwn(tasks, task)) return;
    const day = dayKey();
    return update((state) => {
      const record = state.days[day] ??= { tasks: [], checked: false };
      if (record.tasks.includes(task)) return false;
      record.tasks.push(task);
      return true;
    });
  }
  function mathRewardRecord(state, task, day) {
    const record = state.mathPerfect?.[day]?.[task];
    if (!record || Number.isInteger(record.points)) return record;
    // Older versions stored a flag or attempt number after paying 10 points and one diamond.
    return { points: 10, diamonds: 1 };
  }
  function awardMath(task, day, correct, attempt, extra = 0) {
    if (!['mental', 'quantity'].includes(task) || day !== dayKey() ||
        !Number.isInteger(correct) || correct < 0 || correct > 10 ||
        !Number.isInteger(extra) || extra < 0 || extra > (task === 'mental' ? 5 : 0) || correct + extra === 0) return false;
    const {points:basePoints, diamonds} = correct === 10 ? perfectMathReward : {points: correct, diamonds: 0};
    const points = basePoints + extra;
    return update((state) => {
      const previous = mathRewardRecord(state, task, day);
      const addedPoints = points - (previous?.points ?? 0);
      if (addedPoints <= 0) return false;
      const addedDiamonds = diamonds - (previous?.diamonds ?? 0);
      const ledger = state.mathPerfect ??= {};
      const earned = ledger[day] ??= {};
      earned[task] = { points, diamonds, attempt, addedPoints, addedDiamonds };
      state.points += addedPoints;
      state.diamonds += addedDiamonds;
      return true;
    });
  }
  const stationeryQuestions = new Set(["stock","regular-sale","promotion","coupon-order","checkout","discount-sign","raise-price","original-price","purchase-price","savings-interest","compare-deposits"]);
  function awardStationeryQuestion(question, day = dayKey()) {
    if (!stationeryQuestions.has(question) || day !== dayKey()) return false;
    return update((state) => {
      const ledger = state.stationeryScores ??= {};
      const earned = ledger[day] ??= {};
      if (Object.hasOwn(earned, question)) return false;
      earned[question] = true;
      state.points += 1;
      return true;
    });
  }
  // Each scenario and direction is eligible once per Shanghai calendar day.
  function awardSwapXQuestion(question, day = dayKey()) {
    if (typeof question !== 'string' || !/^\d{1,2}:[01]$/.test(question) ||
        Number(question.split(':')[0]) >= 24 || day !== dayKey()) return false;
    return update((state) => {
      const ledger = state.swapXScores ??= {};
      const earned = ledger[day] ??= {};
      if (Object.hasOwn(earned, question)) return false;
      earned[question] = true;
      state.points += 2;
      return true;
    });
  }
  function recordEnglishDailyAnswer(day, questionIds, index, answer, correct) {
    if (day !== dayKey() || !Array.isArray(questionIds) || ![5, 15].includes(questionIds.length) ||
        !questionIds.every((id) => typeof id === 'string' && /^u[1-5]-[a-z-]+$/.test(id)) ||
        new Set(questionIds).size !== questionIds.length ||
        [1, 2, 3, 4, 5].some((unit) =>
          questionIds.filter((id) => id.startsWith('u' + unit + '-')).length !== questionIds.length / 5) ||
        !Number.isInteger(index) || index < 0 || index >= questionIds.length ||
        typeof answer !== 'string' || !answer.trim() || answer.length > 150 ||
        typeof correct !== 'boolean') return false;

    return update((state) => {
      const ledger = state.englishDaily ??= {};
      const run = ledger[day] ??= { questionIds, answers: [] };
      if (run.answers.length !== index || run.questionIds.length !== questionIds.length ||
          run.questionIds.some((id, position) => id !== questionIds[position])) return false;
      run.answers.push({ answer, correct });
      if (correct) state.points += 2;
      return true;
    });
  }
  function recordDialogueDeskAnswers(stage, submissions) {
    const sizes = { reply: 4, ask: 4, thread: 5, u4: 5, u5: 5 };
    const isSpiral = typeof stage === 'string' && /^spiral-u[1-5]-[a-z][a-z0-9-]*$/.test(stage);
    if (!Array.isArray(submissions) || (!isSpiral && !Object.hasOwn(sizes, stage))) return false;
    const isQuick = stage === 'reply' || stage === 'ask';
    const isPractice = isSpiral || isQuick || stage === 'thread';
    const size = isSpiral ? submissions.length : sizes[stage];
    const optionCount = isQuick ? 3 : isSpiral || stage === 'thread' ? 6 : 5;
    if (isSpiral && (size < 1 || size > 5)) return false;
    if (submissions.length !== (isQuick ? 1 : size) ||
        new Set(submissions.map((entry) => entry.index)).size !== submissions.length ||
        !submissions.every(({ index, choice, correct }) => Number.isInteger(index) && index >= 0 && index < size &&
          Number.isInteger(choice) && choice >= 0 && choice < optionCount && typeof correct === 'boolean')) return false;

    return update((state) => {
      const desk = state.dialogueDesk ??= {};
      const answers = desk[stage] ??= {};
      if (submissions.some(({ index }) => Object.hasOwn(answers, index))) return false;
      for (const { index, choice, correct } of submissions) answers[index] = { choice, correct };
      const points = isPractice ? 2 * submissions.filter(({ correct }) => correct).length : 0;
      state.points += points;
      return { points };
    });
  }
  function recordDialogueBalloonAnswer(stage, size, index, choice, correct) {
    const quick = stage === 'reply' || stage === 'ask';
    const spiral = typeof stage === 'string' && /^spiral-u[1-5]-[a-z][a-z0-9-]*$/.test(stage);
    if (!quick && stage !== 'thread' && !spiral) return false;
    if (!Number.isInteger(size) || size < 1 || size > 5 || (!spiral && size !== (quick ? 4 : 5)) ||
        !Number.isInteger(index) || index < 0 || index >= size ||
        !Number.isInteger(choice) || choice < 0 || choice >= (quick ? 3 : 6) || typeof correct !== 'boolean') return false;

    return update((state) => {
      const desk = state.dialogueDesk ??= {};
      const answers = desk[stage] ??= {};
      const first = answers[index];
      if (first) {
        if (correct && !first.correct && !first.solved) first.solved = true;
        else return false;
        return { points: 0 };
      }
      answers[index] = { choice, correct, solved: correct };
      const points = correct ? 2 : 0;
      state.points += points;
      return { points };
    });
  }
  const pointsPerPaperQuestion = 5;
  const unit6Grammar = {
    required: ['g15', 'g16', 'g17', 'g18'],
    practice: Array.from({ length: 126 }, (_, index) => 'g' + (index + 19))
  };
  const unit6Stations = [
    { required: ['w4', 'w6', 'w7', 'w8'], practice: ['w1', 'w2', 'w3', 'w5', 'w9', 'w10', 'w11'] },
    { required: ['s2', 's3', 's5', 's6'], practice: ['s1', 's4', 's7'] },
    { required: ['r5', 'r6', 'r7', 'r3'], practice: ['r1', 'r2', 'r4'] },
    unit6Grammar,
    { required: ['g1', 'g5', 'g8', 'g11'], practice: ['g2', 'g3', 'g4', 'g6', 'g7', 'g9', 'g10', 'g12', 'g13', 'g14'] },
    { required: ['l1', 'l2', 'l3', 'l4'], practice: [] },
    { required: ['t2', 'u1', 'u2', 'u3'], practice: ['t1'] }
  ];
  function awardUnit6CityQuestion(id) {
    const station = unit6Stations.find(({ required, practice }) => required.includes(id) || practice.includes(id));
    if (!station) return false;
    return update((state) => {
      const earned = state.unit6CityScores ??= {};
      if (Object.hasOwn(earned, id)) return false;
      earned[id] = true;
      state.points += 2;
      if (station.required.every((question) => earned[question])) {
        const day = state.days[dayKey()] ??= { tasks: [], checked: false };
        if (!day.tasks.includes('city')) day.tasks.push('city');
      }
      return 2;
    });
  }
  function deductUnit6GrammarPoint(id) {
    if (!unit6Grammar.required.includes(id) && !unit6Grammar.practice.includes(id)) return false;
    return update((state) => {
      if (state.points <= 0) return 0;
      state.points = Math.max(0, state.points - 1);
      return 1;
    });
  }
  function recordMetroPoints(oldScore, moves) {
    if (!Number.isSafeInteger(oldScore) || oldScore < 0 || !Array.isArray(moves)) return false;
    return update((state) => {
      const history = state.metroMoves ??= {};
      let changed = false;
      if (!state.metroPointsTransferred) {
        state.points += oldScore;
        state.metroPointsTransferred = true;
        changed = true;
      }
      for (const {id, delta} of moves) {
        if (typeof id !== 'string' || !/^[A-Za-z0-9_:-]{1,110}$/.test(id)
            || (delta !== 2 && delta !== -1) || Object.hasOwn(history, id)) continue;
        history[id] = true;
        state.points = Math.max(0, state.points + delta);
        changed = true;
      }
      return changed;
    });
  }
  // The six-unit Word Trek used an isolated wallet. Migrate that balance once,
  // then settle durable per-attempt receipts in the shared garden wallet.
  function recordWordTrekBatch(legacy, moves) {
    if (!Number.isSafeInteger(legacy) || legacy < 0 || !Array.isArray(moves) || moves.length > 500 ||
        !moves.every(m => m && typeof m.id === 'string' && /^wt-[0-9a-z]+-[0-9a-z]+-[0-9a-z]+$/.test(m.id) &&
          m.id.length <= 100 && [2,-5].includes(m.delta))) return false;
    return update(state => {
      if (!state.wordTrekLegacyTransferred) {
        state.points += legacy;
        state.wordTrekLegacyTransferred = true;
      }
      const ledger = state.wordTrekScores ??= {};
      const receipts = {};
      for (const {id,delta} of moves) {
        if (!Object.hasOwn(ledger,id)) {
          const before=state.points;
          state.points=Math.max(0,before+delta);
          ledger[id]={delta:state.points-before,requestedDelta:delta,date:dayKey()};
        }
        receipts[id]=ledger[id].delta;
      }
      return {points:state.points,receipts};
    });
  }
  // Word Champion: one settlement per attempt; replay is a new attempt.
  // Keep the same locked wallet and emit the standard reward-change event.
  function recordWordChampionAnswer(id, delta) {
    if (typeof id !== 'string' ||
        !/^wc-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}-[0-9]{1,3}$/.test(id) ||
        ![2, 0, -5, -10].includes(delta)) return false;
    // Older tabs still request -10. Charge the current penalty and preserve the receipt format.
    const appliedDelta = delta === -10 ? -5 : delta;
    return update((state) => {
      const ledger = state.wordChampionScores ??= {};
      if (Object.hasOwn(ledger, id)) return ledger[id];
      const before = Number.isFinite(state.points) ? Math.max(0, state.points) : 0;
      state.points = Math.max(0, before + appliedDelta);
      ledger[id] = { requestedDelta: delta, delta: state.points - before, date: dayKey() };
      return ledger[id];
    });
  }
  // Unit 1 final review: settle each unique question (including its variant) once.
  // Unit 2 classroom review: first independent response per question; repeat corrections are practice only.
  function recordUnit2ReviewAnswer(id, answer, correct) {
    const match = typeof id === 'string' && /^u2-(w|p|g|s|r)(\d{2})$/.exec(id);
    const sizes = { w: 40, p: 26, g: 26, s: 18, r: 14 };
    if (!match || +match[2] < 1 || +match[2] > sizes[match[1]] ||
      typeof answer !== 'string' || answer.length > 300 || typeof correct !== 'boolean') return false;
    return update(state => {
      const ledger = state.unit2ReviewScores ??= {};
      if (Object.hasOwn(ledger, id)) return false;
      const before = state.points;
      state.points = Math.max(0, before + (correct ? 2 : -5));
      return ledger[id] = { answer, correct, delta: state.points - before, date: dayKey() };
    });
  }
  // Units 5 and 6 share one stable ledger across the route and workbook.
  function recordUnit56ReviewAnswer(id, correct) {
    if (!Number.isInteger(id) || id < 0 || id >= 393 || typeof correct !== 'boolean') return false;
    return update(state => {
      const ledger = state.unit56ReviewScores ??= {};
      if (Object.hasOwn(ledger, id)) return false;
      const before = state.points;
      state.points = Math.max(0, before + (correct ? 2 : -5));
      return ledger[id] = { correct, delta: state.points - before, date: dayKey() };
    });
  }
  // Final English exam training: once per stable item, shared with spirit garden.
  function recordFinalEnglishAnswer(id, answer, correct) {
    if (typeof id !== 'string' || !/^final26-\d{3}$/.test(id) || +id.slice(-3) < 1 ||
        +id.slice(-3) > 501 || (+id.slice(-3) >= 81 && +id.slice(-3) <= 90) ||
        (+id.slice(-3) >= 106 && +id.slice(-3) <= 117) || typeof answer !== 'string' || !answer.trim() ||
        answer.length > 5000 || typeof correct !== 'boolean') return false;
    return update(state => {
      const ledger = state.finalEnglishScores ??= {};
      if (Object.hasOwn(ledger, id)) return false;
      const before = state.points;
      state.points = Math.max(0, before + (correct ? 2 : -5));
      const day = dayKey();
      const record = state.days[day] ??= { tasks: [], checked: false };
      if (!record.tasks.includes('paper')) record.tasks.push('paper');
      return ledger[id] = { answer, correct, delta: state.points - before, date: day };
    });
  }
  function recordUnit1ReviewAnswer(id, choice, correct) {
    if (typeof id !== 'string' || !/^u1-(w|p|g|s|r)\d{2}(?:-v)?$/.test(id) ||
        !Number.isInteger(choice) || choice < 0 || choice > 3 || typeof correct !== 'boolean') return false;
    return update((state) => {
      const ledger = state.unit1ReviewScores ??= {};
      if (Object.hasOwn(ledger, id)) return false;
      const before = state.points;
      state.points = Math.max(0, before + (correct ? 2 : -5));
      ledger[id] = { choice, correct, delta: state.points - before, date: dayKey() };
      return ledger[id];
    });
  }
  // Award the first recorded attempt of each Unit 6 city-writing question once.
  // Independent writing is teacher-assessed and is not auto-awarded.
  function recordUnit6WritingAnswers(submissions) {
    const sizes = { words: 24, phrases: 24, sentences: 26, errors: 20, reading: 5, writing: 2 };
    if (!Array.isArray(submissions) || submissions.length > 101 ||
        !submissions.every(({id, correct, delta}) => {
          const match = typeof id === 'string' && /^(words|phrases|sentences|errors|reading|writing)-(\d{1,2})$/.exec(id);
          return !!match && Number(match[2]) < sizes[match[1]] &&
            String(Number(match[2])) === match[2] && typeof correct === 'boolean' &&
            (delta === undefined || (correct ? delta === 2 : delta === -1 || delta === -10));
        }) || new Set(submissions.map(({id}) => id)).size !== submissions.length) return false;
    return update((state) => {
      const ledger = state.unit6WritingScores ??= {};
      let changed = false;
      for (const {id, correct, delta: submittedDelta} of submissions) {
        if (Object.hasOwn(ledger, id)) continue;
        const delta = submittedDelta ?? (correct ? 2 : -1);
        ledger[id] = {correct, delta};
        state.points = Math.max(0, state.points + delta);
        changed = true;
      }
      return changed;
    });
  }
  function awardPaperQuestions(questionIds) {
    if (!questionIds.length) return Promise.resolve(0);
    return update((state) => {
      const earned = state.paperScores ??= {};
      let points = 0;
      for (const id of questionIds) {
        const originalId = id.replace(/^(percent-paper\.[AB]\.\d+\.\d+)\.\d+$/, '$1');
        if (Object.hasOwn(earned, id) || Object.hasOwn(earned, originalId)) continue;
        earned[id] = true;
        points += pointsPerPaperQuestion;
      }
      state.points += points;
      return points;
    });
  }
  function checkIn() {
    return update((state) => {
      const day = dayKey();
      const record = state.days[day];
      if (record?.checked) throw new Error('今天已经打卡，明天再来。');
      if (!record?.tasks.length) throw new Error('先完成一项学习任务，再来打卡。');
      record.checked = true;
      const diamonds = Number(streak(state.days, day) % diamondInterval === 0);
      state.points += dailyPoints;
      state.diamonds += diamonds;
      return { points: dailyPoints, diamonds };
    });
  }
  const stageIndex = (growth) => stages.findLastIndex((stage) => growth >= stage.min);
  function buy(food) {
    return update((state) => {
      if (state[food.currency] < food.cost) throw new Error('余额不足，完成学习打卡后再来兑换。');
      state[food.currency] -= food.cost;
      state.bag[food.id] = (state.bag[food.id] ?? 0) + 1;
      return '已把' + food.name + '放进背包。';
    });
  }
  function activePet(state) {
    const id = state.activePetId;
    if (id && state.companions?.[id] && pets.some((pet) => pet.id === id)) return id;
    return 'sprout';
  }
  function petProgress(state, id = activePet(state)) {
    return id === 'sprout' ? { name: state.petName, growth: state.growth } : state.companions?.[id];
  }
  function earnedPetBadges(state, id) {
    const progress = petProgress(state, id);
    if (!progress) return [];
    return petBadges.filter((badge) => badge.stage === undefined
      ? state.favoriteFed?.[id] === true
      : progress.growth >= stages[badge.stage].min);
  }
  function selectPet(id) {
    const pet = pets.find((entry) => entry.id === id);
    if (!pet) throw new Error('这只灵兽不在图鉴里。');
    return update((state) => {
      const adopted = !petProgress(state, id);
      if (adopted) {
        if (state.points < pet.cost) throw new Error('积分还不够，先做几题再来领养。');
        state.points -= pet.cost;
        const companions = state.companions ??= {};
        companions[id] = { name: pet.name, growth: 0 };
      }
      state.activePetId = id;
      return adopted ? '领养成功！' + pet.name + '有新家啦。' : '已切换到' + petProgress(state, id).name + '。';
    });
  }
  function feed(food, targetId) {
    return update((state) => {
      const id = targetId ?? 'sprout';
      const progress = petProgress(state, id);
      if (!progress) throw new Error('先领养这只灵兽，再给它喂食。');
      if (!state.bag[food.id]) throw new Error('背包里没有这份食物。');
      const before = stageIndex(progress.growth);
      const badgesBefore = earnedPetBadges(state, id);
      const favorite = pets.find((pet) => pet.id === id)?.favorite === food.id;
      const growth = food.growth + (favorite ? 2 : 0);
      state.bag[food.id]--;
      const nextGrowth = progress.growth + growth;
      if (id === 'sprout') state.growth = nextGrowth;
      else progress.growth = nextGrowth;
      if (favorite) {
        const favoriteFed = state.favoriteFed ??= {};
        favoriteFed[id] = true;
      }
      const after = stageIndex(nextGrowth);
      const evolved = after > before;
      const change = evolved ? (before === 0 ? '灵兽破壳啦！ ' : '灵兽长大啦！ ') : '';
      const newBadges = earnedPetBadges(state, id).filter((badge) => !badgesBefore.includes(badge));
      return { message: change + '喂了' + progress.name + '一份' + food.name + '，成长值 +' + growth
        + (favorite ? '（最爱食物）' : ''), evolved, growth, favorite, newBadges, targetId: id };
    });
  }
  function buyDecoration(item) {
    return update((state) => {
      if (state.owned.includes(item.id)) throw new Error('你已经有这件装饰了。');
      if (state[item.currency] < item.cost) throw new Error('余额不足，打卡攒一攒再来。');
      state[item.currency] -= item.cost;
      state.owned.push(item.id);
      return '已兑换' + item.name + '，点「摆上」就能看到它。';
    });
  }
  function toggleDecoration(item) {
    return update((state) => {
      if (!state.owned.includes(item.id)) throw new Error('先兑换这件装饰，再把它摆上。');
      const existing = state.placed.indexOf(item.id);
      if (existing >= 0) {
        state.placed.splice(existing, 1);
        return '已收起' + item.name + '。';
      }
      state.placed.push(item.id);
      return '已摆上' + item.name + '。';
    });
  }
  function rename(value, targetId) {
    const name = value.trim();
    if (!name || Array.from(name).length > 12 || /[\p{Cc}\p{Cf}]/u.test(name)) {
      throw new Error('名字请填 1 到 12 个字。');
    }
    return update((state) => {
      const id = targetId ?? 'sprout';
      const progress = petProgress(state, id);
      if (!progress) throw new Error('先领养这只灵兽。');
      if (id === 'sprout') state.petName = name;
      else progress.name = name;
      return name;
    });
  }
  return {
    event, dayKey, shiftDay, get, streak, stages, stageIndex, tasks, foods, pets, petBadges, earnedPetBadges, activePet, petProgress, selectPet, decorations, dailyPoints,
    diamondInterval, perfectMathReward, mathRewardRecord, awardMath, awardStationeryQuestion, awardSwapXQuestion, recordEnglishDailyAnswer, recordDialogueDeskAnswers, recordDialogueBalloonAnswer, awardUnit6CityQuestion, deductUnit6GrammarPoint, recordMetroPoints, recordWordTrekBatch, recordWordChampionAnswer, recordUnit1ReviewAnswer, recordUnit2ReviewAnswer, recordUnit56ReviewAnswer, recordFinalEnglishAnswer, recordUnit6WritingAnswers, awardPaperQuestions, markTask, checkIn, buy, feed, buyDecoration, toggleDecoration, rename
  };
})();
