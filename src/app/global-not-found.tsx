import type { Metadata } from 'next'
import Link from 'next/link'
import { FalconSeal } from '@/components/falcon'
import { interTight } from '@/lib/font'
import { SITE_URL } from '@/lib/site'
import './globals.css'

// 404 de qualquer endereço desconhecido, fora das duas raízes de idioma: por isso fala os dois.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Página não encontrada · Page not found | Caio Barbosa',
}

export default function GlobalNotFound() {
  return (
    <html lang="pt-BR" className={interTight.variable}>
      <body>
        <main className="flex min-h-[100svh] flex-col items-center justify-center px-5 text-center">
          <FalconSeal className="h-14 w-auto text-paper" />
          <p className="t-h4 mt-10 text-ash">404</p>
          <h1 className="t-h2 mt-3">Esta página não existe.</h1>
          <p className="t-lead mt-3 text-ash" lang="en">
            This page does not exist.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/" className="pill pill-light">
              Voltar ao início
            </Link>
            <Link href="/en" className="pill pill-dark" lang="en">
              Go to home
            </Link>
          </div>
        </main>
      </body>
    </html>
  )
}
