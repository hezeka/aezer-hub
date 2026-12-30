"""Собирает сайт и таблицы сравнения.

    python site/build.py

page.html + texts.json + icons.json + compare.json -> docs/index.html (English), docs/ru/index.html,
таблица между метками compare в README.md и README.ru.md, источники в COMPARISON.md и COMPARISON.ru.md.

Стили и сценарий правятся сразу в docs/site.css и docs/site.js. docs/catalog.json сайт только читает:
пока его нет, кнопка ведёт на GitHub, появился — на установщик.
"""
import hashlib
import json
import re
from pathlib import Path

from PIL import Image

HERE = Path(__file__).parent
ROOT = HERE.parent
DOCS = ROOT / 'docs'
WALLS = ('dunes', 'ridges', 'lake')


def load(name):
    return json.loads((HERE / name).read_text('utf-8'))


page = (HERE / 'page.html').read_text('utf-8')
texts, icons, compare = load('texts.json'), load('icons.json'), load('compare.json')
used = {'m-y', 'm-p', 'm-n', 'k-what', 'k-foot', 'k-yandex', 'win-duet', 'win-hub', 'wall-dunes', 'wall-ridges', 'wall-lake'}


def icon(name):
    # Значки Aether Shot нарисованы на сетке 20 × 20, как в самой программе; после @ — инструмент, к которому значок относится
    if name.startswith('g-'):
        name, _, tool = name.partition('@')
        return f'<svg class="g"{f' data-for="{tool}"' if tool else ''} viewBox="0 0 20 20" aria-hidden="true">{icons[name]}</svg>'
    return f'<svg class="i" viewBox="0 0 24 24" aria-hidden="true">{icons[name]}</svg>'


def rows(lang):
    out = []
    for group in compare['groups']:
        out.append(f'<tbody><tr class="group"><th scope="rowgroup">{group["name"][lang]}</th><td class="our"></td><td></td><td></td><td></td><td></td></tr>')
        for row in group['rows']:
            note = f'<small>{row["note"][lang]}</small>' if 'note' in row else ''
            cells = ''.join(f'<td{" class=our" if k == 0 else ""}><span class="mark {m}">{icon("check") if m == "y" else ""}</span><span class="sr">{texts["m-" + m][lang]}</span></td>'
                            for k, m in enumerate(row['marks'].split()))
            out.append(f'<tr><th scope="row">{row["name"][lang]}{note}</th>{cells}</tr>')
        out.append('</tbody>')
    return '\n'.join(out)


def window(name, lang, root):
    # Окно программы снято в двух темах и двух размерах: win-<имя>-<язык>-<тема>[-m].webp
    out = ''
    for theme in ('light', 'dark'):
        f = f'{root}img/win-{name}-{("ru", "en")[lang]}-{theme}'
        (w, h), (mw, mh) = (Image.open(DOCS / 'img' / f'win-{name}-ru-light{m}.webp').size for m in ('', '-m'))
        out += f'<picture class="when-{theme}"><source media="(max-width: 720px)" srcset="{f}-m.webp" width="{mw}" height="{mh}"><img src="{f}.webp" width="{w}" height="{h}" alt="{texts["win-" + name][lang]}" loading="lazy"></picture>'
    return out


def fill(lang, root):
    def one(match):
        kind, name = match[1], match[2]
        if kind == 'i':
            return icon(name)
        if name == 'root':
            return root
        used.add(name)
        return texts[name][lang]
    walls = ''.join(f'<button type="button" data-wall="{w}" aria-label="{texts["wall-" + w][lang]}" title="{texts["wall-" + w][lang]}"></button>' for w in WALLS)
    html = page.replace('{{walls}}', walls).replace('{{win-duet}}', window('duet', lang, root)).replace('{{win-hub}}', window('hub', lang, root)).replace('{{rows}}', rows(lang))
    html = re.sub(r'\{\{(i|t):([\w@-]+)\}\}', one, html)
    # Версия в адресе: после обновления сайта старые стили из памяти браузера не подойдут к новой странице
    return re.sub(r'((?:href|src)="(?:\.\./)?)([\w-]+\.(?:css|js))"', lambda m: f'{m[1]}{m[2]}?v={hashlib.sha256((DOCS / m[2]).read_bytes()).hexdigest()[:8]}"', html)


def table(lang):
    sign = {'y': '✓', 'p': '◐', 'n': '—'}
    head = [texts['k-what'][lang], 'Aether', 'Chrome', texts['k-yandex'][lang], 'Brave', 'Edge']
    lines = ['| ' + ' | '.join(head) + ' |', '| :-- |' + ' :-: |' * 5]
    for group in compare['groups']:
        for row in group['rows']:
            name = row['name'][lang] + (f'<br><sub>{row["note"][lang]}</sub>' if 'note' in row else '')
            lines.append(f'| {name} | ' + ' | '.join(sign[m] for m in row['marks'].split()) + ' |')
    legend = ', '.join(f'{sign[m]} {texts["m-" + m][lang]}' for m in 'ypn')
    return '\n'.join(lines) + f'\n\n<sub>{legend[0].upper() + legend[1:]}. {texts["k-foot"][lang]}</sub>'


def write(path, text):
    path.write_text(text, 'utf-8', newline='\n')


(DOCS / 'ru').mkdir(exist_ok=True)
write(DOCS / 'ru' / 'index.html', fill(0, '../'))
write(DOCS / 'index.html', fill(1, ''))
for lang, end in ((0, '.ru.md'), (1, '.md')):
    readme = ROOT / ('README' + end)
    write(readme, re.sub(r'(<!-- compare -->\n).*?(<!-- /compare -->)', lambda m: m[1] + '\n' + table(lang) + '\n\n' + m[2], readme.read_text('utf-8'), flags=re.S))
    about = compare['about']
    parts = [f'# {about["title"][lang]}', about['intro'][lang], table(lang)]
    for name, links in compare['sources'].items():
        parts.append(f'## {name if name != "yandex" else about["yandex"][lang]}\n\n' + '\n'.join(f'- [{t[lang]}]({u})' for t, u in links))
    write(ROOT / ('COMPARISON' + end), '\n\n'.join(parts) + '\n')
for name in texts.keys() - used:
    print('Не используется:', name)
print('Готово')
