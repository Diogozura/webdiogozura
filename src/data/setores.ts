export type SetorId = 'comercio' | 'clinica' | 'escritorio' | 'industria' | 'provedor';

export type Setor = {
  id: SetorId;
  nome: string;
  /** Quatro sistemas que a empresa já tem. */
  usa: [string, string, string, string];
  /** Três coisas que passam a acontecer sozinhas. */
  passa: [string, string, string];
  /** Cabos: [índice em usa, índice em passa]. */
  liga: [number, number][];
};

export const setores: Setor[] = [
  {
    id: 'comercio',
    nome: 'Comércio',
    usa: ['WhatsApp', 'ERP', 'Planilha de estoque', 'E-mail'],
    passa: ['Orçamento enviado na hora em que o cliente pede', 'Pedido lançado sem digitar duas vezes', 'Resumo de vendas pronto todo dia'],
    liga: [[0, 0], [1, 0], [2, 1], [1, 1], [3, 2], [1, 2]],
  },
  {
    id: 'clinica',
    nome: 'Clínica',
    usa: ['WhatsApp', 'Agenda Google', 'Planilha', 'E-mail'],
    passa: ['Consulta marcada direto pelo WhatsApp', 'Lembrete enviado antes do horário', 'Lista do dia pronta para a recepção'],
    liga: [[0, 0], [1, 0], [0, 1], [1, 1], [2, 2], [3, 2]],
  },
  {
    id: 'escritorio',
    nome: 'Escritório',
    usa: ['E-mail', 'Planilhas', 'Sistema financeiro', 'WhatsApp'],
    passa: ['Documento recebido já guardado na pasta certa', 'Cobrança avisada antes do vencimento', 'Relatório do mês montado sozinho'],
    liga: [[0, 0], [2, 1], [3, 1], [1, 2], [2, 2]],
  },
  {
    id: 'industria',
    nome: 'Indústria',
    usa: ['ERP', 'Planilha de produção', 'E-mail', 'WhatsApp'],
    passa: ['Pedido do e-mail entra direto no ERP', 'Produção e vendas no mesmo painel', 'Aviso para o responsável quando algo atrasa'],
    liga: [[0, 0], [2, 0], [0, 1], [1, 1], [1, 2], [3, 2]],
  },
  {
    id: 'provedor',
    nome: 'Provedor de internet',
    usa: ['WhatsApp', 'IXC Provedor', 'OPA Suite', 'Planilha'],
    passa: ['Segunda via enviada sem passar por operador', 'Cliente avisado antes da manutenção', 'Dúvida simples a IA responde, o resto vai para a equipe'],
    liga: [[0, 0], [1, 0], [1, 1], [3, 1], [0, 2], [2, 2]],
  },
];
