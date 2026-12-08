export type ServiceItem = {
  id: string;
  title: string;
  /** Uma frase curta, para cartões e listas. */
  short: string;
  /** Exemplos práticos do que é entregue. */
  features: string[];
};

export const serviceItems: ServiceItem[] = [
  {
    id: 'ia',
    title: 'Atendimento com IA',
    short: 'Um assistente de IA no WhatsApp que responde seus clientes 24h.',
    features: ['Responde dúvidas na hora', 'Agenda horários, envia orçamentos e boletos', 'Passa para sua equipe quando precisa'],
  },
  {
    id: 'automacao',
    title: 'Automação de processos',
    short: 'Tarefas repetitivas feitas sozinhas, sem ninguém copiar e colar.',
    features: ['Planilhas e relatórios automáticos', 'Avisos e cobranças sem esforço', 'Menos erro humano'],
  },
  {
    id: 'sistemas',
    title: 'Sistemas e integrações',
    short: 'Seus sistemas conversando entre si e os números num painel só.',
    features: ['Sistemas sob medida', 'Integração entre ERP, CRM e planilhas', 'Painéis com os números do negócio'],
  },
  {
    id: 'sites',
    title: 'Sites e presença no Google',
    short: 'Site rápido e sua empresa encontrada no Google e nas IAs.',
    features: ['Sites e landing pages', 'Google Meu Negócio', 'SEO e GEO (ChatGPT, Gemini, Perplexity)'],
  },
];
