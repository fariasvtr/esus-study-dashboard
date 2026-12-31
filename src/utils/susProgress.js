import { etapas, itensDaEtapa } from '../data/sus/trilha';

const ITENS_VALIDOS = new Set(etapas.flatMap(itensDaEtapa));
const ETAPAS_VALIDAS = new Set(etapas.map((e) => e.id));
const INICIO_PADRAO = '2027-01-04';

export const susInicial = () => ({ inicio: INICIO_PADRAO, feitos: {}, notas: {} });

function dataValida(texto) {
  return typeof texto === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(texto) && !Number.isNaN(new Date(`${texto}T00:00:00Z`).getTime());
}

// Aceita dados do navegador ou de um arquivo importado e descarta o que não reconhece.
export function sanitizarSus(bruto) {
  const limpo = susInicial();
  if (!bruto || typeof bruto !== 'object') return limpo;
  if (dataValida(bruto.inicio)) limpo.inicio = bruto.inicio;
  Object.entries(bruto.feitos ?? {}).forEach(([id, feito]) => {
    if (feito === true && ITENS_VALIDOS.has(id)) limpo.feitos[id] = true;
  });
  Object.entries(bruto.notas ?? {}).forEach(([id, nota]) => {
    if (ETAPAS_VALIDAS.has(id) && typeof nota === 'string') limpo.notas[id] = nota.slice(0, 5000);
  });
  return limpo;
}

export function periodoDaEtapa(inicio, etapaId) {
  let semanas = 0;
  for (const etapa of etapas) {
    if (etapa.id === etapaId) {
      const de = new Date(`${inicio}T00:00:00Z`);
      de.setUTCDate(de.getUTCDate() + semanas * 7);
      const ate = new Date(de);
      ate.setUTCDate(ate.getUTCDate() + etapa.semanas * 7 - 1);
      return { inicio: de, fim: ate };
    }
    semanas += etapa.semanas;
  }
  throw new Error(`Etapa desconhecida: ${etapaId}`);
}

export const formatarDia = (data) => data.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' });

export function formatarMin(min) {
  if (min < 60) return `${min} min`;
  const horas = Math.floor(min / 60);
  const resto = min % 60;
  return resto ? `${horas} h ${resto} min` : `${horas} h`;
}
