import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { content, type Lang } from '@/lib/content'
import { SEAL_PATHS, SEAL_VIEWBOX } from './falcon'

// Inter Tight da marca em ttf: o ImageResponse não lê woff2, que é o que o next/font entrega.
const fontDir = join(process.cwd(), 'src/assets/fonts')
const fonts = Promise.all([
  readFile(join(fontDir, 'InterTight-400.ttf')),
  readFile(join(fontDir, 'InterTight-600.ttf')),
])

// Prévia do link no LinkedIn, no WhatsApp e nas redes, uma por idioma.
export async function ogImage(lang: Lang) {
  const [regular, semibold] = await fonts
  const c = content[lang]
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 96px',
          background: 'radial-gradient(circle at 78% 50%, #3a3d41 0%, #111214 45%, #000 75%)',
          color: '#fff',
          fontFamily: 'Inter Tight',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 34, color: '#8e8e93' }}>caiob.com.br</div>
          <div style={{ fontSize: 108, fontWeight: 600, lineHeight: 1, letterSpacing: -4.5, marginTop: 24 }}>Caio Barbosa</div>
          <div style={{ fontSize: 50, fontWeight: 600, letterSpacing: -1.5, color: '#d2d2d7', marginTop: 20 }}>
            DevOps & Cloud Engineer
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 34, color: '#8e8e93', marginTop: 28, lineHeight: 1.3 }}>
            <div>{c.ogLines[0]}</div>
            <div>{c.ogLines[1]}</div>
          </div>
        </div>
        <svg viewBox={SEAL_VIEWBOX} width={260} height={244} fill="#ffffff">
          {SEAL_PATHS.map((d) => (
            <path key={d.slice(0, 24)} d={d} />
          ))}
        </svg>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Inter Tight', data: regular, weight: 400, style: 'normal' },
        { name: 'Inter Tight', data: semibold, weight: 600, style: 'normal' },
      ],
    },
  )
}
