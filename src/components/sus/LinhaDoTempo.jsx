import { useState } from 'react';
import { anoDoGestor, eras, marcos, temasLinha } from '../../data/sus/linhaDoTempo';
import { LinkFonte } from './TextoFonte';

export default function LinhaDoTempo() {
  const [tema, setTema] = useState('todos');
  const visiveis = marcos.filter((m) => tema === 'todos' || m.tema === tema);

  return (
    <div>
      <section>
        <h3 className="text-2xl font-bold text-white">Como o SUS chegou até aqui</h3>
        <p className="mt-2 max-w-[68ch] text-sm leading-7 text-zinc-400">
          Leia primeiro só a frase em azul de cada marco: ela diz o que mudou na prática. Filtre por "Dinheiro" para entender só o financiamento.
        </p>
        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filtrar marcos por tema">
          {temasLinha.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={tema === t.id}
              onClick={() => setTema(t.id)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${tema === t.id ? 'border-blue-500 bg-blue-600 text-white' : 'border-zinc-700 text-zinc-300 hover:border-zinc-500'}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {eras.map((era) => {
          const itens = visiveis.filter((m) => m.era === era.id);
          if (!itens.length) return null;
          return (
            <div key={era.id} className="mt-10">
              <h4 className="text-lg font-bold text-white">
                {era.titulo} <span className="font-normal text-zinc-500">{era.periodo}</span>
              </h4>
              <p className="mt-1 max-w-[68ch] text-sm leading-6 text-zinc-400">{era.resumo}</p>
              <ol className="mt-5 border-l border-zinc-700">
                {itens.map((m) => (
                  <li key={`${m.ano}-${m.titulo}`} className="relative pb-7 pl-6 last:pb-0 sm:grid sm:grid-cols-[4rem_1fr] sm:gap-4">
                    <span aria-hidden="true" className={`absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full ${m.previsto ? 'border-2 border-blue-400 bg-zinc-950' : 'bg-blue-400'}`} />
                    <p className="text-base font-bold tabular-nums text-zinc-200">{m.ano}</p>
                    <div>
                      <p className="text-base font-semibold text-white">
                        {m.titulo}
                        {m.previsto && <span className="ml-2 text-sm font-normal text-zinc-400">(previsto)</span>}
                      </p>
                      <p className="mt-1 max-w-[64ch] text-sm leading-6 text-zinc-400">{m.texto}</p>
                      <p className="mt-1 max-w-[64ch] text-sm leading-6 text-blue-200">{m.muda}</p>
                      {m.url && (
                        <p className="mt-1">
                          <LinkFonte url={m.url}>Ler a norma</LinkFonte>
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          );
        })}
      </section>

      <section className="mt-16">
        <h3 className="text-2xl font-bold text-white">O ano do gestor</h3>
        <p className="mt-2 max-w-[68ch] text-sm leading-7 text-zinc-400">Este ciclo se repete em todo município. Saber em que ponto do ano a secretaria está ajuda a entender a urgência dela.</p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-700 text-zinc-400">
                <th scope="col" className="py-3 pr-4 font-semibold">Quando</th>
                <th scope="col" className="py-3 pr-4 font-semibold">O que acontece</th>
                <th scope="col" className="py-3 pr-4 font-semibold">Quem responde</th>
                <th scope="col" className="py-3 font-semibold">Se atrasar</th>
              </tr>
            </thead>
            <tbody>
              {anoDoGestor.map((a) => (
                <tr key={a.o} className="border-b border-zinc-800 align-top leading-6 text-zinc-300">
                  <th scope="row" className="py-3 pr-4 font-semibold text-white">
                    {a.quando}
                    <span className="block text-xs font-normal text-zinc-500">{a.prazo}</span>
                  </th>
                  <td className="py-3 pr-4">{a.o}</td>
                  <td className="py-3 pr-4 text-zinc-400">{a.quem}</td>
                  <td className="py-3 text-zinc-400">{a.risco}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
