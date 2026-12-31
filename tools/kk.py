#!/usr/bin/env python3
"""Собирает казахскую версию сайта в папку kk/ из русских файлов и словаря tools/kk.tsv.
python3 tools/kk.py          собрать, при пропуске в словаре остановиться
python3 tools/kk.py --list   показать непереведённые строки"""
import re, sys, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CY = re.compile('[А-Яа-яЁё]')
JS = ['app.js', 'scenes.js', 'visuals.js', 'explain.js', 'store.js']
D, PRE = {}, []
for l in open(R + '/tools/kk.tsv', encoding='utf-8'):
    l = l.rstrip('\n')
    if '\t' not in l or l.startswith('##'): continue
    a, b = l.split('\t', 1)
    if a.startswith('@@'): PRE.append((a[2:].replace('⏎', '\n'), b.replace('⏎', '\n')))
    else: D[a] = b
IX = {'реал': 'нақты', 'план': 'план', 'в': 'з', 'воды': 'су', 'нов': 'жаңа', 'сбл': 'жақ', 'уд': 'алш', 'отн': 'сал'}
def pre(s):
    s = re.sub(r"\{(реал|план|в|воды|нов|сбл|уд|отн)\}", lambda m: '{' + IX[m[1]] + '}', s)
    s = re.sub(r"'(S|m|p|v)_(реал|план|в|воды|нов|сбл|уд|отн)'", lambda m: f"'{m[1]}_{IX[m[2]]}'", s)
    used = set()
    for a, b in PRE:
        if a in s: s = s.replace(a, b); used.add(a)
    USED.update(used); return s
USED, MISS = set(), {}
# строки, где из слов только единицы измерения, переводятся сами
UN = re.compile(r'(?<![А-Яа-яЁё/])(?:км/ч|км/\\\\u2060ч|км|мм|см|кг|мин|м/с|м|г|ч|сағ)(?![А-Яа-яЁё/])')
def seg(t, f):
    k = t.strip()
    if not CY.search(k) or k in KK: return t
    if k not in D:
        if not CY.search(UN.sub('', re.sub(r'(_|text\{)(' + '|'.join(IX.values()) + r')(?![а-яё])', '', k))): return UN.sub(lambda m: {'км/ч': 'км/сағ', 'ч': 'сағ'}.get(m[0], m[0]), t)
        u = UN.sub(lambda m: {'км/ч': 'км/сағ', 'км/\\u2060ч': 'км/\\u2060сағ', 'ч': 'сағ'}.get(m[0], m[0]), k)
        if not CY.search(UN.sub('', k)): return t.replace(k, u)
    if k not in D: MISS.setdefault(k, f); return t
    USED.add(k); return t.replace(k, D[k])
KK = set(D.values())
def html(s, f): return re.sub(r'(<style>.*?</style>)|(<!--.*?-->)|(<[^>]*>)|([^<]+)', lambda m: re.sub(r'"([^"]*)"', lambda q: '"' + seg(q[1], f) + '"', m[3]) if m[3] else m[0] if not m[4] else seg(m[4], f), s, flags=re.S)
def js(s, f):
    s = re.sub(r"/\*ru\*/'([^']*)'", lambda m: "'" + ''.join('\\u%04x' % ord(c) if CY.match(c) else c for c in m[1]) + "'", s)
    s = re.sub(r'(^|\s)//[^\n]*', r'\1', s)
    # всё, что не кириллица и её соседство, остаётся: режем по кавычкам, тегам и подстановкам
    return re.sub(r"[^'\"`<>{}|]+", lambda m: seg(m[0], f), s) if False else split(s, f)
def split(s, f):
    out = []
    for p in re.split(r"('(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`|\"[^\"\n]*\")", s):
        if len(p) > 1 and p[0] in "'\"`" and p[0] == p[-1] and CY.search(p): p = p[0] + '\x01'.join(seg(x, f) if CY.search(x) else x for x in re.split(r'\x01', re.sub(r'(<[^>]*>)', '\x01\\1\x01', p[1:-1]))).replace('\x01', '') + p[0]
        elif CY.search(p): p = re.sub(r">([^<>`]*[А-Яа-яЁё][^<>`]*)<", lambda m: '>' + seg(m[1], f) + '<', p); p = re.sub(r"([`'])([^`'<>]*[А-Яа-яЁё][^`'<>]*)([`'])", lambda m: m[1] + seg(m[2], f) + m[3], p)
        out.append(p)
    return ''.join(out)
if __name__ == '__main__':
    os.makedirs(R + '/kk', exist_ok=True); res = {}
    for f in JS: res[f] = js(pre(open(f'{R}/{f}', encoding='utf-8').read()), f)
    res['index.html'] = html(pre(open(R + '/index.html', encoding='utf-8').read()), 'index.html')
    if MISS:
        for k, f in MISS.items(): print(f + '\t' + k)
        print(len(MISS), 'без перевода', file=sys.stderr)
        if '--list' in sys.argv: sys.exit()
        sys.exit(1)
    for k in [a for a, _ in PRE if a not in USED] + [k for k in D if k not in USED]: print('не используется:', k[:80])
    for f, s in res.items():
        s = s.replace("'lib/", "'../lib/").replace('"img/', '"../img/').replace("'img/", "'../img/").replace('src="config.js', 'src="../config.js').replace('src="models.js', 'src="../models.js').replace('src="rick.js', 'src="../rick.js')
        open(f'{R}/kk/{f}', 'w', encoding='utf-8').write(s)
