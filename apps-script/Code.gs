// Приёмник ответов. Вставьте в таблицу: Расширения → Apps Script.
// Если задать код, страница будет принимать ответы только с ним. Код в репозиторий не выкладывайте.
const CODE = '';

const LOG = 'Ответы', SUM = 'Сводка';
const LOG_HEAD = ['Время', 'Имя', 'Класс', 'Задание', 'Вопрос', 'Ответ', 'Верно', 'Попытка'];
const SUM_HEAD = ['Имя', 'Класс', 'Ответов', 'Верных', 'Первый результат теста', 'Лучший результат теста', 'Последний раз'];

function sheet_(name, head) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(name);
  if (!s) { s = ss.insertSheet(name); s.appendRow(head); s.setFrozenRows(1); }
  return s;
}

// Запустите один раз вручную: создаст листы и запросит разрешение.
function setup() { sheet_(LOG, LOG_HEAD); sheet_(SUM, SUM_HEAD); }

// Апостроф говорит таблице: это текст, а не формула и не дата (класс «7-1», ответ «5/6»).
function text_(v, max) {
  return "'" + String(v == null ? '' : v).slice(0, max);
}
function reply_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

// Чтения данных снаружи нет: по ссылке видно только, что скрипт работает.
function doGet() { return reply_({ ok: true }); }

function doPost(e) {
  const lock = LockService.getScriptLock();
  let locked = false;
  try {
    const d = JSON.parse(e.postData.contents);
    if (CODE && d.code !== CODE) return reply_({ ok: false, error: 'code' });
    if (!Array.isArray(d.items) || d.items.length > 50) return reply_({ ok: false, error: 'data' });
    lock.waitLock(20000); locked = true;
    const cache = CacheService.getScriptCache();
    // повторная отправка той же записи после обрыва связи не создаёт дубль
    const items = d.items.filter(x => x && x.id && x.name && !cache.get('i' + String(x.id).slice(0, 60)));
    if (items.length) {
      const log = sheet_(LOG, LOG_HEAD);
      const rows = items.map(x => [new Date(), text_(x.name, 60), text_(x.cls, 20), text_(x.task, 80), text_(x.q, 400), text_(x.answer, 200), x.ok ? 'да' : 'нет', Number(x.n) || 1]);
      log.getRange(log.getLastRow() + 1, 1, rows.length, LOG_HEAD.length).setValues(rows);
      summary_(items);
      items.forEach(x => cache.put('i' + String(x.id).slice(0, 60), '1', 21600));
      SpreadsheetApp.flush();
    }
    return reply_({ ok: true });
  } catch (err) {
    return reply_({ ok: false, error: 'server' });
  } finally { if (locked) lock.releaseLock(); }
}

function summary_(items) {
  const s = sheet_(SUM, SUM_HEAD), all = s.getDataRange().getValues(), low = v => String(v).trim().toLowerCase();
  const people = {};
  items.forEach(x => { const k = low(x.name) + '|' + low(x.cls); (people[k] = people[k] || []).push(x); });
  Object.keys(people).forEach(k => {
    const xs = people[k], i = all.findIndex((r, n) => n > 0 && low(r[0]) + '|' + low(r[1]) === k);
    const r = i > 0 ? all[i].slice() : [xs[0].name, xs[0].cls, 0, 0, '', '', ''];
    xs.forEach(x => {
      if (x.score != null) { const v = Number(x.score) || 0; if (r[4] === '') r[4] = v; r[5] = r[5] === '' ? v : Math.max(r[5], v); }
      else if (x.answer !== 'открыл решение' && x.answer !== 'нет ответа') { r[2] = Number(r[2]) + 1; if (x.ok) r[3] = Number(r[3]) + 1; }
    });
    r[0] = text_(r[0], 60); r[1] = text_(r[1], 20); r[6] = new Date();
    s.getRange(i > 0 ? i + 1 : s.getLastRow() + 1, 1, 1, SUM_HEAD.length).setValues([r]);
  });
}
