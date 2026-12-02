// Ajustes de exibição do painel no v2, aplicados antes de ../site/painel.js rodar.
// 1) Nomes de setor sem parênteses (a base guarda "Eletrônicos (sala limpa)" e "Agro (defensivos)").
const PAINEL_NOMES = { 'Eletrônicos (sala limpa)': 'Eletrônicos', 'Agro (defensivos)': 'Agro' };
PAINEL_LOTES.forEach((x) => { if (PAINEL_NOMES[x.s]) x.s = PAINEL_NOMES[x.s]; });
// 2) Empresas reais citadas como referência de cada setor nos lotes com alerta
//    (só exemplo de porte e setor: nenhum lote da base é dessas empresas).
const PAINEL_REFERENCIAS = {
  'Eletrônicos': 'Samsung e LG',
  'Hospitalar': "Rede D'Or",
  'Alimentos': 'BRF',
  'Laboratório': 'Grupo Fleury',
  'Farmacêutico': 'EMS e Eurofarma',
  'Químico': 'Braskem',
  'Pintura automotiva': 'Stellantis',
  'Agro': 'Bayer e Syngenta',
};
