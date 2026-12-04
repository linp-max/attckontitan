import { publicAsset } from '../utils/publicAsset'

export default function Nosotros() {
  return (
    <article id="sobre-nosotros" className="glass-card intro-card about-card">
      <header className="section-heading">
        <span className="eyebrow">01 · Sobre nosotros</span>
        <h2>Un archivo para cada explorador</h2>
      </header>
      <p className="card-copy">
        Creada por Hajime Isayama, Attack on Titan se publicó entre 2009 y 2021.
        Este catálogo reúne el recorrido editorial de la serie y sus publicaciones
        para lectores y coleccionistas.
      </p>
      <div className="tag-row">
        <span className="topic-tag">Manga oficial</span>
        <span className="topic-tag">Kodansha</span>
        <span className="topic-tag">Desde 2009</span>
      </div>
      <div className="mini-feature">
        <img src={publicAsset('imagenes/nosotros.jpg')} alt="" />
        <div>
          <span className="eyebrow">Universo AOT</span>
          <strong>Personajes, historias y ediciones</strong>
        </div>
        <span className="mini-arrow" aria-hidden="true">↗</span>
      </div>
    </article>
  )
}
