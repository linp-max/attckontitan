import { publicAsset } from '../utils/publicAsset'

export default function Mision() {
  return (
    <article id="mision-vision" className="glass-card mission-card">
      <div className="mission-image">
        <img src={publicAsset('imagenes/mision.png')} alt="El universo de los titanes" />
      </div>
      <div className="mission-copy">
        <span className="eyebrow">02 · Misión y visión</span>
        <div className="mission-vision-grid">
          <section className="mission-statement" aria-labelledby="mission-title">
            <h2 id="mission-title">Misión</h2>
            <p>
              Preservar y difundir el legado de <strong>Attack on Titan</strong> mediante un
              catálogo organizado de sus publicaciones, ofreciendo información clara sobre
              tomos, ediciones, editoriales y precios para lectores y coleccionistas.
            </p>
          </section>
          <section className="mission-statement" aria-labelledby="vision-title">
            <h2 id="vision-title">Visión</h2>
            <p>
              Ser el sitio de referencia para los seguidores de <strong>Attack on Titan</strong>,
              reuniendo en un solo lugar la historia editorial de la obra y facilitando el acceso
              a información completa y actualizada de cada edición.
            </p>
          </section>
        </div>
      </div>
    </article>
  )
}
