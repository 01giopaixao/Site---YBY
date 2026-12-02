// Abre a LP aos poucos. Cada <div class="fase"> começa fechada; a fase seguinte à última aberta
// aparece só como "espiada" (um pedaço desfocado). Qualquer link para um ponto dentro de uma fase
// fechada abre as fases até ela e rola até lá. No modo ?print tudo já vem aberto.
(function () {
  const fases = [...document.querySelectorAll('.fase')];
  if (!fases.length) return;
  let abertas = 0;

  function aplicar() {
    fases.forEach((f, i) => {
      const aberta = i < abertas, espiar = i === abertas;
      f.classList.toggle('aberta', aberta);
      f.classList.toggle('espiar', espiar);
      f.inert = !aberta;
      f.setAttribute('aria-hidden', aberta ? 'false' : 'true');
    });
  }

  function abrirAte(alvo) {
    const f = alvo.closest('.fase');
    if (!f) return false;
    const i = fases.indexOf(f);
    if (i < abertas) return false;
    abertas = i + 1;
    aplicar();
    fases[i].classList.add('chegando');
    setTimeout(() => fases[i].classList.remove('chegando'), 900);
    return true;
  }

  document.addEventListener('click', (ev) => {
    const a = ev.target.closest('a[href^="#"]');
    if (!a) return;
    const alvo = document.querySelector(a.getAttribute('href'));
    if (!alvo || !alvo.closest('.fase')) return;
    if (abrirAte(alvo)) {
      ev.preventDefault();
      requestAnimationFrame(() => requestAnimationFrame(() => alvo.scrollIntoView({ behavior: 'smooth', block: 'start' })));
    }
  });

  const PRINT = location.search.includes('print');
  if (PRINT) abertas = fases.length;
  aplicar();
  let inicial = null;
  try { inicial = location.hash && document.querySelector(location.hash); } catch (e) {}
  if (inicial && abrirAte(inicial)) requestAnimationFrame(() => inicial.scrollIntoView({ block: 'start' }));
})();
