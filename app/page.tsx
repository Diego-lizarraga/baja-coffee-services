export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F2EB] text-[#242820]">
      <header className="flex flex-wrap items-center justify-between gap-6 px-8 py-8 md:px-16 border-b border-black/10">
        <h1 className="text-2xl font-bold tracking-widest">
          BAJA COFFEE
          <span className="block text-xs tracking-[0.4em]">
            SERVICES
          </span>
        </h1>

        <nav className="flex flex-wrap gap-6 text-sm">
          <a href="#">Inicio</a>
          <a href="#productos">Productos</a>
          <a href="#nosotros">Nosotros</a>
        </nav>
      </header>

      <section className="px-8 md:px-16 py-28 max-w-6xl">
        <p className="uppercase tracking-[0.3em] text-sm mb-8">
          Todo para tu cafetería
        </p>

        <h2 className="text-5xl md:text-8xl font-serif leading-tight">
          El café es nuestra pasión.
          <br />
          Tu negocio, nuestro compromiso.
        </h2>

        <p className="mt-8 max-w-xl text-lg leading-relaxed">
          Encuentra productos, maquinaria y soluciones
          profesionales para llevar tu cafetería al
          siguiente nivel.
        </p>

        <a href="#productos"
          className="inline-block mt-10 bg-[#242820] text-white px-8 py-4">
          Explorar productos
        </a>
      </section>

      <section id="productos"
        className="bg-white px-8 md:px-16 py-20">
        <h2 className="text-4xl font-serif mb-12">
          Todo en un solo lugar.
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            "Café de especialidad",
            "Jarabes y salsas",
            "Matcha, tés y tisanas",
            "Maquinaria profesional",
            "Vasos y accesorios",
            "Polvos y bases"
          ].map((producto) => (
            <div key={producto}
              className="bg-[#F5F2EB] p-10 border border-black/5">
              <h3 className="text-xl font-medium">
                {producto}
              </h3>
            </div>
          ))}
        </div>
      </section>

      <section id="nosotros"
        className="bg-[#242820] text-white px-8 md:px-16 py-24">
        <h2 className="text-4xl font-serif mb-6">
          Tu casa en el mundo del café.
        </h2>
        <p className="max-w-2xl leading-relaxed">
          Reunimos calidad, experiencia y el respaldo
          de un equipo que cree en ti y en lo que
          estás construyendo.
        </p>
      </section>

      <footer className="px-8 py-8 text-center text-sm">
        Baja Coffee Services · México
      </footer>
    </main>
  );
}
