import { useState } from 'react';
import Consulta from './Consulta';
import LinhaDoTempo from './LinhaDoTempo';
import Trilha from './Trilha';

const VISOES = [
  { id: 'trilha', label: 'Trilha do zero' },
  { id: 'linha', label: 'Linha do tempo' },
  { id: 'consulta', label: 'Consulta' },
];

export default function SusPage({ sus, onToggle, onNota, onInicio }) {
  const [visao, setVisao] = useState('trilha');
  const [tema, setTema] = useState(null);

  // Destinos vindos da trilha: "linha" ou "consulta:B".
  const irPara = (destino) => {
    const [novaVisao, novoTema] = destino.split(':');
    setVisao(novaVisao);
    setTema(novoTema ?? null);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="mx-auto max-w-5xl">
      <header className="mb-8">
        <h2 className="text-3xl font-extrabold text-white md:text-4xl">Especialista SUS</h2>
        <p className="mt-3 max-w-[64ch] text-base leading-7 text-zinc-400">
          Do zero até o diagnóstico de um município: história, leis, dinheiro, filas, contratos e Ministério Público, na ordem certa e só com material gratuito.
        </p>
        <div className="mt-6 flex gap-6 border-b border-zinc-800" role="group" aria-label="Partes da área Especialista SUS">
          {VISOES.map((v) => (
            <button
              key={v.id}
              type="button"
              aria-current={visao === v.id ? 'page' : undefined}
              onClick={() => irPara(v.id)}
              className={`-mb-px whitespace-nowrap border-b-2 pb-3 text-sm font-semibold transition ${visao === v.id ? 'border-blue-500 text-white' : 'border-transparent text-zinc-400 hover:text-zinc-200'}`}
            >
              {v.label}
            </button>
          ))}
        </div>
      </header>
      {visao === 'trilha' && <Trilha sus={sus} onToggle={onToggle} onNota={onNota} onInicio={onInicio} onIrPara={irPara} />}
      {visao === 'linha' && <LinhaDoTempo />}
      {visao === 'consulta' && <Consulta temaInicial={tema} />}
    </div>
  );
}
