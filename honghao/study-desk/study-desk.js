/* Additive v1 extensions. Learning records remain in honghao-study-desk.v1. */
'use strict';
const deskAssets = new Map();
function loadDeskAsset(url) {
  if (!deskAssets.has(url)) {
    const asset = document.createElement(url.includes('.css?') ? 'link' : 'script');
    if (asset.tagName === 'LINK') {
      asset.rel = 'stylesheet';
      asset.href = url;
    } else {
      asset.src = url;
    }
    const loading = new Promise((resolve, reject) => {
      asset.onload = resolve;
      asset.onerror = () => {
        deskAssets.delete(url);
        asset.remove();
        reject(new Error('工作台资源加载失败'));
      };
    });
    deskAssets.set(url, loading);
    document.head.append(asset);
  }
  return deskAssets.get(url);
}

let textbookContentsPromise;

function loadTextbookContents() {
  textbookContentsPromise ??= loadDeskAsset('study-data/textbook-contents.js?v=20261203-contents')
    .then(() => {
      for (const book of [...presetBooks.values(), previousMathLower]) {
        const chapters = builtInTextbookContents.get(book.id.slice('textbook-'.length));
        if (chapters) book.toc = chapters;
      }
    }).catch(error => {
      textbookContentsPromise = undefined;
      throw error;
    });
  return textbookContentsPromise;
}

const deskSections = {
  books: loadTextbookContents,
  'english-drill': () => loadDeskAsset('study-word-practice.js?v=20261208-on-demand'),
  'english-match': () => loadDeskAsset('study-word-match.js?v=20261208-on-demand'),
  'english-weekend': () => Promise.all([
    loadDeskAsset('study-weekend-grammar.css?v=20261203-wordbook'),
    loadDeskAsset('study-wordbook.js?v=20261203-wordbook'),
    loadDeskAsset('study-data/weekend-word-meanings.js?v=20261203-wordbook'),
    loadDeskAsset('study-weekend-grammar.js?v=20261208-on-demand')
  ])
};
const deskSectionStates = new Map();

function renderDeskSection(section, content) {
  const state = deskSectionStates.get(section);
  if (state === 'ready') return content();
  if (state === 'failed') {
    return '<section class="panel"><p role="alert">栏目暂时未能加载。</p>'
      + action('重新加载', 'reload-section', section) + '</section>';
  }
  if (!state) {
    deskSectionStates.set(section, 'loading');
    deskSections[section]().then(
      () => deskSectionStates.set(section, 'ready'),
      () => deskSectionStates.set(section, 'failed')
    ).then(() => { if (page === section) render(); });
  }
  return '<section class="panel"><p role="status">正在加载栏目…</p></section>';
}

async function withTextbookContents(callback) {
  const originalPage = page;
  try {
    if (deskSectionStates.get('books') !== 'ready') await loadTextbookContents();
  } catch {
    notify('教材目录未能加载，请再试一次。', true);
    return;
  }
  if (page === originalPage) callback();
}

const idPattern = /^[a-zA-Z0-9_-]{1,80}$/;
const safeURL = value => { try { const u=new URL(value); return ['https:','http:'].includes(u.protocol) && !u.username && !u.password; } catch { return false; } };
const intPage = value => Number.isInteger(value) && value>=1 && value<=10000;
function validBook(b) {
  return b && idPattern.test(b.id) && hasSubject(b.subject) && textField(b.title,200) && b.title.trim()
    && textField(b.grade,30) && b.grade.trim() && textField(b.term,30) && textField(b.edition,100)
    && ['pdf','link'].includes(b.kind) && (b.kind==='pdf' ? /^[a-f0-9]{64}$/.test(b.fileKey) : safeURL(b.url))
    && intPage(b.page) && intPage(b.totalPages) && b.page<=b.totalPages && textField(b.updated,30) && Number.isFinite(Date.parse(b.updated))
    && Array.isArray(b.bookmarks) && b.bookmarks.length<=1000 && b.bookmarks.every(p=>intPage(p)&&p<=b.totalPages)
    && Array.isArray(b.toc) && b.toc.length<=2000 && b.toc.every(t=>t && idPattern.test(t.id) && textField(t.title,200) && t.title.trim() && intPage(t.page) && t.page<=b.totalPages && textField(t.keywords,500));
}
const validLibrary = data => Array.isArray(data) && data.length<=500 && data.every(validBook) && new Set(data.map(b=>b.id)).size===data.length;
const validDrafts = data => data && !Array.isArray(data) && typeof data==='object' && Object.entries(data).every(([k,v])=>idPattern.test(k)&&textField(v,2500));
function mergeLibrary(current,incoming) {
  const map=new Map(current.map(b=>[b.id,b]));
  for (const b of incoming) if (!map.has(b.id)||Date.parse(b.updated)>Date.parse(map.get(b.id).updated)) map.set(b.id,b);
  return [...map.values()];
}
let library=[], drafts={};
try {
  const data=JSON.parse(storedData || '{}');
  if (data.library!==undefined && !validLibrary(data.library)) throw new Error('书架元数据校验失败');
  if (data.drafts!==undefined && !validDrafts(data.drafts)) throw new Error('作答草稿校验失败');
  if (data.wordProgress !== undefined && !validWordProgress(data.wordProgress)) throw new Error('词汇进度校验失败');
  if (data.matchProgress !== undefined && !validMatchProgress(data.matchProgress)) throw new Error('消消乐进度校验失败');
  matchProgress=data.matchProgress || {};
  wordProgress=data.wordProgress || {};
  library=data.library || []; drafts=data.drafts || {};
} catch (e) { initialError=initialError || '书架或草稿记录无法读取，请先导出原始记录，再导入有效备份。'; }

// Published textbook page images selected by their national catalog IDs.
const textbookPageImages = new Map([
  ["8376191d-2d32-4c68-aba9-2f6c9dbfdf4a","1787023106034",209],
  ["547e13ff-e4c3-4542-b793-2c43dedb77c5","1772437542258",181],
  ["85ac3198-7050-441c-a614-493ea53e8d4a","1787023107022",213],
  ["146b5d39-425a-46ee-a645-f62f4a61e1c1","1772437543068",192],
  ["13f39e27-05a6-4f55-aa35-09b29500b015","1750745280515",169],
  ["01fb75fc-776a-43cc-a974-b03d61679125","1755135804637",166],
  ["d9587713-66bd-4f85-806f-cc2fa5619cd3","1772437831719",170],
  ["b1a19b7a-5a7f-4d0e-9f9d-b5e59dafc979","1787281694997",166],
  ["8a9962e7-f8e6-4f5f-8e2a-df9bf874bf0c","1737863705037",140],
  ["454dfc04-1259-20fe-cfa2-108408618de7","1750733302058",170],
  ["d12dd595-2e94-4f79-a0f3-443bef0285fc","1787023050172",138],
  ["1b4deb32-19c1-4b39-b132-caaf343710e5","1772437416134",138],
  ["8149a882-4108-4888-892a-e1d0ce64d770","1787023050689",138],
  ["661e0653-99ef-4673-b512-a6625fed5ea6","1772437417026",138],
  ["4f797247-0ec5-4a00-9ad5-9942d4ff32c6","1787023655612",190],
  ["8b9c7052-add4-4744-ab04-69d6c180d5d9","1787023080332",166],
  ["6b3ec445-9f7b-430c-a246-fc1903ca38b2","1772437479926",186],
  ["4f64356a-8df7-4579-9400-e32c9a7f6718","1787023081439",174],
  ["8f907d12-14b5-44ba-b042-0ffbc46e085b","1772437481149",167],
  ["a8b13ab7-7eef-4dc7-a3c7-8009ba65ce11","1787023080892",170],
  ["a45516ee-78ed-46f0-b88b-671174f2a2fe","1772437480457",158],
  ["8fc851b4-28df-4eaa-8e55-08d63dc1fe38","1787023048582",134],
  ["d5b610a4-f7ff-4212-9749-6bebac05ee0f","1772437410513",142],
  ["c1becbb7-300c-4ded-9310-f4444788b998","1787023049610",150],
  ["c91cf483-b7ca-4ab5-a9c8-7e64a90158ac","1772437411937",158],
  ["61a4f9ac-8bc0-437b-bbc2-f2f86d0ae65c","1787023049106",138],
  ["b21d337a-5bd5-4753-a515-013eb789656c","1772437411374",119],
  ["e5618f17-c06e-4c4c-944e-0ee8ced25391","1787023118010",170],
  ["aec6de38-33d2-417a-bbdb-e39154a046a9","1772437563306",131],
  ["ed5f6a59-0cc5-47e9-adc3-0033711700ea","1787023117476",218],
  ["8c419b19-b3a9-4dbf-a8b4-546b7d337528","1787023121026",199],
  ["1998204c-f017-4f49-9000-0ba0b93d2a4d","1772437569761",127],
  ["405270eb-9f00-4bba-b0f6-da863340625f","1787023040239",146],
  ["75de4cf4-9cd3-4e70-8844-cb40ad7c318e","1772437405934",143],
  ["5a29010d-b2f0-4bf0-9e05-e311168cd929","1787023040802",130],
  ["f4e7eb1c-2a75-4bc5-8fb9-404a108e1b84","1772437406622",106],
].map(([id, packageVersion, totalPages]) => [id, {
  directory: 'https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/'
    + id + '.t/zh-CN/' + packageVersion + '/transcode/image/',
  totalPages,
}]));

// Per-volume records from the national textbook catalog, selected for common
// Shenzhen editions. A login on that platform is required for online reading.
// The new ninth-grade editions were checked against their covers and contents.
const revisedMathUpper = {"id": "4f797247-0ec5-4a00-9ad5-9942d4ff32c6", "edition": "北师大版 · 2024审定 · 2026秋", "reader": "https://textbook.synaiv.com/book/4f797247-0ec5-4a00-9ad5-9942d4ff32c6/", "totalPages": 190, "chapter": {"id": "math-9a-quadratic", "title": "第五章 二次函数", "page": 136, "keywords": "抛物线 二次函数的图象 二次函数的应用"}};
const revisedMathLower = {"id": "math-9b-2027", "previousId": "fafe7c85-616a-4932-94d3-d6287b346e6b", "edition": "北师大版 · 2027春新版", "reader": "https://pan.quark.cn/s/e8b504206da1#/share/docpdf/5b64d3fcf6aa4691acc2981ca725ec3d", "share": "https://pan.quark.cn/s/e8b504206da1", "totalPages": 97, "chapter": {"id": "math-9b-inverse", "title": "第二章 反比例函数", "page": 32, "keywords": "双曲线 反比例函数的图象 反比例函数的应用"}};
const revisedMathBooks = new Map([revisedMathUpper, revisedMathLower]
  .map(book => ['textbook-' + book.id, book]));
const textbookCatalog = [
  ["8376191d-2d32-4c68-aba9-2f6c9dbfdf4a", "math", "数学七年级上册", "七年级", "上册", "北师大版 · 2022课标修订"],
  ["547e13ff-e4c3-4542-b793-2c43dedb77c5", "math", "数学七年级下册", "七年级", "下册", "北师大版 · 2022课标修订"],
  ["454dfc04-1259-20fe-cfa2-108408618de7", "english", "英语七年级上册", "七年级", "上册", "沪教版 · 2022课标修订"],
  ["13f39e27-05a6-4f55-aa35-09b29500b015", "english", "英语七年级下册", "七年级", "下册", "沪教版 · 2022课标修订"],
  ["8b9c7052-add4-4744-ab04-69d6c180d5d9", "chinese", "语文七年级上册", "七年级", "上册", "统编版 · 2022课标修订"],
  ["6b3ec445-9f7b-430c-a246-fc1903ca38b2", "chinese", "语文七年级下册", "七年级", "下册", "统编版 · 2022课标修订"],
  ["405270eb-9f00-4bba-b0f6-da863340625f", "biology", "生物学七年级上册", "七年级", "上册", "人教版 · 2022课标修订"],
  ["75de4cf4-9cd3-4e70-8844-cb40ad7c318e", "biology", "生物学七年级下册", "七年级", "下册", "人教版 · 2022课标修订"],
  ["8fc851b4-28df-4eaa-8e55-08d63dc1fe38", "history", "中国历史七年级上册", "七年级", "上册", "统编版 · 2022课标修订"],
  ["d5b610a4-f7ff-4212-9749-6bebac05ee0f", "history", "中国历史七年级下册", "七年级", "下册", "统编版 · 2022课标修订"],
  ["d12dd595-2e94-4f79-a0f3-443bef0285fc", "geography", "地理七年级上册", "七年级", "上册", "湘教版 · 2022课标修订"],
  ["1b4deb32-19c1-4b39-b132-caaf343710e5", "geography", "地理七年级下册", "七年级", "下册", "湘教版 · 2022课标修订"],
  ["85ac3198-7050-441c-a614-493ea53e8d4a", "math", "数学八年级上册", "八年级", "上册", "北师大版 · 2022课标修订"],
  ["146b5d39-425a-46ee-a645-f62f4a61e1c1", "math", "数学八年级下册", "八年级", "下册", "北师大版 · 2022课标修订"],
  ["01fb75fc-776a-43cc-a974-b03d61679125", "english", "英语八年级上册", "八年级", "上册", "沪教版 · 2022课标修订"],
  ["d9587713-66bd-4f85-806f-cc2fa5619cd3", "english", "英语八年级下册", "八年级", "下册", "沪教版 · 2022课标修订"],
  ["4f64356a-8df7-4579-9400-e32c9a7f6718", "chinese", "语文八年级上册", "八年级", "上册", "统编版 · 2022课标修订"],
  ["8f907d12-14b5-44ba-b042-0ffbc46e085b", "chinese", "语文八年级下册", "八年级", "下册", "统编版 · 2022课标修订"],
  ["e5618f17-c06e-4c4c-944e-0ee8ced25391", "physics", "物理八年级上册", "八年级", "上册", "人教版 · 2022课标修订"],
  ["aec6de38-33d2-417a-bbdb-e39154a046a9", "physics", "物理八年级下册", "八年级", "下册", "人教版 · 2022课标修订"],
  ["5a29010d-b2f0-4bf0-9e05-e311168cd929", "biology", "生物学八年级上册", "八年级", "上册", "人教版 · 2022课标修订"],
  ["f4e7eb1c-2a75-4bc5-8fb9-404a108e1b84", "biology", "生物学八年级下册", "八年级", "下册", "人教版 · 2022课标修订"],
  ["c1becbb7-300c-4ded-9310-f4444788b998", "history", "中国历史八年级上册", "八年级", "上册", "统编版 · 2022课标修订"],
  ["c91cf483-b7ca-4ab5-a9c8-7e64a90158ac", "history", "中国历史八年级下册", "八年级", "下册", "统编版 · 2022课标修订"],
  ["8149a882-4108-4888-892a-e1d0ce64d770", "geography", "地理八年级上册", "八年级", "上册", "湘教版 · 2022课标修订"],
  ["661e0653-99ef-4673-b512-a6625fed5ea6", "geography", "地理八年级下册", "八年级", "下册", "湘教版 · 2022课标修订"],
  ["4f797247-0ec5-4a00-9ad5-9942d4ff32c6", "math", "数学九年级上册", "九年级", "上册", "北师大版 · 2022课标修订"],
  [revisedMathLower.id, "math", "数学九年级下册", "九年级", "下册", revisedMathLower.edition],
  ["fafe7c85-616a-4932-94d3-d6287b346e6b", "math", "数学九年级下册", "九年级", "下册", "北师大版 · 上一版供回查"],
  ["b1a19b7a-5a7f-4d0e-9f9d-b5e59dafc979", "english", "英语九年级上册", "九年级", "上册", "沪教版 · 2022课标修订"],
  ["8a9962e7-f8e6-4f5f-8e2a-df9bf874bf0c", "english", "英语九年级下册", "九年级", "下册", "沪教版 · 上一版供回查"],
  ["a8b13ab7-7eef-4dc7-a3c7-8009ba65ce11", "chinese", "语文九年级上册", "九年级", "上册", "统编版 · 2022课标修订"],
  ["a45516ee-78ed-46f0-b88b-671174f2a2fe", "chinese", "语文九年级下册", "九年级", "下册", "统编版 · 上一版供回查"],
  ["ed5f6a59-0cc5-47e9-adc3-0033711700ea", "physics", "物理九年级全一册", "九年级", "全一册", "人教版 · 2022课标修订"],
  ["8c419b19-b3a9-4dbf-a8b4-546b7d337528", "chemistry", "化学九年级上册", "九年级", "上册", "人教版 · 2022课标修订"],
  ["1998204c-f017-4f49-9000-0ba0b93d2a4d", "chemistry", "化学九年级下册", "九年级", "下册", "人教版 · 2022课标修订"],
  ["61a4f9ac-8bc0-437b-bbc2-f2f86d0ae65c", "history", "世界历史九年级上册", "九年级", "上册", "统编版 · 2022课标修订"],
  ["b21d337a-5bd5-4753-a515-013eb789656c", "history", "世界历史九年级下册", "九年级", "下册", "统编版 · 上一版供回查"],
];
const presetBooks = new Map(textbookCatalog.map(entry => {
  const [resourceId, subject, title, grade, term, edition] = entry;
  const url = new URL('https://basic.smartedu.cn/tchMaterial/detail');
  url.search = new URLSearchParams({
    contentType: 'assets_document',
    contentId: resourceId,
    catalogType: 'tchMaterial',
    subCatalog: 'tchMaterial',
  }).toString();
  const id = 'textbook-' + resourceId;
  const revision = revisedMathBooks.get(id);
  const contents = typeof builtInTextbookContents === 'undefined' ? undefined : builtInTextbookContents.get(resourceId);
  return [id, {
    id, subject, title, grade, term, edition: revision?.edition ?? edition,
    url: revision === revisedMathLower ? revision.reader : url.href,
    kind: 'link', pageMode: 'none', page: 1,
    totalPages: revision?.totalPages ?? textbookPageImages.get(resourceId)?.totalPages ?? 1000,
    bookmarks: [], toc: contents ?? (revision ? [revision.chapter] : []), updated: '2026-12-03T00:00:00Z',
  }];
}));

const previousMathLower = presetBooks.get('textbook-' + revisedMathLower.previousId);
presetBooks.delete(previousMathLower.id);

function defaultTextbook(id) {
  return id === previousMathLower.id ? previousMathLower : presetBooks.get(id);
}

function currentBookDetails(book) {
  if (book?.kind !== 'link') return book;
  const current = presetBooks.get(book.id);
  if (!current || book.url !== current.url) return book;
  const totalPages = book.totalPages === 1000
    ? Math.max(current.totalPages, book.page, ...book.bookmarks, ...book.toc.map(chapter => chapter.page))
    : book.totalPages;
  const edition = book.id === 'textbook-' + revisedMathUpper.id && book.edition === '北师大版 · 2022课标修订'
    ? current.edition : book.edition;
  const titles = new Set(book.toc.map(chapter => chapter.title.trim()));
  const ids = new Set(book.toc.map(chapter => chapter.id));
  const missing = book.tocCustomized ? [] : current.toc.filter(chapter =>
    chapter.page <= totalPages && !titles.has(chapter.title) && !ids.has(chapter.id));
  const toc = [...book.toc, ...missing].sort((a, b) => a.page - b.page);
  return {...book, edition, totalPages, toc};
}

function shelfBooks() {
  const books = new Map(presetBooks);
  for (const book of library) books.set(book.id, currentBookDetails(book));
  return [...books.values()];
}

function findBook(id) {
  return currentBookDetails(library.find(book => book.id === id)) ?? defaultTextbook(id);
}

function isOfficialTextbook(book) {
  return book?.kind === 'link' && book.id !== 'textbook-' + revisedMathLower.id
    && defaultTextbook(book.id)?.url === book.url;
}

function onlineBookPages(book) {
  return isOfficialTextbook(book) ? textbookPageImages.get(book.id.slice('textbook-'.length)) : undefined;
}

// Archived files are matched against the official textbook content IDs.
const textbookArchiveBase = "https://raw.githubusercontent.com/NBrangerF/China-Textbook-New/e657c463345d8bf7f944059cc09e097addab9dc4/";
const textbookArchiveFiles = new Map([
  ["8b9c7052-add4-4744-ab04-69d6c180d5d9", "初中/语文/统编版/语文七年级上册·统编版.pdf"],
  ["6b3ec445-9f7b-430c-a246-fc1903ca38b2", "初中/语文/统编版/语文七年级下册·统编版.pdf"],
  ["4f64356a-8df7-4579-9400-e32c9a7f6718", "初中/语文/统编版/语文八年级上册·统编版.pdf"],
  ["8f907d12-14b5-44ba-b042-0ffbc46e085b", "初中/语文/统编版/语文八年级下册·统编版.pdf"],
  ["a8b13ab7-7eef-4dc7-a3c7-8009ba65ce11", "初中/语文/统编版/语文九年级上册·统编版.pdf"],
  ["a45516ee-78ed-46f0-b88b-671174f2a2fe", "初中/语文/统编版/语文九年级下册·统编版.pdf"],
  ["8fc851b4-28df-4eaa-8e55-08d63dc1fe38", "初中/历史/统编版/历史七年级上册·统编版.pdf"],
  ["d5b610a4-f7ff-4212-9749-6bebac05ee0f", "初中/历史/统编版/历史七年级下册·统编版.pdf"],
  ["c1becbb7-300c-4ded-9310-f4444788b998", "初中/历史/统编版/历史八年级上册·统编版.pdf"],
  ["c91cf483-b7ca-4ab5-a9c8-7e64a90158ac", "初中/历史/统编版/历史八年级下册·统编版.pdf"],
  ["61a4f9ac-8bc0-437b-bbc2-f2f86d0ae65c", "初中/历史/统编版/历史九年级上册·统编版.pdf"],
  ["b21d337a-5bd5-4753-a515-013eb789656c", "初中/历史/统编版/历史九年级下册·统编版.pdf"],
  ["e5618f17-c06e-4c4c-944e-0ee8ced25391", "初中/物理/人教版/物理八年级上册·人教版.pdf"],
  ["aec6de38-33d2-417a-bbdb-e39154a046a9", "初中/物理/人教版/物理八年级下册·人教版.pdf"],
  ["ed5f6a59-0cc5-47e9-adc3-0033711700ea", "初中/物理/人教版/物理九年级全一册·人教版.pdf"],
  ["8c419b19-b3a9-4dbf-a8b4-546b7d337528", "初中/化学/人教版/化学九年级上册·人教版.pdf"],
  ["1998204c-f017-4f49-9000-0ba0b93d2a4d", "初中/化学/人教版/化学九年级下册·人教版.pdf"],
  ["405270eb-9f00-4bba-b0f6-da863340625f", "初中/生物学/人教版/生物学七年级上册·人教版.pdf"],
  ["75de4cf4-9cd3-4e70-8844-cb40ad7c318e", "初中/生物学/人教版/生物学七年级下册·人教版.pdf"],
  ["5a29010d-b2f0-4bf0-9e05-e311168cd929", "初中/生物学/人教版/生物学八年级上册·人教版.pdf"],
  ["f4e7eb1c-2a75-4bc5-8fb9-404a108e1b84", "初中/生物学/人教版/生物学八年级下册·人教版.pdf"],
]);
const textbookShareFolders = {"math": "https://pan.quark.cn/s/3fdebac28f0a#/list/share/48c794e07f2c41bdaace210722e7519d", "english": "https://pan.quark.cn/s/2c5c77775fa0#/list/share/3905e6548273430898f7bcab43beea50", "geography": "https://pan.quark.cn/s/8f987f516e84#/list/share/9427c0c5d84443698185f98a38f32b5f"};
const textbookShareFiles = new Map([
  ["8376191d-2d32-4c68-aba9-2f6c9dbfdf4a", "math", "【北师大版】七年级上册(2024秋版)数学电子课本.pdf"],
  ["547e13ff-e4c3-4542-b793-2c43dedb77c5", "math", "【北师大版】七年级下册(2025春版)数学电子课本.pdf"],
  ["85ac3198-7050-441c-a614-493ea53e8d4a", "math", "【北师大版】八年级上册(2025秋版)数学电子课本.pdf"],
  ["146b5d39-425a-46ee-a645-f62f4a61e1c1", "math", "【北师大版】八年级下册数学电子课本.pdf"],
  ["13f39e27-05a6-4f55-aa35-09b29500b015", "english", "【沪教版】七年级下册(2025春版)英语电子课本-社学整理.pdf"],
  ["01fb75fc-776a-43cc-a974-b03d61679125", "english", "【沪教版】八年级上册(2025秋版)英语电子课本.pdf"],
  ["d9587713-66bd-4f85-806f-cc2fa5619cd3", "english", "【沪教版】八年级下册英语电子课本.pdf"],
  ["b1a19b7a-5a7f-4d0e-9f9d-b5e59dafc979", "english", "【沪教版】九年级上册英语电子课本.pdf"],
  ["8a9962e7-f8e6-4f5f-8e2a-df9bf874bf0c", "english", "【沪教版】九年级下册英语电子课本.pdf"],
  ["454dfc04-1259-20fe-cfa2-108408618de7", "english", "【沪教版】七年级上册(2024秋版)英语电子课本.pdf"],
  ["d12dd595-2e94-4f79-a0f3-443bef0285fc", "geography", "【湘教版】七年级上册(2024秋版)地理电子课本(1).pdf"],
  ["1b4deb32-19c1-4b39-b132-caaf343710e5", "geography", "【湘教版】七年级下册(2025春版)地理电子课本.pdf"],
  ["8149a882-4108-4888-892a-e1d0ce64d770", "geography", "【湘教版】八年级上册(2025秋版)地理电子课本.pdf"],
  ["661e0653-99ef-4673-b512-a6625fed5ea6", "geography", "【湘教版】八年级下册地理电子课本(1).pdf"],
].map(([id, subject, filename]) => [id, {url: textbookShareFolders[subject], filename}]));

function textbookSource(book) {
  if (book.kind !== 'link' || presetBooks.get(book.id)?.url !== book.url) return null;
  const revision = revisedMathBooks.get(book.id);
  if (revision === revisedMathUpper) return {
    reader: revision.reader,
    label: '来源阅读',
    hint: '第五章 二次函数 · 教材第 129 页。',
  };
  if (revision === revisedMathLower) return {
    reader: revision.reader,
    label: '预览新版 PDF',
    download: revision.share,
    downloadLabel: '网盘下载 PDF',
    hint: '第二章 反比例函数 · 教材第 29 页。PDF 共 97 页，下载需按网盘提示操作。',
  };
  const resourceId = book.id.slice('textbook-'.length);
  const archived = textbookArchiveFiles.get(resourceId);
  if (archived) {
    const url = textbookArchiveBase + archived.split('/').map(encodeURIComponent).join('/');
    return {download: url, downloadLabel: '下载 PDF'};
  }
  const shared = textbookShareFiles.get(resourceId);
  return shared ? {
    download: shared.url,
    downloadLabel: '网盘下载 PDF',
    hint: '网盘文件 ' + shared.filename,
  } : null;
}

function textbookExternalLink(url, label, primary, download = false) {
  return '<a class="button ' + (primary ? 'primary' : 'secondary')
    + '" target="_blank" rel="noopener noreferrer"' + (download ? ' data-pdf-download' : '')
    + ' href="' + esc(url) + '">' + esc(label) + '</a>';
}

function textbookLinks(book, source, official, secondary = false) {
  const online = source?.reader ? textbookExternalLink(source.reader, source.label, !secondary) : '';
  const pdf = source?.download ? textbookExternalLink(source.download, source.downloadLabel, !secondary && !online, true) : '';
  const platform = official ? textbookExternalLink(book.url, '官方阅读', !secondary && !online && !pdf) : '';
  return online + pdf + platform;
}

function textbookSourceHint(source) {
  return source?.hint ? '<p class="muted">' + esc(source.hint) + '</p>' : '';
}

const newId = prefix => prefix+crypto.randomUUID().replaceAll('-','');
let manifest=null, bankError='', bankBusy=false, manifestLoading=false;
const bankFilter={subject:preferences.defaultSubject,topic:'',query:''};
const shelfFilter={subject:'all',grade:'all',query:''};
let readerContext=null, readerBook=null, readerEpoch=0, readerZoom=1, activePDF=null, activePDFKey='', pdfTask=null;
let bookEditId='', draftTimer;
const pdfCache=new Map();
const reader=document.createElement('dialog'); reader.id='textbook-reader';reader.setAttribute('aria-label','课本阅读与知识点查找');document.body.append(reader);
const bookEditor=document.createElement('dialog');bookEditor.id='book-editor';bookEditor.setAttribute('aria-label','教材资料');document.body.append(bookEditor);

const basicHome=renderHome;
renderHome=function(){return '<section class="quick-start" aria-label="快速开始"><a href="#books"><strong>查课本</strong><span>跨年级找知识点</span></a><a href="#bank"><strong>做题</strong><span>八科课堂题库</span></a><a href="#review"><strong>重练错题</strong><span>先做再看解析</span></a><a href="#plan"><strong>看复习计划</strong><span>今天与下次任务</span></a></section>'+basicHome();};
const basicBackup=renderBackup;
renderBackup=function(){return basicBackup()+'<section class="panel"><h2>课本与草稿也一起备份</h2><p>JSON 沿用版本 1，另含书架信息、目录、关联、书签、阅读页码和作答草稿。本机 PDF 文件保存在浏览器 IndexedDB，不打包进 JSON；换设备后重新导入同一 PDF 即可恢复阅读位置。</p><p class="muted">私有共享链接仍由原平台控制访问权限；请在老师和学生各自的浏览器中添加双方已有权限的链接。</p>'+action('下载当前原始保存数据','export-raw')+'</section>';};
function textMatch(text,query) { const norm=s=>String(s).toLowerCase().replace(/[\s的·，、]/g,'');return norm(text).includes(norm(query)); }
function textbookButton(q) { const b=findBook(q.textbook?.bookId); return '<div class="textbook-action">'+action('查课本','lookup-book',q.id)+(b?'<span class="muted">'+esc(b.title)+' · 第'+q.textbook.page+'页</span>':'<span class="muted">可查章节，也可绑定到指定页</span>')+'</div>'; }
function sourceLink(q) {if(!q.sourceUrl || (!safeURL(q.sourceUrl)&&!/^[a-zA-Z0-9_./-]+$/.test(q.sourceUrl)))return '';
  const course = q.sourceUrl.split('/')[0];
  const legacyFolders = {
    'geometry-weekend-20261130': '../math/',
    'english-exams-2022-2026': '../english/',
    'grammar-flow-lab': '../english/'
  };
  const source = (Object.hasOwn(legacyFolders, course) ? legacyFolders[course] : '') + q.sourceUrl;
  return '<p class="muted">'+esc(q.source)+(q.originalNumber?' · 原编号 '+esc(q.originalNumber):'')+' · <a class="text-button" target="_blank" rel="noopener noreferrer" href="'+esc(new URL(source,location.href).href)+'">查看原课堂与讲评</a></p>';}
function validFigure(g) {
  if (!g || !g.points || Array.isArray(g.points) || !Object.keys(g.points).length || Object.keys(g.points).length>60 || !Array.isArray(g.edges) || g.edges.length>100 || (g.aux!==undefined && (!Array.isArray(g.aux)||g.aux.length>100))) return false;
  if (!Object.entries(g.points).every(([k,p])=>/^[A-Za-z][A-Za-z0-9]{0,5}$/.test(k)&&Array.isArray(p)&&p.length===2&&p.every(v=>Number.isFinite(v)&&Math.abs(v)<1e7))) return false;
  return [...g.edges,...(g.aux||[])].every(e=>{const pair=Array.isArray(e)?e:String(e).split('');return pair.length===2&&pair.every(p=>Object.hasOwn(g.points,p));});
}
function renderFigures(q) {
  return (q.figures || []).filter(validFigure).map(g=>{
    const pts=Object.values(g.points),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
    const loX=Math.min(...xs),loY=Math.min(...ys),maxY=Math.max(...ys);const scale=Math.min(450/(Math.max(...xs)-loX||1),290/(maxY-loY||1));
    const xy=k=>[55+(g.points[k][0]-loX)*scale,50+(maxY-g.points[k][1])*scale];
    const line=(e,aux)=>{const [a,b]=Array.isArray(e)?e:e.split(''),p=xy(a),r=xy(b);return '<line x1="'+p[0]+'" y1="'+p[1]+'" x2="'+r[0]+'" y2="'+r[1]+'" stroke="'+(aux?'#a13d36':'#204438')+'" stroke-width="2.3" '+(aux?'stroke-dasharray="7 5"':'')+'/>';};
    return '<figure class="study-figure"><svg role="img" aria-label="'+esc(g.title||'题目图形')+'" viewBox="0 0 '+((Math.max(...xs)-loX)*scale+115)+' '+((maxY-loY)*scale+110)+'">'+g.edges.map(e=>line(e,false)).join('')+(g.aux||[]).map(e=>line(e,true)).join('')+Object.keys(g.points).map(k=>{const p=xy(k);return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3" fill="#204438"/><text x="'+(p[0]+9)+'" y="'+(p[1]-10)+'" fill="#192b22" font-size="18">'+esc(k)+'</text>';}).join('')+'</svg><figcaption>'+esc(g.title||'原题图')+' · 可双指放大</figcaption></figure>';
  }).join('');
}
function packQuestion(q,subject) {
  if (!q || q.subject!==subject || !idPattern.test(q.id) || !textField(q.originalNumber,80) || !q.originalNumber.trim()) throw new Error('题号或学科不符合要求');
  const now=new Date().toISOString();
  const n={...q,sample:false,note:'',photo:'',photoOnly:false,reason:reasons.includes(q.reason)?q.reason:'概念不熟',level:0,due:dayKey(),created:now,updated:now,history:[],masterySince:dayKey(),masteryLog:[],classroom:true};
  if (!validQuestion(n) || !n.answer.trim() || !n.explanation.trim() || !n.variant?.every(s=>s.trim())) throw new Error('题目缺少有效题干、答案、解析或完整变式');
  if (n.figures!==undefined && (!Array.isArray(n.figures)||n.figures.length>10||!n.figures.every(validFigure))) throw new Error('题图格式不正确');
  if (n.sourceUrl && !safeURL(n.sourceUrl) && !/^[a-zA-Z0-9_./-]+$/.test(n.sourceUrl)) throw new Error('来源链接格式不正确');
  delete n.textbook;
  return n;
}
function importStudyPack(data,subject) {
  if (!hasSubject(subject)||!data||data.app!=='honghao-study-bank'||data.version!==1||data.subject!==subject||!Array.isArray(data.questions)||data.questions.length>2000) throw new Error('请选择与当前学科相同的工作台题包');
  const normalized=data.questions.map(q=>packQuestion(q,subject)); // Complete validation before any write.
  const ids=new Set(questions.map(q=>q.id)); const added=[];let skipped=0;
  for (const q of normalized) {if(ids.has(q.id)){skipped++;continue;}ids.add(q.id);added.push(q);}
  if (added.length && !persist([...questions,...added])) throw new Error('没有保存导入结果，请处理页面提示后重试');
  return {added:added.length,skipped};
}
async function loadManifest() {
  if (manifestLoading) return;
  manifestLoading = true;
  bankError = '';
  try {
    const response = await fetch('study-data/manifest.json');
    if (!response.ok) throw new Error();
    manifest = await response.json();
  } catch {
    bankError = '题包目录暂时未能加载，请重试或选择本地 JSON 题包。';
  } finally {
    manifestLoading = false;
    if (page === 'bank') render();
  }
}
async function onlineImport(subject) {
  if(bankBusy)return; bankBusy=true;render();
  try {const res=await fetch('study-data/'+subject+'.json');if(!res.ok)throw new Error('无法下载题包，请检查网络后重试');const result=importStudyPack(await res.json(),subject);notify('新增 '+result.added+' 题，跳过已收录 '+result.skipped+' 题。');}
  catch(e){notify(e.message,true);}finally{bankBusy=false;render();}
}
function renderBank() {
  if (!manifest && !bankError && !manifestLoading) void loadManifest();
  const selected=bankFilter.subject;
  const all=questions.filter(q=>q.classroom && matchesSubject(q,selected));
  const topics=[...new Set(all.map(q=>q.topic))];
  const list=all.filter(q=>(!bankFilter.topic||q.topic===bankFilter.topic)&&textMatch([q.question,q.topic,q.source,q.originalNumber,...(q.keywords||[])].join(' '),bankFilter.query));
  return '<section class="panel">'+heading('把课堂题收进自己的复习库','layers')+'<p>课堂题统一从「待巩固」和空白作答记录开始；按固定题号去重。试用题与自录错题保留在原来的学科页面。</p>'
    +'<div class="pack-grid">'+Object.entries(subjectNames).map(([s,name])=>{const m=manifest?.find(m=>m.subject===s);return '<article class="pack-card"><h3>'+esc(name)+'</h3><p>'+ (m?m.count+' 道来源题':'正在读取清单')+' · 本机已收录 '+questions.filter(q=>q.classroom&&q.subject===s).length+'</p>'+(m?.count?action(bankBusy?'正在导入…':'在线导入'+name,'import-pack',s,'button primary'):'<strong class="muted">'+(m?'待补资料':'加载中')+'</strong>')+'<button type="button" class="text-button" data-action="choose-pack" data-value="'+s+'">导入本地题包</button>'+(m?.missing?.length?'<p class="muted">'+esc(m.missing.join('、'))+'</p>':'')+'</article>';}).join('')+'</div><input type="file" id="study-pack-file" accept=".json,application/json" hidden>'+(bankError?'<p role="alert">'+esc(bankError)+action('重试','reload-packs')+'</p>':'')+'</section>'
    +'<section class="panel">'+heading('按学科和知识点找题','search')+'<form id="bank-search" class="shelf-search"><label>学科<select name="subject">'+options(subjectChoices,selected)+'</select></label><label>知识点<select name="topic">'+options([['','全部知识点'],...topics.map(t=>[t,t])],bankFilter.topic)+'</select></label><label>题目搜索<input name="query" value="'+esc(bankFilter.query)+'" placeholder="知识点、题干、来源或原题号"></label><button class="button primary">查找题目</button></form><p class="muted">找到 '+list.length+' 题</p>'+(list.length?'<div class="bank-list">'+list.map(q=>'<article>'+subjectTag(q.subject)+'<span class="status-tag">'+(mastered(q)?'已掌握':'待巩固')+'</span><p class="muted">'+esc(q.topic)+' · 原编号 '+esc(q.originalNumber)+'</p>'+action(esc(q.question.slice(0,180))+(q.question.length>180?'…':''),'detail',q.id,'question-link')+'<div class="action-row">'+action('开始做题','single',q.id,'button primary')+action('查课本','lookup-book',q.id)+'</div></article>').join('')+'</div>':'<p class="empty">此范围暂无收录。先从上方按学科导入；缺少来源的专题保留「待补资料」。</p>')+'</section>';
}

function englishClassroomQuestions() {
  return questions.filter(q => q.subject === 'english' && q.classroom);
}
const deskProofGroups = [{"id":"triangle","label":"三角形证明","count":11},{"id":"quadrilateral","label":"四边形证明","count":9},{"id":"weekend","label":"周末证明题","count":10},{"id":"theorem","label":"性质与判定推导","count":22}];
let deskProofModule;
let deskProofPractice;
let deskProofGroup = '';
let deskProofRequest = 0;

function renderDeskProofPanel() {
  if (deskProofGroup && deskProofPractice) queueMicrotask(() => {
    const host = document.querySelector('[data-desk-proof-host]');
    if (host && !host.contains(deskProofPractice.root)) host.append(deskProofPractice.root);
  });
  return '<section id="math-geometry-proof" class="panel math-resources" aria-label="几何证明练习">'
    + heading('几何证明练习', 'book')
    + '<div class="action-row">' + deskProofGroups.map(g =>
      '<button class="button secondary" type="button" data-action="math-proof" data-value="' + g.id
      + '" aria-controls="math-geometry-proof-host" aria-expanded="' + (deskProofGroup === g.id) + '">'
      + g.label + ' · ' + g.count + (g.id === 'theorem' ? ' 组' : ' 题') + '</button>').join('')
    + '</div><div id="math-geometry-proof-host" data-desk-proof-host' + (deskProofGroup ? '' : ' hidden') + '></div></section>';
}

async function openDeskProof(button, group) {
  const host = document.querySelector('[data-desk-proof-host]');
  if (!host || !deskProofGroups.some(item => item.id === group)) return;
  const request = ++deskProofRequest;
  host.hidden = false;
  host.closest('section').querySelectorAll('[data-action="math-proof"]').forEach(item =>
    item.setAttribute('aria-expanded', String(item.dataset.value === group)));
  if (!deskProofPractice) host.innerHTML = '<p class="muted" role="status">正在加载证明题…</p>';
  try {
    if (!deskProofModule) deskProofModule = import('./study-geometry/proof-practice.js?v=20261204-wrong-book');
    const {createProofPractice} = await deskProofModule;
    if (request !== deskProofRequest || !host.isConnected) return;
    if (!deskProofPractice) deskProofPractice = createProofPractice(() => {
      const wrapper = deskProofPractice.root.parentElement;
      if (!wrapper) return;
      const trigger = wrapper.closest('section').querySelector('[data-action="math-proof"][aria-expanded="true"]');
      deskProofGroup = '';
      ++deskProofRequest;
      wrapper.hidden = true;
      deskProofPractice.root.remove();
      trigger?.setAttribute('aria-expanded', 'false');
      trigger?.focus();
    });
    deskProofGroup = group;
    if (!host.contains(deskProofPractice.root)) host.replaceChildren(deskProofPractice.root);
    deskProofPractice.open(group);
  } catch {
    if (request !== deskProofRequest || !host.isConnected) return;
    deskProofModule = null;
    host.innerHTML = '<p role="alert">练习暂时没加载出来。重新点击题组即可重试。</p>';
  }
}

const deskGradeNine = ['特殊平行四边形', '一元二次方程', '图形的相似', '投影与视图', '二次函数', '概率的进一步认识'];
let deskNineModule;
let deskNinePractice;
let deskNineChapter = '';
let deskNineRequest = 0;

function renderDeskNine() {
  if (deskNineChapter && deskNinePractice) queueMicrotask(() => {
    const host = document.querySelector('[data-desk-nine-host]');
    if (host && !host.contains(deskNinePractice.root)) host.append(deskNinePractice.root);
  });
  return '<section id="math-grade-nine" class="panel math-resources" aria-label="九年级上册数学题库">'
    + heading('九年级上册题库', 'book')
    + '<p>北师大版 · 2026 秋新版 · 6 章 258 题</p>'
    + '<div class="action-row">' + deskGradeNine.map((name,i) => {
      const chapter = String(51+i);
      return '<button class="button secondary" type="button" data-action="math-nine" data-value="' + chapter
        + '" aria-controls="math-nine-host" aria-expanded="' + (deskNineChapter === chapter) + '">' + (i+1) + ' · ' + name + '</button>';
    }).join('') + '</div><div id="math-nine-host" data-desk-nine-host' + (deskNineChapter ? '' : ' hidden') + '></div></section>';
}

async function openDeskNine(button, chapter) {
  const host = document.querySelector('[data-desk-nine-host]');
  if (!host || !/^5[1-6]$/.test(chapter)) return;
  const panel = host.closest('section');
  const request = ++deskNineRequest;
  const markActive = id => panel.querySelectorAll('[data-action="math-nine"]').forEach(item =>
    item.setAttribute('aria-expanded', String(item.dataset.value === id)));
  host.hidden = false;
  markActive(chapter);
  if (!deskNinePractice) host.innerHTML = '<p class="muted" role="status">正在加载九上题库…</p>';
  try {
    deskNineModule ??= import('./study-math-nine/practice.js?v=20261204-wrong-book');
    const {createChapterPractice} = await deskNineModule;
    if (request !== deskNineRequest || !host.isConnected) return;
    deskNinePractice ??= createChapterPractice(() => {
      const wrapper = deskNinePractice.root.parentElement;
      if (!wrapper) return;
      const trigger = wrapper.closest('section').querySelector('[data-action="math-nine"][aria-expanded="true"]');
      deskNineChapter = '';
      ++deskNineRequest;
      wrapper.hidden = true;
      deskNinePractice.root.remove();
      trigger?.setAttribute('aria-expanded', 'false');
      trigger?.focus();
    }, {
      showChapters: true,
      onChapterChange: id => {
        deskNineChapter = id;
        document.querySelectorAll('[data-action="math-nine"]').forEach(item =>
          item.setAttribute('aria-expanded', String(item.dataset.value === id)));
      }
    });
    if (!host.contains(deskNinePractice.root)) host.replaceChildren(deskNinePractice.root);
    deskNinePractice.open(chapter, {
      mode: !button && deskPracticeLink.get('set') === 'new' ? 'new' : 'all',
      questionId: button ? '' : deskPracticeLink.get('question'),
    });
  } catch {
    if (request !== deskNineRequest || !host.isConnected) return;
    deskNineModule = null;
    host.innerHTML = '<p role="alert">题库暂时没加载出来。重新点击章节可以重试。</p>';
  }
}

let mathWrongBook;
let mathWrongBookLoading;
let mathWrongBookOpen = false;

function personalMathWrongEntries() {
  return questions.filter(q => q.subject === 'math' && !q.sample).flatMap(q => {
    const original = originalHistory(q);
    const wrong = original.filter(result => !result.correct);
    const entries = [];
    if (wrong.length || (!q.classroom && !original.length)) {
      entries.push({
        question:q, variant:false, latest:original.at(-1), latestWrong:wrong.at(-1), attempts:wrong.length,
        figures:renderFigures(q), photo:q.photo && photoPattern.test(q.photo) ? renderPhoto(q) : '',
      });
    }
    if (q.variant) {
      const history = q.history.filter(result => result.variant);
      const variantWrong = history.filter(result => !result.correct);
      if (variantWrong.length) entries.push({
        question:q, variant:true, latest:history.at(-1), latestWrong:variantWrong.at(-1), attempts:variantWrong.length,
      });
    }
    return entries;
  });
}

function renderMathWrongBook() {
  if (mathWrongBookOpen && mathWrongBook) queueMicrotask(refreshMathWrongBook);
  return '<section class="panel math-resources" id="math-wrong-book" aria-label="数学错题本">'
    + heading('数学错题本', 'file')
    + '<p>汇总这台设备上的错题。在宏浩做题的设备上导出，再把文件发给老师。</p>'
    + '<div class="action-row">'
    + '<button type="button" class="button secondary" data-action="math-wrong-book" aria-controls="math-wrong-list" aria-expanded="'
    + String(mathWrongBookOpen) + '">' + (mathWrongBookOpen ? '收起错题本' : '查看错题本') + '</button>'
    + action('一键导出错题', 'export-math-wrong', '', 'button primary')
    + '</div><p class="muted" data-math-wrong-status role="status" hidden></p>'
    + '<div id="math-wrong-list"' + (mathWrongBookOpen ? '' : ' hidden') + '></div></section>';
}

function refreshMathWrongBook() {
  const list = document.querySelector('#math-wrong-list');
  if (mathWrongBookOpen && mathWrongBook && list) mathWrongBook.render(list);
}

async function openMathWrongBook(button, value, exportOnly = false) {
  const list = document.querySelector('#math-wrong-list');
  if (!list) return;
  const panel = list.closest('section');
  const viewButton = panel.querySelector('[data-action="math-wrong-book"]');
  const status = panel.querySelector('[data-math-wrong-status]');
  const report = message => {
    status.hidden = !message;
    status.textContent = message;
  };
  if (!exportOnly && mathWrongBookOpen && button) {
    mathWrongBookOpen = false;
    viewButton.setAttribute('aria-expanded', 'false');
    viewButton.textContent = '查看错题本';
    list.hidden = true;
    list.replaceChildren();
    report('');
    return;
  }
  report(mathWrongBook ? '' : '正在读取这台设备上的错题…');
  if (button) button.disabled = true;
  try {
    mathWrongBookLoading ??= import('./study-math-wrong-book.js?v=20261204-wrong-book').then(async module => {
      const book = module.createMathWrongBook({getPersonalEntries:personalMathWrongEntries, download:exportFile, today:dayKey});
      await book.ready;
      return book;
    }).catch(error => { mathWrongBookLoading = null; throw error; });
    mathWrongBook = await mathWrongBookLoading;
    if (!panel.isConnected) return;
    if (exportOnly) {
      const count = mathWrongBook.export();
      report(count ? '已导出 ' + count + ' 题。请在下载中找到文件并发给老师。' : '这台设备暂时没有错题可导出。');
      refreshMathWrongBook();
      return;
    }
    mathWrongBookOpen = true;
    viewButton.setAttribute('aria-expanded', 'true');
    viewButton.textContent = '收起错题本';
    list.hidden = false;
    refreshMathWrongBook();
    report('');
  } catch {
    if (panel.isConnected) report('错题本暂时没加载出来，请再点一次重试。');
  } finally {
    if (button) button.disabled = false;
  }
}
window.addEventListener('math-wrong-book:change', refreshMathWrongBook);
window.addEventListener('storage', event => {
  if (event.key && /^honghao-math-9a\.v1$|^honghao-(?:desk-geometry|complete-square|square-difference)-v1:/.test(event.key)) {
    refreshMathWrongBook();
  }
});

function renderMathClassroom() {
  return renderMathWrongBook() + renderDeskNine() + renderDeskProofPanel() + '<section class="panel math-resources" aria-label="完全平方公式专项">'
    + heading('完全平方公式专项', 'book')
    + '<div class="action-row"><a class="button secondary" href="honghao-math-mindmap.html?v=20261204-square-all#chapter-21">'
    + '打开七下《整式的乘除》 · 全部 70 题</a></div></section>';
}

const renderSubjectOverview = renderSubject;
renderSubject = function(subject) {
  const overview = renderSubjectOverview(subject);
  return subject === 'math' ? renderMathClassroom() + overview : overview;
};

function renderEnglishClassroom() {
  const count = englishClassroomQuestions().length;
  const textbook = [...presetBooks.values()].find(book =>
    book.subject === 'english' && book.grade === '九年级' && book.term === '上册');
  const practice = count
    ? action('练课堂题 · ' + count + ' 道', 'practice-english', '', 'button primary')
    : action(bankBusy ? '正在收录…' : '收录英语课堂题', 'import-pack', 'english', 'button primary');
  return '<section class="panel" aria-label="英语课堂">' + heading('英语课堂', 'book')
    + '<div class="action-row">' + practice + action('英语题库', 'open-english-bank')
    + href('中考1600词', 'english-words', 'button secondary')
    + href('单词消消乐', 'english-match-' + drillGroup, 'button secondary')
    + (textbook ? action('九上课本', 'read-book', textbook.id) : '')
    + action('全部英语课本', 'open-english-books')
    + '<a class="button secondary" href="../english/grammar-flow-lab/no-hint/" target="_blank" rel="noopener">无提示词填空</a>'
    + '<a class="button secondary" href="../english/grammar-flow-lab/word-forms.html" target="_blank" rel="noopener">词形变化</a>'
    + '</div></section>';
}

let englishVocabulary = null;
let vocabularyLoading = false;
let vocabularyError = false;
let vocabularyScope = 'group-1';
let vocabularyQuery = '';

async function loadEnglishVocabulary() {
  if (vocabularyLoading) return;
  vocabularyLoading = true;
  vocabularyError = false;
  try {
    const response = await fetch('study-data/english-words.json?v=20261203-words');
    if (!response.ok) throw new Error('无法读取词库');
    const {wordsPerGroup, topics, words} = await response.json();
    if (!Number.isInteger(wordsPerGroup) || wordsPerGroup < 1 || !Array.isArray(topics)
        || !Array.isArray(words) || !words.length) throw new Error('词库格式不正确');
    const entries = words.map(([topic, word, pronunciation, meaning, note = ''], index) => ({
      topic, word, pronunciation, meaning, note,
      number: index + 1,
      group: Math.floor(index / wordsPerGroup) + 1
    }));
    const groupLabels = [];
    for (let start = 0; start < entries.length; start += wordsPerGroup) {
      const groupEntries = entries.slice(start, start + wordsPerGroup);
      const names = new Set(groupEntries.map(entry => topics[entry.topic - 1]));
      const groupNumber = String(groupEntries[0].group).padStart(2, '0');
      groupLabels.push('第 ' + groupNumber + ' 组 · ' + [...names].join(' / '));
    }
    englishVocabulary = {topics, entries, groupLabels};
  } catch {
    vocabularyError = true;
  } finally {
    vocabularyLoading = false;
    if (page === 'english-words' || page === 'english-drill' || page === 'english-match') render();
  }
}

function selectVocabularyScope(scope) {
  vocabularyScope = scope;
  vocabularyQuery = '';
  render();
  document.querySelector('#english-vocabulary-scope')?.focus({preventScroll:true});
}

function renderEnglishVocabulary() {
  const panel = '<section class="panel">' + heading('中考英语 1600 词', 'book', href('返回英语', 'english'));
  if (!englishVocabulary) {
    if (!vocabularyLoading && !vocabularyError) loadEnglishVocabulary();
    return panel + (vocabularyError
      ? '<p role="alert">词库暂时未能加载，请重试。</p>' + action('重试', 'retry-english-words')
      : '<p role="status" class="muted">正在加载词库…</p>') + '</section>';
  }
  const {topics, entries, groupLabels} = englishVocabulary;
  const [mode, id] = vocabularyScope.split('-');
  const number = Number(id);
  const byGroup = mode === 'group';
  const groupLabel = group => '第 ' + String(group).padStart(2, '0') + ' 组';
  const groupOptions = groupLabels.map((label, i) => ['group-' + (i + 1), label]);
  const topicOptions = topics.map((topic, i) => ['topic-' + (i + 1), topic]);
  const query = vocabularyQuery.toLowerCase();
  const selected = entries.filter(entry => {
    if (query) return [entry.word, entry.meaning, entry.note, topics[entry.topic - 1]]
      .some(value => value.toLowerCase().includes(query));
    return (byGroup ? entry.group : entry.topic) === number;
  });
  const title = query ? '全词库搜索' : byGroup ? groupLabels[number - 1] : topics[number - 1];
  const marks = wordProgress[number]?.marks || {};
  const passed = Object.values(marks).filter(mark => mark === 'ok').length;
  const practiceLabel = !Object.keys(marks).length ? '练全组 ' + selected.length + ' 词'
    : passed === selected.length ? '查看整组结果' : '继续整组练习（已答对 ' + passed + '/' + selected.length + '）';
  const groupControls = byGroup && !query ? '<div class="action-row">'
    + href('单词消消乐', 'english-match-' + number, 'button secondary')
    + href(practiceLabel, 'english-drill-' + number, 'button primary')
    + (number > 1 ? action('上一组', 'english-vocabulary-scope', 'group-' + (number - 1)) : '')
    + (number < groupLabels.length ? action('下一组', 'english-vocabulary-scope', 'group-' + (number + 1)) : '')
    + '</div>' : '';
  const controls = query ? action('清除搜索', 'english-vocabulary-scope', vocabularyScope) : groupControls;
  const rows = selected.map(entry => '<tr><td>' + entry.number + '</td>'
    + '<th scope="row"><span lang="en">' + esc(entry.word) + '</span><small>/' + esc(entry.pronunciation) + '/</small></th>'
    + '<td>' + esc(entry.meaning) + (entry.note ? '<small>' + esc(entry.note) + '</small>' : '')
    + '<small>' + (byGroup && !query ? '' : groupLabel(entry.group) + ' · ')
    + esc(topics[entry.topic - 1]) + '</small></td></tr>').join('');
  return panel + '<form id="english-vocabulary-search" class="vocabulary-search">'
    + '<label>按组或主题浏览<select id="english-vocabulary-scope">'
    + '<optgroup label="学习组">' + options(groupOptions, vocabularyScope) + '</optgroup>'
    + '<optgroup label="主题">' + options(topicOptions, vocabularyScope) + '</optgroup></select></label>'
    + '<label>搜索全部词汇<input type="search" name="query" maxlength="80" placeholder="英文、中文或词形" value="' + esc(vocabularyQuery) + '"></label>'
    + '<button class="button primary" type="submit">搜索</button></form>'
    + '<div class="vocabulary-results"><p role="status">' + esc(title) + ' · ' + selected.length + ' 词</p>' + controls + '</div>'
    + (rows ? '<table class="vocabulary-table" aria-label="词汇列表"><thead><tr>'
      + '<th scope="col">序号</th><th scope="col">单词与音标</th><th scope="col">释义与词形</th>'
      + '</tr></thead><tbody>' + rows + '</tbody></table>'
      : '<p class="empty">没有找到匹配的词。可以换一个关键词。</p>')
    + '</section>';
}

function saveLibrary(next) {const previous=library;library=next;if(!persist(questions)){library=previous;return false;}return true;}
function saveBookRecord(book) {
  const rest = library.filter(existing => existing.id !== book.id);
  return saveLibrary([...rest, book]);
}
function updateBook(id, fields) {
  const book = findBook(id);
  if (!book) return false;
  return saveBookRecord({...book, ...fields, updated: new Date().toISOString()});
}
function findChapters(query,subject='all') {
  // Deliberately searches every grade, independent of the shelf grade filter.
  return shelfBooks().filter(b=>matchesSubject(b,subject)).flatMap(b=>b.toc.filter(t=>textMatch([t.title,t.keywords,b.title,b.grade,b.edition].join(' '),query)).map(t=>({book:b,chapter:t})));
}
function chapterResults(query,subject='all') {
  const list=findChapters(query,subject);
  return '<div class="chapter-results">'+(list.length?list.map(({book:b,chapter:t})=>'<article><strong>'+esc(t.title)+'</strong><p>'+esc(b.title)+' · '+esc(b.grade)+' '+esc(b.term)+' · '+esc(b.edition)+' · 第 '+t.page+' 页</p><button type="button" class="button secondary" data-action="read-chapter" data-value="'+b.id+'" data-page-number="'+t.page+'">跳到章节</button></article>').join(''):'<p class="muted">未找到已编目的章节。可先导入教材或添加阅读链接，再在教材中补目录与知识点关键词。</p>')+'</div>';
}
function renderBooks() {
  const books = shelfBooks();
  const grades=[...new Set(['七年级','八年级','九年级',...books.map(b=>b.grade)])];
  const list=books.filter(b=>matchesSubject(b,shelfFilter.subject)&&(shelfFilter.grade==='all'||b.grade===shelfFilter.grade));
  return '<section class="panel">'+heading('按年级查找课本','book')+'<p>已按深圳常用版本预置 '+presetBooks.size+' 册教材。点「在线阅读」直接在工作台翻书。自行导入的 PDF 保存在当前设备。</p><div class="action-row">'+action('批量导入 PDF','add-pdfs')+action('添加教材阅读链接','add-book')+'</div><input id="pdf-files" type="file" accept=".pdf,application/pdf" multiple hidden>'
    +'<form id="shelf-search" class="shelf-search"><label>学科<select name="subject">'+options(subjectChoices,shelfFilter.subject)+'</select></label><label>书架年级<select name="grade">'+options([['all','全部年级'],...grades.map(g=>[g,g])],shelfFilter.grade)+'</select></label><label>跨年级查知识点<input name="query" value="'+esc(shelfFilter.query)+'" placeholder="如：三角形中位线"></label><button class="button primary">搜索课本</button></form>'+(shelfFilter.query?'<h3>跨年级章节搜索</h3>'+chapterResults(shelfFilter.query,shelfFilter.subject):'')+'</section>'
    +grades.filter(g=>shelfFilter.grade==='all'||shelfFilter.grade===g).map(g=>'<section class="panel"><h2>'+esc(g)+'书架</h2><div class="book-grid">'+(list.filter(b=>b.grade===g).map(bookCard).join('')||'<p class="empty">待添加教材。可导入 PDF，或添加对应版本的阅读链接。</p>')+'</div></section>').join('')
    +'<section class="panel"><h2>教材来源</h2><div class="action-row"><a class="button secondary" target="_blank" rel="noopener noreferrer" href="https://basic.smartedu.cn/tchMaterial">国家中小学智慧教育平台</a><a class="button secondary" target="_blank" rel="noopener noreferrer" href="https://jc.pep.com.cn/">人教社电子教材目录</a></div></section>';
}
function bookCard(b) {
  const official = isOfficialTextbook(b);
  const kind = b.kind === 'pdf' ? '本机 PDF' : '阅读链接';
  const source = textbookSource(b);
  const pages = onlineBookPages(b);
  const preset = official || source;
  const description = preset ? textbookSourceHint(source) : '<p class="muted">'+esc(kind+' · 上次第 '+b.page+' 页')+'</p>';
  const button = pages
    ? action('在线阅读','read-book',b.id,'button primary') + textbookLinks(b, source, official, true)
    : preset
    ? textbookLinks(b, source, official)
    : action('继续阅读','read-book',b.id,'button primary');
  const details = preset && !pages ? action('目录与书签','read-book',b.id) : !preset ? action('编辑资料','edit-book',b.id) : '';
  return '<article class="book-card">'+subjectTag(b.subject)+'<h3>'+esc(b.title)+'</h3>'
    +'<p>'+esc(b.term)+' · '+esc(b.edition)+'</p>'+description
    +'<div class="action-row">'+button+details+'</div></article>';
}
function openBookEditor(id='',pending=null) {
  const b=findBook(id);bookEditId=id;
  const common=b||{title:pending?.name?.replace(/\.pdf$/i,'')||'',subject:'math',grade:'八年级',term:'下册',edition:'待确认版本',url:'',totalPages:1000,toc:[]};
  bookEditor.innerHTML='<div class="dialog-heading"><h2>'+ (b?'编辑教材信息':'添加教材阅读链接')+'</h2><button type="button" class="icon-button" data-action="close" aria-label="关闭">×</button></div><form id="book-form"><label>教材名称<input name="title" maxlength="200" required value="'+esc(common.title)+'"></label><div class="shelf-search"><label>学科<select name="subject">'+options(Object.entries(subjectNames),common.subject)+'</select></label><label>年级<input name="grade" list="shelf-grades" maxlength="30" required value="'+esc(common.grade)+'"><datalist id="shelf-grades"><option>七年级</option><option>八年级</option><option>九年级</option></datalist></label><label>册次<select name="term">'+options(['上册','下册','全一册','其他'].map(v=>[v,v]),common.term)+'</select></label></div><label>教材版本<input name="edition" maxlength="100" required value="'+esc(common.edition)+'" placeholder="如：人教版·2024修订"></label>'
    +(b?.kind==='pdf'?'<p class="muted">本机 PDF · 共 '+b.totalPages+' 页</p>':'<label>阅读或共享链接<input name="url" type="url" required value="'+esc(common.url)+'" placeholder="https://…"></label><label>可跳转的总页数<input name="totalPages" type="number" min="1" max="10000" required value="'+common.totalPages+'"></label><label>链接翻页方式<select name="pageMode">'+options([['fragment','PDF 链接：#page=页码'],['query','网页阅读器：?page=页码'],['none','外部平台自行翻页']],common.pageMode||'fragment')+'</select></label>')
    +'<label>手动目录（每行：章节标题 | 文件页码 | 知识点关键词）<textarea name="toc" rows="7" placeholder="三角形的中位线 | 12 | 中位线,中点,辅助线">'+esc(common.toc.map(t=>[t.title,t.page,t.keywords].join(' | ')).join('\n'))+'</textarea></label><p class="muted">页码使用 PDF 文件页码（含封面），不是书上印刷页码。扫描版可直接手动补目录；关键词参与跨年级搜索。</p><p id="book-error" role="alert" class="error"></p><button class="button primary">保存教材资料</button></form>';
  if(!bookEditor.open)bookEditor.showModal();
}
function parseTOC(text,total,previous=[]) {
  return text.split('\n').map(l=>l.trim()).filter(Boolean).map((l,i)=>{const [title,page,keywords='']=l.split(/[|｜]/).map(p=>p.trim());if(!title||!intPage(Number(page))||Number(page)>total||title.length>200||keywords.length>500)throw new Error('目录第 '+(i+1)+' 行无效：请写「标题 | 文件页码 | 关键词」');return {id:previous.find(t=>t.title===title&&t.page===Number(page))?.id||newId('c-'),title,page:Number(page),keywords};});
}
function saveBookForm(f) {
  try {const v=new FormData(f),b=findBook(bookEditId);const total=b?.kind==='pdf'?b.totalPages:Number(v.get('totalPages'));
    const next={...(b||{id:newId('book-'),kind:'link',page:1,bookmarks:[]}),title:v.get('title').trim(),subject:v.get('subject'),grade:v.get('grade').trim(),term:v.get('term'),edition:v.get('edition').trim(),totalPages:total,toc:parseTOC(v.get('toc'),total,b?.toc),tocCustomized:true,updated:new Date().toISOString()};
    if(next.kind==='link'){next.url=v.get('url').trim();next.pageMode=v.get('pageMode');}
    if(!validBook(next))throw new Error('请检查教材信息、页数、链接和目录格式。');
    if(saveBookRecord(next)){bookEditor.close();render();if(reader.open&&readerBook===next.id)showReaderBook(next.id,next.page);notify('教材资料已保存。');}
  }catch(e){f.querySelector('#book-error').textContent=e.message;}
}
let dbPromise;
function pdfDB() {return dbPromise ||= new Promise((resolve,reject)=>{const req=indexedDB.open('honghao-textbook-files.v1',1);req.onupgradeneeded=()=>req.result.createObjectStore('pdfs');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(new Error('浏览器未允许保存 PDF，请检查存储权限'));});}
async function blobStore(action,id,value) {const db=await pdfDB();return new Promise((resolve,reject)=>{const tx=db.transaction('pdfs',action==='get'?'readonly':'readwrite');const req=action==='get'?tx.objectStore('pdfs').get(id):tx.objectStore('pdfs').put(value,id);let result;req.onsuccess=()=>{result=req.result;};tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);});}
let pdfLibraryPromise;
async function pdfEngine() {return pdfLibraryPromise ||= (async()=>{
  const lib=await import('./study-assets/pdfjs5/build/pdf.min.mjs');
  const response=await fetch('./study-assets/pdfjs5/build/pdf.worker.min.mjs.gz');
  if(!response.ok)throw new Error('阅读组件下载失败，请刷新后重试。');
  const source=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).text();
  lib.GlobalWorkerOptions.workerSrc=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
  return lib;
})().catch(e=>{pdfLibraryPromise=null;throw e;});}
let cmapIndexPromise;
const cmapBundles=new Map();
class StudyCMapReader {
  async fetch({name}) {
    const root=new URL('./study-assets/pdfjs5/cmap-bundles/',location.href);
    const index=await (cmapIndexPromise ||= fetch(new URL('index.json',root)).then(r=>{if(!r.ok)throw new Error('中文映射目录加载失败');return r.json();}).catch(e=>{cmapIndexPromise=null;throw e;}));
    if(!Object.hasOwn(index,name))throw new Error('缺少字符映射：'+name);
    const part=index[name];
    if(!cmapBundles.has(part))cmapBundles.set(part,fetch(new URL(part,root)).then(async r=>{if(!r.ok)throw new Error('中文映射加载失败');return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json();}).catch(e=>{cmapBundles.delete(part);throw e;}));
    const data=await cmapBundles.get(part);
    return {cMapData:Uint8Array.from(atob(data[name]),c=>c.charCodeAt(0)),compressionType:1};
  }
}
async function documentFrom(bytes) {const lib=await pdfEngine();const asset=p=>new URL('./study-assets/pdfjs5/'+p,location.href).href;return lib.getDocument({data:bytes,CMapReaderFactory:StudyCMapReader,cMapPacked:true,useWorkerFetch:false,standardFontDataUrl:asset('standard_fonts/'),wasmUrl:asset('wasm/'),isEvalSupported:false,enableXfa:false}).promise;}
async function outlineTOC(pdf) {
  const items=[];
  async function visit(nodes) {for(const n of nodes||[]){let d=n.dest;if(typeof d==='string')d=await pdf.getDestination(d);if(Array.isArray(d)){const p=typeof d[0]==='number'?d[0]:await pdf.getPageIndex(d[0]);items.push({id:newId('c-'),title:String(n.title).slice(0,200),page:p+1,keywords:''});}await visit(n.items);}}
  try{await visit(await pdf.getOutline());}catch{} return items;
}
async function importPDFs(files) {
  const report=[];
  for(const file of files){let doc;
    try {
      if(file.size>100*1024*1024)throw new Error('超过单本 100 MB');
      const bytes=new Uint8Array(await file.arrayBuffer());if(new TextDecoder().decode(bytes.slice(0,1024)).indexOf('%PDF-')<0)throw new Error('文件不是有效 PDF');
      const digest=[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(v=>v.toString(16).padStart(2,'0')).join('');
      const existing=library.find(b=>b.fileKey===digest);if(existing){await blobStore('put',digest,file);report.push(file.name+'：同一文件已存在，已恢复本机文件；保留目录与进度');continue;}
      doc=await documentFrom(bytes);const toc=await outlineTOC(doc);
      const b={id:'pdf-'+digest.slice(0,40),kind:'pdf',title:file.name.replace(/\.pdf$/i,'').slice(0,200),fileKey:digest,subject:shelfFilter.subject==='all'?'math':shelfFilter.subject,grade:shelfFilter.grade==='all'?'八年级':shelfFilter.grade,term:'下册',edition:'待确认版本',totalPages:doc.numPages,page:1,bookmarks:[],toc,updated:new Date().toISOString()};
      if(!validBook(b))throw new Error('教材页数或目录不受支持');
      await blobStore('put',digest,file);if(!saveLibrary([...library,b]))throw new Error('书架保存失败');report.push(file.name+'：已导入 '+b.totalPages+' 页');
    }catch(e){report.push(file.name+'：导入失败，'+(e.message||'文件无法读取'));}finally{if(doc)await doc.destroy();}
  }
  render();const result=document.querySelector('#pdf-import-report')||document.createElement('section');result.id='pdf-import-report';result.className='panel';result.setAttribute('role','status');result.innerHTML='<h2>PDF 导入结果</h2><p class="text-block">'+esc(report.join('\n'))+'</p><p>请用「编辑资料」确认各本的学科、年级、册次和版本。</p>';view.prepend(result);
}
function readerHeader(title) {return '<div class="dialog-heading"><h2>'+esc(title)+'</h2><button type="button" class="button secondary" data-action="return-question">'+(readerContext?'回原题':'关闭阅读')+'</button></div>';}
function lookupBook(qid) {
  const q=getQuestion(qid);if(!q)return;readerContext={qid,detail:detail.open};if(detail.open)detail.close();
  const bound=findBook(q.textbook?.bookId);
  if(bound)showReaderBook(bound.id,q.textbook.page);else showBookSearch(q.topic);
}
function showBookSearch(query='') {
  readerEpoch++;pdfTask?.cancel();readerBook=null;
  reader.innerHTML=readerHeader('查课本 · 跨年级知识点')+'<form id="reader-search" class="shelf-search"><label>知识点<input name="query" value="'+esc(query)+'" placeholder="如：三角形中位线"></label><button class="button primary">搜索章节</button></form>'+chapterResults(query)+'<h3>选择一本教材，也可手动跳页绑定</h3><div class="book-grid">'+(shelfBooks().map(b=>'<article class="book-card"><h3>'+esc(b.title)+'</h3><p>'+esc(b.grade+' '+b.term+' · '+b.edition)+'</p>'+action('打开教材','read-book',b.id)+'</article>').join('')||'<p class="muted">书架尚无教材。先回到原题，然后从首页进入「查课本」导入 PDF 或添加链接。</p>')+'</div>';
  if(!reader.open)reader.showModal();
}
function linkedQuestions(b,p) {
  const chapter=[...b.toc].sort((a,c)=>a.page-c.page).filter(t=>t.page<=p).at(-1);const end=b.toc.filter(t=>t.page>(chapter?.page||p)).sort((a,c)=>a.page-c.page)[0]?.page||b.totalPages+1;
  const list=questions.filter(q=>q.textbook?.bookId===b.id&&(chapter?q.textbook.page>=chapter.page&&q.textbook.page<end:q.textbook.page===p));
  return '<section class="reader-related"><h3>'+esc(chapter?.title||'当前页')+'关联学习</h3>'+(list.map(q=>'<article><p>'+subjectTag(q.subject)+' '+esc(q.topic)+' · '+(q.classroom?'讲评题':'自录题')+' · 错题记录 '+wrongCount(q)+' 次'+(q.note?' · 有笔记':'')+'</p>'+action(esc(q.question.slice(0,100)),'from-book-question',q.id,'question-link')+(q.note?'<p class="note-box text-block">'+esc(q.note)+'</p>':'')+'</article>').join('')||'<p class="muted">本章还没有关联题目。做题或看笔记时使用「查课本」，再绑定当前页。</p>')+'</section>';
}
function readingURL(b) {const u=new URL(b.url);if(b.pageMode==='query')u.searchParams.set('page',b.page);else if(b.pageMode!=='none')u.hash='page='+b.page;return u.href;}
function textbookContentsOptions(book, totalPages) {
  const chapters = book.toc.filter(chapter => chapter.page <= totalPages).sort((a, b) => a.page - b.page);
  const active = chapters.find(chapter => chapter.page === book.page);
  return '<option value="">选择章节</option>' + chapters.map(chapter =>
    '<option value="' + chapter.page + '"' + (chapter === active ? ' selected' : '') + '>'
    + esc(chapter.title) + ' · 文件第 ' + chapter.page + ' 页</option>').join('');
}
function renderOnlineBookPage(book, pages, target, epoch, links) {
  const image = document.createElement('img');
  image.className = 'textbook-sheet';
  image.alt = book.title + ' 第 ' + book.page + ' 页';
  image.style.width = readerZoom * 100 + '%';
  image.decoding = 'async';
  image.referrerPolicy = 'no-referrer';
  target.setAttribute('aria-busy', 'true');
  image.addEventListener('load', () => {
    if (epoch !== readerEpoch) return;
    target.replaceChildren(image);
    target.removeAttribute('aria-busy');
  }, {once: true});
  image.addEventListener('error', () => {
    if (epoch !== readerEpoch) return;
    target.removeAttribute('aria-busy');
    target.innerHTML = '<p role="alert">这一页暂时加载不出来。</p><div class="action-row">'
      + action('重试','read-book',book.id,'button primary') + links + '</div>';
  }, {once: true});
  image.src = pages.directory + book.page + '.jpg';
}
async function showReaderBook(id,p) {
  let b=findBook(id);if(!b)return;
  const pages = onlineBookPages(b);
  const totalPages = pages?.totalPages ?? b.totalPages;
  const pageNo=Math.min(totalPages,Math.max(1,Math.trunc(Number(p))||b.page));
  if(b.page!==pageNo&&!updateBook(id,{page:pageNo,totalPages:Math.max(b.totalPages,pageNo)}))return;
  b=findBook(id);readerBook=id;const epoch=++readerEpoch;pdfTask?.cancel();
  const official = isOfficialTextbook(b);
  const source = textbookSource(b);
  const pageTotal = official && !source?.reader && !pages ? '' : '<span> / '+totalPages+'</span>';
  const links = source || official ? textbookLinks(b, source, official, !!pages)
    : textbookExternalLink(readingURL(b), '打开教材第 '+b.page+' 页', true);
  const linkHelp = source?.reader ? '在外部阅读器中翻到文件第 '+b.page+' 页。'
    : official ? '官方阅读需要登录。上方页码可记录阅读位置。'
    : '若原平台需要手动翻页，可在上方记录页码。';
  const pageContent = b.kind==='pdf'||pages ? '<p>正在打开第 '+b.page+' 页…</p>'
    : textbookSourceHint(source)+'<div class="action-row">'+links+'</div><p class="muted">'+esc(linkHelp)+'</p>';
  reader.innerHTML=readerHeader(b.title)+'<p class="muted">'+esc(b.grade+' '+b.term+' · '+b.edition)+' · '+(b.kind==='pdf'?'当前设备 PDF':pages?'在线阅读':'阅读链接')+'</p><div class="reader-controls"><button class="button secondary" data-action="turn-book" data-value="-1" '+(b.page===1?'disabled':'')+'>上一页</button><form id="reader-page"><label>文件页码 <input aria-label="文件页码" name="page" type="number" min="1" max="'+totalPages+'" value="'+b.page+'"></label>'+pageTotal+'<button class="button secondary">跳页</button></form><button class="button secondary" data-action="turn-book" data-value="1" '+(b.page===totalPages?'disabled':'')+'>下一页</button>'+action(b.bookmarks.includes(b.page)?'取消此页书签':'加书签','bookmark',id)+action('放大','zoom-book','1')+action('缩小','zoom-book','-1')+'</div>'
    +'<div class="action-row">'+action('搜索其他课本','reader-search-all')+action('补充目录 / 编辑资料','edit-book',id)+(readerContext?action('把此页绑定到原题','bind-book',id,'button primary'):'')+'</div><div class="reader-layout"><aside class="reader-toc"><h3>目录与书签</h3><label>章节<select id="reader-toc">'+textbookContentsOptions(b,totalPages)+'</select></label>'+(!b.toc.length?'<p class="muted">暂无目录，可手动补充。</p>':'')+'<div class="bookmark-list">'+b.bookmarks.map(p=>'<button class="button secondary" data-action="bookmark-go" data-value="'+p+'">书签 · 第'+p+'页</button>').join('')+'</div></aside><section id="book-page" class="book-page" aria-live="polite">'+pageContent+'</section></div>'+linkedQuestions(b,b.page);
  if(!reader.open)reader.showModal();
  if(pages){renderOnlineBookPage(b,pages,reader.querySelector('#book-page'),epoch,links);return;}
  if(b.kind!=='pdf')return;
  try {
    if(activePDFKey!==b.fileKey){const file=await blobStore('get',b.fileKey);if(!file)throw new Error('当前浏览器没有这本 PDF。请回书架重新导入同一文件，目录和阅读位置会保留。');const pdf=await documentFrom(new Uint8Array(await file.arrayBuffer()));if(epoch!==readerEpoch){await pdf.destroy();return;}if(activePDF)await activePDF.destroy();activePDF=pdf;activePDFKey=b.fileKey;}
    const pdf=activePDF;const pg=await pdf.getPage(b.page);if(epoch!==readerEpoch)return;
    const target=reader.querySelector('#book-page'),canvas=document.createElement('canvas');canvas.setAttribute('aria-label',b.title+' 第 '+b.page+' 页');canvas.setAttribute('role','img');target.replaceChildren(canvas);
    const natural=pg.getViewport({scale:1}),width=Math.max(240,target.clientWidth-24),scale=width/natural.width*readerZoom;const vp=pg.getViewport({scale}),ratio=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.floor(vp.width*ratio);canvas.height=Math.floor(vp.height*ratio);canvas.style.width=vp.width+'px';canvas.style.height=vp.height+'px';
    pdfTask=pg.render({canvasContext:canvas.getContext('2d'),viewport:vp,transform:ratio!==1?[ratio,0,0,ratio,0,0]:null});await pdfTask.promise;
    if(epoch===readerEpoch){const status=document.createElement('p');status.className='muted';status.textContent='第 '+b.page+' 页已显示，阅读位置已保存。';target.append(status);}
  } catch(e) {if(epoch===readerEpoch&&e.name!=='RenderingCancelledException')reader.querySelector('#book-page').innerHTML='<p role="alert">'+esc(e.message||'PDF 无法打开，请重新导入文件。')+'</p>';}
}
function returnToQuestion() {readerEpoch++;pdfTask?.cancel();reader.close();const context=readerContext;readerContext=null;render();if(context?.detail)openDetail(context.qid);}
reader.addEventListener('cancel',event=>{event.preventDefault();returnToQuestion();});
Object.assign(handlers,{
  'reload-section':(_,section)=>{
    if (section !== page || deskSectionStates.get(section) !== 'failed') return;
    deskSectionStates.delete(section);
    render();
  },
  'math-proof':openDeskProof,
  'math-nine':openDeskNine,
  'math-wrong-book':openMathWrongBook,
  'export-math-wrong':button=>openMathWrongBook(button, '', true),
  'export-raw':()=>exportFile(localStorage.getItem(key)||'{}','application/json','honghao-raw-'+dayKey()+'.json'),
  'import-pack':(_,s)=>onlineImport(s), 'reload-packs':()=>loadManifest(),
  'practice-english':()=>pickRound(sortForReview(englishClassroomQuestions())),
  'open-english-bank':()=>{Object.assign(bankFilter,{subject:'english',topic:'',query:''});location.hash='bank';},
  'open-english-books':()=>{Object.assign(shelfFilter,{subject:'english',grade:'all',query:''});location.hash='books';},
  'retry-english-words':()=>{loadEnglishVocabulary();render();},
  'english-vocabulary-scope':(_,scope)=>selectVocabularyScope(scope),
  'retry-word-drill':()=>{if (englishVocabulary) loadWordContexts(); else loadEnglishVocabulary(); render();},
  'pick-word-match':(button,value)=>pickWordMatch(button,value),
  'restart-word-match':(button,value)=>restartWordMatch(button,value),
  'next-word-drill':(button,value)=>advanceWordDrill(button,value),
  'skip-word-drill':()=>gradeWordDrill(document.querySelector('#word-drill-form'), true),
  'restart-word-drill':(button,value)=>restartWordDrill(button,value),
  'choose-pack':(_,s)=>{const input=document.querySelector('#study-pack-file');input.dataset.subject=s;input.click();},
  'lookup-book':(_,id)=>withTextbookContents(()=>lookupBook(id)),
  'add-pdfs':()=>document.querySelector('#pdf-files').click(),
  'add-book':()=>openBookEditor(), 'edit-book':(_,id)=>openBookEditor(id),
  'read-book':(_,id)=>withTextbookContents(()=>{if(!reader.open)readerContext=null;readerZoom=1;showReaderBook(id);}),
  'read-chapter':(button,id)=>withTextbookContents(()=>{if(!reader.open)readerContext=null;readerZoom=1;showReaderBook(id,Number(button.dataset.pageNumber));}),
  'return-question':returnToQuestion,
  'reader-search-all':()=>showBookSearch(),
  'turn-book':(_,delta)=>{const b=findBook(readerBook);if(b)showReaderBook(b.id,b.page+Number(delta));},
  'bookmark-go':(_,p)=>showReaderBook(readerBook,Number(p)),
  bookmark:(_,id)=>{const b=findBook(id),marks=b.bookmarks.includes(b.page)?b.bookmarks.filter(p=>p!==b.page):[...b.bookmarks,b.page].sort((a,c)=>a-c);if(updateBook(id,{bookmarks:marks}))showReaderBook(id,b.page);},
  'zoom-book':(_,dir)=>{readerZoom=Math.min(3,Math.max(.6,readerZoom+Number(dir)*.25));showReaderBook(readerBook);},
  'bind-book':(_,id)=>{const b=findBook(id),q=getQuestion(readerContext?.qid);if(!b||!q)return;const chapter=[...b.toc].sort((a,c)=>a.page-c.page).filter(t=>t.page<=b.page).at(-1);if(updateQuestion(q.id,{textbook:{bookId:b.id,page:b.page,chapterId:chapter?.id||''}})){notify('已绑定到 '+b.title+' 第 '+b.page+' 页。');reader.querySelector('[data-action="bind-book"]').textContent='当前页已绑定';reader.querySelector('.reader-related').outerHTML=linkedQuestions(b,b.page);}},
  'from-book-question':(_,id)=>{readerEpoch++;pdfTask?.cancel();reader.close();readerContext=null;openDetail(id);}
});
document.addEventListener('submit',event=>{
  const f=event.target;
  if(f.id==='word-drill-form'){event.preventDefault();gradeWordDrill(f, false);}
  if(f.id==='english-vocabulary-search'){
    event.preventDefault();
    vocabularyQuery=f.elements.query.value.trim();
    render();
    document.querySelector('#english-vocabulary-search input[name="query"]')?.focus({preventScroll:true});
  }
  if(f.id==='bank-search'){event.preventDefault();const v=new FormData(f);Object.assign(bankFilter,{subject:v.get('subject'),topic:v.get('topic'),query:v.get('query').trim()});render();}
  if(f.id==='shelf-search'){event.preventDefault();const v=new FormData(f);Object.assign(shelfFilter,{subject:v.get('subject'),grade:v.get('grade'),query:v.get('query').trim()});render();}
  if(f.id==='reader-search'){event.preventDefault();showBookSearch(f.elements.query.value.trim());}
  if(f.id==='reader-page'){event.preventDefault();const b=findBook(readerBook),p=Number(f.elements.page.value);if(b&&intPage(p)&&p<=(onlineBookPages(b)?.totalPages??b.totalPages))showReaderBook(b.id,p);}
  if(f.id==='book-form'){event.preventDefault();saveBookForm(f);}
});
document.addEventListener('change',event=>{
  const t=event.target;
  if(t.id==='english-vocabulary-scope')selectVocabularyScope(t.value);
  if(t.id==='match-group')location.hash='english-match-'+t.value;
  if(t.id==='study-pack-file'&&t.files[0]){const file=t.files[0],subject=t.dataset.subject;t.value='';if(file.size>9*1024*1024){notify('请选择 9 MB 以内的题包。',true);return;}file.text().then(text=>{const r=importStudyPack(JSON.parse(text),subject);render();notify('新增 '+r.added+' 题，跳过已收录 '+r.skipped+' 题。');}).catch(e=>notify('导入失败：'+e.message,true));}
  if(t.id==='pdf-files'&&t.files.length){const files=[...t.files];t.value='';notify('正在保存教材，请稍候…');importPDFs(files).catch(e=>notify(e.message,true));}
  if(t.id==='reader-toc'&&t.value)showReaderBook(readerBook,Number(t.value));
  if(t.closest('#bank-search')&&t.name==='subject'){bankFilter.subject=t.value;bankFilter.topic='';render();}
});
document.addEventListener('input',event=>{
  if(event.target.id==='practice-answer'&&session&&!session.revealed){const qid=session.items[session.index],draftKey=(session.variant?'v-':'')+qid;drafts[draftKey]=event.target.value;clearTimeout(draftTimer);draftTimer=setTimeout(()=>persist(questions),250);}
});
window.addEventListener('pagehide',()=>{if(session)persist(questions);});
// Preserve current drafts synchronously before reading or exporting.
for(const name of ['lookup-book','export-json']){const previous=handlers[name];handlers[name]=(...args)=>{if(session){clearTimeout(draftTimer);if(!persist(questions))return;}return previous(...args);};}
window.addEventListener('hashchange', route);
route();
const deskPracticeLink = new URLSearchParams(location.search);
if (page === 'math' && deskPracticeLink.get('wrong-book') === '1') openMathWrongBook(null);
if (page === 'math' && deskPracticeLink.get('practice') === 'geometry-proof') openDeskProof(null, 'triangle');
if (page === 'math' && deskPracticeLink.get('practice') === 'math-9a') openDeskNine(null, deskPracticeLink.get('chapter') || '51');
