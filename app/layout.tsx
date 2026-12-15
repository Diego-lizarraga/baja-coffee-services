import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = { title: 'Baja Coffee Services · México', description: 'Encuentra productos, maquinaria y soluciones profesionales para llevar tu cafetería al siguiente nivel.' };
export const viewport: Viewport = { themeColor: '#f8f6f1' };
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>) {
  return <html lang="es-MX" className="bg-background antialiased"><body className="font-sans">{children}</body></html>;
}
