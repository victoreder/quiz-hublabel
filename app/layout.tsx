import type { Metadata } from 'next'
import Script from 'next/script'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Hub Label | Seu SaaS de WhatsApp — Pagamento Único, Sem Mensalidade',
    template: '%s | Hub Label',
  },
  description:
    'O único software completo de WhatsApp que você será dono com um pagamento único. Sem mensalidade, royalties ou limite de clientes. IA, CRM, disparos e multi-atendimento com sua marca.',
  keywords: [
    'SaaS WhatsApp',
    'WhatsApp Business',
    'sistema WhatsApp',
    'whitelabel WhatsApp',
    'automação WhatsApp',
    'CRM WhatsApp',
    'disparos WhatsApp',
  ],
  authors: [{ name: 'Hub Label' }],
  creator: 'Hub Label',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    title: 'Hub Label | Seu SaaS de WhatsApp — Pagamento Único',
    description:
      'O único software completo de WhatsApp que você será dono com um pagamento único. Sem mensalidade, royalties ou limite de clientes.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hub Label | Seu SaaS de WhatsApp — Pagamento Único',
    description:
      'O único software completo de WhatsApp que você será dono com um pagamento único.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: 'https://xnfmuxuvnkhwoymxgmbw.supabase.co/storage/v1/object/public/versoes/FAVICON.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
        >
          {`
            !(function(f, b, e, v, n?, t?, s?) {
              if (f.fbq) return;
              n = f.fbq = function() {
                (n.callMethod ? n.callMethod : n.queue.push).apply(n, arguments as any);
              };
              if (!f._fbq) f._fbq = n;
              (n as any).push = n;
              (n as any).loaded = !0;
              (n as any).version = '2.0';
              (n as any).queue = [];
              t = b.createElement(e);
              (t as HTMLScriptElement).async = !0;
              (t as HTMLScriptElement).src = 'https://connect.facebook.net/en_US/fbevents.js';
              s = b.getElementsByTagName(e)[0];
              s?.parentNode?.insertBefore(t, s);
            })(window, document, 'script');
            (window as any).fbq('init', '742970221622051');
            (window as any).fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          <img
            alt=""
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=742970221622051&ev=PageView&noscript=1"
          />
        </noscript>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
