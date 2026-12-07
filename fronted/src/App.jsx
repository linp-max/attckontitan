import { useEffect, useRef, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import MusicPlayer from './components/MusicPlayer'
import Articulos from './pages/Articulos'
import Fabricantes from './pages/Fabricantes'
import Nosotros from './pages/Nosotros'
import Mision from './pages/mision'
import Personajes from './pages/Personajes'
import OriginMap from './components/OriginMap'
import { publicAsset } from './utils/publicAsset'

const CONTACT_FORM_ENDPOINT = 'https://formspree.io/f/xoevdvzb'
const CONTACT_IMAGE_INDEX_KEY = 'contact-confirmation-image-index'
const contactConfirmationImages = [
  { filename: 'descargar (40).jpg', alt: 'Imagen de agradecimiento 1' },
  { filename: 'descargar (39).jpg', alt: 'Imagen de agradecimiento 2' },
  { filename: 'descargar (38).jpg', alt: 'Imagen de agradecimiento 3' },
  { filename: 'eren mewger.jpg', alt: 'Imagen de agradecimiento 4' },
  { filename: 'descargar (37).jpg', alt: 'Imagen de agradecimiento 5' },
  { filename: 'descargar (36).jpg', alt: 'Imagen de agradecimiento 6' },
  { filename: 'descargar (35).jpg', alt: 'Imagen de agradecimiento 7' },
  { filename: 'Cats randoms.jpg', alt: 'Imagen de agradecimiento 8' },
  { filename: '😼.jpg', alt: 'Imagen de agradecimiento 9' },
  { filename: 'contacto-10.jpg', alt: 'Imagen de agradecimiento 10' },
  { filename: 'Johnny Depp (1).jpg', alt: 'Imagen de agradecimiento 11' },
  { filename: 'descargar (34).jpg', alt: 'Imagen de agradecimiento 12' },
  { filename: 'descargar (33).jpg', alt: 'Imagen de agradecimiento 13' },
  { filename: 'IG ornellqx.jpg', alt: 'Imagen de agradecimiento 14' },
]

const galleryVideos = [
  { src: 'video/murallas.mp4', poster: 'imagenes/banner.jpg' },
  { src: 'video/personajes.mp4', poster: 'imagenes/personajes.jpg' },
  { src: 'video/titanes.mp4', poster: 'imagenes/titan.jpg' },
  { src: 'video/ssstik.io_1796573869307.mp4' },
  { src: 'video/ssstik.io_1796574297013.mp4' },
  { src: 'video/ssstik.io_1796574340205.mp4' },
  { src: 'video/ssstik.io_1796574402867.mp4' },
  { src: 'video/ssstik.io_1796574428543.mp4' },
  { src: 'video/ssstik.io_1796574692795.mp4' },
]

const backgroundVideos = [
  {
    src: 'video/ssstik.io_1796574297013.mp4',
    theme: {
      glass: 'rgba(235, 245, 255, 0.78)',
      border: 'rgba(206, 231, 255, 0.58)',
      shadow: '0 0 0 1px rgba(110, 169, 226, 0.18), 0 0 22px rgba(77, 146, 216, 0.24), 0 12px 32px rgba(18, 34, 58, 0.18)',
      header: 'rgba(240, 248, 255, 0.84)',
      footer: 'rgba(231, 243, 255, 0.8)',
      tableHead: 'rgba(201, 225, 250, 0.86)',
      text: '#071a35',
    },
  },
  {
    src: 'video/ssstik.io_1796574340205.mp4',
    theme: {
      glass: 'rgba(255, 247, 252, 0.82)',
      border: 'rgba(246, 214, 233, 0.66)',
      shadow: '0 0 0 1px rgba(186, 128, 164, 0.14), 0 0 22px rgba(179, 116, 153, 0.2), 0 12px 32px rgba(46, 34, 50, 0.14)',
      header: 'rgba(255, 250, 253, 0.9)',
      footer: 'rgba(255, 242, 249, 0.84)',
      tableHead: 'rgba(249, 220, 237, 0.88)',
      text: '#160c18',
    },
  },
  {
    src: 'video/ssstik.io_1796574428543.mp4',
    theme: {
      glass: 'rgba(255, 247, 235, 0.8)',
      border: 'rgba(255, 220, 174, 0.58)',
      shadow: '0 0 0 1px rgba(216, 151, 74, 0.16), 0 0 22px rgba(196, 128, 48, 0.2), 0 12px 32px rgba(45, 29, 17, 0.18)',
      header: 'rgba(255, 248, 237, 0.84)',
      footer: 'rgba(255, 239, 217, 0.8)',
      tableHead: 'rgba(245, 220, 187, 0.86)',
      text: '#251609',
    },
  },
  {
    src: 'video/ssstik.io_1796574692795.mp4',
    theme: {
      glass: 'rgba(247, 252, 255, 0.86)',
      border: 'rgba(255, 255, 255, 0.82)',
      shadow: '0 0 0 1px rgba(111, 178, 220, 0.16), 0 0 22px rgba(92, 170, 221, 0.24), 0 12px 32px rgba(35, 70, 99, 0.14)',
      header: 'rgba(255, 255, 255, 0.92)',
      footer: 'rgba(244, 251, 255, 0.88)',
      tableHead: 'rgba(214, 239, 252, 0.92)',
      text: '#09243a',
    },
  },
]

const videos = [
  {
    title: 'Murallas de Paradis',
    category: 'ESCENAS · LAS MURALLAS',
    src: publicAsset('video/murallas.mp4'),
    poster: publicAsset('imagenes/wall-maria-wall-rose.jpg'),
  },
  {
    title: 'Personajes de la Legión',
    category: 'ESCENAS · PERSONAJES',
    src: publicAsset('video/personajes.mp4'),
    poster: publicAsset('imagenes/personajes.jpg'),
  },
]

const heroNavigation = [
  {
    label: 'Inicio',
    href: '#inicio',
    icon: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
  },
  {
    label: 'Personajes',
    href: '#personajes',
    icon: <><circle cx="12" cy="8" r="3.5" /><path d="M5 21a7 7 0 0 1 14 0" /></>,
  },
  {
    label: 'Catálogo',
    href: '#servicios-productos',
    icon: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z" /><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8M8 10h6" /></>,
  },
  {
    label: 'Administración BD',
    href: '#administracion',
    icon: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7" /></>,
  },
  {
    label: 'Contacto',
    href: '#formulario-contacto',
    icon: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  },
]

const socialLinks = [
  {
    name: 'Crunchyroll',
    href: 'https://www.crunchyroll.com/',
    icon: <><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5a4.5 4.5 0 1 0 0 7" /><path d="M18 5.5v4m-2-2h4" /></>,
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/results?search_query=Attack+on+Titan',
    icon: <><rect x="3" y="5" width="18" height="14" rx="4" /><path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none" /></>,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/',
    icon: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".7" fill="currentColor" stroke="none" /></>,
  },
  {
    name: 'X / Twitter',
    href: 'https://x.com/',
    icon: <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.8 5.8 22H2.6l7.3-8.4L2.2 2h6.4l4.5 6.7zm-1.1 18h1.7L7.7 3.9H5.9z" fill="currentColor" stroke="none" />,
  },
]

function SectionHeading({ eyebrow, title, detail }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {detail && <p>{detail}</p>}
    </div>
  )
}

function VideoPanel() {
  const [videoError, setVideoError] = useState('')

  return (
    <aside className="video-panel glass-card" aria-labelledby="video-panel-title">
      <div className="video-panel-heading">
        <span className="eyebrow">ARCHIVO AUDIOVISUAL · AOT</span>
        <h2 id="video-panel-title">Escenas <span>· Attack on Titan</span></h2>
      </div>
      <div className="video-list">
        {videos.map((video) => (
          <article className="video-card" key={video.src}>
            <div className="video-frame">
              <video
                src={video.src}
                poster={video.poster}
                title={video.title}
                controls
                playsInline
                preload="none"
                onPlay={() => setVideoError('')}
                onError={() => setVideoError(video.title)}
              />
            </div>
            <div className="video-caption">
              <span className="eyebrow">{video.category}</span>
              <strong>{video.title}</strong>
              {videoError === video.title && (
                <p className="video-load-error" role="status">No se pudo cargar este video. Comprueba tu conexión e inténtalo de nuevo.</p>
              )}
            </div>
          </article>
        ))}
      </div>
      <a className="text-link video-more" href="https://www.youtube.com/results?search_query=Attack+on+Titan+anime+manga+trailer" target="_blank" rel="noreferrer">
        Explorar videos <span aria-hidden="true">↗</span>
      </a>
    </aside>
  )
}

function Inicio({
  adminTab,
  onAdminTabChange,
  activePanel,
  onViewChange,
  backgroundIndex,
  backgroundMuted,
  backgroundError,
  onChangeBackground,
  onToggleBackgroundSound,
}) {
  const [galleryVideoErrors, setGalleryVideoErrors] = useState({})
  const [contactForm, setContactForm] = useState({
    nombre: '',
    correo: '',
    mensaje: '',
  })
  const [contactConfirmationIndex, setContactConfirmationIndex] = useState(null)
  const [contactSubmitting, setContactSubmitting] = useState(false)
  const [contactError, setContactError] = useState('')
  useEffect(() => {
    if (contactConfirmationIndex !== null) {
      const nextIndex = (contactConfirmationIndex + 1) % contactConfirmationImages.length
      window.localStorage.setItem(CONTACT_IMAGE_INDEX_KEY, String(nextIndex))
    }
  }, [contactConfirmationIndex])

  function navigateToView(event, view) {
    event.preventDefault()
    onViewChange(view)
  }

  function updateContactField(event) {
    const { name, value } = event.target
    const field = name === 'email' ? 'correo' : name
    setContactForm((current) => ({ ...current, [field]: value }))
  }

  async function submitContactForm(event) {
    event.preventDefault()
    setContactError('')
    setContactSubmitting(true)

    try {
      const response = await fetch(CONTACT_FORM_ENDPOINT, {
        method: 'POST',
        body: new FormData(event.currentTarget),
        headers: { Accept: 'application/json' },
      })

      if (!response.ok) {
        setContactError('No pudimos enviar tu mensaje. Inténtalo de nuevo.')
        return
      }

      const storedIndex = Number(window.localStorage.getItem(CONTACT_IMAGE_INDEX_KEY))
      const imageIndex = Number.isInteger(storedIndex) && storedIndex >= 0
        ? storedIndex % contactConfirmationImages.length
        : 0

      setContactForm({ nombre: '', correo: '', mensaje: '' })
      setContactConfirmationIndex(imageIndex)
    } catch {
      setContactError('No se pudo conectar con el servicio. Revisa tu conexión e inténtalo de nuevo.')
    } finally {
      setContactSubmitting(false)
    }
  }

  function dismissContactConfirmation() {
    setContactConfirmationIndex(null)
    const nextUrl = new URL(window.location.href)
    nextUrl.searchParams.delete('contact')
    window.history.replaceState(null, '', `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`)
  }

  return (
    <main className="page-shell">
      <div className={`page-content${activePanel ? ` page-content-focus-${activePanel}` : ''}`}>
        <div className="hero-music-layout">
          <section id="inicio" className="hero hero-cinematic">
            <nav className="hero-rail" aria-label="Navegación rápida">
              <a className="hero-rail-logo" href="#inicio" aria-label="Attack on Titan, ir al inicio" onClick={(event) => navigateToView(event, '#inicio')}>
                <img src={`${publicAsset('imagenes/logo-attack-on-titan.png')}?v=2`} alt="" />
              </a>
              <span className="hero-rail-divider" />
              {heroNavigation.map((item) => (
                <a
                  className="hero-rail-link"
                  href={item.href}
                  aria-label={item.label}
                  title={item.label}
                  key={item.label}
                  onClick={(event) => navigateToView(event, item.href)}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {item.icon}
                  </svg>
                </a>
              ))}
            </nav>
            <a className="hero-admin-button" href="#administracion" onClick={(event) => navigateToView(event, 'administracion')}><span aria-hidden="true">→</span> Administración BD</a>
            <div className="hero-content">
              <h1 className="hero-wordmark">ATTACK <span>ON</span><br />TITAN</h1>
              <p className="hero-subtitle">CATÁLOGO EDITORIAL <span>·</span> 進撃の巨人</p>
              <nav className="hero-socials" aria-label="Plataformas oficiales">
                {socialLinks.map((social) => (
                  <a className="hero-social-link" href={social.href} target="_blank" rel="noopener noreferrer" key={social.name}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {social.icon}
                    </svg>
                    <span>{social.name}</span>
                  </a>
                ))}
              </nav>
              <div className="hero-background-controls" aria-label="Controles del fondo">
                <button type="button" className="hero-background-button" onClick={onChangeBackground}>
                  Cambiar fondo
                </button>
                <button
                  type="button"
                  className="hero-background-button"
                  onClick={onToggleBackgroundSound}
                  aria-pressed={!backgroundMuted}
                >
                  {backgroundMuted ? 'Activar sonido' : 'Sin sonido'}
                </button>
                <span className="hero-background-count" aria-live="polite">
                  Fondo {backgroundIndex + 1} de {backgroundVideos.length}
                </span>
              </div>
              {backgroundError && <p className="hero-background-error" role="status">{backgroundError}</p>}
              <MusicPlayer />
            </div>
          </section>
        </div>

        <section className="intro-grid">
          <Nosotros />
          <Mision />
        </section>

        <section id="servicios-productos" className="catalog-section">
          <div className="catalog-heading">
            <div className="catalog-heading-copy">
              <SectionHeading eyebrow="03 · Servicios / productos" title="El catálogo" detail="Publicaciones que expanden el mundo dentro y fuera de las murallas." />
            </div>
            <a className="text-link catalog-section-link" href="#administracion" onClick={(event) => navigateToView(event, 'administracion')}>Ver administración <span aria-hidden="true">↗</span></a>
          </div>
          <div className="catalog-grid">
            <article className="catalog-feature glass-card">
              <img src={publicAsset('imagenes/wall-maria-wall-rose.jpg')} alt="Murallas Maria, Rose y Sina" />
              <div className="image-shade" />
              <div className="catalog-feature-copy">
                <span className="topic-tag topic-tag-light">Legión de Reconocimiento</span>
                <h3>Más allá<br />de las murallas.</h3>
                <p>Manga, guías y ediciones para seguir explorando.</p>
              </div>
            </article>
            <div className="catalog-list">
              {[
                ['01', 'Ataque a los Titanes Vol. 1', 'Panini Manga México · Base $150.00 · IVA $24.00 · Total $174.00 · 2026-01-15.', 'M'],
                ['10', 'Edición Coleccionista Vol. 1', 'Kodansha Comics · Base $650.00 · IVA $104.00 · Total $754.00 · 2026-04-01.', 'E'],
                ['07', 'Guía Oficial de Personajes', 'Kodansha Comics · Base $450.00 · IVA $72.00 · Total $522.00 · 2026-03-01.', 'G'],
              ].map(([number, title, description, glyph]) => (
                <a
                  className="catalog-row glass-card"
                  href="#administracion"
                  key={title}
                  aria-label={`${title}: ver publicaciones del catálogo`}
                  onClick={(event) => {
                    event.preventDefault()
                    onViewChange('publicaciones')
                  }}
                >
                  {number === '01' ? (
                    <img className="catalog-glyph catalog-glyph-image" src={publicAsset('imagenes/manga.jpg')} alt="Ilustración de las alas de la libertad" />
                  ) : number === '10' ? (
                    <img className="catalog-glyph catalog-glyph-image" src={publicAsset('imagenes/ediciones.png')} alt="Ediciones coleccionistas de Attack on Titan" />
                  ) : number === '07' ? (
                    <img className="catalog-glyph catalog-glyph-image" src={publicAsset('imagenes/novelass.png')} alt="Novelas y guías de Attack on Titan" />
                  ) : (
                    <span className="catalog-glyph">{glyph}</span>
                  )}
                  <div className="catalog-row-copy"><span className="eyebrow">ARCHIVO / {number}</span><h3>{title}</h3><p>{description}</p></div>
                  <span className="mini-arrow" aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
          <OriginMap compact />
        </section>

        <section id="clientes" className="community-grid">
          <article className="glass-card community-card">
            <SectionHeading eyebrow="04 · Comunidad" title="Para quienes siguen buscando la verdad." />
            <p className="card-copy">Lectores y coleccionistas consultan aquí ediciones, editoriales y detalles del catálogo desde un mismo lugar.</p>
            <div className="community-stat"><strong>01</strong><span>Archivo abierto a cada nuevo explorador</span></div>
          </article>
          <article className="glass-card quote-card">
            <span className="eyebrow">NOTA DEL ARCHIVO · 2026</span>
            <p>“Lo que nos espera al otro lado de las murallas quizá sea la libertad.”</p>
            <span className="quote-credit">— Una historia sobre elegir el propio camino</span>
          </article>
        </section>

        <section className="character-video-grid">
          <Personajes />
          <VideoPanel />
        </section>

        {activePanel === 'galeria' && <section id="galeria" className="gallery-section">
          <div className="catalog-heading">
            <SectionHeading eyebrow="06 · Colección visual" title="Galería" />
          </div>
          <div className="gallery-grid">
            {galleryVideos.map(({ src, poster }, index) => (
              <article className="gallery-card" key={src}>
                <video
                  src={publicAsset(src)}
                  poster={poster ? publicAsset(poster) : undefined}
                  controls
                  playsInline
                  preload="metadata"
                  onCanPlay={() => setGalleryVideoErrors((current) => {
                    if (!current[src]) return current
                    const next = { ...current }
                    delete next[src]
                    return next
                  })}
                  onError={() => setGalleryVideoErrors((current) => ({ ...current, [src]: true }))}
                  aria-label={`Video de Attack on Titan ${index + 1}`}
                />
                {galleryVideoErrors[src] && (
                  <p className="gallery-video-error" role="status">No se pudo cargar este video.</p>
                )}
              </article>
            ))}
          </div>
        </section>}

        <section id="testimonios" className="testimonials-section glass-card">
          <div className="testimonials-heading">
            <SectionHeading eyebrow="07 · Testimonios" title="Voces del archivo" detail="Testimonios reales de lectores y fans de Attack on Titan." />
            <a className="pill-button pill-button-dark" href="#formulario-contacto" onClick={(event) => navigateToView(event, 'formulario')}>Comparte tu opinión <span aria-hidden="true">↗</span></a>
          </div>
          <div className="testimonial-grid">
            {[
              {
                name: 'Thomas, 11 años',
                category: 'Manga',
                review: 'Me gustó mucho Ataque a los Titanes porque tiene humor, amor, emociones, preguntas filosóficas, miedos que fortalecen el valor y mucha acción.',
                source: 'https://cnlj.bnf.fr/sites/default/files/revues_document_joint/dossier_attaque_titans_328.pdf',
              },
              {
                name: 'Mathéis, 11 años',
                category: 'Manga',
                review: 'Me gustó Ataque a los Titanes porque sus dibujos son fascinantes y la historia atrapa.',
                source: 'https://cnlj.bnf.fr/sites/default/files/revues_document_joint/dossier_attaque_titans_328.pdf',
              },
              {
                name: 'Shawna Finnigan',
                category: 'Manga y anime',
                review: 'Es curioso leer el manga de Attack on Titan después de ver el anime: parece que el anime utiliza los mismos diálogos del manga.',
                source: 'https://www.goodreads.com/book/show/21520697.Ataque-dos-Tit-s-Vol-03',
              },
              {
                name: 'Tina Haigler',
                category: 'Manga',
                review: '¡Otro tomo excelente! Toda la historia te mantiene al borde del asiento.',
                source: 'https://www.goodreads.com/book/show/71745565-attack-on-titan-ataque-a-los-titanes-volumen-3',
              },
              {
                name: 'Fan anónimo',
                category: 'Manga y anime',
                review: 'Disfruté el final como lectora del manga; no entiendo por qué a otras personas no les gustó.',
                source: 'https://www.reddit.com/r/attackontitan/comments/17qm06j/damn_yall_manga_readers_really_were_onto_nothing/',
              },
            ].map((testimonial, index) => (
              <blockquote className="testimonial-card" key={testimonial.name}>
                <span className="testimonial-index">0{index + 1}</span>
                <span className="eyebrow">{testimonial.category}</span>
                <p>“{testimonial.review}”</p>
                <a className="topic-tag testimonial-source" href={testimonial.source} target="_blank" rel="noreferrer">
                  {testimonial.name} <span aria-hidden="true">↗</span>
                </a>
              </blockquote>
            ))}
          </div>
        </section>

        {activePanel === 'administracion' && <section id="administracion" className="admin-section">
          <div className="admin-heading">
            <SectionHeading eyebrow="08 · Administración BD" title="El archivo, al día." detail="Gestiona las editoriales y publicaciones conectadas a la base de datos." />
            <span className="connection-pill"><span className="status-dot" /> API conectada</span>
          </div>
          <div className="admin-tabs" role="tablist" aria-label="Administración del catálogo">
            <button type="button" role="tab" aria-selected={adminTab === 'editoriales'} className={adminTab === 'editoriales' ? 'admin-tab active' : 'admin-tab'} onClick={() => onAdminTabChange('editoriales')}>
              <span className="admin-tab-number">01</span><span><strong>Gestión de editoriales</strong><small>ideditorial · nombre · país · fundación</small></span><span className="admin-tab-arrow">↗</span>
            </button>
            <button type="button" role="tab" aria-selected={adminTab === 'publicaciones'} className={adminTab === 'publicaciones' ? 'admin-tab active' : 'admin-tab'} onClick={() => onAdminTabChange('publicaciones')}>
              <span className="admin-tab-number">02</span><span><strong>Gestión de publicaciones</strong><small>título · precio · IVA · editorial</small></span><span className="admin-tab-arrow">↗</span>
            </button>
          </div>
          <div className="admin-workspace glass-card" role="tabpanel">
            {adminTab === 'editoriales' ? <Fabricantes /> : <Articulos />}
          </div>
        </section>}

        {['formulario', 'redes-sociales', 'aviso-privacidad'].includes(activePanel) && (
          <section className="contact-grid">
            {activePanel === 'formulario' && (
              <section id="formulario-contacto" className="glass-card contact-card">
                <SectionHeading eyebrow="09 · Contacto" title="Escríbenos." detail="¿Tienes una sugerencia para el archivo? Nos encantará leerla." />
                {contactConfirmationIndex !== null ? (
                  <div className="contact-success" role="status">
                    <img
                      className="contact-success-frame"
                      src={publicAsset('imagenes/contacto-marco-azul.jpg')}
                      alt=""
                      aria-hidden="true"
                    />
                    <div className="contact-success-content">
                      <div className="contact-success-copy">
                        <h3>¡Gracias por tu mensaje!</h3>
                        <p>Se envió correctamente.</p>
                      </div>
                      <img
                        className="contact-success-image"
                        src={publicAsset(`imagenes/${encodeURIComponent(contactConfirmationImages[contactConfirmationIndex].filename)}`)}
                        alt={contactConfirmationImages[contactConfirmationIndex].alt}
                      />
                      <button type="button" className="pill-button pill-button-dark" onClick={dismissContactConfirmation}>
                        OK
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <form
                      className="contact-form"
                      action={CONTACT_FORM_ENDPOINT}
                      method="POST"
                      onSubmit={submitContactForm}
                    >
                      <input type="hidden" name="_subject" value="Nuevo mensaje desde el formulario de contacto" />
                      <input
                        type="text"
                        name="_gotcha"
                        aria-hidden="true"
                        tabIndex={-1}
                        autoComplete="off"
                        style={{ display: 'none' }}
                      />
                      <label>Nombre<input name="nombre" aria-label="Nombre" autoComplete="name" placeholder="Tu nombre" value={contactForm.nombre} onChange={updateContactField} required /></label>
                      <label>Correo electrónico<input name="email" aria-label="Correo" type="email" autoComplete="email" placeholder="nombre@correo.com" value={contactForm.correo} onChange={updateContactField} required /></label>
                      <label className="full-field">Mensaje<textarea name="mensaje" aria-label="Mensaje" placeholder="Cuéntanos qué tienes en mente…" rows="4" value={contactForm.mensaje} onChange={updateContactField} required /></label>
                      {contactError && <p className="contact-status contact-status-error" role="alert">{contactError}</p>}
                      <button type="submit" className="pill-button pill-button-dark" disabled={contactSubmitting}>
                        {contactSubmitting ? 'Enviando…' : 'Enviar mensaje'} <span aria-hidden="true">↗</span>
                      </button>
                    </form>
                  </>
                )}
              </section>
            )}
            {activePanel === 'redes-sociales' && (
              <section id="redes-sociales" className="glass-card social-card">
                <span className="eyebrow">10 · Redes sociales</span><h2>Sigamos en contacto.</h2>
                <div className="social-links">{['Instagram', 'YouTube', 'Facebook'].map((network) => <a className="social-pill" href="#redes-sociales" key={network}>{network}<span aria-hidden="true">↗</span></a>)}</div>
              </section>
            )}
            {activePanel === 'aviso-privacidad' && (
              <section id="aviso-privacidad" className="glass-card privacy-card">
                <span className="eyebrow">11 · Aviso de privacidad</span><h2>Tu información, protegida.</h2>
                <p>Los datos enviados en este formulario se utilizan únicamente para atender tu mensaje y no se comparten con terceros.</p>
              </section>
            )}
          </section>
        )}
      </div>
    </main>
  )
}

export default function App() {
  const [adminTab, setAdminTab] = useState('editoriales')
  const [activePanel, setActivePanel] = useState(() => {
    const returnedAfterContactSubmit = new URLSearchParams(window.location.search).get('contact') === 'sent'
    if (returnedAfterContactSubmit) return 'formulario'

    const targetId = window.location.hash.slice(1)
    if (targetId === 'formulario-contacto') return 'formulario'
    if (targetId === 'administracion') return 'administracion'
    if (targetId === 'origen-geografico') return 'servicios-productos'

    return [
      'inicio',
      'sobre-nosotros',
      'mision-vision',
      'servicios-productos',
      'clientes',
      'personajes',
      'galeria',
      'testimonios',
      'redes-sociales',
      'aviso-privacidad',
    ].includes(targetId) ? targetId : 'inicio'
  })
  const [backgroundIndex, setBackgroundIndex] = useState(0)
  const [backgroundLoaded, setBackgroundLoaded] = useState(false)
  const [backgroundMuted, setBackgroundMuted] = useState(true)
  const [backgroundError, setBackgroundError] = useState('')
  const backgroundVideoRef = useRef(null)
  const selectedBackground = backgroundVideos[backgroundIndex]
  const nextBackground = backgroundVideos[(backgroundIndex + 1) % backgroundVideos.length]

  function changeBackground() {
    setBackgroundLoaded(false)
    setBackgroundIndex((current) => (current + 1) % backgroundVideos.length)
    setBackgroundError('')
  }

  function toggleBackgroundSound() {
    const video = backgroundVideoRef.current
    if (!video) return

    if (!backgroundMuted) {
      video.muted = true
      setBackgroundMuted(true)
      setBackgroundError('')
      return
    }

    video.muted = false
    void video.play().then(() => {
      setBackgroundMuted(false)
      setBackgroundError('')
    }).catch((error) => {
      video.muted = true
      setBackgroundMuted(true)
      console.error('No se pudo reproducir el fondo con sonido.', error)
      setBackgroundError('No se pudo activar el sonido. Vuelve a intentarlo.')
    })
  }

  function handleNavigation(view) {
    if (view === 'editoriales' || view === 'publicaciones') {
      setAdminTab(view)
    }

    const targetId = view === 'formulario'
      ? 'formulario-contacto'
      : view === 'origen-geografico'
        ? 'servicios-productos'
      : view === 'administracion' || view === 'editoriales' || view === 'publicaciones'
        ? 'administracion'
        : view === 'galeria'
          ? 'galeria'
          : typeof view === 'string' && view.startsWith('#')
            ? view.slice(1)
            : view
    if (!targetId) return

    setActivePanel(targetId === 'formulario-contacto' ? 'formulario' : targetId)
    window.location.hash = targetId
    window.setTimeout(() => document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' }), 0)
  }

  return (
    <div
      className="app"
      style={{
        '--page-banner-image': `url("${publicAsset('imagenes/banner.jpg')}")`,
        '--glass': selectedBackground.theme.glass,
        '--glass-border': selectedBackground.theme.border,
        '--glass-shadow': selectedBackground.theme.shadow,
        '--theme-header-surface': selectedBackground.theme.header,
        '--theme-footer-surface': selectedBackground.theme.footer,
        '--theme-table-head': selectedBackground.theme.tableHead,
        '--theme-text': selectedBackground.theme.text,
        '--ink': '#05070b',
        '--muted': '#05070b',
        '--theme-title': '#0645ad',
        '--forest': '#0645ad',
        '--forest-deep': '#062b63',
        '--forest-mid': '#1769e0',
        '--gold': '#d0005f',
        '--rose': '#d0005f',
        '--rose-light': '#ef1677',
      }}
    >
      <video
        key={selectedBackground.src}
        ref={backgroundVideoRef}
        className="page-background-video"
        autoPlay
        muted={backgroundMuted}
        loop
        playsInline
        preload="auto"
        poster={publicAsset('imagenes/banner.jpg')}
        aria-hidden="true"
        tabIndex={-1}
        onLoadedData={() => setBackgroundLoaded(true)}
        onError={() => setBackgroundError('No se pudo cargar este video de fondo. Prueba con otro fondo.')}
      >
        <source src={publicAsset(selectedBackground.src)} type="video/mp4" />
      </video>
      {backgroundLoaded && (
        <video
          className="page-background-video-preload"
          src={publicAsset(nextBackground.src)}
          preload="auto"
          muted
          playsInline
          aria-hidden="true"
          tabIndex={-1}
        />
      )}
      <Header onViewChange={handleNavigation} />
      <Inicio
        adminTab={adminTab}
        onAdminTabChange={setAdminTab}
        activePanel={activePanel}
        onViewChange={handleNavigation}
        backgroundIndex={backgroundIndex}
        backgroundMuted={backgroundMuted}
        backgroundError={backgroundError}
        onChangeBackground={changeBackground}
        onToggleBackgroundSound={toggleBackgroundSound}
      />
      <Footer />
    </div>
  )
}
