"""Gera as versões do logo da YBY usadas no site v2 (fundo escuro).
Entrada: ../site/img/yby-logo.png
Saídas:  img/yby-logo-claro.png (texto em creme, símbolo original) e img/yby-simbolo.png (só o símbolo)
Uso: python preparar_imagens.py"""
from pathlib import Path
from PIL import Image
A = Path(__file__).parent
im = Image.open(A.parent / 'site' / 'img' / 'yby-logo.png').convert('RGBA')
w, h = im.size
CORTE = 320  # acima: símbolo (folhas); abaixo: textos "YBY / Soluções Sustentáveis"
claro = im.copy(); px = claro.load()
for y in range(CORTE, h):
    for x in range(w):
        r, g, b, a = px[x, y]
        if a: px[x, y] = (238, 232, 220, a)
claro.save(A / 'img' / 'yby-logo-claro.png', optimize=True)
simb = im.crop((0, 0, w, CORTE)); simb = simb.crop(simb.getbbox())
simb.thumbnail((260, 260)); simb.save(A / 'img' / 'yby-simbolo.png', optimize=True)
print('ok', claro.size, simb.size)

# logo menor (o original tem 965 px; no site aparece com no máximo ~200 px)
for nome in ('yby-logo-claro.png',):
    p = A / 'img' / nome; i = Image.open(p); i.thumbnail((480, 480)); i.save(p, optimize=True)
# imagens reaproveitadas do site v1
# (o v2 não usa mais imagens do v1: o gráfico por setor virou HTML e a seção de ODS saiu)
