'use strict';

const bookId = new URLSearchParams(location.search).get('book') === 'math' ? 'math' : 'english';
const book = classroomBooks[bookId];
const $ = id => document.getElementById(id);
const pages = [];
const byPrinted = new Map();
const byId = new Map();
const bookmark = 'hongren-textbook-' + bookId;
let current = 0;
let currentImage;

for (let sheet = 1; sheet <= book.sheets; sheet++) {
  let page = {sheet, id: 's' + sheet, label: book.front[sheet - 1]};
  if (sheet > book.front.length) {
    const [start, first, step] = book.numbering.filter(run => run[0] <= sheet).at(-1);
    const number = first + (sheet - start) * step;
    const repeated = byPrinted.has(number);
    page = {sheet, number, id: 'p' + number + (repeated ? '-2' : ''),
      label: '第 ' + number + ' 页' + (repeated ? '（第二张）' : '')};
    if (!repeated) byPrinted.set(number, page);
  }
  pages.push(page);
  byId.set(page.id, page);
}

const chapters = book.chapters.map(([sheet, title, detail]) => {
  const page = pages[sheet - 1];
  const link = document.createElement('a');
  link.href = '#' + page.id;
  const name = document.createElement('span');
  name.textContent = title;
  link.append(name);
  if (page.number) {
    const number = document.createElement('span');
    number.className = 'first-page';
    number.textContent = page.number;
    link.append(number);
  }
  if (detail) {
    const subtitle = document.createElement('small');
    subtitle.lang = 'en';
    subtitle.textContent = detail;
    link.append(subtitle);
  }
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    openSheet(sheet);
  });
  $('chapter-links').append(link);
  const option = document.createElement('option');
  option.value = sheet;
  option.textContent = title + (page.number ? ' · 第 ' + page.number + ' 页' : '');
  $('chapter-select').append(option);
  return {sheet, title, link};
});

function rememberedSheet() {
  try {
    const saved = Number(localStorage.getItem(bookmark));
    if (Number.isInteger(saved) && saved >= 1 && saved <= book.sheets) return saved;
  } catch {}
  return 1;
}

function openSheet(sheet) {
  const page = pages[sheet - 1];
  if (!page) return;
  current = sheet;
  const chapter = chapters.filter(item => item.sheet <= sheet).at(-1);
  document.title = book.name + ' · ' + page.label + ' · 宏仁的学习工作台';
  if (location.hash !== '#' + page.id) history.replaceState(null, '', '#' + page.id);
  $('page-label').textContent = page.label;
  $('sheet-count').textContent = '书页 ' + sheet + ' / ' + book.sheets;
  $('prev').disabled = sheet === 1;
  $('next').disabled = sheet === book.sheets;
  $('jump-page').value = page.number || '';
  $('jump-error').hidden = true;
  $('chapter-select').value = chapter.sheet;
  for (const item of chapters) {
    if (item === chapter) item.link.setAttribute('aria-current', 'location');
    else item.link.removeAttribute('aria-current');
  }

  const img = new Image();
  currentImage = img;
  img.alt = book.name + '，' + chapter.title + '，' + page.label;
  img.decoding = 'async';
  $('paper').replaceChildren();
  $('paper').setAttribute('aria-busy', 'true');
  $('stage').scrollTo(0, 0);
  $('load-status').hidden = false;
  $('load-message').textContent = '正在打开书页…';
  $('retry').hidden = true;
  img.onload = () => {
    if (currentImage !== img) return;
    $('paper').replaceChildren(img);
    $('paper').setAttribute('aria-busy', 'false');
    $('load-status').hidden = true;
    try { localStorage.setItem(bookmark, String(sheet)); } catch {}
  };
  img.onerror = () => {
    if (currentImage !== img) return;
    $('paper').setAttribute('aria-busy', 'false');
    $('load-message').textContent = '这张书页暂时没有载入。';
    $('retry').hidden = false;
  };
  img.src = 'pages/' + bookId + '/' + String(sheet).padStart(3, '0') + '.webp';
}

$('book-title').textContent = book.name;
$('edition').textContent = book.edition;
$('back').href = '../#' + bookId;
document.querySelector('[data-book="' + bookId + '"]').setAttribute('aria-current', 'page');
$('chapter-select').addEventListener('change', event => openSheet(Number(event.target.value)));
$('prev').addEventListener('click', () => openSheet(current - 1));
$('next').addEventListener('click', () => openSheet(current + 1));
$('retry').addEventListener('click', () => openSheet(current));
$('zoom').addEventListener('change', event => {
  const percent = Number(event.target.value);
  $('stage').style.setProperty('--zoom-width', percent + '%');
  $('stage').style.setProperty('--paper-max', 880 * percent / 100 + 'px');
});
$('jump-page').addEventListener('focus', event => event.target.select());
$('jump-page').addEventListener('input', () => { $('jump-error').hidden = true; });
$('jump-form').addEventListener('submit', event => {
  event.preventDefault();
  const number = Number($('jump-page').value);
  const target = byPrinted.get(number);
  if (target) {
    openSheet(target.sheet);
    $('stage').focus({preventScroll: true});
  } else {
    const available = [...byPrinted.keys()];
    const before = available.filter(n => n < number).at(-1);
    const after = available.find(n => n > number);
    let message = '这本课本的印刷页码为 ' + available[0] + ' 至 ' + available.at(-1) + '。';
    if (before && after) message = '原件没有标为第 ' + number + ' 页的书页，可以跳到第 ' + before + ' 或 ' + after + ' 页。';
    $('jump-error').textContent = message;
    $('jump-error').hidden = false;
    $('jump-page').focus();
  }
});
document.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.target.closest('input, select, textarea')) return;
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  openSheet(current + (event.key === 'ArrowLeft' ? -1 : 1));
});
window.addEventListener('hashchange', () => {
  const linked = byId.get(location.hash.slice(1));
  if (linked) openSheet(linked.sheet);
});
openSheet(byId.get(location.hash.slice(1))?.sheet || rememberedSheet());
