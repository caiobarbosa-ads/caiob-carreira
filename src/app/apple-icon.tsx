import { ImageResponse } from 'next/og'
import { SEAL_PATHS, SEAL_VIEWBOX } from '@/components/falcon'

// Ícone da tela inicial do iPhone: o iOS arredonda os cantos sozinho
export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#050506' }}>
        <svg viewBox={SEAL_VIEWBOX} width={124} height={116} fill="#ffffff">
          {SEAL_PATHS.map((d) => (
            <path key={d.slice(0, 24)} d={d} />
          ))}
        </svg>
      </div>
    ),
    size,
  )
}
