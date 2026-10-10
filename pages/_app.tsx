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
        defaultTitle="Diogo Zura — Sites, Sistemas e Automação para Empresas"
        description="Sites para empresas, posicionamento no Google e nas IAs (SEO e GEO), sistemas sob medida e automação de processos. Especialista em automação de atendimento com IA para provedores de internet."
        openGraph={{
          type: 'website',
          url: 'https://www.diogozura.com',
          title: 'Diogo Zura — Sites, Sistemas e Automação para Empresas',
          description: 'Sites para empresas, posicionamento no Google e nas IAs (SEO e GEO), sistemas sob medida e automação de processos. Especialista em automação de atendimento com IA para provedores de internet.',
          locale: 'pt_BR',
          images: [
            {
              url: 'https://www.diogozura.com/hero-link-preview-diogo-zura-v2.png',
              alt: 'Diogo Zura — Sites, sistemas e automação para empresas',
            },
          ],
        }}
      />

      <Head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" href="/logo-simbolo-diogo-zura.png" />
        <link rel="apple-touch-icon" href="/logo-simbolo-diogo-zura.png" />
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
