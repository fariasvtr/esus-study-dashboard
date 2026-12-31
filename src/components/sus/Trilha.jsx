import { useState } from 'react';
import { icons } from '../../icons';
import { HORAS_POR_SEMANA, TOTAL_SEMANAS, etapas, fases, itemExercicio, itemTeste, itensDaEtapa, minutosTeste } from '../../data/sus/trilha';
import { formatarDia, formatarMin, periodoDaEtapa } from '../../utils/susProgress';

const { ChevronDown, ExternalLink, ArrowRight } = icons;
const TODOS_ITENS = etapas.flatMap(itensDaEtapa);

function detalheDoItem(id) {
  for (const etapa of etapas) {
    const leitura = etapa.leituras.find((l) => l.id === id);
    if (leitura) return { etapa, titulo: leitura.titulo, trecho: leitura.trecho, min: leitura.min, url: leitura.url };
    if (id === itemExercicio(etapa)) return { etapa, titulo: `Exercício: ${etapa.exercicio.titulo}`, trecho: `Entrega: ${etapa.exercicio.entrega}`, min: etapa.exercicio.min };
    if (id === itemTeste(etapa)) return { etapa, titulo: 'Teste sem consulta', trecho: 'Responda em voz alta ou no papel antes de abrir as respostas', min: minutosTeste(etapa) };
  }
  return null;
}

function Abrir({ url, onIrPara, titulo, destaque = false }) {
  if (!url) return null;
  const classe = destaque
    ? 'inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500'
    : 'inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-blue-300 underline-offset-4 hover:underline';
  if (url.startsWith('painel:')) {
    return (
      <button type="button" onClick={() => onIrPara(url.slice(7))} className={classe} aria-label={`Abrir ${titulo} neste painel`}>
        Abrir aqui <ArrowRight size={14} aria-hidden="true" />
      </button>
    );
  }
  return (
    <a href={url} target="_blank" rel="noreferrer" className={classe} aria-label={`Abrir ${titulo} em nova aba`}>
      Abrir <ExternalLink size={14} aria-hidden="true" />
    </a>
  );
}

function Item({ id, feito, onToggle, titulo, detalhe, min, tipo, children }) {
  return (
    <li className="flex gap-3 border-t border-zinc-800 py-4 first:border-t-0">
      <input id={id} type="checkbox" checked={feito} onChange={() => onToggle(id)} className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-emerald-500" />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
          <label htmlFor={id} className={`cursor-pointer text-sm font-semibold leading-6 ${feito ? 'text-zinc-500' : 'text-white'}`}>
            {titulo}
          </label>
          <span className="text-xs leading-6 text-zinc-500">
            {tipo ? `${tipo}, ` : ''}
            {formatarMin(min)}
          </span>
        </div>
        {detalhe && <p className="mt-0.5 max-w-[68ch] text-sm leading-6 text-zinc-400">{detalhe}</p>}
        {children}
      </div>
    </li>
  );
}

function Etapa({ etapa, numero, sus, aberta, onAbrir, onToggle, onNota, onIrPara }) {
  const itens = itensDaEtapa(etapa);
  const feitos = itens.filter((id) => sus.feitos[id]).length;
  const completa = feitos === itens.length;
  const { inicio, fim } = periodoDaEtapa(sus.inicio, etapa.id);
  const painel = `painel-${etapa.id}`;

  return (
    <section id={`etapa-${etapa.id}`} className="scroll-mt-6 border-t border-zinc-800 last:border-b">
      <h4>
        <button type="button" onClick={onAbrir} aria-expanded={aberta} aria-controls={painel} className="flex w-full items-start gap-4 py-5 text-left transition hover:bg-zinc-900/60">
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-sm font-bold ${
              completa ? 'border-emerald-500 bg-emerald-500 text-zinc-950' : feitos ? 'border-blue-500 text-blue-300' : 'border-zinc-700 text-zinc-400'
            }`}
          >
            {numero}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-lg font-bold leading-7 text-white">{etapa.titulo}</span>
            <span className="mt-0.5 block text-sm leading-6 text-zinc-400">{etapa.pergunta}</span>
            <span className="mt-1.5 block text-xs text-zinc-500">
              {formatarDia(inicio)} a {formatarDia(fim)}, {etapa.semanas} {etapa.semanas === 1 ? 'semana' : 'semanas'}. {completa ? 'Concluída' : `${feitos} de ${itens.length} feitos`}
            </span>
          </span>
          <ChevronDown size={20} aria-hidden="true" className={`mt-1 shrink-0 text-zinc-500 transition ${aberta ? 'rotate-180' : ''}`} />
        </button>
      </h4>

      {aberta && (
        <div id={painel} className="pb-8 sm:pl-[3.25rem]">
          <p className="max-w-[68ch] text-sm leading-7 text-zinc-300">{etapa.porque}</p>

          <h5 className="mt-6 text-sm font-bold text-white">Leia nesta ordem</h5>
          <ol className="mt-1">
            {etapa.leituras.map((l) => (
              <Item key={l.id} id={l.id} feito={Boolean(sus.feitos[l.id])} onToggle={onToggle} titulo={l.titulo} detalhe={l.trecho} min={l.min} tipo={l.tipo}>
                <div className="mt-1.5">
                  <Abrir url={l.url} titulo={l.titulo} onIrPara={onIrPara} />
                </div>
              </Item>
            ))}
          </ol>

          <h5 className="mt-6 text-sm font-bold text-white">Depois, pratique</h5>
          <ol className="mt-1">
            <Item id={itemExercicio(etapa)} feito={Boolean(sus.feitos[itemExercicio(etapa)])} onToggle={onToggle} titulo={etapa.exercicio.titulo} min={etapa.exercicio.min}>
              <ol className="mt-2 max-w-[68ch] list-decimal space-y-1.5 pl-5 text-sm leading-6 text-zinc-300 marker:text-zinc-500">
                {etapa.exercicio.passos.map((passo) => (
                  <li key={passo}>{passo}</li>
                ))}
              </ol>
              <p className="mt-3 text-sm leading-6 text-zinc-400">
                <span className="font-semibold text-zinc-200">Entrega:</span> {etapa.exercicio.entrega}
              </p>
            </Item>
            <Item
              id={itemTeste(etapa)}
              feito={Boolean(sus.feitos[itemTeste(etapa)])}
              onToggle={onToggle}
              titulo="Teste sem consulta"
              detalhe="Responda antes de abrir. Repita uma semana depois e de novo após um mês."
              min={minutosTeste(etapa)}
            >
              <div className="mt-2 space-y-1">
                {etapa.autoteste.map((q) => (
                  <details key={q.p} className="group">
                    <summary className="cursor-pointer py-1.5 text-sm leading-6 text-zinc-200 marker:text-zinc-500 hover:text-white">{q.p}</summary>
                    <p className="max-w-[66ch] pb-2 pl-4 text-sm leading-6 text-emerald-200">{q.r}</p>
                  </details>
                ))}
              </div>
            </Item>
          </ol>

          <p className="mt-4 max-w-[68ch] rounded-2xl bg-zinc-900 p-4 text-sm leading-6 text-zinc-300">
            <span className="font-semibold text-white">Pode avançar quando:</span> {etapa.concluido}
          </p>

          {etapa.extras.length > 0 && (
            <div className="mt-5">
              <h5 className="text-sm font-bold text-white">Opcional, se sobrar tempo</h5>
              <ul className="mt-2 space-y-2">
                {etapa.extras.map((x) => (
                  <li key={x.titulo} className="text-sm leading-6 text-zinc-400">
                    <a href={x.url} target="_blank" rel="noreferrer" className="font-medium text-blue-300 underline-offset-4 hover:underline">
                      {x.titulo}
                    </a>
                    . {x.trecho}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <label htmlFor={`nota-${etapa.id}`} className="mt-6 block text-sm font-bold text-white">
            Suas anotações
          </label>
          <textarea
            id={`nota-${etapa.id}`}
            value={sus.notas[etapa.id] ?? ''}
            onChange={(event) => onNota(etapa.id, event.target.value)}
            placeholder="Escreva com as suas palavras o que entendeu e o que ainda está confuso"
            className="mt-2 h-28 w-full max-w-3xl resize-y rounded-2xl border border-zinc-800 bg-zinc-900 p-3 text-sm leading-6 text-zinc-200 outline-none placeholder:text-zinc-500 focus:border-blue-500"
          />
        </div>
      )}
    </section>
  );
}

export default function Trilha({ sus, onToggle, onNota, onInicio, onIrPara }) {
  const proximoId = TODOS_ITENS.find((id) => !sus.feitos[id]);
  const proximo = proximoId ? detalheDoItem(proximoId) : null;
  const feitos = TODOS_ITENS.filter((id) => sus.feitos[id]).length;
  const porcento = Math.round((feitos / TODOS_ITENS.length) * 100);
  const [aberta, setAberta] = useState(proximo?.etapa.id ?? null);

  const irParaEtapa = (id) => {
    setAberta(id);
    requestAnimationFrame(() => document.getElementById(`etapa-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  return (
    <div>
      <section aria-label="Próximo passo" className="rounded-[28px] border border-blue-500/30 bg-blue-500/10 p-6 md:p-8">
        {proximo ? (
          <>
            <p className="text-sm font-medium text-blue-200">
              {feitos === 0 ? 'Comece por aqui' : 'Seu próximo passo'}, etapa {etapas.indexOf(proximo.etapa) + 1} de {etapas.length}
            </p>
            <h3 className="mt-2 text-2xl font-bold leading-tight text-white">{proximo.titulo}</h3>
            <p className="mt-2 max-w-[64ch] text-base leading-7 text-zinc-200">
              {proximo.trecho}. {formatarMin(proximo.min)}.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Abrir url={proximo.url} titulo={proximo.titulo} onIrPara={onIrPara} destaque />
              <button type="button" onClick={() => onToggle(proximoId)} className="rounded-2xl border border-zinc-600 px-5 py-3 text-sm font-semibold text-zinc-100 transition hover:border-zinc-400">
                Já fiz
              </button>
              <button type="button" onClick={() => irParaEtapa(proximo.etapa.id)} className="px-2 py-3 text-sm font-medium text-blue-200 underline-offset-4 hover:underline">
                Ver a etapa inteira
              </button>
            </div>
          </>
        ) : (
          <h3 className="text-2xl font-bold text-white">Trilha concluída. Seu diagnóstico municipal é a sua melhor apresentação.</h3>
        )}
      </section>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
        <div className="min-w-[14rem] flex-1">
          <p className="text-sm text-zinc-400">
            {feitos} de {TODOS_ITENS.length} itens feitos ({porcento}%)
          </p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-zinc-800" role="progressbar" aria-valuenow={porcento} aria-valuemin={0} aria-valuemax={100} aria-label="Progresso na trilha">
            <div className="h-full rounded-full bg-blue-500" style={{ width: `${porcento}%` }} />
          </div>
        </div>
        <label className="text-sm text-zinc-400">
          Começo dos estudos
          <input
            type="date"
            value={sus.inicio}
            onChange={(event) => event.target.value && onInicio(event.target.value)}
            className="mt-1 block rounded-2xl border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm text-zinc-100 [color-scheme:dark] focus:border-blue-500 focus:outline-none"
          />
        </label>
      </div>
      <p className="mt-3 text-sm text-zinc-500">
        {TOTAL_SEMANAS} semanas, até {HORAS_POR_SEMANA} horas por semana, tudo gratuito. As datas se ajustam ao dia em que você começar.
      </p>

      {fases.map((fase) => (
        <div key={fase.id} className="mt-12">
          <h3 className="text-2xl font-bold text-white">{fase.titulo}</h3>
          <p className="mt-2 max-w-[68ch] text-sm leading-7 text-zinc-400">{fase.descricao}</p>
          <div className="mt-5">
            {etapas
              .filter((etapa) => etapa.fase === fase.id)
              .map((etapa) => (
                <Etapa
                  key={etapa.id}
                  etapa={etapa}
                  numero={etapas.indexOf(etapa) + 1}
                  sus={sus}
                  aberta={aberta === etapa.id}
                  onAbrir={() => setAberta(aberta === etapa.id ? null : etapa.id)}
                  onToggle={onToggle}
                  onNota={onNota}
                  onIrPara={onIrPara}
                />
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
