import { publicAsset } from '../utils/publicAsset'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <p>ATTACK ON TITAN · CATÁLOGO EDITORIAL</p>
          <p>© 2026 Proyecto de catálogo editorial.</p>
        </div>
        <div className="site-footer-signature">
          <div className="site-footer-avatar" aria-hidden="true">
            <span>Y</span>
            <img
              src={publicAsset('imagenes/foto-yaquelin.png')}
              alt=""
              onError={(event) => event.currentTarget.remove()}
            />
          </div>
          <p>Creado por Yaquelin</p>
          <a
            href="https://www.instagram.com/shx__ruthh?evlk=b2dkb29rczB1enVi&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram de Yaquelin"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r=".75" fill="currentColor" stroke="none" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}
