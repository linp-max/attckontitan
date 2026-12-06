import { useState } from 'react'
import { publicAsset } from '../utils/publicAsset'

const regiments = [
  { name: 'Legión de Reconocimiento', short: 'EXPLORACIÓN', detail: 'Cruza las murallas para recuperar territorio y descubrir lo que aguarda fuera.', number: '01', mark: '↗' },
  { name: 'Tropas de Guarnición', short: 'DEFENSA', detail: 'Protege a la población y mantiene las defensas de cada distrito.', number: '02', mark: '⌂' },
  { name: 'Policía Militar', short: 'ORDEN INTERIOR', detail: 'Mantiene el orden y resguarda el gobierno dentro de la muralla Sina.', number: '03', mark: 'PM' },
  { name: 'Guerreros de Marley', short: 'FUERZA DE MARLEY', detail: 'Unidad de guerreros eldianos al servicio de las fuerzas de Marley.', number: '04', mark: '✦' },
]

const walls = [
  { name: 'María', position: '01 · ANILLO EXTERIOR', detail: 'La primera línea de defensa, hogar de distritos fronterizos y vastos territorios.' },
  { name: 'Rose', position: '02 · ANILLO INTERMEDIO', detail: 'El círculo central que protege ciudades, rutas estratégicas y a sus habitantes.' },
  { name: 'Sina', position: '03 · ANILLO INTERIOR', detail: 'El corazón político de la isla, donde se encuentra la capital y el gobierno.' },
]

const titans = ['Fundador', 'Ataque', 'Colosal', 'Acorazado', 'Hembra', 'Bestia', 'Mandíbula', 'Carguero', 'Martillo de Guerra']

function HeroVisual() {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] bg-[#2c3944] shadow-[0_24px_70px_rgba(27, 37, 45, 0.18)] md:min-h-[490px]">
      {!imageFailed ? (
        <img
          src={publicAsset('imagenes/wall-maria-wall-rose.jpg')}
          alt="Murallas Maria, Rose y Sina"
          onError={() => setImageFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div aria-label="Ilustración decorativa de las murallas" role="img" className="absolute inset-0 bg-[linear-gradient(155deg,#6b7882_0%,#313f4a_48%,#17222b_100%)]" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#131d25]/80 via-[#131d25]/10 to-transparent" />
      <div className="absolute left-5 top-5 rounded-full border border-white/35 bg-[#131d25]/25 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur md:left-7 md:top-7">
        Crónicas de Paradis · 845
      </div>
      <div className="absolute bottom-6 left-6 right-6 text-white md:bottom-8 md:left-8">
        <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#e2cb91]">Legión de Reconocimiento</p>
        <p className="mt-2 max-w-sm font-serif text-3xl leading-tight md:text-4xl">Más allá<br />de las murallas.</p>
        <p className="mt-3 max-w-sm text-sm leading-6 text-white/85">Manga, guías y ediciones para seguir explorando.</p>
      </div>
    </div>
  )
}

export default function Inicio({ onViewChange }) {
  return (
    <main className="overflow-hidden bg-[#FAF7F2]">
      <div className="mx-auto max-w-[1500px] px-5 pb-20 pt-7 md:px-8 md:pt-12">
        <section id="inicio" className="scroll-mt-24 grid items-center gap-8 md:grid-cols-[0.9fr_1.1fr] md:gap-10 lg:gap-16">
          <div className="py-5 md:py-12">
            <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-[#987a3c] md:text-xs">
              <span className="h-px w-8 bg-[#987a3c]" />
              Archivo de la Isla Paradis
            </p>
            <h1 className="mt-6 max-w-2xl font-serif text-5xl font-medium leading-[0.98] tracking-[-0.045em] text-[#1e2d3a] sm:text-6xl lg:text-7xl">
              La humanidad
              <span className="mt-2 block italic text-[#987a3c]">volverá a luchar.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-[#686f74] md:text-lg md:leading-8">
              Un archivo vivo de quienes defienden las murallas, las historias que los unen y el mundo que esperan recuperar.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={() => onViewChange('articulos')} className="rounded-full bg-[#1e2d3a] px-6 py-3.5 text-[10px] font-bold uppercase tracking-[0.15em] text-white transition hover:bg-[#2c4050]">
                Abrir archivo de soldados <span aria-hidden="true">↗</span>
              </button>
              <a href="#regimientos" className="rounded-full border border-[#1e2d3a]/20 px-6 py-3.5 text-[10px] font-bold uppercase tracking-[0.15em] text-[#1e2d3a] no-underline transition hover:border-[#1e2d3a] hover:bg-[#1e2d3a]/5">
                Conocer los regimientos <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <HeroVisual />
        </section>

        <section id="regimientos" className="scroll-mt-24 pt-20 md:pt-28">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#987a3c]">Cuatro fuerzas · Un destino</p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#1e2d3a] md:text-4xl">Los pilares de la defensa</h2>
            </div>
            <button type="button" onClick={() => onViewChange('fabricantes')} className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#1e2d3a] underline underline-offset-4">
              Gestionar facciones ↗
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {regiments.map((regiment) => (
              <article key={regiment.name} className="rounded-[1.75rem] border border-[#1e2d3a]/[0.07] bg-white p-6 shadow-[0_12px_35px_rgba(27, 37, 45, 0.045)] md:p-7">
                <div className="flex items-start justify-between">
                  <div className="grid h-16 w-16 place-items-center rounded-full border border-[#1e2d3a]/15 bg-[#FAF7F2] font-serif text-2xl text-[#987a3c]">{regiment.mark}</div>
                  <span className="text-[10px] font-bold tracking-[0.16em] text-[#1e2d3a]/35">{regiment.number}</span>
                </div>
                <p className="mt-7 text-[9px] font-bold uppercase tracking-[0.2em] text-[#987a3c]">{regiment.short}</p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#1e2d3a]">{regiment.name}</h3>
                <p className="mt-3 text-sm leading-6 text-[#777c80]">{regiment.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="personajes" className="scroll-mt-24 pt-20 md:pt-28">
          <div className="mb-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#987a3c]">Vidas tras el uniforme</p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#1e2d3a] md:text-4xl">Personajes del archivo</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ['Eren Yeager', 'Titán de Ataque', 'Impulsado por la promesa de libertad, cambia el curso de la historia.'],
              ['Mikasa Ackerman', 'Escuadrón de operaciones', 'Soldado excepcional y leal a sus compañeros.'],
              ['Levi Ackerman', 'Capitán', 'Disciplina y habilidad estratégica al servicio del Cuerpo de Exploración.'],
            ].map(([name, role, detail]) => (
              <article key={name} className="rounded-[1.75rem] border border-[#1e2d3a]/10 bg-white p-7">
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#987a3c]">{role}</p>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#1e2d3a]">{name}</h3>
                <p className="mt-3 text-sm leading-6 text-[#777c80]">{detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="historia" className="scroll-mt-24 pt-20 md:pt-28">
          <div className="mb-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#987a3c]">Historia · Dentro de las murallas</p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#1e2d3a] md:text-4xl">Tres círculos de esperanza</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {walls.map((wall, index) => (
              <article key={wall.name} className={`min-h-[270px] rounded-[1.75rem] p-7 ${index === 1 ? 'bg-[#e9dfc5]' : 'bg-white'}`}>
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#987a3c]">{wall.position}</p>
                <h3 className="mt-8 font-serif text-3xl font-semibold text-[#1e2d3a]">Muralla {wall.name}</h3>
                <p className="mt-3 text-sm leading-6 text-[#686f74]">{wall.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="titanes" className="scroll-mt-24 pt-20 md:pt-28">
          <div className="rounded-[1.75rem] bg-[#e9dfc5] p-6 md:p-9">
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#987a3c]">Registro de amenazas</p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#1e2d3a] md:text-4xl">El poder de los Nueve</h2>
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-9">
              {titans.map((titan, index) => (
                <div key={titan} className="rounded-2xl bg-[#FAF7F2] px-3 py-4 text-center shadow-sm">
                  <p className="text-[10px] font-bold text-[#987a3c]">{String(index + 1).padStart(2, '0')}</p>
                  <p className="mt-2 text-xs font-semibold text-[#1e2d3a]">{titan}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="expediciones" className="scroll-mt-24 pt-16">
          <article className="rounded-[1.75rem] bg-white p-7 shadow-[0_15px_45px_rgba(27, 37, 45, 0.06)] md:p-9">
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#987a3c]">Más allá del horizonte</p>
            <h2 className="mt-3 max-w-2xl font-serif text-3xl font-medium text-[#1e2d3a] md:text-4xl">La próxima expedición comienza aquí.</h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-[#777c80]">Registra a los soldados, organiza las facciones y conserva la historia de quienes se atreven a cruzar las murallas.</p>
            <button type="button" onClick={() => onViewChange('articulos')} className="mt-6 rounded-full bg-[#1e2d3a] px-5 py-3 text-[9px] font-bold uppercase tracking-[0.16em] text-white">
              Ver soldados y personajes
            </button>
          </article>
        </section>
      </div>
    </main>
  )
}
