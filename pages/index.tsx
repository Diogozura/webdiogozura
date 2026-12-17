import Image from 'next/image';
import Link from 'next/link';
import { NextSeo } from 'next-seo';
import { ContactCta } from '@/src/components/ContactCta/ContactCta';
import { Faq } from '@/src/components/Faq/Faq';
import { ListaProblemas, Problema } from '@/src/components/ListaProblemas/ListaProblemas';
import { PainelLigacao } from '@/src/components/PainelLigacao/PainelLigacao';
import { PortfolioCard } from '@/src/components/PortfolioCard/PortfolioCard';
import { homeFaq } from '@/src/data/homeFaq';
import { portfolioItems } from '@/src/data/portfolio';
import { solucoes } from '@/src/data/solucoes';
import { MONIT360_URL, SITE_URL, WHATSAPP_URL } from '@/src/lib/constants';
import styles from '@/styles/Home.module.css';

const TITLE = 'TI, automação e IA para empresas | Diogo Zura';
const DESCRIPTION =
  'Resolvo a TI da sua empresa com os sistemas que ela já usa: integração de WhatsApp, ERP e planilhas, automação e atendimento com IA. Cotia, SP, e todo o Brasil.';

const PROBLEMAS: Problema[] = [
  {
    problema: 'O cliente chama no WhatsApp e fica esperando alguém responder.',
    titulo: 'Atendimento com IA',
    texto:
      'Um assistente responde dúvidas, agenda horários, envia orçamentos e boletos a qualquer hora. Quando o assunto pede gente, ele passa para a sua equipe.',
    href: '/servicos#ia',
  },
  {
    problema: 'Alguém passa o dia copiando dado de um lugar para outro.',
    titulo: 'Automação de processos',
    texto: 'Planilhas, relatórios, avisos e cobranças passam a rodar sozinhos, com menos erro de digitação.',
    href: '/servicos#automacao',
  },
  {
    problema: 'Cada setor tem a sua planilha e os números nunca batem.',
    titulo: 'Sistemas e integrações',
    texto:
      'ERP, CRM e planilhas trocam informação entre si, e você vê os números do negócio em um painel só. Se faltar uma peça, eu desenvolvo.',
    href: '/servicos#sistemas',
  },
  {
    problema: 'Quem procura no Google encontra o concorrente.',
    titulo: 'Sites e presença no Google',
    texto:
      'Site rápido, perfil da empresa no Google e conteúdo preparado para aparecer na busca e nas respostas das IAs.',
    href: '/servicos#sites',
  },
];

const ETAPAS = [
  { titulo: 'Conversa', texto: 'Você conta onde a equipe perde tempo e quais sistemas usa hoje.' },
  { titulo: 'Plano', texto: 'Você recebe por escrito o que dá para fazer, o prazo e o valor, antes de contratar.' },
  {
    titulo: 'Implantação',
    texto: 'Começo pelo que mais toma tempo, coloco no ar e acompanho o resultado com a sua equipe.',
  },
];

const projetos = portfolioItems.filter((item) => item.category === 'complexo');
const sites = portfolioItems.filter((item) => item.category === 'site');

export default function Home() {
  return (
    <>
      <NextSeo
        title={TITLE}
        description={DESCRIPTION}
        canonical={SITE_URL}
        openGraph={{ url: SITE_URL, title: TITLE, description: DESCRIPTION }}
      />

      <section className={`container ${styles.topo}`}>
        <div className={styles.abertura}>
          <h1 className="tituloPagina">Resolvo a TI da sua empresa com os sistemas que ela já usa</h1>
          <div className={styles.apoio}>
            <p className="lead">
              Ligo WhatsApp, planilha, ERP e <span className={styles.junto}>e-mail</span>, automatizo o trabalho
              repetitivo e coloco IA onde ela ajuda de verdade.
            </p>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn btnPrimary">
              Chamar no WhatsApp
            </a>
          </div>
        </div>
        <PainelLigacao />
      </section>

      <section id="solucoes" className="container section">
        <h2 className={`tituloSecao ${styles.titulo}`}>Os problemas que mais aparecem, e o que faço com cada um</h2>
        <ListaProblemas itens={PROBLEMAS} />
        <p className={styles.detalhes}>
          <span>Veja em detalhe:</span>
          {solucoes.map((s) => (
            <Link key={s.slug} href={`/solucoes/${s.slug}`} className="link">
              {s.nome}
            </Link>
          ))}
        </p>
      </section>

      <section id="como" className={styles.nevoa}>
        <div className={`container ${styles.como}`}>
          <h2 className={`tituloSecao ${styles.titulo}`}>Sua empresa não para enquanto a mudança acontece</h2>
          <p className="lead">O que já funciona fica no lugar. A parte nova entra por cima, uma etapa de cada vez.</p>
          <ol className={styles.etapas}>
            {ETAPAS.map((etapa, i) => (
              <li key={etapa.titulo}>
                <span aria-hidden="true">{i + 1}</span>
                <h3>{etapa.titulo}</h3>
                <p>{etapa.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="clientes" className="container section">
        <h2 className={`tituloSecao ${styles.titulo}`}>Trabalho no ar</h2>
        <div className={styles.projetos}>
          {projetos.map((item) => (
            <PortfolioCard key={item.id} item={item} />
          ))}
        </div>
        <div className={styles.sites}>
          {sites.map((item) => (
            <PortfolioCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section id="sobre" className={`container section ${styles.sobre}`}>
        <Image
          src="/diogo-zura.jpg"
          alt="Diogo Zura"
          width={960}
          height={1200}
          sizes="(max-width: 760px) 100vw, 420px"
          className={styles.foto}
        />
        <div className={styles.bio}>
          <h2 className="tituloSecao">Você fala direto com quem faz o trabalho</h2>
          <p>
            Sou Diogo Zura, desenvolvedor desde os 17 anos e formado em Análise e Desenvolvimento de Sistemas. Comecei
            na equipe de tecnologia da escola, passei pelo setor de RH e por projetos independentes.
          </p>
          <p>
            Hoje atendo empresas de saúde, comércio, serviços e indústria. Para provedores de internet, criei o{' '}
            <a href={MONIT360_URL} className="link">
              Monit360
            </a>
            , que trabalha junto com IXC Provedor e OPA Suite.
          </p>
          <Link href="/sobre" className="link">
            Conheça minha trajetória
          </Link>
        </div>
      </section>

      <Faq items={homeFaq} />
      <ContactCta />
    </>
  );
}
