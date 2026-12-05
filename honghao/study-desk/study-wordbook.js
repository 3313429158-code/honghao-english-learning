// Shared by the grammar passages and 宏浩生词本. Each source sentence has its own
// storage key so two open passages can save words without replacing each other's work.
const classroomWordbook = (() => {
  const prefix = 'honghao.weekend-words.v1.';
  const normalize = word => String(word).replace(/’/g, "'").toLowerCase();

  function save(entry) {
    const word = normalize(entry.word);
    const key = prefix + entry.passage + '.' + entry.sentenceId + '.' + word;
    try {
      localStorage.setItem(key, JSON.stringify({...entry, word, last_seen:new Date().toISOString()}));
      return true;
    } catch {
      return false;
    }
  }

  function list() {
    const words = new Map();
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key?.startsWith(prefix)) continue;
        let entry;
        try { entry = JSON.parse(localStorage.getItem(key)); } catch { continue; }
        if (!entry || typeof entry.word !== 'string' || typeof entry.meaning !== 'string'
            || typeof entry.sentence !== 'string' || typeof entry.last_seen !== 'string') continue;
        if (!words.has(entry.word)) words.set(entry.word, []);
        words.get(entry.word).push(entry);
      }
    } catch { /* The dictionary still works when device storage is unavailable. */ }
    return [...words.values()].map(contexts => {
      contexts.sort((a, b) => b.last_seen.localeCompare(a.last_seen));
      return {...contexts[0], contexts, status:'unknown'};
    }).sort((a, b) => b.last_seen.localeCompare(a.last_seen));
  }

  return {normalize, save, list, isStorageKey:key => key === null || key.startsWith(prefix)};
})();
