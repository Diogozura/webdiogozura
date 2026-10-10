export type FaqItem = {
  question: string;
  answer: string;
};

export const homeFaq: FaqItem[] = [
  {
    question: 'Quanto custa um site para empresa?',
    answer:
      'Sites institucionais começam a partir de R$ 200. O valor final depende do número de páginas, das funcionalidades e do conteúdo — o orçamento sai depois de entender o que sua empresa precisa.',
  },
  {
    question: 'O que é posicionamento na internet (SEO e GEO)?',
    answer:
      'SEO é fazer sua empresa aparecer no Google e no Google Maps quando alguém procura pelo que você vende. GEO é a versão disso para buscas com IA, como ChatGPT, Gemini e Perplexity: estruturar o site e as informações da empresa para que as IAs entendam e recomendem o seu negócio.',
  },
  {
    question: 'Você desenvolve sistemas sob medida?',
    answer:
      'Sim. Desenvolvo sistemas web, dashboards, integrações entre sistemas via API e automações de rotinas internas, a partir de um levantamento do processo da sua empresa.',
  },
  {
    question: 'Preciso trocar o IXC Provedor ou o OPA Suite que já uso?',
    answer:
      'Não. A integração conecta o IXC Provedor ao OPA Suite pela API dos dois sistemas. O que já funciona continua funcionando — a automação preenche o que falta.',
  },
  {
    question: 'Quanto do atendimento do provedor dá para automatizar?',
    answer:
      'Até 80% em operações onde a maior parte da fila é repetitiva: segunda via, status de conexão, desbloqueio e dados cadastrais. O percentual real depende do mix de contatos do seu provedor, e é isso que o diagnóstico mede antes de qualquer promessa.',
  },
  {
    question: 'O cliente percebe que está falando com uma IA?',
    answer:
      'A IA responde com o contexto do cadastro e do contrato, no tom definido pelo provedor, e transfere para um atendente humano assim que a demanda sai do que ela resolve bem.',
  },
  {
    question: 'Quanto tempo leva a implantação?',
    answer:
      'Até 2 meses para a implantação completa, com os primeiros resultados nas 2 primeiras semanas. O prazo fechado sai depois do diagnóstico.',
  },
  {
    question: 'Tem mensalidade?',
    answer:
      'Não. A implantação é paga uma vez e o software fica instalado no servidor do provedor. Os únicos custos recorrentes são os do provedor de IA e das mensagens da Meta.',
  },
  {
    question: 'Atende provedores de qualquer estado?',
    answer: 'Sim. A base é em Cotia, São Paulo, e o atendimento é remoto para provedores de todo o Brasil.',
  },
];
