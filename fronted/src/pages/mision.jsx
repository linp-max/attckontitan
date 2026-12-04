import { publicAsset } from '../utils/publicAsset'

export default function Mision() {
  return (
    <article id="mision-vision" className="glass-card mission-card">
      <div className="mission-image">
        <img src={publicAsset('imagenes/mision.png')} alt="El universo de los titanes" />
      </div>
      <div className="mission-copy">
        <span className="eyebrow">02 · Misión y visión</span>
        <h2>Descubre cada capítulo de su historia.</h2>
        <p>Un espacio claro para consultar publicaciones, editoriales y el valor de cada edición.</p>
        <span className="round-mark" aria-hidden="true">✳</span>
      </div>
    </article>
  )
}
