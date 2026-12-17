import { useEffect, useState } from 'react'
import type { AppProps } from 'next/app'
import Head from 'next/head'
import localFont from 'next/font/local'
import Script from 'next/script'
import { DefaultSeo } from 'next-seo';
import { Layout } from '@/src/components/Layout/Layout';
import { SITE_JSON_LD } from '@/src/lib/structuredData';
import { CONSENT_EVENT, getStoredConsent } from '@/src/lib/consent';
import '@/styles/globals.css';

const sofia = localFont({
  src: '../src/fonts/sofia-sans-latin-wght-normal.woff2',
  weight: '100 900',
  variable: '--font-sofia',
  display: 'swap',
});
const sofiaCond = localFont({
  src: '../src/fonts/sofia-sans-semi-condensed-latin-wght-normal.woff2',
  weight: '100 900',
  variable: '--font-sofia-cond',
  display: 'swap',
});

const TITLE = 'TI, automação e IA para empresas | Diogo Zura';
const DESCRIPTION =
  'Resolvo a TI da sua empresa com os sistemas que ela já usa: integrações, automação, atendimento com IA e sites.';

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
        defaultTitle={TITLE}
        description={DESCRIPTION}
        openGraph={{
          type: 'website',
          url: 'https://www.diogozura.com',
          title: TITLE,
          description: DESCRIPTION,
          locale: 'pt_BR',
          images: [
            {
              url: 'https://www.diogozura.com/hero-link-preview-diogo-zura-v3.png',
              width: 1200,
              height: 630,
              alt: 'Resolvo a TI da sua empresa com os sistemas que ela já usa. Diogo Zura',
            },
          ],
        }}
      />

      <Head>
        <link rel="icon" href="/favicon.ico?v=2" sizes="any" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png?v=2" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2" />
        <meta name="theme-color" content="#ffffff" />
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

      <div className={`site ${sofia.variable} ${sofiaCond.variable}`}>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </div>
    </>
  )
}
