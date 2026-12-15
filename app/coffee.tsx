import Image from 'next/image';

export function Brand() {
  return <a className="brand" href="#inicio" aria-label="Baja Coffee Services, inicio"><Image src="/images/logo-baja.png" alt="" width={761} height={600} priority sizes="80px" /></a>;
}

export function Arrow({down=false}:{down?:boolean}) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" style={down?{transform:'rotate(90deg)'}:undefined}><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

const products = [['Café de especialidad','cafe'],['Jarabes y salsas','jarabes'],['Matcha, tés y tisanas','te'],['Maquinaria profesional','maquinaria'],['Vasos y accesorios','vasos'],['Polvos y bases','polvos']];
export function Catalogue(){
  return <section id="productos" className="catalogue wrap" aria-labelledby="catalogue-title"><p className="kicker"><span/>Productos</p><h2 id="catalogue-title" className="font-serif">Todo en un solo lugar.</h2><div className="products">{products.map(([label,photo])=><figure key={photo}><div className="product-photo"><Image src={'/images/'+photo+'.jpg'} alt="" fill sizes="(min-width: 760px) 31vw, (min-width: 520px) 45vw, 94vw"/></div><figcaption className="font-serif">{label}</figcaption></figure>)}</div></section>;
}
