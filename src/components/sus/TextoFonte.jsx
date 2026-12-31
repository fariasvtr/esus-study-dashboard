import { icons } from '../../icons';

const { ExternalLink } = icons;
const ehUrl = (linha) => /^https?:\/\/\S+$/.test(linha);

function nomeDoSite(url) {
  try {
    return new URL(url).hostname.replace(/^www\d?\./, '');
  } catch {
    return 'fonte';
  }
}

export function LinkFonte({ url, children }) {
  return (
    <a href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-medium text-blue-300 underline-offset-4 hover:underline">
      {children ?? nomeDoSite(url)} <ExternalLink size={12} aria-hidden="true" />
    </a>
  );
}

// O texto da pesquisa vem em linhas: parágrafos, tabelas com "|" e URLs soltas logo abaixo do trecho que sustentam.
function lerBlocos(texto) {
  const blocos = [];
  texto.split('\n').forEach((bruta) => {
    const linha = bruta.trim();
    const ultimo = blocos[blocos.length - 1];
    if (!linha) return;
    if (ehUrl(linha)) {
      if (ultimo?.tipo === 'tabela') ultimo.linhas[ultimo.linhas.length - 1].links.push(linha);
      else if (ultimo) ultimo.links.push(linha);
      else blocos.push({ tipo: 'p', texto: '', links: [linha] });
      return;
    }
    if (linha.includes(' | ')) {
      const celulas = linha.split(' | ').map((c) => c.trim());
      if (ultimo?.tipo === 'tabela' && celulas.length <= ultimo.cab.length) ultimo.linhas.push({ celulas, links: [] });
      else blocos.push({ tipo: 'tabela', cab: celulas, linhas: [] });
      return;
    }
    blocos.push({ tipo: 'p', texto: linha.replace(/^\d+[.)] /, ''), links: [] });
  });
  return blocos;
}

export default function TextoFonte({ texto }) {
  return (
    <div className="space-y-4">
      {lerBlocos(texto).map((bloco, i) => {
        if (bloco.tipo === 'p') {
          return (
            <div key={i}>
              {bloco.texto && <p className="max-w-[72ch] text-sm leading-7 text-zinc-300">{bloco.texto}</p>}
              {bloco.links.length > 0 && (
                <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                  {bloco.links.map((url) => (
                    <LinkFonte key={url} url={url} />
                  ))}
                </p>
              )}
            </div>
          );
        }
        const comLinks = bloco.linhas.some((l) => l.links.length > 0);
        const cab = comLinks ? bloco.cab.filter((c) => c !== 'Fonte') : bloco.cab;
        return (
          <div key={i} className="overflow-x-auto">
            <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-700 text-zinc-400">
                  {cab.map((c) => (
                    <th key={c} scope="col" className="py-2 pr-4 font-semibold">
                      {c}
                    </th>
                  ))}
                  {comLinks && (
                    <th scope="col" className="py-2 font-semibold">
                      Fonte
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {bloco.linhas.map((l, j) => (
                  <tr key={j} className="border-b border-zinc-800 align-top text-zinc-300">
                    {cab.map((_, k) => (
                      <td key={k} className="py-2.5 pr-4 leading-6">
                        {l.celulas[k] ?? ''}
                      </td>
                    ))}
                    {comLinks && (
                      <td className="py-2.5">
                        <span className="flex flex-col gap-1">
                          {l.links.map((url) => (
                            <LinkFonte key={url} url={url} />
                          ))}
                        </span>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}
