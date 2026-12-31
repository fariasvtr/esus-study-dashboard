// História do SUS. `muda` responde: o que passou a ser diferente na prática?
export const eras = [
  { id: 'antes', titulo: 'Antes do SUS', periodo: '1923 a 1985', resumo: 'Saúde ligada ao emprego formal. Quem não contribuía dependia de caridade ou pagava.' },
  { id: 'nascimento', titulo: 'O nascimento', periodo: '1986 a 1993', resumo: 'A saúde vira direito de todos e o sistema ganha lei, conselho e fundo.' },
  { id: 'municipio', titulo: 'O município assume', periodo: '1994 a 2010', resumo: 'O dinheiro passa a ir direto aos fundos municipais e a Saúde da Família se espalha.' },
  { id: 'regras', titulo: 'Regras, pisos e sistemas', periodo: '2011 a 2018', resumo: 'Regiões de saúde, gasto mínimo regulamentado, prontuário eletrônico e teto de gastos.' },
  { id: 'agora', titulo: 'O SUS de hoje', periodo: '2019 a 2027', resumo: 'Pagamento por resultado, dado em tempo real, fila transparente e disputa judicial.' },
];

const L = 'https://www.planalto.gov.br/ccivil_03/';
export const marcos = [
  { era: 'antes', ano: '1923', titulo: 'Lei Eloy Chaves', tema: 'origem', texto: 'Cria as Caixas de Aposentadorias e Pensões por empresa, começando pelos ferroviários.', muda: 'Surge a assistência médica vinculada ao emprego.' },
  { era: 'antes', ano: '1933', titulo: 'Institutos de Aposentadorias e Pensões', tema: 'origem', texto: 'Os IAPs organizam a proteção por categoria profissional.', muda: 'Cada categoria passa a ter um atendimento diferente.' },
  { era: 'antes', ano: '1953', titulo: 'Ministério da Saúde', tema: 'origem', texto: 'Criado com foco em campanhas e controle de doenças.', muda: 'Prevenção e tratamento ficam em estruturas separadas.' },
  { era: 'antes', ano: '1966', titulo: 'INPS', tema: 'origem', texto: 'Unifica os institutos por categoria.', muda: 'O atendimento cresce comprando serviço de hospitais privados.' },
  { era: 'antes', ano: '1977', titulo: 'INAMPS', tema: 'origem', texto: 'Órgão de assistência médica da Previdência. Algumas fontes citam 1974 ou 1978, conforme o ato considerado.', muda: 'Consolida o modelo hospitalar para quem contribui.' },
  { era: 'antes', ano: '1978', titulo: 'Declaração de Alma-Ata', tema: 'origem', texto: 'Conferência internacional que define os cuidados primários como caminho para a saúde de todos.', muda: 'Vira a base conceitual da Atenção Primária.' },

  { era: 'nascimento', ano: '1986', titulo: '8ª Conferência Nacional de Saúde', tema: 'origem', texto: 'O movimento da Reforma Sanitária defende a saúde como direito de cidadania.', muda: 'O relatório serve de base para o texto da Constituição.' },
  { era: 'nascimento', ano: '1987', titulo: 'SUDS', tema: 'organizacao', texto: 'Sistemas Unificados e Descentralizados de Saúde.', muda: 'Serviços do INAMPS começam a passar para os estados.' },
  { era: 'nascimento', ano: '1988', titulo: 'Constituição Federal', tema: 'lei', texto: 'Artigos 196 a 200: saúde é direito de todos e dever do Estado.', muda: 'Qualquer pessoa passa a ter direito, com ou sem carteira assinada.', url: 'https://www2.camara.leg.br/legin/fed/consti/1988/constituicao-1988-5-outubro-1988-322142-normaatualizada-pl.html' },
  { era: 'nascimento', ano: '1990', titulo: 'Leis 8.080 e 8.142', tema: 'lei', texto: 'A primeira organiza o sistema. A segunda cria conselhos, conferências e a regra dos repasses.', muda: 'Município precisa de fundo, conselho, plano e relatório para receber.', url: `${L}leis/l8080.htm` },
  { era: 'nascimento', ano: '1991', titulo: 'Agentes comunitários de saúde', tema: 'organizacao', texto: 'Começa o programa nacional que leva o agente para dentro das casas.', muda: 'Nasce o trabalho por território.' },
  { era: 'nascimento', ano: '1993', titulo: 'Fim do INAMPS e NOB 93', tema: 'organizacao', texto: 'A Lei 8.689 extingue o INAMPS. A norma operacional estrutura a descentralização e as comissões de gestores.', muda: 'CIT e CIB viram o lugar onde se pactua o SUS.' },

  { era: 'municipio', ano: '1994', titulo: 'Programa Saúde da Família', tema: 'organizacao', texto: 'Equipe responsável por uma população definida.', muda: 'A UBS deixa de só atender quem chega e passa a responder por pessoas.' },
  { era: 'municipio', ano: '1996', titulo: 'NOB 96', tema: 'dinheiro', texto: 'Cria o Piso da Atenção Básica, implantado a partir de 1998.', muda: 'O município recebe um valor por habitante, e não só por procedimento.' },
  { era: 'municipio', ano: '2000', titulo: 'Emenda Constitucional 29', tema: 'dinheiro', texto: 'Obriga União, estados e municípios a aplicar um mínimo em saúde.', muda: 'Nasce a cobrança dos 15% do município e 12% do estado.' },
  { era: 'municipio', ano: '2006', titulo: 'Pacto pela Saúde e PNAB', tema: 'organizacao', texto: 'Metas e responsabilidades pactuadas, e a primeira Política Nacional de Atenção Básica.', muda: 'A Saúde da Família se torna a estratégia principal do SUS.' },

  { era: 'regras', ano: '2011', titulo: 'Decreto 7.508', tema: 'lei', texto: 'Regulamenta a Lei 8.080: regiões de saúde, portas de entrada, RENASES e RENAME.', muda: 'Fica explícito que nenhum município resolve tudo sozinho.', url: `${L}_ato2011-2014/2011/decreto/d7508.htm` },
  { era: 'regras', ano: '2012', titulo: 'Lei Complementar 141', tema: 'dinheiro', texto: 'Define o que conta como gasto em saúde, como transferir e como prestar contas.', muda: 'Acaba a brecha de lançar qualquer despesa como saúde.', url: `${L}leis/lcp/lcp141.htm` },
  { era: 'regras', ano: '2013', titulo: 'e-SUS Atenção Básica e SISAB', tema: 'digital', texto: 'Registro individualizado do atendimento, no lugar de totais por unidade.', muda: 'O dado de cada cidadão passa a importar, e o software vira peça central.' },
  { era: 'regras', ano: '2015', titulo: 'Emenda Constitucional 86', tema: 'dinheiro', texto: 'Liga o mínimo federal à receita corrente líquida e torna obrigatória a execução de emendas individuais, com metade para a saúde.', muda: 'Emenda parlamentar vira fonte relevante de dinheiro do SUS.' },
  { era: 'regras', ano: '2016', titulo: 'Emenda Constitucional 95', tema: 'dinheiro', texto: 'Teto de gastos: o piso federal passa a ser corrigido pela inflação.', muda: 'O mínimo federal deixa de acompanhar o crescimento da receita até 2023.' },
  { era: 'regras', ano: '2017', titulo: 'Nova PNAB e Portarias de Consolidação', tema: 'lei', texto: 'A Portaria 2.436 revê a Atenção Básica. Centenas de portarias são reunidas em seis.', muda: 'Você passa a procurar a regra na consolidação, e não na portaria solta.', url: 'https://bvsms.saude.gov.br/bvs/saudelegis/gm/2017/prt2436_22_09_2017.html' },

  { era: 'agora', ano: '2019', titulo: 'Previne Brasil', tema: 'dinheiro', texto: 'O repasse da Atenção Primária passa a depender de pessoas cadastradas e indicadores.', muda: 'Cadastro incompleto vira perda de receita.' },
  { era: 'agora', ano: '2020', titulo: 'Pandemia e RNDS', tema: 'digital', texto: 'A Rede Nacional de Dados em Saúde ganha escala com exames e vacinas de covid-19.', muda: 'Sistemas municipais precisam conversar com a base nacional.' },
  { era: 'agora', ano: '2022', titulo: 'Pisos dos profissionais', tema: 'dinheiro', texto: 'A Emenda 120 garante dois salários mínimos aos agentes. A Lei 14.434 cria o piso da enfermagem.', muda: 'A folha passa a depender de assistência financeira federal.', url: `${L}_ato2019-2022/2022/lei/l14434.htm` },
  { era: 'agora', ano: '2023', titulo: 'Fim do teto de gastos', tema: 'dinheiro', texto: 'Com o novo arcabouço fiscal, o piso federal volta a ser 15% da receita corrente líquida.', muda: 'O orçamento federal da saúde volta a acompanhar a receita.' },
  { era: 'agora', ano: '2024', titulo: 'Novo financiamento da APS', tema: 'dinheiro', texto: 'A Portaria 3.493 substitui o Previne Brasil por valor fixo, vínculo e qualidade.', muda: 'Muda a conta de quanto cada equipe recebe.', url: 'https://bvsms.saude.gov.br/bvs/saudelegis/gm/2024/prt3493_11_04_2024.html' },
  { era: 'agora', ano: '2024', titulo: 'STF: Temas 6 e 1234', tema: 'justica', texto: 'Regras para remédio não incorporado, competência e divisão da conta entre os entes.', muda: 'Pedido judicial de remédio passa a exigir requisitos e define quem paga.' },
  { era: 'agora', ano: '2025', titulo: 'Agora Tem Especialistas', tema: 'organizacao', texto: 'A Lei 15.233 permite usar a rede privada com créditos financeiros e amplia a oferta especializada.', muda: 'A fila de especialista ganha dinheiro e regras próprias.', url: 'https://planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15233.htm' },
  { era: 'agora', ano: '2025', titulo: 'Nova política de regulação', tema: 'organizacao', texto: 'A Portaria 9.262, de 30 de dezembro, refaz as regras de regulação.', muda: 'Publicar listas e tempos de espera vira obrigação do gestor.', url: 'https://www.in.gov.br/web/dou/-/portaria-gm/ms-n-9.262-de-30-de-dezembro-de-2025-678996477' },
  { era: 'agora', ano: '2026', titulo: 'Transição da APS e mudança no piso federal', tema: 'dinheiro', texto: 'A Portaria 10.994 escalona o pagamento por desempenho. As Leis Complementares 235 e 239 mudam a base de cálculo do mínimo federal.', muda: 'Equipes com nota baixa ainda recebem o valor de "bom", por pouco tempo.', url: 'https://www.in.gov.br/web/dou/-/portaria-gm/ms-n-10.994-de-13-de-maio-de-2026-705373819' },
  { era: 'agora', ano: '2027', titulo: 'Pagamento pleno por desempenho', tema: 'dinheiro', previsto: true, texto: 'Previsto para o 1º quadrimestre: cada equipe recebe conforme a própria nota.', muda: 'Município com registro ruim deve sentir a queda no repasse. Confirme se a regra não foi adiada.' },
];

export const temasLinha = [
  { id: 'todos', label: 'Tudo' },
  { id: 'origem', label: 'Origem' },
  { id: 'lei', label: 'Leis' },
  { id: 'dinheiro', label: 'Dinheiro' },
  { id: 'organizacao', label: 'Organização' },
  { id: 'digital', label: 'Sistemas' },
  { id: 'justica', label: 'Justiça' },
];

// Ciclo que se repete todo ano no município (LC 141, LRF e Portaria de Consolidação 1).
export const anoDoGestor = [
  { quando: 'Janeiro', prazo: 'até dia 30', o: 'Homologar no SIOPS o último bimestre do ano anterior', quem: 'Secretaria e contabilidade', risco: 'Presume-se que o mínimo em saúde não foi cumprido.' },
  { quando: 'Fevereiro', prazo: 'até o fim do mês', o: 'Audiência na Câmara com o relatório de setembro a dezembro (RDQA)', quem: 'Secretário de saúde', risco: 'Descumprimento da LC 141 e cobrança do controle.' },
  { quando: 'Março', prazo: 'até dia 30', o: 'Enviar o Relatório de Gestão ao Conselho de Saúde', quem: 'Secretário de saúde', risco: 'Pendência formal e questionamento sobre os repasses.' },
  { quando: 'Até a LDO', prazo: 'data na Lei Orgânica', o: 'Levar ao conselho a Programação Anual do ano seguinte', quem: 'Secretário de saúde', risco: 'Orçamento sem lastro no planejamento.' },
  { quando: 'Maio', prazo: 'até o fim do mês', o: 'Audiência com o relatório de janeiro a abril (RDQA)', quem: 'Secretário de saúde', risco: 'Metas desviadas sem correção a tempo.' },
  { quando: 'Setembro', prazo: 'até o fim do mês', o: 'Audiência com o relatório de maio a agosto (RDQA)', quem: 'Secretário de saúde', risco: 'Fecha o ano sem ajustar a programação.' },
  { quando: 'Segundo semestre', prazo: 'data na Lei Orgânica', o: 'Enviar e votar a LOA do ano seguinte', quem: 'Prefeito e Câmara', risco: 'Ação sem orçamento não pode ser contratada.' },
  { quando: 'Todo bimestre', prazo: '30 dias após o fim', o: 'Publicar o relatório fiscal e transmitir o SIOPS', quem: 'Contabilidade', risco: 'Notificação e possível suspensão de transferências.' },
];
