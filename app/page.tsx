import Image from 'next/image';
import { Brand, Arrow, Catalogue, Catalogues } from './coffee';

export default function Home() {
  return <>
    <header id="inicio" className="masthead"><div className="wrap mast-inner"><Brand/><nav aria-label="Navegación principal"><a href="#inicio">Inicio</a><a href="#productos">Productos</a><a href="#nosotros">Nosotros</a></nav></div></header>
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <Image className="cover" src="/images/portada.jpg" alt="Preparación artesanal de café filtrado" fill sizes="100vw" preload />
        <div className="shade"/><div className="wrap hero-inner"><div className="intro">
          <p className="kicker"><span/>Todo para tu cafetería</p>
          <h1 id="hero-title" className="font-serif">El café es nuestra pasión.<br/><em>Tu negocio, nuestro<br className="desktop-break"/> compromiso.</em></h1>
          <p className="summary">Encuentra productos, maquinaria y soluciones profesionales para llevar tu cafetería al siguiente nivel.</p>
          <a className="cta" href="#productos">Explorar productos <Arrow/></a>
        </div></div>
        <a className="down" href="#productos" aria-label="Ir a productos"><Arrow down/></a>
      </section>
      <Catalogue/>
      <Catalogues/>
      <section id="nosotros" className="about"><div className="wrap about-inner"><div><p className="kicker"><span/>Nosotros</p><h2 className="font-serif">Tu casa en el mundo del café.</h2></div><p>Reunimos calidad, experiencia y el respaldo de un equipo que cree en ti y en lo que estás construyendo.</p></div></section>
    </main><footer className="wrap"><Brand/><p>Baja Coffee Services · México</p></footer>
  </>;
}
