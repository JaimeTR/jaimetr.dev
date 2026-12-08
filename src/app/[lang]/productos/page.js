import { SectionTitle } from '@/components/SectionTitle'
import { ProductoCard } from '@/components/ProductoCard'
import { productosDelErp } from '@/lib/erp'

export const revalidate = 600

export async function generateMetadata({ params }) {
    const { lang } = await params
    const title = lang === 'en' ? 'Digital products' : 'Productos digitales'
    const description = lang === 'en' ? 'Software, apps and AI tools by Jaime Tarazona and DEVMARK.' : 'Software, apps y herramientas con IA de Jaime Tarazona y DEVMARK.'
    return { title: `${title} | Jaime Tarazona Rodriguez`, description, alternates: { canonical: `https://jaimetr.dev/${lang}/productos` } }
}

export default async function ProductsPage({ params }) {
    const { lang } = await params
    const productos = await productosDelErp()
    return (
        <main className="container mx-auto max-w-6xl px-4 py-28">
            <SectionTitle>{lang === 'en' ? 'Digital products' : 'Productos digitales'}</SectionTitle>
            {productos.length === 0 && <p>{lang === 'en' ? 'Coming soon.' : 'Muy pronto.'}</p>}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {productos.map(p => <ProductoCard key={p.slug} producto={p} lang={lang} />)}
            </div>
        </main>
    )
}
