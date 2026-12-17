import type { Problema } from '@/src/components/ListaProblemas/ListaProblemas';
import type { FaqItem } from '@/src/data/homeFaq';
import type { SetorId } from '@/src/data/setores';

/**
 * Páginas de busca: cada item vira /solucoes/<slug>.
 * Para criar outra, copie um item, troque o texto e inclua o endereço em public/sitemap.xml.
 */
export type Solucao = {
  slug: string;
  /** Nome curto, para rodapé e listas. */
  nome: string;
  /** Título no Google, até uns 60 caracteres. */
  tituloSeo: string;
  /** Descrição no Google, até uns 155 caracteres. */
  descricaoSeo: string;
  h1: string;
  lead: string;
  setor: SetorId;
  tituloLista: string;
  itens: Problema[];
  tituloComeco: string;
  comeco: string[];
  faq: FaqItem[];
  chamada: string;
};

export const solucoes: Solucao[] = [
  {
    slug: 'ti-para-empresas-em-cotia',
    nome: 'TI para empresas em Cotia',
    tituloSeo: 'TI para empresas em Cotia e região | Diogo Zura',
    descricaoSeo:
      'Tecnologia para empresas de Cotia que não têm equipe de TI: sistemas integrados, automação, IA no atendimento e site. Sem trocar o que já funciona.',
    h1: 'TI para empresas de Cotia que não têm equipe de TI',
    lead: 'Cuido dos sistemas, das integrações e da automação da sua empresa, aproveitando o que ela já tem. Você fala direto comigo.',
    setor: 'comercio',
    tituloLista: 'O que costuma cair no colo do dono quando não há TI',
    itens: [
      {
        problema: 'Cada sistema foi contratado em uma época e nenhum fala com o outro.',
        titulo: 'Organizar e integrar',
        texto: 'Levanto o que a empresa usa, o que está sobrando e o que precisa trocar informação. Depois ligo as partes, uma de cada vez.',
      },
      {
        problema: 'Só uma pessoa sabe mexer na planilha que segura a operação.',
        titulo: 'Automatizar o que depende de alguém',
        texto: 'A rotina vira processo: relatório, aviso e cobrança rodam sozinhos, e a equipe só confere.',
      },
      {
        problema: 'O WhatsApp da empresa não dá conta das mensagens.',
        titulo: 'Atendimento com IA',
        texto: 'Um assistente responde o que é repetido e passa para a equipe o que precisa de gente.',
      },
      {
        problema: 'Quem procura o serviço em Cotia não encontra a empresa.',
        titulo: 'Site e perfil no Google',
        texto: 'Site rápido e perfil da empresa bem preenchido, para aparecer para quem está na região.',
      },
    ],
    tituloComeco: 'O que eu preciso para começar',
    comeco: [
      'Quais sistemas, planilhas e aplicativos a empresa usa hoje',
      'Qual tarefa mais toma tempo da equipe',
      'Quem na empresa pode tirar dúvidas sobre a rotina',
    ],
    faq: [
      {
        question: 'Vale a pena para uma empresa pequena?',
        answer: 'Vale quando existe uma tarefa repetida que toma horas da equipe. O projeto começa por ela, no tamanho certo para o negócio, e só cresce se o resultado aparecer.',
      },
      {
        question: 'Vou precisar trocar meus sistemas?',
        answer: 'A ideia é não trocar. Eu ligo o que a empresa já usa e desenvolvo só a parte que falta.',
      },
      {
        question: 'Você atende só em Cotia?',
        answer: 'A base é em Cotia, SP. O trabalho também é feito de forma remota para empresas de todo o Brasil.',
      },
      {
        question: 'Quanto custa?',
        answer: 'Depende do que vai ser feito. Depois da primeira conversa você recebe um plano com o que dá para fazer, o prazo e o valor.',
      },
    ],
    chamada: 'Me conte como é a tecnologia da sua empresa hoje',
  },
  {
    slug: 'integracao-whatsapp-com-erp',
    nome: 'Integração de WhatsApp com ERP',
    tituloSeo: 'Integração de WhatsApp com ERP para empresas | Diogo Zura',
    descricaoSeo:
      'Ligue o WhatsApp da empresa ao ERP que você já usa: consulta de pedido, orçamento, boleto e estoque sem ninguém copiar dado de um lado para o outro.',
    h1: 'WhatsApp ligado ao ERP que sua empresa já usa',
    lead: 'O cliente pergunta no WhatsApp, a resposta vem do seu sistema e o registro volta para lá. Ninguém copia dado de uma tela para outra.',
    setor: 'comercio',
    tituloLista: 'O que muda no dia a dia',
    itens: [
      {
        problema: '“Meu pedido já saiu?”',
        titulo: 'Consulta de pedido',
        texto: 'O assistente busca a situação do pedido no ERP e responde na hora, inclusive fora do expediente.',
      },
      {
        problema: '“Me manda o boleto de novo?”',
        titulo: 'Segunda via',
        texto: 'O cliente se identifica e recebe o documento pelo próprio WhatsApp, sem passar por um atendente.',
      },
      {
        problema: '“Tem em estoque? Quanto fica?”',
        titulo: 'Preço e disponibilidade',
        texto: 'Preço e estoque saem do sistema. O vendedor entra com a conversa já adiantada.',
      },
      {
        problema: 'O vendedor fecha no WhatsApp e digita tudo outra vez no ERP.',
        titulo: 'Pedido lançado uma vez',
        texto: 'O que foi combinado na conversa vira registro no sistema, para a equipe só conferir e aprovar.',
      },
    ],
    tituloComeco: 'O que eu verifico antes de passar o valor',
    comeco: [
      'Se o seu ERP tem API, exportação de arquivo ou outra forma de trocar dados',
      'Quais perguntas mais chegam no WhatsApp da empresa',
      'O que pode ser respondido sozinho e o que precisa passar por uma pessoa',
    ],
    faq: [
      {
        question: 'Funciona com qualquer ERP?',
        answer: 'Depende de como o ERP permite trocar dados. Com API é mais direto. Sem API, muitas vezes dá para usar exportação de arquivo ou planilha. Quando não dá, eu aviso antes de você contratar.',
      },
      {
        question: 'A IA pode responder errado?',
        answer: 'Pode, como qualquer IA. Por isso preço, estoque e boleto vêm do seu sistema, e o que o assistente não sabe ele passa para uma pessoa.',
      },
      {
        question: 'Minha equipe continua atendendo?',
        answer: 'Sim. O assistente cuida do que é repetido, e a equipe assume a conversa quando o assunto pede.',
      },
      {
        question: 'Quanto tempo leva?',
        answer: 'Projetos completos, como atendimento com IA integrado ao sistema, levam até 2 meses, com os primeiros resultados nas primeiras semanas. O prazo exato sai depois da primeira conversa.',
      },
    ],
    chamada: 'Me diga qual ERP sua empresa usa',
  },
  {
    slug: 'automacao-para-clinicas',
    nome: 'Automação para clínicas',
    tituloSeo: 'Automação para clínicas e consultórios | Diogo Zura',
    descricaoSeo:
      'Agendamento pelo WhatsApp, lembrete de consulta e lista do dia pronta para a recepção, usando a agenda que a clínica já tem.',
    h1: 'A recepção da clínica livre do que é repetido',
    lead: 'Agendamento, confirmação e lembrete passam a acontecer pelo WhatsApp, ligados à agenda que a clínica já usa.',
    setor: 'clinica',
    tituloLista: 'Onde a recepção perde mais tempo',
    itens: [
      {
        problema: 'O paciente manda mensagem à noite e só tem resposta no dia seguinte.',
        titulo: 'Agendamento pelo WhatsApp',
        texto: 'O assistente mostra os horários livres e marca direto na agenda, a qualquer hora.',
      },
      {
        problema: 'Alguém liga para confirmar consulta por consulta.',
        titulo: 'Lembrete e confirmação',
        texto: 'O paciente recebe o lembrete antes do horário e confirma ou remarca na própria conversa.',
      },
      {
        problema: 'As mesmas perguntas chegam o dia inteiro.',
        titulo: 'Dúvidas administrativas',
        texto: 'Endereço, convênio, preparo e documentos são respondidos com o texto que a clínica aprovou.',
      },
      {
        problema: 'Quem procura a especialidade na região não acha a clínica.',
        titulo: 'Site e perfil no Google',
        texto: 'Página clara sobre quem atende, o que trata e como marcar. Fiz assim o site da psicóloga Mariana Karas, em Cotia.',
      },
    ],
    tituloComeco: 'Como trato o que é da saúde',
    comeco: [
      'O assistente cuida só da parte administrativa. Assunto clínico vai para a equipe',
      'A clínica define o que pode ser respondido e aprova os textos',
      'O assistente pede apenas os dados necessários para marcar a consulta',
    ],
    faq: [
      {
        question: 'Preciso trocar a agenda ou o sistema da clínica?',
        answer: 'A ideia é não trocar. Primeiro eu verifico como a sua agenda ou sistema permite a ligação. Se houver alguma limitação, você sabe antes de contratar.',
      },
      {
        question: 'O assistente dá orientação médica?',
        answer: 'Não. Ele trata de horários, endereço, convênio e documentos. Qualquer assunto clínico é passado para a equipe.',
      },
      {
        question: 'Serve para consultório com um profissional só?',
        answer: 'Sim. Nesse caso costuma fazer ainda mais diferença, porque muitas vezes é o próprio profissional que responde as mensagens.',
      },
      {
        question: 'Quanto custa?',
        answer: 'Depende do que vai ser automatizado. Depois da primeira conversa você recebe um plano com o que dá para fazer, o prazo e o valor.',
      },
    ],
    chamada: 'Me conte como a clínica marca consulta hoje',
  },
];
