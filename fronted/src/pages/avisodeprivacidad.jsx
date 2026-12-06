export default function AvisoDePrivacidad() {
  return (
    <main className="min-h-[70vh] bg-[#FAF7F2]">
      <div className="mx-auto max-w-4xl px-5 py-16 md:px-8">
        <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#987a3c]">
          Información legal
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium text-[#1e2d3a]">
          Aviso de privacidad
        </h1>
        <div className="mt-8 space-y-5 text-sm leading-7 text-[#686f74] md:text-base">
          <p>
            ATTCKONTITAN utiliza los datos proporcionados exclusivamente para administrar
            los registros de soldados, personajes y facciones dentro de la aplicación.
          </p>
          <p>
            La información registrada no se comparte con terceros y permanece protegida
            durante su uso dentro del sistema.
          </p>
          <p>
            Para solicitar actualización o eliminación de datos, comunica la solicitud
            al responsable de la aplicación.
          </p>
        </div>
      </div>
    </main>
  )
}
