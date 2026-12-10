import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { EstadoProducto } from '@/components/ProductoCard'
import { productosDelErp } from '@/lib/erp'

export const revalidate = 600

// En ingles, el ERP guarda eslogan y descripcion completa (resumen, publico y funciones incluidos) en esloganEn y descripcionEn.
const buscar = async (slug, lang) => {
    const p = (await productosDelErp()).find(p => p.slug === slug)
    if (!p || lang !== 'en' || !p.descripcionEn) return p
    return { ...p, eslogan: p.esloganEn || p.eslogan, resumen: p.esloganEn || p.resumen, descripcion: p.descripcionEn, publico: null, funciones: [], enIngles: true }
}

export async function generateStaticParams() {
    return (await productosDelErp()).flatMap(p => ['es', 'en'].map(lang => ({ lang, slug: p.slug })))
}

export async function generateMetadata({ params }) {
    const { lang, slug } = await params
    const p = await buscar(slug, lang)
    if (!p) return {}
    const url = `https://jaimetr.dev/${lang}/productos/${p.slug}`
    return {
        title: `${p.nombre}: ${p.eslogan} | Jaime Tarazona`,
        description: p.resumen,
        alternates: { canonical: url, languages: { es: `https://jaimetr.dev/es/productos/${p.slug}`, en: `https://jaimetr.dev/en/productos/${p.slug}` } },
        openGraph: { url, title: p.nombre, description: p.resumen, images: [p.portada || '/images/og.webp'] },
    }
}

export default async function ProductPage({ params }) {
    const { lang, slug } = await params
    const p = await buscar(slug, lang)
    if (!p) notFound()
    const en = lang === 'en'
    const enlaces = [
        [p.enlaceLanding, en ? 'Visit website' : 'Ver sitio'],
        [p.enlaceDemo, en ? 'Try the demo' : 'Probar demo'],
        [p.enlaceApp, en ? 'Open app' : 'Abrir app'],
    ].filter(([url]) => url)
    const url = `https://jaimetr.dev/${lang}/productos/${p.slug}`
    const datos = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'SoftwareApplication',
                '@id': `${url}#producto`,
                name: p.nombre,
                description: p.resumen,
                url,
                applicationCategory: 'BusinessApplication',
                ...(p.logo ? { image: p.logo } : {}),
                ...(p.capturas?.length ? { screenshot: p.capturas } : {}),
                author: { '@type': 'Person', name: 'Jaime Tarazona Rodriguez', url: 'https://jaimetr.dev' },
                publisher: { '@type': 'Organization', name: 'DEVMARK', url: 'https://devmarkpe.com' },
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: en ? 'Home' : 'Inicio', item: `https://jaimetr.dev/${lang}` },
                    { '@type': 'ListItem', position: 2, name: en ? 'Digital products' : 'Productos digitales', item: `https://jaimetr.dev/${lang}/productos` },
                    { '@type': 'ListItem', position: 3, name: p.nombre, item: url },
                ],
            },
        ],
    }
    return (
        <main className="container mx-auto max-w-5xl px-4 py-28 text-dark-700 dark:text-dark-200">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, '\\u003c') }} />
            <Link href={`/${lang}/productos`} className="text-primary-600 dark:text-primary-400">← {en ? 'All products' : 'Todos los productos'}</Link>
            <header className="mt-6 grid items-center gap-8 rounded-3xl border border-primary-500/25 bg-dark-900 bg-[radial-gradient(ellipse_90%_90%_at_90%_0%,rgba(0,168,232,0.35),transparent)] p-6 text-dark-200 sm:p-10 lg:grid-cols-2">
                <div>
                    <div className="flex flex-wrap items-center gap-4">
                        {p.logoNombreOscuro ? (
                            <h1><Image src={p.logoNombreOscuro} alt={p.nombre} width={400} height={150} priority className="h-16 w-auto max-w-full object-contain object-left" /></h1>
                        ) : (
                            <>
                                {p.logo && <Image src={p.logo} alt="" width={56} height={56} className="h-14 w-14 rounded-xl object-contain" />}
                                <h1 className="text-4xl font-black text-white">{p.nombre}</h1>
                            </>
                        )}
                        <EstadoProducto estado={p.estado} lang={lang} />
                    </div>
                    <p className="mt-4 text-xl font-semibold text-white">{p.eslogan}</p>
                    {!p.enIngles && <p className="mt-3 leading-7">{p.resumen}</p>}
                    <div className="mt-6 flex flex-wrap gap-3">
                        {enlaces.map(([url, texto]) => <a key={texto} href={url} target="_blank" rel="noreferrer" className="rounded-lg bg-primary-700 px-5 py-3 font-semibold text-white hover:bg-primary-800">{texto}</a>)}
                    </div>
                </div>
                {p.portada && <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/15 shadow-2xl shadow-black/60"><Image src={p.portada} alt={p.nombre} fill priority sizes="(max-width: 1024px) 100vw, 480px" className="object-cover" /></div>}
            </header>
            {/* HTML sanitizado por el ERP, igual que los articulos */}
            <div id="article-body" className="mt-12 space-y-4 text-lg leading-8 [&_ul]:list-disc [&_ul]:pl-6 [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:text-xl [&_h3]:font-bold" dangerouslySetInnerHTML={{ __html: p.descripcion || '' }} />
            {p.publico && <p className="mt-8 border-l-4 border-primary-500 pl-4"><strong>{en ? 'Who it is for: ' : 'Para quién es: '}</strong>{p.publico}</p>}
            {p.funciones?.length > 0 && (
                <section className="mt-12">
                    <h2 className="text-2xl font-bold text-dark-900 dark:text-dark-50">{en ? 'Features' : 'Funciones'}</h2>
                    <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                        {p.funciones.map(f => <li key={f.titulo} className="rounded-2xl border border-dark-200 p-5 dark:border-dark-800"><h3 className="font-bold text-dark-900 dark:text-dark-50">{f.titulo}</h3><p className="mt-1">{f.texto}</p></li>)}
                    </ul>
                </section>
            )}
            {p.capturas?.length > 0 && (
                <section className="mt-12">
                    <h2 className="text-2xl font-bold text-dark-900 dark:text-dark-50">{en ? 'Screenshots' : 'Capturas'}</h2>
                    <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                        {p.capturas.map((c, i) => <li key={c} className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-dark-100 dark:bg-dark-900"><a href={c} target="_blank" rel="noreferrer"><Image src={c} alt={`${p.nombre} ${i + 1}`} fill sizes="(max-width: 640px) 100vw, 480px" className="object-contain" /></a></li>)}
                    </ul>
                </section>
            )}
        </main>
    )
}
