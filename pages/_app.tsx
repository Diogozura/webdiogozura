import { useEffect, useState } from 'react'
import type { AppProps } from 'next/app'
import Head from 'next/head'
import Script from 'next/script'
import { DefaultSeo } from 'next-seo';
import { ThemeProvider } from '@/src/theme/ThemeContext';
import { Layout } from '@/src/components/Layout/Layout';
import { SITE_JSON_LD } from '@/src/lib/structuredData';
import { CONSENT_EVENT, getStoredConsent } from '@/src/lib/consent';
import '@/styles/globals.css';

export default function App({ Component, pageProps }: AppProps) {
  const [cookiesAccepted, setCookiesAccepted] = useState(false);

  useEffect(() => {
    setCookiesAccepted(getStoredConsent() === 'accepted');
    function onConsentChange(e: Event) {
      setCookiesAccepted((e as CustomEvent<'accepted' | 'rejected'>).detail === 'accepted');
    }
    window.addEventListener(CONSENT_EVENT, onConsentChange);
    return () => window.removeEventListener(CONSENT_EVENT, onConsentChange);
  }, []);

  return (
    <>
      <DefaultSeo
        titleTemplate="%s"
        defaultTitle="Diogo Zura — Tecnologia, IA e Automação para Empresas"
        description="IA, automação e sistemas para sua empresa ganhar tempo e economizar. Atendimento com IA no WhatsApp, automação de processos, integrações e sites."
        openGraph={{
          type: 'website',
          url: 'https://www.diogozura.com',
          title: 'Diogo Zura — Tecnologia, IA e Automação para Empresas',
          description: 'IA, automação e sistemas para sua empresa ganhar tempo e economizar. Atendimento com IA no WhatsApp, automação de processos, integrações e sites.',
          locale: 'pt_BR',
          images: [
            {
              url: 'https://www.diogozura.com/hero-link-preview-diogo-zura-v2.png',
              alt: 'Diogo Zura — Tecnologia, IA e automação para empresas',
            },
          ],
        }}
      />

      <Head>
        <link rel="icon" href="/favicon.ico?v=2" sizes="any" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png?v=2" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2" />
        <meta name="theme-color" content="#0b0a14" />
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="author" content="Diogo Zura" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_JSON_LD) }}
        />
      </Head>

      {cookiesAccepted && (
        <>
          <Script async src="https://www.googletagmanager.com/gtag/js?id=G-XF60DE225Q" />
          <Script id="gtag-init" strategy="afterInteractive">
            {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XF60DE225Q', {
      page_path: window.location.pathname,
    });
  `}
          </Script>
        </>
      )}

      <ThemeProvider>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </ThemeProvider>
    </>
  )
}
