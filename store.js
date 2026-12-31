// Имя ученика, журнал ответов и отправка учителю.
window.Store = (() => {
  const $ = id => document.getElementById(id), url = window.MATH_ENDPOINT || '';
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem('mathsite:' + k)) ?? d; } catch { return d; } };
  const set = (k, v) => { try { localStorage.setItem('mathsite:' + k, JSON.stringify(v)); } catch {} };
  let who = get('who', null), queue = get('queue', []), busy = false, error = '', label = '';
  const key = () => who ? (who.name + '|' + who.cls).toLowerCase() : '';
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 12);

  const show = () => {
    const b = $('tot'), s = document.createElement('small');
    const mine = queue.length;
    s.textContent = !who ? 'Представиться' : !url ? who.name + ', без отправки' : error ? error : mine ? 'Отправляю: ' + mine : who.name + ', сохранено';
    s.className = error ? 'bad' : '';
    b.replaceChildren(label, s);
  };

  // Очередь лежит в браузере, пока таблица не подтвердит запись, поэтому обрыв связи ничего не теряет.
  const flush = async () => {
    if (!url || busy || !queue.length) return show();
    busy = true; show();
    const part = queue.filter(x => x.cls === queue[0].cls && x.name === queue[0].name).slice(0, 25);
    try {
      // text/plain не требует предварительного запроса CORS, который Apps Script не поддерживает
      const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ code: get('code', ''), items: part }) });
      const j = await r.json();
      if (!j.ok) throw new Error(j.error === 'code' ? 'Неверный код класса' : 'Таблица не приняла');
      const ids = new Set(part.map(x => x.id));
      queue = queue.filter(x => !ids.has(x.id)); set('queue', queue); error = '';
    } catch (e) {
      error = /код|Таблица/.test(e.message) ? e.message : 'Не отправлено: ' + queue.length;
    }
    busy = false; show();
    if (!error && queue.length) flush();
  };

  const open = () => {
    $('wn').value = who?.name || ''; $('wc').value = who?.cls || ''; $('wk').value = get('code', ''); $('whoe').textContent = '';
    $('whon').textContent = url ? 'Учитель увидит имя, класс, ответы и время. Другим ученикам они не видны.' : 'Отправка учителю пока не подключена. Ответы хранятся только в этом браузере.';
    $('wr').hidden = !who; $('who').showModal();
  };
  $('whof').addEventListener('submit', e => {
    e.preventDefault();
    const clean = s => s.trim().replace(/\s+/g, ' '), name = clean($('wn').value), cls = clean($('wc').value);
    if (name.length < 2 || !cls) { $('whoe').textContent = 'Напишите имя и класс.'; return; }
    const before = key(); who = { name, cls }; set('who', who); set('code', $('wk').value.trim()); error = ''; $('who').close();
    if (before && before !== key()) location.reload(); // другой ученик: чистая страница и свой прогресс
    else { show(); flush(); }
  });
  $('wx').onclick = () => $('who').close();
  $('wr').onclick = async () => {
    const t = `${who.name}, ${who.cls}\n` + get('log:' + key(), []).map(x => `${new Date(x.at).toLocaleString('ru-RU')} | ${x.task} | ${x.answer} | ${x.ok ? 'верно' : 'неверно'}`).join('\n');
    try { await navigator.clipboard.writeText(t); $('wr').textContent = 'Скопировано'; } catch { $('whoe').textContent = 'Браузер не разрешил копирование.'; }
    setTimeout(() => $('wr').textContent = 'Скопировать мой отчёт', 2000);
  };
  // без имени проверять нельзя, читать и крутить модели можно
  document.addEventListener('click', e => {
    if (!who && e.target.closest?.('.ck, .ss .b, #tfin')) { e.preventDefault(); e.stopPropagation(); open(); }
  }, true);
  $('tot').onclick = open;
  addEventListener('online', flush); setInterval(flush, 20000);
  setTimeout(() => { show(); flush(); }, 0);

  // Итоговый тест проверяет таблица: сайт отправляет ответы и получает только результат.
  const test = async (id, answers) => {
    const c = new AbortController(), timer = setTimeout(() => c.abort(), 45000);
    let j;
    try {
      const r = await fetch(url, { method: 'POST', signal: c.signal, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'test', id, code: get('code', ''), name: who.name, cls: who.cls, answers, lang: document.documentElement.lang }) });
      j = await r.json();
    } catch { throw new Error('Нет связи с таблицей.'); } finally { clearTimeout(timer); }
    if (!j.ok) throw new Error(j.error === 'code' ? 'Неверный код класса: нажмите на своё имя вверху и исправьте его.' : 'Таблица не смогла проверить тест.');
    set('log:' + key(), [...get('log:' + key(), []), { at: new Date().toISOString(), task: 'Итог теста', answer: j.score + ' из ' + j.max, ok: j.score / j.max >= .5 }].slice(-1500));
    return j;
  };

  return {
    online: !!url, uid, test,
    solved: () => who ? get('solved:' + key(), {}) : {},
    saveSolved: s => { if (who) set('solved:' + key(), s); },
    progress: t => { label = t; show(); },
    log: x => {
      if (!who) return;
      const log = get('log:' + key(), []), n = log.filter(y => y.task === x.task).length + 1;
      const row = { id: uid(), at: new Date().toISOString(), name: who.name, cls: who.cls, n, ...x };
      log.push(row); set('log:' + key(), log.slice(-1500)); queue.push(row); set('queue', queue);
      setTimeout(flush, 300);
    },
    flush
  };
})();
