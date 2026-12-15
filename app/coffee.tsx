import Image from 'next/image';

export function Brand() {
  return <a className="brand" href="#inicio" aria-label="Baja Coffee Services, inicio"><svg viewBox="0 0 40 40" width="39" height="39" fill="none" aria-hidden="true"><rect x="1" y="1" width="38" height="38" rx="9" fill="currentColor"/><g transform="rotate(32 20 20)" stroke="var(--paper)" strokeWidth="1.6"><ellipse cx="20" cy="20" rx="8" ry="13"/><path d="M21 7c-7 10 5 16-2 26"/></g></svg><span><b>BAJA COFFEE</b><small>SERVICES</small></span></a>;
}

export function Arrow({down=false}:{down?:boolean}) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" style={down?{transform:'rotate(90deg)'}:undefined}><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

const products = [['Café de especialidad','cafe'],['Jarabes y salsas','jarabes'],['Matcha, tés y tisanas','te'],['Maquinaria profesional','maquinaria'],['Vasos y accesorios','vasos'],['Polvos y bases','polvos']];
export function Catalogue(){
  return <section id="productos" className="catalogue wrap" aria-labelledby="catalogue-title"><p className="kicker"><span/>Productos</p><h2 id="catalogue-title" className="font-serif">Todo en un solo lugar.</h2><div className="products">{products.map(([label,photo])=><figure key={photo}><div className="product-photo"><Image src={'/images/'+photo+'.jpg'} alt="" fill sizes="(min-width: 760px) 31vw, (min-width: 520px) 45vw, 94vw"/></div><figcaption className="font-serif">{label}</figcaption></figure>)}</div></section>;
}
