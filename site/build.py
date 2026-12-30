"""Собирает сайт: page.html + texts.json + icons.json -> docs/index.html (English) и docs/ru/index.html.

    python site/build.py

Стили и сценарий правятся сразу в docs/site.css и docs/site.js. docs/catalog.json сайт только читает:
пока его нет, кнопка ведёт на GitHub, появился — на установщик.
"""
import json
import re
from pathlib import Path

HERE = Path(__file__).parent
DOCS = HERE.parent / 'docs'
page = (HERE / 'page.html').read_text('utf-8')
texts = json.loads((HERE / 'texts.json').read_text('utf-8'))
icons = json.loads((HERE / 'icons.json').read_text('utf-8'))
used = set()


def fill(lang, root):
    def one(match):
        kind, name = match[1], match[2]
        if kind == 'i':
            return f'<svg class="i" viewBox="0 0 24 24" aria-hidden="true">{icons[name]}</svg>'
        if name == 'root':
            return root
        used.add(name)
        return texts[name][lang]
    return re.sub(r'\{\{(i|t):([\w-]+)\}\}', one, page)


(DOCS / 'ru').mkdir(exist_ok=True)
(DOCS / 'ru' / 'index.html').write_text(fill(0, '../'), 'utf-8', newline='\n')
(DOCS / 'index.html').write_text(fill(1, ''), 'utf-8', newline='\n')
for name in texts.keys() - used:
    print('Не используется:', name)
print('Готово: docs/index.html, docs/ru/index.html')
