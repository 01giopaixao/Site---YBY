"""Gera dist/index.html do site v2 (versão publicada como Artifact): CSS e JS embutidos.
Fontes: index.html, style.css, referencias.js, setores.js e etapas.js daqui; painel.css, script.js, painel-dados.js e painel.js do site v1 (../site).
Uso: python preparar_imagens.py (se o logo mudou) e depois python build_artifact.py"""
import re
from pathlib import Path
A = Path(__file__).parent
V1 = A.parent / 'site'
h = (A / 'index.html').read_text(encoding='utf-8')
css = (V1 / 'painel.css').read_text(encoding='utf-8') + '\n' + (A / 'style.css').read_text(encoding='utf-8')
titulo = re.search(r'<title>.*?</title>', h).group(0)
fontes = '\n'.join(re.findall(r'<link rel="(?:preconnect|stylesheet)" href="https://fonts[^>]+>', h))
corpo = re.search(r'<body>(.*)</body>', h, re.S).group(1)
scripts = {f'../site/{n}': V1 / n for n in ('script.js', 'painel-dados.js', 'painel.js')}
for n in ('referencias.js', 'setores.js', 'etapas.js'):
    scripts[n] = A / n
for src, arq in scripts.items():
    js = arq.read_text(encoding='utf-8')
    corpo = corpo.replace(f'<script src="{src}"></script>', f'<script>\n{js}\n</script>')
assert '<script src=' not in corpo, 'sobrou script sem embutir'
faixa = 'body::before{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);z-index:11;background:var(--escuro)}'
saida = f'{titulo}\n<meta name="claude:viewport-fit-sides" content="cover">\n{fontes}\n<style>\n{css}\n{faixa}\n</style>\n{corpo}'
(A / 'dist').mkdir(exist_ok=True)
(A / 'dist' / 'index.html').write_text(saida, encoding='utf-8')
print('ok', len(saida))
