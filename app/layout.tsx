import type { Metadata } from 'next'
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
        {children}
        <Analytics />
      </body>
    </html>
  )
}
