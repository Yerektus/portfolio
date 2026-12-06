#!/usr/bin/env python3
"""Build submission PDFs from the Markdown docs with headless Chrome.

  python3 scripts/build-report.py            -> submission/01_Report.pdf
  python3 scripts/build-report.py --evidence -> submission/03_AI_Evidence.pdf
                                                (docs/05 + docs/ai/*.md + submission/ai-dialogue.md)

Markdown support is intentionally small: headings, paragraphs, lists, tables,
fenced code, ```mermaid blocks / .mmd includes, **bold**, *italic*, `code`, links.
Mermaid is rendered by the local node_modules/mermaid (no CDN).
"""
import html
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'submission'
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'


def inline(t: str) -> str:
    t = html.escape(t, quote=False)
    t = re.sub(r'`([^`]+)`', r'<code>\1</code>', t)
    t = re.sub(r'\*\*([^*]+)\*\*', r'<strong>\1</strong>', t)
    t = re.sub(r'(?<![\w*])\*([^*\n]+)\*(?![\w*])', r'<em>\1</em>', t)
    t = re.sub(r'\[([^\]]+)\]\(([^)]+)\)', r'<a href="\2">\1</a>', t)
    t = re.sub(r'(?<![">])(https?://[^\s<)|]+)', r'<a href="\1">\1</a>', t)
    t = t.replace('&lt;br/&gt;', '<br/>')
    return t


def md_to_html(md: str) -> str:
    out, lines, i = [], md.split('\n'), 0
    while i < len(lines):
        line = lines[i]
        if line.startswith('```'):
            lang = line[3:].strip()
            body = []
            i += 1
            while i < len(lines) and not lines[i].startswith('```'):
                body.append(lines[i])
                i += 1
            i += 1
            code = '\n'.join(body)
            if lang == 'mermaid':
                out.append(f'<pre class="mermaid">{html.escape(code)}</pre>')
            else:
                out.append(f'<pre><code>{html.escape(code)}</code></pre>')
            continue
        m = re.match(r'^(#{1,6})\s+(.*)', line)
        if m:
            n = len(m.group(1))
            out.append(f'<h{n}>{inline(m.group(2))}</h{n}>')
            i += 1
            continue
        if line.strip() == '---':
            out.append('<hr/>')
            i += 1
            continue
        if line.startswith('>'):
            quote = []
            while i < len(lines) and lines[i].startswith('>'):
                quote.append(lines[i][1:].strip())
                i += 1
            paras = ' '.join(q if q else '\n\n' for q in quote).split('\n\n')
            out.append('<blockquote>' + ''.join(f'<p>{inline(x.strip())}</p>' for x in paras if x.strip()) + '</blockquote>')
            continue
        if line.startswith('|'):
            rows = []
            while i < len(lines) and lines[i].startswith('|'):
                rows.append(lines[i])
                i += 1
            cells = [[c.strip() for c in r.strip().strip('|').split('|')] for r in rows]
            head, body = cells[0], [r for r in cells[2:]]
            t = '<table><thead><tr>' + ''.join(f'<th>{inline(c)}</th>' for c in head) + '</tr></thead><tbody>'
            t += ''.join('<tr>' + ''.join(f'<td>{inline(c)}</td>' for c in r) + '</tr>' for r in body)
            out.append(t + '</tbody></table>')
            continue
        if re.match(r'^\s*([-*]|\d+\.)\s+', line):
            ordered = bool(re.match(r'^\s*\d+\.', line))
            items = []
            while i < len(lines) and re.match(r'^\s*([-*]|\d+\.)\s+', lines[i]):
                item = re.sub(r'^\s*([-*]|\d+\.)\s+', '', lines[i])
                i += 1
                while i < len(lines) and lines[i].startswith('   ') and lines[i].strip():
                    item += ' ' + lines[i].strip()
                    i += 1
                items.append(f'<li>{inline(item)}</li>')
            tag = 'ol' if ordered else 'ul'
            out.append(f'<{tag}>' + ''.join(items) + f'</{tag}>')
            continue
        if not line.strip():
            i += 1
            continue
        para = [line]
        i += 1
        while i < len(lines) and lines[i].strip() and not re.match(r'^(#|\||```|\s*([-*]|\d+\.)\s)', lines[i]):
            para.append(lines[i])
            i += 1
        out.append(f'<p>{inline(" ".join(para))}</p>')
    return '\n'.join(out)


CSS = """
hr { border: 0; border-top: 1px solid #ddd; margin: 18px 0; }
blockquote { margin: 8px 0; padding-left: 12px; border-left: 3px solid #ccc; color: #333; }
@page { size: A4; margin: 16mm 14mm; }
body { font: 10.5pt/1.45 -apple-system, 'Helvetica Neue', Arial, sans-serif; color: #111; }
h1 { font-size: 20pt; margin: 0 0 8pt; page-break-before: always; border-bottom: 2px solid #000; padding-bottom: 4pt; }
h1.cover { page-break-before: avoid; font-size: 26pt; border: 0; margin-top: 60mm; }
h2 { font-size: 14pt; margin: 16pt 0 6pt; }
h3 { font-size: 12pt; margin: 12pt 0 4pt; }
table { border-collapse: collapse; width: 100%; margin: 6pt 0 10pt; font-size: 9pt; page-break-inside: auto; }
tr { page-break-inside: avoid; }
th, td { border: 1px solid #999; padding: 3pt 5pt; vertical-align: top; text-align: left; }
th { background: #eee; }
code { font: 9pt Menlo, monospace; background: #f3f3f3; padding: 0 2px; }
pre { background: #f6f6f6; padding: 8pt; font-size: 8.5pt; white-space: pre-wrap; page-break-inside: avoid; }
pre.mermaid { background: #fff; text-align: center; }
a { color: #0645ad; word-break: break-all; }
.meta { color: #444; }
"""


def build(title: str, files: list[Path], out: Path, cover_lines: list[str]):
    parts = [f'<h1 class="cover">{html.escape(title)}</h1>'] + [f'<p class="meta">{html.escape(l)}</p>' for l in cover_lines]
    for f in files:
        md = f.read_text(encoding='utf8')
        # include Mermaid sources referenced as diagrams/*.mmd at the end of the design doc
        if f.name == '03-design.md':
            for mmd in sorted((ROOT / 'docs/diagrams').glob('*.mmd')):
                md += f'\n\n### Diagram: {mmd.name}\n\n```mermaid\n{mmd.read_text(encoding="utf8")}\n```\n'
        parts.append(md_to_html(md))
    mermaid_js = (ROOT / 'node_modules/mermaid/dist/mermaid.min.js').as_uri()
    page = f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><title>{html.escape(title)}</title>
<style>{CSS}</style><script src="{mermaid_js}"></script></head><body>
{''.join(parts)}
<script>mermaid.initialize({{ startOnLoad: false, theme: 'neutral' }});
mermaid.run().then(() => document.body.setAttribute('data-ready', '1'));</script></body></html>"""
    OUT.mkdir(exist_ok=True)
    tmp = OUT / (out.stem + '.html')
    tmp.write_text(page, encoding='utf8')
    subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=8000',
                    '--allow-file-access-from-files', f'--print-to-pdf={out}', tmp.as_uri()],
                   check=True, capture_output=True)
    print('wrote', out.relative_to(ROOT))


if __name__ == '__main__':
    cover = ['Software Engineering — TSIS #01', 'Yerentalov Yerdos · Kazakh-British Technical University',
             'Repository: https://github.com/Yerektus/portfolio', 'Tool: Claude Code (Anthropic), model Claude Opus 5.5']
    if '--evidence' in sys.argv:
        files = [ROOT / 'docs/05-ai-workflow.md'] + sorted((ROOT / 'docs/ai').glob('*.md'))
        dialogue = OUT / 'ai-dialogue.md'  # appendix, kept out of git
        if dialogue.exists():
            files.append(dialogue)
        build('AI Evidence', files, OUT / '03_AI_Evidence.pdf', cover)
    else:
        files = sorted((ROOT / 'docs').glob('0[1-6]-*.md'))
        build('Report — Vibe-Coded Personal Website', files, OUT / '01_Report.pdf', cover)
