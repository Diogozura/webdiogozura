export type FaqItem = {
  question: string;
  answer: string;
};

export const homeFaq: FaqItem[] = [
  {
    question: 'Preciso trocar os sistemas que já uso?',
    answer:
      'Não. A automação se conecta aos sistemas que sua empresa já usa (ERP, CRM, planilhas, WhatsApp) e preenche o que falta.',
  },
  {
    question: 'Como a tecnologia ajuda minha empresa a economizar?',
    answer:
      'Tirando da sua equipe o trabalho repetitivo: responder sempre as mesmas perguntas, copiar dados entre sistemas, montar relatórios, enviar boletos e cobranças. Com IA e automação isso acontece sozinho, e sua equipe usa o tempo no que dá resultado.',
  },
  {
    question: 'Minha empresa é pequena. Serve para mim?',
    answer:
      'Sim. O projeto começa pelo que mais toma tempo hoje, no tamanho certo para o seu negócio, e cresce conforme o resultado aparece.',
  },
  {
    question: 'Quanto tempo leva para ficar pronto?',
    answer:
      'Depende do tamanho. Projetos completos, como atendimento com IA integrado ao seu sistema, levam até 2 meses, com os primeiros resultados nas primeiras semanas. O prazo exato sai depois da primeira conversa.',
  },
  {
    question: 'Quanto custa?',
    answer:
      'Depende do que vai ser automatizado. Depois da primeira conversa você recebe um plano com o que dá para fazer, o prazo e o valor.',
  },
  {
    question: 'Atende fora de São Paulo?',
    answer: 'Sim. A base é em Cotia, SP, e o atendimento é remoto para empresas de todo o Brasil.',
  },
];
