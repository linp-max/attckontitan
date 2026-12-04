import { useEffect, useRef, useState } from 'react'
import { publicAsset } from '../utils/publicAsset'

const navigation = [
  { label: 'Inicio', href: '#inicio', number: '01' },
  { label: 'Sobre Nosotros', href: '#sobre-nosotros', number: '02' },
  { label: 'Misión y visión', href: '#mision-vision', number: '03' },
  { label: 'Servicios/Productos', href: '#servicios-productos', number: '04' },
  { label: 'Clientes', href: '#clientes', number: '05' },
  { label: 'Galería', href: '#galeria', number: '06', view: 'galeria' },
  { label: 'Testimonios', href: '#testimonios', number: '07' },
  { label: 'Formulario de Contacto', href: '#formulario-contacto', number: '09', view: 'formulario' },
  { label: 'Redes Sociales', href: '#redes-sociales', number: '10' },
  { label: 'Aviso de Privacidad', href: '#aviso-privacidad', number: '11' },
]

export default function Header({ onViewChange = () => {} }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    function handlePointerDown(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) setMenuOpen(false)
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  function closeMenu() {
    setMenuOpen(false)
  }

  function openAdministration(tab) {
    onViewChange(tab)
    closeMenu()
  }

  function openNavigationItem(event, item) {
    event.preventDefault()
    onViewChange(item.view || item.href)
    closeMenu()
  }

  return (
    <header className="site-header">
      <div className="header-bar glass-card">
        <a
          href="#inicio"
          className="brand"
          aria-label="Attack on Titan, ir al inicio"
          onClick={(event) => openNavigationItem(event, { href: '#inicio' })}
        >
          <span className="brand-emblem"><img src={`${publicAsset('imagenes/logo-attack-on-titan.png')}?v=2`} alt="" /></span>
          <span className="brand-copy"><strong>ATTACK ON TITAN</strong><small>CATÁLOGO EDITORIAL</small></span>
        </a>
        <div className="menu-wrap" ref={menuRef}>
          <button
            type="button"
            className="menu-trigger"
            aria-haspopup="true"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((current) => !current)}
          >
            Menú <span aria-hidden="true">≡</span>
          </button>
          {menuOpen && (
            <nav className="floating-menu glass-card" aria-label="Menú principal">
              <div className="floating-menu-heading"><span className="eyebrow">NAVEGACIÓN</span><button type="button" onClick={closeMenu} aria-label="Cerrar menú">×</button></div>
              <div className="menu-links">
                {navigation.slice(0, 7).map((item) => (
                  <a href={item.href} key={item.href} onClick={(event) => openNavigationItem(event, item)}><span>{item.number}</span>{item.label}<b aria-hidden="true">↗</b></a>
                ))}
                <div className="menu-admin">
                  <span className="menu-admin-title"><span>08</span> Administración BD</span>
                  <button type="button" onClick={() => openAdministration('editoriales')}>Editoriales <b aria-hidden="true">↗</b></button>
                  <button type="button" onClick={() => openAdministration('publicaciones')}>Publicaciones <b aria-hidden="true">↗</b></button>
                </div>
                {navigation.slice(7).map((item) => (
                  <a href={item.href} key={item.href} onClick={(event) => openNavigationItem(event, item)}><span>{item.number}</span>{item.label}<b aria-hidden="true">↗</b></a>
                ))}
              </div>
              <div className="menu-footer"><span className="status-dot" /> Archivo editorial · 2026</div>
            </nav>
          )}
        </div>
      </div>
    </header>
  )
}
