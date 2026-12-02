// Card "O setor define o quanto pode ser reciclado" (seção Dados do v2): barra 100% por setor,
// elegível x contaminado, calculada da mesma base do painel (PAINEL_LOTES).
(function () {
  const box = document.getElementById('setores-barras');
  if (!box || typeof PAINEL_LOTES === 'undefined') return;
  const por = {};
  PAINEL_LOTES.forEach((x) => {
    const s = (por[x.s] = por[x.s] || { co: 0, ct: 0 });
    s.co += x.co; s.ct += x.ct;
  });
  const nf = (v, d = 0) => v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
  const linhas = Object.entries(por).map(([s, v]) => ({ s, co: v.co, el: (v.co - v.ct) / v.co }))
    .sort((a, b) => b.el - a.el);
  box.innerHTML = linhas.map((d) => {
    const el = Math.round(d.el * 100), ct = 100 - el;
    const txt = `${d.s}: ${el}% elegível e ${ct}% contaminado, de ${nf(d.co / 1000, 1)} t coletadas no ano`;
    return `<div class="sbarra" title="${txt}" aria-label="${txt}" role="img">
      <span class="sbarra__nome">${d.s}</span>
      <span class="sbarra__trilho"><i class="s-el" style="--w:${el}%"></i><i class="s-ct" style="--w:${ct}%"></i></span>
      <em>${el}%</em></div>`;
  }).join('');
})();
