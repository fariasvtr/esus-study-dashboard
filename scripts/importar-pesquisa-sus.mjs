// Converte o sus-pesquisa.json (gerado pela pesquisa no GPT) na base de consulta do painel.
// Uso: node scripts/importar-pesquisa-sus.mjs caminho/para/sus-pesquisa.json
import { readFileSync, writeFileSync } from 'node:fs';

const entrada = process.argv[2];
if (!entrada) {
  console.error('Informe o caminho do sus-pesquisa.json');
  process.exit(1);
}

const d = JSON.parse(readFileSync(entrada, 'utf8'));
for (const chave of ['blocos', 'normas', 'valores', 'atualizacoes', 'verificacoes']) {
  if (!Array.isArray(d[chave])) throw new Error(`Lista ausente no arquivo: ${chave}`);
}

// O bloco H é um plano de formação pessoal. O site é público, então ele não entra.
const FORA = new Set(['H']);
// Seções que só repetem as listas estruturadas, ou que falam com o leitor em particular.
const SECOES_FORA = [/^Normas e documentos$/, /^Números e prazos$/, /^Linha do tempo e normas$/, /^Conferência dos pontos/, /^Como usar$/, /^Uma atualização que merece/, /^Quadro/];
const TITULOS = {
  A: 'Base legal e quem decide',
  B: 'Dinheiro, produção e repasses',
  C: 'Prestadores, fornecedores e fiscalização',
  D: 'Regulação e listas de espera',
  E: 'Ministério Público, controle e Justiça',
  F: 'Planejamento e prestação de contas',
  G: 'Rotina de atualização',
};

const urlOk = (u) => (typeof u === 'string' && /^https?:\/\//.test(u) ? u : null);
const doBloco = (id) => !FORA.has(String(id).split('-')[0]);

const saida = {
  geradoEm: d.geradoEm,
  blocos: d.blocos
    .filter((b) => !FORA.has(b.id))
    .map((b) => ({
      id: b.id,
      titulo: TITULOS[b.id] ?? b.titulo,
      resumo: b.resumo,
      secoes: b.secoes.filter((s) => !SECOES_FORA.some((r) => r.test(s.titulo))).map(({ titulo, texto, tipo, fontes }) => ({ titulo, texto, tipo, fontes })),
      perguntas: b.perguntas,
      lacunas: b.lacunas,
    })),
  normas: d.normas
    .filter((n) => doBloco(n.id) && !n.id.startsWith('G-'))
    .map((n) => ({ id: n.id, norma: n.norma, data: n.data, artigo: n.artigo, oQueDiz: n.oQueDiz, situacao: n.situacao, lida: n.textoOficialLido === true, url: urlOk(n.url) })),
  valores: d.valores
    .filter((v) => doBloco(v.id))
    .map((v) => ({ id: v.id, item: v.item, valor: v.valor, unidade: v.unidade, periodicidade: v.periodicidade, ref: v.dataReferencia, status: v.status, url: urlOk(v.url) })),
  atualizacoes: d.atualizacoes.map((a) => ({ data: a.data, norma: a.norma, mudanca: a.mudanca, url: urlOk(a.url) })),
  verificacoes: d.verificacoes.map((v) => ({ ...v, url: urlOk(v.url) })),
};

const ids = new Set([...saida.normas, ...saida.valores].map((x) => x.id));
const quebradas = saida.blocos.flatMap((b) => b.secoes.flatMap((s) => s.fontes)).filter((f) => !ids.has(f));
if (quebradas.length) console.warn('Fontes citadas e não encontradas:', [...new Set(quebradas)].join(', '));

const destino = new URL('../src/data/sus/referencia.json', import.meta.url);
writeFileSync(destino, `${JSON.stringify(saida, null, 1)}\n`);
console.log(`Base gravada: ${saida.blocos.length} temas, ${saida.normas.length} normas, ${saida.valores.length} valores, ${saida.atualizacoes.length} atualizações.`);
