const technologies = ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MySQL']
const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer border-t border-[#c8bfa0]/20 bg-[#112724] text-[#e8e3d2]">
      <div className="mx-auto max-w-[1500px] px-6 py-10 lg:px-8">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d6bb78]">
              ATTACK ON TITAN · CATÁLOGO EDITORIAL
            </p>
            <p className="mt-2 text-sm text-[#d6d1bd]">
              © {currentYear} Proyecto de catálogo editorial.
            </p>
          </div>

          <div className="md:text-right">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#d6bb78]">
              Arquitectura Full Stack
            </p>
            <div className="mt-3 flex flex-wrap gap-2 md:justify-end">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-[#e8e3d2]"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="site-footer-signature mt-8 border-t border-white/10 pt-5">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#e2cb91]">
            Un archivo para lectores y coleccionistas.
          </p>
          <p className="text-xs text-[#d6d1bd]">Creado por Yaquelin Quintana</p>
        </div>
      </div>
    </footer>
  )
}