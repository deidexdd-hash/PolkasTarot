// Preserve the original history key as a migration backup.
window.HistoryStore = (() => {
  const KEY = 'tarot-history-v2';
  let readFailed = false;
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      const data = JSON.parse(raw === null ? (localStorage.getItem('tarot-history') || '[]') : raw);
      if (!Array.isArray(data)) throw new Error('Неверный формат дневника');
      State.history = data.filter(x => x && typeof x === 'object' && !Array.isArray(x));
      readFailed = false;
    } catch (error) {
      readFailed = true;
      console.warn('Дневник недоступен:', error.message);
      const el = document.getElementById('journalStatus');
      if (el) el.textContent = 'Не удалось прочитать дневник. Новые записи останутся в этой вкладке. Сохраните их через «Экспорт».';
    }
  }
  function save({clear = false} = {}) {
    // Don't overwrite an unreadable diary with the first new reading.
    if (readFailed && !clear) return false;
    try {
      localStorage.setItem(KEY, JSON.stringify(State.history));
      readFailed = false;
      return true;
    } catch (error) {
      console.warn('Не удалось сохранить дневник:', error.message);
      const el = document.getElementById('journalStatus');
      if (el) el.textContent = 'Изменения только в этой вкладке: хранилище недоступно или заполнено. Сделайте экспорт.';
      return false;
    }
  }
  return {load, save};
})();
