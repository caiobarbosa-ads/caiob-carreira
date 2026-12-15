import type { Viewport } from 'next'
import { content } from '@/lib/content'
import { interTight } from '@/lib/font'
import '../globals.css'

// Raiz própria de cada idioma, para o <html lang> sair certo já no HTML estático
export const viewport: Viewport = { themeColor: '#000000' }

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={content.pt.htmlLang} className={interTight.variable}>
      <body>{children}</body>
    </html>
  )
}
