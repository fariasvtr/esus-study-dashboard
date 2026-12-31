// Confere a trilha e a base de consulta: horas por etapa, ids únicos, links e destinos internos.
import { readFileSync } from 'node:fs';
import { HORAS_POR_SEMANA, TOTAL_SEMANAS, etapas, fases, itensDaEtapa, minutosDaEtapa } from '../src/data/sus/trilha.js';
import { eras, marcos, temasLinha } from '../src/data/sus/linhaDoTempo.js';

const base = JSON.parse(readFileSync(new URL('../src/data/sus/referencia.json', import.meta.url), 'utf8'));
const erros = [];
const exigir = (ok, msg) => ok || erros.push(msg);
const destinos = new Set(['linha', 'consulta:atualizacoes', ...base.blocos.map((b) => `consulta:${b.id}`)]);

const ids = etapas.flatMap(itensDaEtapa);
exigir(new Set(ids).size === ids.length, 'Há ids repetidos na trilha');
etapas.forEach((e) => {
  exigir(fases.some((f) => f.id === e.fase), `${e.id}: fase inexistente`);
  exigir(minutosDaEtapa(e) <= e.semanas * HORAS_POR_SEMANA * 60, `${e.id}: ${minutosDaEtapa(e)} min não cabem em ${e.semanas} semana(s)`);
  [...e.leituras, ...e.extras].forEach((l) => {
    const ok = l.url?.startsWith('painel:') ? destinos.has(l.url.slice(7)) : /^https?:\/\/[^\s]+$/.test(l.url ?? '');
    exigir(ok, `${e.id}: link inválido em "${l.titulo}"`);
  });
});
marcos.forEach((m) => {
  exigir(eras.some((e) => e.id === m.era), `Marco ${m.ano} ${m.titulo}: era inexistente`);
  exigir(temasLinha.some((t) => t.id === m.tema), `Marco ${m.ano} ${m.titulo}: tema inexistente`);
});
marcos.slice(1).forEach((m, i) => exigir(Number(m.ano) >= Number(marcos[i].ano), `Marco fora de ordem: ${m.titulo}`));

if (erros.length) {
  console.error(erros.join('\n'));
  process.exit(1);
}
console.log(`Tudo certo: ${etapas.length} etapas, ${TOTAL_SEMANAS} semanas, ${ids.length} itens, ${marcos.length} marcos.`);
