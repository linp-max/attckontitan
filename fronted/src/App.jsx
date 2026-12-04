import { useEffect, useState } from 'react'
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

const gallery = [
  ['banner.jpg', 'Crónicas de Paradis', 'El mundo más allá de las murallas'],
  ['personajes.jpg', 'Personajes', 'Historias marcadas por la libertad'],
  ['legion.jpg', 'Legión de Reconocimiento', 'Más allá de las puertas'],
  ['titan.jpg', 'Los nueve titanes', 'Un poder que cambió la historia'],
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

function Inicio({ adminTab, onAdminTabChange, activePanel, onViewChange }) {
  const [playingVideos, setPlayingVideos] = useState({
    'Crónicas de Paradis': false,
    Personajes: false,
    'Los nueve titanes': false,
  })
  const [galleryVideoError, setGalleryVideoError] = useState('')
  const [contactForm, setContactForm] = useState({
    nombre: '',
    correo: '',
    mensaje: '',
  })
  const [contactStatus, setContactStatus] = useState('')

  function navigateToView(event, view) {
    event.preventDefault()
    onViewChange(view)
  }

  function toggleGalleryVideo(title, card) {
    const video = card.querySelector('video')
    if (!video) return

    if (video.paused) {
      video.play()
        .then(() => {
          setGalleryVideoError('')
          setPlayingVideos((current) => ({ ...current, [title]: true }))
        })
        .catch((error) => {
          if (error.name !== 'NotAllowedError') {
            console.error(`No se pudo reproducir el video "${title}".`, error)
          }
          setGalleryVideoError(title)
          setPlayingVideos((current) => ({ ...current, [title]: false }))
        })
    } else {
      video.pause()
      setPlayingVideos((current) => ({ ...current, [title]: false }))
    }
  }

  function updateContactField(event) {
    const { name, value } = event.target
    setContactForm((current) => ({ ...current, [name]: value }))
  }

  function sendContactMessage(event) {
    event.preventDefault()
    const subject = `Mensaje de contacto - ${contactForm.nombre}`
    const body = [
      `Nombre: ${contactForm.nombre}`,
      `Correo: ${contactForm.correo}`,
      '',
      'Mensaje:',
      contactForm.mensaje,
    ].join('\n')
    const mailto = `mailto:yaquelimquintana@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    window.location.href = mailto
    setContactStatus('Se abrió tu aplicación de correo. Revisa y pulsa «Enviar» para completar el envío.')
  }

  return (
    <main className="page-shell">
      <div className={`page-content${activePanel ? ` page-content-focus-${activePanel}` : ''}`}>
        <div className="hero-music-layout">
          <section id="inicio" className="hero hero-cinematic">
            <nav className="hero-rail" aria-label="Navegación rápida">
              <a className="hero-rail-logo" href="#inicio" aria-label="Attack on Titan, ir al inicio">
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
                  onClick={item.href === '#administracion' ? (event) => navigateToView(event, 'administracion') : item.href === '#formulario-contacto' ? (event) => navigateToView(event, 'formulario') : undefined}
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
            </div>
          </section>
          <MusicPlayer />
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
                ['01', 'Manga oficial', 'La serie principal y sus 34 volúmenes.', 'M'],
                ['02', 'Ediciones coleccionista', 'Detalles para quienes guardan cada tomo.', 'E'],
                ['03', 'Guías y novelas', 'Historias y material complementario.', 'G'],
              ].map(([number, title, description, glyph]) => (
                <article className="catalog-row glass-card" key={title}>
                  {title === 'Manga oficial' ? (
                    <img className="catalog-glyph catalog-glyph-image" src={publicAsset('imagenes/manga.jpg')} alt="Ilustración de las alas de la libertad" />
                  ) : title === 'Ediciones coleccionista' ? (
                    <img className="catalog-glyph catalog-glyph-image" src={publicAsset('imagenes/ediciones.png')} alt="Ediciones coleccionistas de Attack on Titan" />
                  ) : title === 'Guías y novelas' ? (
                    <img className="catalog-glyph catalog-glyph-image" src={publicAsset('imagenes/novelass.png')} alt="Novelas y guías de Attack on Titan" />
                  ) : (
                    <span className="catalog-glyph">{glyph}</span>
                  )}
                  <div className="catalog-row-copy"><span className="eyebrow">ARCHIVO / {number}</span><h3>{title}</h3><p>{description}</p></div>
                  <span className="mini-arrow" aria-hidden="true">↗</span>
                </article>
              ))}
            </div>
          </div>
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

        <OriginMap />

        {activePanel === 'galeria' && <section id="galeria" className="gallery-section">
          <div className="catalog-heading">
            <SectionHeading eyebrow="06 · Galería" title="Fragmentos del archivo" detail="Un vistazo visual al mundo de Attack on Titan." />
            <span className="topic-tag">Colección visual · 04 piezas</span>
          </div>
          <div className="gallery-grid">
            {gallery.map(([image, title, description], index) => (
              <article className={`gallery-card glass-card gallery-card-${index + 1}`} key={image}>
                {title === 'Crónicas de Paradis' ? (
                  <video
                    src={publicAsset('video/murallas.mp4')}
                    poster={publicAsset('imagenes/wall-maria-wall-rose.jpg')}
                    muted
                    loop
                    playsInline
                    controls
                    preload="none"
                    onPlay={() => {
                      setGalleryVideoError('')
                      setPlayingVideos((current) => ({ ...current, [title]: true }))
                    }}
                    onPause={() => setPlayingVideos((current) => ({ ...current, [title]: false }))}
                    onError={() => {
                      setGalleryVideoError(title)
                      setPlayingVideos((current) => ({ ...current, [title]: false }))
                    }}
                    aria-label={title}
                  />
                ) : title === 'Personajes' ? (
                  <video
                    src={publicAsset('video/personajes.mp4')}
                    poster={publicAsset('imagenes/personajes.jpg')}
                    muted
                    loop
                    playsInline
                    controls
                    preload="none"
                    onPlay={() => {
                      setGalleryVideoError('')
                      setPlayingVideos((current) => ({ ...current, [title]: true }))
                    }}
                    onPause={() => setPlayingVideos((current) => ({ ...current, [title]: false }))}
                    onError={() => {
                      setGalleryVideoError(title)
                      setPlayingVideos((current) => ({ ...current, [title]: false }))
                    }}
                    aria-label={title}
                  />
                ) : title === 'Los nueve titanes' ? (
                  <video
                    src={publicAsset('video/titanes.mp4')}
                    poster={publicAsset('imagenes/titan.jpg')}
                    muted
                    loop
                    playsInline
                    controls
                    preload="none"
                    onPlay={() => {
                      setGalleryVideoError('')
                      setPlayingVideos((current) => ({ ...current, [title]: true }))
                    }}
                    onPause={() => setPlayingVideos((current) => ({ ...current, [title]: false }))}
                    onError={() => {
                      setGalleryVideoError(title)
                      setPlayingVideos((current) => ({ ...current, [title]: false }))
                    }}
                    aria-label={title}
                  />
                ) : (
                  <img src={publicAsset(`imagenes/${image}`)} alt={title} />
                )}
                <div className="image-shade" />
                <span className="gallery-number">0{index + 1} / 04</span>
                {['Crónicas de Paradis', 'Personajes', 'Los nueve titanes'].includes(title) && (
                  <button
                    type="button"
                    className="gallery-video-button"
                    onClick={(event) => toggleGalleryVideo(title, event.currentTarget.closest('.gallery-card'))}
                    aria-label={`${playingVideos[title] ? 'Pausar' : 'Reproducir'} video de ${title}`}
                  >
                    <span aria-hidden="true">{playingVideos[title] ? 'Ⅱ' : '▶'}</span>
                    {playingVideos[title] ? 'Pausar' : 'Reproducir'}
                  </button>
                )}
                {galleryVideoError === title && (
                  <p className="gallery-video-error" role="status">No se pudo cargar el video. Intenta reproducirlo de nuevo.</p>
                )}
                <div className="gallery-caption"><h3>{title}</h3><p>{description}</p></div>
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
                review: 'J’ai beaucoup aimé L’attaque des Titans car il y a de l’humour, de l’amour, des états d’âme, des questions philosophiques, des peurs qui renforcent le courage et beaucoup d’action.',
                source: 'https://cnlj.bnf.fr/sites/default/files/revues_document_joint/dossier_attaque_titans_328.pdf',
              },
              {
                name: 'Mathéis, 11 años',
                category: 'Manga',
                review: 'J’ai aimé L’attaque des Titans car les dessins sont passionnants et que l’histoire est entraînante.',
                source: 'https://cnlj.bnf.fr/sites/default/files/revues_document_joint/dossier_attaque_titans_328.pdf',
              },
              {
                name: 'Shawna Finnigan',
                category: 'Manga y anime',
                review: 'It’s weird to read the Attack on Titan manga after watching the anime. Attack on Titan feels like it uses the exact dialogue from the manga in the anime.',
                source: 'https://www.goodreads.com/book/show/21520697.Ataque-dos-Tit-s-Vol-03',
              },
              {
                name: 'Tina Haigler',
                category: 'Manga',
                review: 'Another excellent volume! The whole thing was on the edge of your seat thrilling!',
                source: 'https://www.goodreads.com/book/show/71745565-attack-on-titan-ataque-a-los-titanes-volumen-3',
              },
              {
                name: 'Fan anónimo',
                category: 'Manga y anime',
                review: 'I’m a manga reader who enjoyed the ending. I don’t know why others didn’t.',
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

        {activePanel === 'formulario' && <section className="contact-grid">
          <section id="formulario-contacto" className="glass-card contact-card">
            <SectionHeading eyebrow="09 · Contacto" title="Escríbenos." detail="¿Tienes una sugerencia para el archivo? Nos encantará leerla." />
            <form className="contact-form" onSubmit={sendContactMessage}>
              <label>Nombre<input name="nombre" aria-label="Nombre" placeholder="Tu nombre" value={contactForm.nombre} onChange={updateContactField} required /></label>
              <label>Correo electrónico<input name="correo" aria-label="Correo" type="email" placeholder="nombre@correo.com" value={contactForm.correo} onChange={updateContactField} required /></label>
              <label className="full-field">Mensaje<textarea name="mensaje" aria-label="Mensaje" placeholder="Cuéntanos qué tienes en mente…" rows="4" value={contactForm.mensaje} onChange={updateContactField} required /></label>
              <button type="submit" className="pill-button pill-button-dark">Enviar mensaje <span aria-hidden="true">↗</span></button>
              {contactStatus && <p className="contact-status" role="status">{contactStatus}</p>}
            </form>
          </section>
          <div className="contact-side">
            <section id="redes-sociales" className="glass-card social-card">
              <span className="eyebrow">10 · Redes sociales</span><h2>Sigamos en contacto.</h2>
              <div className="social-links">{['Instagram', 'YouTube', 'Facebook'].map((network) => <a className="social-pill" href="#redes-sociales" key={network}>{network}<span aria-hidden="true">↗</span></a>)}</div>
            </section>
            <section id="aviso-privacidad" className="glass-card privacy-card">
              <span className="eyebrow">11 · Aviso de privacidad</span><h2>Tu información, protegida.</h2>
              <p>Los datos enviados en este formulario se utilizan únicamente para atender tu mensaje y no se comparten con terceros.</p>
            </section>
          </div>
        </section>}
      </div>
    </main>
  )
}

export default function App() {
  const [adminTab, setAdminTab] = useState('editoriales')
  const [activePanel, setActivePanel] = useState(null)
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    const splashTimer = window.setTimeout(() => setShowSplash(false), 3000)
    return () => window.clearTimeout(splashTimer)
  }, [])

  function handleNavigation(view) {
    if (view === 'editoriales' || view === 'publicaciones') {
      setAdminTab(view)
    }

    const panelId = view === 'galeria'
      ? 'galeria'
      : view === 'formulario'
        ? 'formulario-contacto'
        : view === 'administracion' || view === 'editoriales' || view === 'publicaciones'
          ? 'administracion'
          : null

    const targetId = panelId || (typeof view === 'string' && view.startsWith('#') ? view.slice(1) : null)
    if (!targetId) return

    setActivePanel(panelId ? (panelId === 'formulario-contacto' ? 'formulario' : panelId) : null)
    window.location.hash = targetId
    window.setTimeout(() => document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' }), 0)
  }

  return (
    <div className="app" style={{ '--page-banner-image': `url("${publicAsset('imagenes/banner.jpg')}")` }}>
      {showSplash && (
        <div className="logo-splash" role="presentation" aria-hidden="true">
          <img className="logo-splash-background" src={`${publicAsset('imagenes/splash-attack-on-titan.jpg')}?v=3`} alt="" />
          <img className="logo-splash-logo" src={`${publicAsset('imagenes/logo-attack-on-titan.png')}?v=2`} alt="" />
        </div>
      )}
      <video
        className="page-background-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={publicAsset('imagenes/banner.jpg')}
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src={publicAsset('video/Video ATTCK.mp4')} type="video/mp4" />
      </video>
      <Header onViewChange={handleNavigation} />
      <Inicio adminTab={adminTab} onAdminTabChange={setAdminTab} activePanel={activePanel} onViewChange={handleNavigation} />
      {!activePanel && <Footer />}
    </div>
  )
}
