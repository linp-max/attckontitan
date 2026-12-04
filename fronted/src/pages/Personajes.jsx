import { useState } from 'react'

const characters = [
  {
    name: 'Eren Jaeger',
    role: 'Explorador · Eren',
    affiliation: 'Legión de Reconocimiento',
    story: 'Impulsado por su deseo de libertad, deja la seguridad de las murallas para enfrentar el mundo exterior.',
    tag: 'Voluntad indomable',
    position: '50% 50%',
    initials: 'EJ',
    image: '/imagenes/eren.jpg',
    aspectRatio: '736 / 1309',
  },
  {
    name: 'Mikasa Ackerman',
    role: 'Soldado · Mikasa',
    affiliation: 'Legión de Reconocimiento',
    story: 'Leal y decidida, su extraordinario talento en combate la convierte en una de las mejores soldados.',
    tag: 'Fuerza y lealtad',
    position: '12% 50%',
    initials: 'MA',
    image: '/imagenes/Mikasa.jpg',
    aspectRatio: '736 / 1526',
  },
  {
    name: 'Armin Arlert',
    role: 'Estratega · Armin',
    affiliation: 'Legión de Reconocimiento',
    story: 'Su curiosidad y capacidad para pensar de manera estratégica abren caminos cuando la fuerza no basta.',
    tag: 'Ingenio estratégico',
    position: '88% 50%',
    initials: 'AA',
    image: '/imagenes/armin.jpg',
    aspectRatio: '736 / 1308',
  },
  {
    name: 'Levi Ackerman',
    role: 'Capitán · Levi',
    affiliation: 'Escuadrón de Operaciones Especiales',
    story: 'Capitán de mirada serena y disciplina implacable, reconocido por su habilidad en el campo de batalla.',
    tag: 'Capitán de élite',
    position: '22% 52%',
    initials: 'LA',
    image: '/imagenes/levi.jpg',
    aspectRatio: '736 / 1308',
  },
  {
    name: 'Sasha Braus',
    role: 'Exploradora · Sasha',
    affiliation: 'Legión de Reconocimiento',
    story: 'Exploradora valiente y optimista, conocida por su agilidad, su puntería y su gran amor por la comida.',
    tag: 'La chica patata',
    position: '76% 48%',
    initials: 'SB',
    image: '/imagenes/sasha.jpg',
    aspectRatio: '736 / 1307',
  },
]

export default function Personajes() {
  const [selectedCharacter, setSelectedCharacter] = useState(characters[0])

  return (
    <div id="personajes" className="character-explorer glass-card character-section">
      <div className="character-heading">
        <div className="section-heading">
          <span className="eyebrow">05 · Personajes</span>
          <h2>Rostros de la Legión</h2>
          <p>Selecciona un personaje para conocer su historia.</p>
        </div>
        <span className="topic-tag character-count">05 exploradores</span>
      </div>
      <div className="character-layout">
        <div className="character-portrait" style={{ aspectRatio: selectedCharacter.aspectRatio }}>
          <img
            src={selectedCharacter.image}
            alt={`Retrato de ${selectedCharacter.name}`}
          />
        </div>
        <div className="character-story">
          <span className="eyebrow">PERFIL SELECCIONADO</span>
          <span className="eyebrow character-profile-role" aria-live="polite">{selectedCharacter.role}</span>
          <h3 className="character-profile-name" aria-live="polite">{selectedCharacter.name}</h3>
          <span className="character-profile-affiliation" aria-live="polite">{selectedCharacter.affiliation}</span>
          <span className="topic-tag character-profile-tag" aria-live="polite">{selectedCharacter.tag}</span>
          <p aria-live="polite">{selectedCharacter.story}</p>
          <span className="story-divider" />
          <span className="eyebrow">ELIGE UN PERSONAJE</span>
          <div className="character-selector" role="group" aria-label="Selecciona un personaje">
            {characters.map((character) => (
              <button
                type="button"
                key={character.name}
                className={selectedCharacter.name === character.name ? 'character-option selected' : 'character-option'}
                aria-pressed={selectedCharacter.name === character.name}
                aria-label={`Mostrar perfil de ${character.name}`}
                onClick={() => setSelectedCharacter(character)}
              >
                <span className="character-avatar">
                  <img
                    src={character.image}
                    alt=""
                    style={{ objectPosition: character.position }}
                  />
                  <span>{character.initials}</span>
                </span>
                <span className="character-option-name">{character.name.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
