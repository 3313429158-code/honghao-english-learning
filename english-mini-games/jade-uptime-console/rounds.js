const stories = [
  [['东桅信标', 'terrace beacon', 'shining'], ['云阶信标', 'stairway beacon', 'flashing'], ['北塔发光环', 'north tower ring', 'glowing']],
  [['云池抽水机', 'cloud pump', 'running'], ['山门风扇', 'gate fan', 'spinning'], ['山谷换气扇', 'valley fan', 'turning']],
  [['西廊风轮', 'wind wheel', 'turning'], ['雾窗换气阀', 'air vent', 'working'], ['松台水轮', 'water wheel', 'turning']],
  [['飞桥升降台', 'bridge lift', 'working'], ['悬崖起重臂', 'cliff crane', 'lifting crates'], ['东门货梯', 'east gate lift', 'running']],
  [['天井冷却槽', 'cooling unit', 'running'], ['栈桥风闸', 'dock fan', 'working'], ['飞舟散热扇', 'airship fan', 'spinning']],
  [['工坊充能台', 'workshop charger', 'charging a battery'], ['机巧巷修表台', 'clockwork bench', 'testing a new clock'], ['飞巢充能槽', 'nest charger', 'charging a battery']],
  [['西仓摆轮', 'storehouse wheel', 'spinning'], ['水楼调流器', 'water gate motor', 'running'], ['风台平衡器', 'wind platform', 'turning']],
  [['悬桥指路灯', 'bridge light', 'flashing'], ['松林索道灯', 'cable car lamp', 'shining'], ['门廊警示灯', 'porch light', 'blinking']],
  [['南塔雾号', 'south tower station', 'sending signals'], ['雁哨收讯器', 'hilltop station', 'receiving signals'], ['长桥观测所', 'bridge station', 'recording the weather']],
  [['山台护苗机', 'garden sprinkler', 'watering the seedlings'], ['浅云花圃', 'flower bed pump', 'pumping water'], ['亭边滴灌器', 'greenhouse system', 'watering the plants']],
  [['层云测风台', 'wind station', 'tracking the wind'], ['山口测雨仪', 'rain gauge', 'recording rainfall'], ['竹岗读数站', 'bamboo hill station', 'taking readings']],
  [['云崖回声站', 'cliff station', 'recording bird calls'], ['栈道识云镜', 'sky camera', 'taking cloud photos'], ['杉林感温台', 'forest station', 'tracking the temperature']],
  [['浮城机巧钟', 'floating city clock', 'ticking'], ['青瓦摆钟', 'pagoda clock', 'ticking'], ['百叶转钟', 'lobby clock', 'running']],
  [['鸢舍发条', 'clockwork bird', 'turning its head'], ['曲楼机械鱼', 'mechanical fish', 'swimming'], ['走廊清洁机', 'cleaning machine', 'sweeping']],
  [['曲桥旧齿环', 'old gear', 'turning'], ['船坞玻璃轮', 'dock wheel', 'spinning'], ['翠台小水泵', 'jade pump', 'running']],
  [['晨场雁翼引擎', 'airship engine', 'running'], ['树梢干燥箱', 'drying unit', 'drying the tea leaves'], ['青铜温室', 'greenhouse heater', 'warming the room']],
];

export const chapters = ['整点巡检', '分钟读数', '连续值守', '钟面表达'];

const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const chineseDays = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
const units = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

function numberWord(n) {
  if (n < 20) return units[n];
  return tens[Math.floor(n / 10)] + (n % 10 ? '-' + units[n % 10] : '');
}

function clockFace(minutes) {
  return [Math.floor(minutes / 60), minutes % 60].map((value) => String(value).padStart(2, '0')).join(':');
}

function clockWords(minutes, spoken) {
  const hour = Math.floor(minutes / 60);
  const minute = minutes % 60;
  const label = `${hour % 12 || 12}:${String(minute).padStart(2, '0')}`;
  if (minutes === 720) return 'noon';
  if (!spoken || ![15, 30, 45].includes(minute)) return `${label} ${hour < 12 ? 'a.m.' : 'p.m.'}`;
  const hourWord = numberWord(hour % 12 || 12);
  const period = hour < 12 ? 'in the morning' : hour < 18 ? 'in the afternoon' : 'in the evening';
  if (minute === 30) return `half past ${hourWord} ${period}`;
  if (minute === 15) return `a quarter past ${hourWord} ${period}`;
  if (hour === 11) return 'a quarter to noon';
  return `a quarter to ${numberWord((hour + 1) % 12 || 12)} ${period}`;
}

function englishLength(quantity, days) {
  if (days) return `${numberWord(quantity)} day${quantity === 1 ? '' : 's'}`;
  const hours = Math.floor(quantity / 60);
  const minutes = quantity % 60;
  const h = hours ? `${numberWord(hours)} hour${hours === 1 ? '' : 's'}` : '';
  const m = minutes ? `${numberWord(minutes)} minutes` : '';
  return [h, m].filter(Boolean).join(' and ');
}

export function localLength(distance, step, days) {
  const amount = distance * step;
  if (days) return `${amount} 天`;
  const hours = Math.floor(amount / 60);
  const minutes = amount % 60;
  return [hours ? `${hours} 小时` : '', minutes ? `${minutes} 分钟` : ''].filter(Boolean).join(' ') || '0 分钟';
}

export function getRound(id, variant = 0) {
  const chapter = Math.floor(id / 4);
  const days = chapter === 2;
  const step = [60, 15, 1, 30][chapter];
  const starts = [[420, 480, 540], [510, 645, 855], [0, 2, 4], [615, 720, 975]];
  const base = starts[chapter][(id + variant) % 3];
  const ticks = Array.from({ length: 7 }, (_, i) => {
    const value = base + i * step;
    return days
      ? { short: weekdays[value % 7].slice(0, 3), full: chineseDays[value % 7], english: weekdays[value % 7] }
      : { short: clockFace(value), full: clockFace(value), english: clockWords(value, chapter === 3) };
  });
  const now = 4 + (id + variant) % 2;
  const length = 1 + (id * 2 + variant) % (now - 1);
  const start = now - length;
  const mode = id % 2 === 0 ? 'since' : 'for';
  const phrase = mode === 'since' ? ticks[start].english : englishLength(length * step, days);
  const [title, name, task] = stories[id][variant];
  const lead = `The ${name} has been ${task}`;
  return { title, chapter, days, step, ticks, now, length, start, mode, phrase, lead };
}
