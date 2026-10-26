"""Check the static build's local links, fragments, image dimensions and metadata.
Run after npm run build: python3 scripts/check-built-site.py
Uses only the Python standard library.
"""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import sys

root = Path(__file__).resolve().parents[1] / 'dist'
errors = []

class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path = path
        self.ids = set()
        self.references = []
        self.h1 = 0
        self.title = False
        self.description = False
        self.feed(path.read_text())

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a:
            if a['id'] in self.ids:
                errors.append(f'{self.path}: duplicate id {a["id"]}')
            self.ids.add(a['id'])
        if tag == 'h1': self.h1 += 1
        if tag == 'title': self.title = True
        if tag == 'meta' and a.get('name') == 'description': self.description = bool(a.get('content'))
        for attr in ('href', 'src'):
            if a.get(attr): self.references.append(a[attr])
        if tag == 'img':
            for attr in ('alt', 'width', 'height'):
                if attr not in a: errors.append(f'{self.path}: image missing {attr}')

pages = {p: Page(p) for p in root.rglob('*.html')}
references = 0
for path, page in pages.items():
    if page.h1 != 1: errors.append(f'{path}: expected one h1, found {page.h1}')
    if not page.title or not page.description: errors.append(f'{path}: missing page metadata')
    for reference in page.references:
        url = urlsplit(reference)
        if url.scheme or url.netloc: continue
        references += 1
        target = root / unquote(url.path.lstrip('/')) if url.path.startswith('/') else path.parent / unquote(url.path)
        if not url.path: target = path
        if target.is_dir(): target /= 'index.html'
        if not target.exists():
            errors.append(f'{path.relative_to(root)}: missing {reference}')
        elif url.fragment and target in pages and unquote(url.fragment) not in pages[target].ids:
            errors.append(f'{path.relative_to(root)}: missing fragment {reference}')

for filename in ('Nike_Product_Discovery_Portfolio_Case_Study.pdf', 'Product_QA_Improvement_Case_Study.pdf'):
    if not (root / 'portfolio' / filename).read_bytes().startswith(b'%PDF-'):
        errors.append(f'Invalid PDF: {filename}')

if errors:
    print('\n'.join(errors))
    sys.exit(1)
print(f'Passed: {len(pages)} HTML pages, {references} internal references, metadata, image attributes, and both original PDFs.')
