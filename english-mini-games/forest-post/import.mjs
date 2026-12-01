import { builtInImage, normalizeWord } from './core.mjs';

export const MAX_WORDS = 60;
const MAX_IMAGE_LENGTH = 54000;
const sample = '英文,中文\ngreen leaf,绿叶\nread a book,读书\nblue feather,蓝色羽毛';
export const WORD_SAMPLE = sample;

function splitCSV(line) {
  const delimiter = line.includes('\t') ? '\t' : line.includes(',') ? ',' : '，';
  const cells = [];
  let cell = '', quoted = false;
  for (let i = 0; i < line.length; i++) {
    const character = line[i];
    if (character === '"') {
      if (quoted && line[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (quoted || !cell.trim()) {
        quoted = !quoted;
      } else {
        cell += character;
      }
    } else if (character === delimiter && !quoted) {
      cells.push(cell.trim());
      cell = '';
    } else {
      cell += character;
    }
  }
  if (quoted) return [];
  return [...cells, cell.trim()];
}

export function parseWordList(text) {
  const rows = text.replace(/^\uFEFF/, '').split(/\r\n|\n|\r/);
  const words = [];
  const seen = new Set();
  for (const [index, line] of rows.entries()) {
    if (!line.trim()) continue;
    const [word, zh, ...extra] = splitCSV(line);
    if (!words.length && /^(英文|英语|english|word|单词|词组)$/i.test(word ?? '')
      && /^(中文|中译|词义|释义|chinese|meaning|translation)$/i.test(zh ?? '')) continue;
    if (!word || !zh || extra.some(Boolean)) {
      throw new Error(`第 ${index + 1} 行需要两列，格式为「英文,中文」。逗号属于词义时，请把词义放在英文双引号里。`);
    }
    if (!/[a-z]/i.test(word) || word.length > 70 || zh.length > 55) {
      throw new Error(`第 ${index + 1} 行请填英文（最多 70 字符）和中文释义（最多 55 字符）。`);
    }
    const id = 'custom:' + normalizeWord(word);
    if (seen.has(id)) throw new Error(`第 ${index + 1} 行的「${word}」重复了。`);
    seen.add(id);
    words.push({id, word, zh});
    if (words.length > MAX_WORDS) throw new Error(`每组最多导入 ${MAX_WORDS} 个词或词组。`);
  }
  if (!words.length) throw new Error('请至少输入一行英文和中文词义。');
  return words;
}

export function customDeck(words, pictures = {}) {
  return words.map(word => ({
    ...word, image: pictures[word.id] || builtInImage(word.word),
  }));
}

export async function preparePicture(file) {
  if (!/^image\/(png|jpeg|webp)$/.test(file.type) || file.size > 12 * 1024 * 1024) {
    throw new Error('请选择不超过 12 MB 的 JPG、PNG 或 WebP 图片。');
  }
  const bitmap = await createImageBitmap(file);
  try {
    for (const side of [320, 240, 180]) {
      const canvas = document.createElement('canvas');
      const scale = Math.min(1, side / Math.max(bitmap.width, bitmap.height));
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const result = canvas.toDataURL('image/webp', .8);
      if (result.length <= MAX_IMAGE_LENGTH) return result;
    }
    throw new Error('这张图片压缩后仍然太大，请换一张。');
  } finally {
    bitmap.close();
  }
}
