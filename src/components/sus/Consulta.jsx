import { useEffect, useMemo, useState } from 'react';
import { icons } from '../../icons';
import TextoFonte, { LinkFonte } from './TextoFonte';

const { Search } = icons;
const SITUACAO = { vigente: 'Vigente', alterada: 'Vigente, com alterações', revogada: 'Revogada', nao_confirmada: 'Situação não confirmada' };
const TIPO = { norma: 'O que a norma diz', pratica: 'Como funciona na prática', interpretacao: 'Interpretação' };
const limpar = (t) =>
  String(t ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

const formatarValor = (v) => {
  if (v.valor === null || v.valor === undefined) return 'Sem valor';
  return typeof v.valor === 'number' ? v.valor.toLocaleString('pt-BR', { maximumFractionDigits: 3 }) : String(v.valor);
};
const formatarData = (d) => (/^\d{4}-\d{2}-\d{2}$/.test(d ?? '') ? d.split('-').reverse().join('/') : d);

function ListaNormas({ normas }) {
  return (
    <ul>
      {normas.map((n) => (
        <li key={n.id} className="border-t border-zinc-800 py-4 first:border-t-0">
          <p className="text-sm font-semibold leading-6 text-white">
            {n.norma}
            {n.data && <span className="font-normal text-zinc-500"> ({formatarData(n.data)})</span>}
          </p>
          <p className="max-w-[72ch] text-sm leading-6 text-zinc-300">{n.oQueDiz}</p>
          <p className="mt-1 text-xs leading-5 text-zinc-500">
            Onde: {n.artigo}. {SITUACAO[n.situacao] ?? n.situacao}.{!n.lida && <span className="text-amber-300"> O texto oficial não foi lido na pesquisa, confira antes de citar.</span>}
          </p>
          {n.url && (
            <p className="mt-1">
              <LinkFonte url={n.url} />
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}

function ListaValores({ valores }) {
  return (
    <ul>
      {valores.map((v) => (
        <li key={v.id} className="border-t border-zinc-800 py-3 first:border-t-0 sm:grid sm:grid-cols-[1fr_minmax(0,18rem)] sm:gap-6">
          <div>
            <p className="text-sm font-medium leading-6 text-white">{v.item}</p>
            <p className="text-xs leading-5 text-zinc-500">
              {v.ref}
              {v.status !== 'confirmado' && <span className="text-amber-300"> {v.status === 'divergente' ? 'Fontes divergem.' : 'Não confirmado.'}</span>}
            </p>
            {v.url && <LinkFonte url={v.url} />}
          </div>
          <p className="mt-1 text-sm leading-6 text-zinc-300 sm:mt-0 sm:text-right">
            <span className="text-base font-bold tabular-nums text-white">{formatarValor(v)}</span> {v.unidade}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function Consulta({ temaInicial }) {
  const [base, setBase] = useState(null);
  const [erro, setErro] = useState(false);
  const [tema, setTema] = useState(temaInicial ?? 'A');
  const [busca, setBusca] = useState('');

  useEffect(() => {
    let ativo = true;
    import('../../data/sus/referencia.json')
      .then((m) => ativo && setBase(m.default))
      .catch(() => ativo && setErro(true));
    return () => {
      ativo = false;
    };
  }, []);

  useEffect(() => {
    if (temaInicial) setTema(temaInicial);
  }, [temaInicial]);

  const termo = limpar(busca.trim());
  const achados = useMemo(() => {
    if (!base || termo.length < 2) return null;
    const tem = (...campos) => campos.some((c) => limpar(c).includes(termo));
    return {
      secoes: base.blocos.flatMap((b) => b.secoes.filter((s) => tem(s.titulo, s.texto)).map((s) => ({ ...s, tema: b.titulo }))),
      normas: base.normas.filter((n) => tem(n.norma, n.oQueDiz, n.artigo)),
      valores: base.valores.filter((v) => tem(v.item, v.unidade, v.ref)),
    };
  }, [base, termo]);

  if (erro) return <p className="text-sm text-red-300">Não foi possível carregar a base de consulta. Recarregue a página.</p>;
  if (!base) return <p className="text-sm text-zinc-400">Carregando a base de consulta...</p>;

  const temas = [...base.blocos.map((b) => ({ id: b.id, titulo: b.titulo })), { id: 'atualizacoes', titulo: 'Atualizações desde 2024' }];
  const bloco = base.blocos.find((b) => b.id === tema);
  const doTema = (x) => x.id.startsWith(`${tema}-`);
  const normasDoTema = base.normas.filter(doTema);
  const valoresDoTema = base.valores.filter(doTema);

  return (
    <div>
      <p className="max-w-[72ch] text-sm leading-7 text-zinc-400">
        Use para tirar dúvidas, não para ler do começo ao fim. A pesquisa foi feita com apoio de IA em {formatarData(base.geradoEm)}. Antes de usar um número ou artigo em trabalho, abra o link oficial.
      </p>
      <div className="relative mt-5 max-w-2xl">
        <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} aria-hidden="true" />
        <input
          type="search"
          value={busca}
          onChange={(event) => setBusca(event.target.value)}
          aria-label="Buscar na base de consulta"
          placeholder="Buscar: emenda, TAC, estrato, SISREG..."
          className="w-full rounded-2xl border border-zinc-700 bg-zinc-900 py-3 pl-11 pr-4 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-blue-500"
        />
      </div>

      {achados ? (
        <div className="mt-8 space-y-10" aria-live="polite">
          {achados.secoes.length + achados.normas.length + achados.valores.length === 0 && <p className="text-sm text-zinc-400">Nada encontrado para "{busca}". Tente uma palavra mais curta ou o número da norma.</p>}
          {achados.secoes.length > 0 && (
            <section>
              <h3 className="text-lg font-bold text-white">Explicações ({achados.secoes.length})</h3>
              {achados.secoes.map((s) => (
                <details key={`${s.tema}-${s.titulo}`} className="border-t border-zinc-800 py-3">
                  <summary className="cursor-pointer text-sm font-semibold leading-6 text-white marker:text-zinc-500">
                    {s.titulo} <span className="font-normal text-zinc-500">em {s.tema}</span>
                  </summary>
                  <div className="pt-3">
                    <TextoFonte texto={s.texto} />
                  </div>
                </details>
              ))}
            </section>
          )}
          {achados.normas.length > 0 && (
            <section>
              <h3 className="mb-2 text-lg font-bold text-white">Normas ({achados.normas.length})</h3>
              <ListaNormas normas={achados.normas} />
            </section>
          )}
          {achados.valores.length > 0 && (
            <section>
              <h3 className="mb-2 text-lg font-bold text-white">Números e prazos ({achados.valores.length})</h3>
              <ListaValores valores={achados.valores} />
            </section>
          )}
        </div>
      ) : (
        <div className="mt-8 gap-10 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
          <label className="mb-8 block text-sm text-zinc-400 lg:hidden">
            Tema
            <select value={tema} onChange={(event) => setTema(event.target.value)} className="mt-1 block w-full rounded-2xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-base text-zinc-100 focus:border-blue-500 focus:outline-none">
              {temas.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.titulo}
                </option>
              ))}
            </select>
          </label>
          <nav aria-label="Temas da consulta" className="hidden lg:flex lg:flex-col lg:gap-1">
            {temas.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-current={tema === t.id ? 'true' : undefined}
                onClick={() => setTema(t.id)}
                className={`rounded-xl px-3 py-2.5 text-left text-sm leading-5 transition ${tema === t.id ? 'bg-zinc-800 font-semibold text-white' : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'}`}
              >
                {t.titulo}
              </button>
            ))}
          </nav>

          {bloco ? (
            <article className="min-w-0">
              <h3 className="text-2xl font-bold text-white">{bloco.titulo}</h3>
              <p className="mt-2 max-w-[68ch] text-base leading-7 text-zinc-300">{bloco.resumo}</p>
              {bloco.secoes.map((s) => (
                <section key={s.titulo} className="mt-9">
                  <h4 className="text-base font-bold text-white">{s.titulo}</h4>
                  <p className="mb-2 mt-0.5 text-xs text-zinc-500">{TIPO[s.tipo] ?? s.tipo}</p>
                  <TextoFonte texto={s.texto} />
                </section>
              ))}
              {normasDoTema.length > 0 && (
                <details className="mt-10 border-t border-zinc-700 pt-4">
                  <summary className="cursor-pointer text-base font-bold text-white marker:text-zinc-500">Normas deste tema ({normasDoTema.length})</summary>
                  <div className="pt-3">
                    <ListaNormas normas={normasDoTema} />
                  </div>
                </details>
              )}
              {valoresDoTema.length > 0 && (
                <details className="mt-4 border-t border-zinc-700 pt-4">
                  <summary className="cursor-pointer text-base font-bold text-white marker:text-zinc-500">Números e prazos deste tema ({valoresDoTema.length})</summary>
                  <div className="pt-3">
                    <ListaValores valores={valoresDoTema} />
                  </div>
                </details>
              )}
              {bloco.lacunas.length > 0 && (
                <div className="mt-8 rounded-2xl bg-amber-500/10 p-5">
                  <h4 className="text-sm font-bold text-amber-200">O que a pesquisa não conseguiu confirmar</h4>
                  {bloco.lacunas.map((l) => (
                    <p key={l} className="mt-1 max-w-[72ch] text-sm leading-6 text-amber-100/90">
                      {l}
                    </p>
                  ))}
                </div>
              )}
            </article>
          ) : (
            <article className="min-w-0">
              <h3 className="text-2xl font-bold text-white">Atualizações desde 2024</h3>
              <ol className="mt-4">
                {base.atualizacoes.map((a) => (
                  <li key={`${a.data}-${a.norma}`} className="border-t border-zinc-800 py-4 first:border-t-0 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-4">
                    <p className="text-sm tabular-nums leading-6 text-zinc-400">{formatarData(a.data)}</p>
                    <div>
                      <p className="text-sm font-semibold leading-6 text-white">{a.norma}</p>
                      <p className="max-w-[68ch] text-sm leading-6 text-zinc-300">{a.mudanca}</p>
                      {a.url && <LinkFonte url={a.url} />}
                    </div>
                  </li>
                ))}
              </ol>
            </article>
          )}
        </div>
      )}
    </div>
  );
}
