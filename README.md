# Consultor e-SUS APS

Dashboard de estudo para trilha de consultoria e evolucao gerencial no ecossistema e-SUS APS.

## Requisitos

- Node.js 20+ (recomendado LTS)
- npm 10+

## Como rodar

```bash
npm install
npm run dev
```

## Recursos de produtividade

- Persistencia automatica do progresso e do kanban no navegador.
- Exportacao do progresso em `JSON` e `CSV`.
- Importacao de progresso via `JSON` (inclusive arquivos exportados anteriormente).
- Kanban com `drag-and-drop` entre `Backlog`, `Em andamento` e `Concluido`.
- Ordenacao manual dentro de cada coluna do kanban (arrastando um card sobre outro).
- Checklist por curso e notas por fase com salvamento local.

## Area Especialista SUS

- **Trilha do zero**: 16 etapas em 52 semanas (ate 6 h por semana), com leitura exata, exercicio e teste em cada uma.
- **Linha do tempo**: historia do SUS de 1923 a 2027 e o ciclo anual do gestor municipal.
- **Consulta**: normas, valores e explicacoes com link oficial e busca.

O conteudo fica em `src/data/sus/`. Para atualizar a base de consulta com um novo arquivo de pesquisa e conferir tudo:

```bash
node scripts/importar-pesquisa-sus.mjs caminho/para/sus-pesquisa.json
npm run check:sus
```

A base foi pesquisada com apoio de IA. Confira o link oficial antes de citar um artigo ou valor.

## Build de producao

```bash
npm run build
npm run preview
```

## Publicar na nuvem (Vercel)

1. Suba o projeto para um repositorio no GitHub.
2. Crie conta em [Vercel](https://vercel.com) e clique em `Add New Project`.
3. Selecione o repositorio `esus-study-dashboard`.
4. Mantenha os padroes:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Clique em `Deploy`.
6. Compartilhe o link publico gerado (exemplo: `https://seu-projeto.vercel.app`).
