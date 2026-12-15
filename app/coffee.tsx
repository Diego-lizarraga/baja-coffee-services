import Image from 'next/image';

export function Brand() {
  return <a className="brand" href="#inicio" aria-label="Baja Coffee Services, inicio"><Image src="/images/logo-baja.png" alt="" width={761} height={600} priority sizes="80px" /></a>;
}

export function Arrow({down=false}:{down?:boolean}) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" style={down?{transform:'rotate(90deg)'}:undefined}><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

const catalogues = [
  { title: 'Catálogo Cafeterías', note: 'Café, bebidas, equipo, accesorios y desechables', file: 'catalogo-cafeterias', size: '9 MB' },
  { title: 'Catálogo Restaurantes', note: 'Café, insumos, maquinaria y soluciones HORECA', file: 'catalogo-restaurantes', size: '8.5 MB' },
  { title: 'Catálogo Sin Azúcar', note: 'Bases, jarabes, endulzantes y bebidas sin azúcar', file: 'catalogo-sin-azucar', size: '7.6 MB' },
];
export function Catalogues() {
  return <section id="catalogos" className="downloads wrap" aria-labelledby="downloads-title">
    <p className="kicker"><span/>Catálogos</p>
    <h2 id="downloads-title" className="font-serif">Consulta nuestros catálogos.</h2>
    <ul>{catalogues.map(c => <li key={c.file}><a href={`/catalogos/${c.file}.pdf`} target="_blank" rel="noopener noreferrer">
      <span className="dl-text"><span className="dl-title font-serif">{c.title}</span><span className="dl-note">{c.note}</span></span>
      <span className="dl-meta">PDF · {c.size}<span className="sr-only"> (se abre en una pestaña nueva)</span><Arrow/></span>
    </a></li>)}</ul>
  </section>;
}

const products = [['Café de especialidad','cafe'],['Jarabes y salsas','jarabes'],['Matcha, tés y tisanas','te'],['Maquinaria profesional','maquinaria'],['Vasos y accesorios','vasos'],['Polvos y bases','polvos']];
export function Catalogue(){
  return <section id="productos" className="catalogue wrap" aria-labelledby="catalogue-title"><p className="kicker"><span/>Productos</p><h2 id="catalogue-title" className="font-serif">Todo en un solo lugar.</h2><div className="products">{products.map(([label,photo])=><figure key={photo}><div className="product-photo"><Image src={'/images/'+photo+'.jpg'} alt="" fill sizes="(min-width: 760px) 31vw, (min-width: 520px) 45vw, 94vw"/></div><figcaption className="font-serif">{label}</figcaption></figure>)}</div></section>;
}
