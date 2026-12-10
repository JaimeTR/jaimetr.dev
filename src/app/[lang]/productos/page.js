import Image from 'next/image'
import Link from 'next/link'
import { ProductoCard } from '@/components/ProductoCard'
import { productosDelErp } from '@/lib/erp'

export const revalidate = 600

const LUGARES = ['left-0 top-0 w-[74%] -rotate-6', 'right-0 top-[18%] w-[68%] rotate-3', 'bottom-0 left-[10%] w-[78%] -rotate-1']

export async function generateMetadata({ params }) {
    const { lang } = await params
    const title = lang === 'en' ? 'Digital products' : 'Productos digitales'
    const description = lang === 'en' ? 'Software, apps and AI tools by Jaime Tarazona and DEVMARK.' : 'Software, apps y herramientas con IA de Jaime Tarazona y DEVMARK.'
    return { title: `${title} | Jaime Tarazona Rodriguez`, description, alternates: { canonical: `https://jaimetr.dev/${lang}/productos`, languages: { es: 'https://jaimetr.dev/es/productos', en: 'https://jaimetr.dev/en/productos' } } }
}

export default async function ProductsPage({ params }) {
    const { lang } = await params
    const productos = await productosDelErp()
    const en = lang === 'en'
    const portadas = productos.filter(p => p.portada).slice(0, 3)
    const lista = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: en ? 'Digital products' : 'Productos digitales',
        itemListElement: productos.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.nombre, url: `https://jaimetr.dev/${lang}/productos/${p.slug}` })),
    }
    return (
        <main className="container mx-auto max-w-6xl px-4 py-28">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(lista).replace(/</g, '\\u003c') }} />
            <header className="relative mb-12 grid items-center gap-10 overflow-hidden rounded-3xl border border-primary-500/25 bg-dark-900 bg-[radial-gradient(ellipse_90%_90%_at_90%_0%,rgba(0,168,232,0.35),transparent)] p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr]">
                <div>
                    <h1 className="text-4xl font-black leading-tight text-white lg:text-5xl">
                        {en ? 'Digital products' : 'Productos digitales'} <span className="text-primary-400">{en ? 'I build.' : 'que construyo.'}</span>
                    </h1>
                    <p className="mt-4 text-lg text-dark-200">{en ? 'Software, apps and AI tools made with DEVMARK.' : 'Software, apps y herramientas con IA hechas con DEVMARK.'}</p>
                    <a href="#lista" className="mt-8 inline-block rounded-lg bg-primary-700 px-6 py-3 font-semibold text-white hover:bg-primary-800">{en ? 'See products' : 'Ver productos'}</a>
                </div>
                {portadas.length === 3 && (
                    <div className="relative mx-auto aspect-[1/0.9] w-full max-w-[480px]">
                        {portadas.map((p, i) => (
                            <Link key={p.slug} href={`/${lang}/productos/${p.slug}`} className={`absolute ${LUGARES[i]} block overflow-hidden rounded-2xl border border-white/15 shadow-2xl shadow-black/60 transition-transform duration-500 hover:z-10 hover:rotate-0 hover:scale-105`}>
                                <span className="relative block aspect-[16/10]"><Image src={p.portada} alt={p.nombre} fill priority sizes="(max-width: 1024px) 80vw, 380px" className="object-cover" /></span>
                            </Link>
                        ))}
                    </div>
                )}
            </header>
            {productos.length === 0 && <p>{lang === 'en' ? 'Coming soon.' : 'Muy pronto.'}</p>}
            <div id="lista" className="grid scroll-mt-28 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {productos.map(p => <ProductoCard key={p.slug} producto={p} lang={lang} />)}
            </div>
        </main>
    )
}
