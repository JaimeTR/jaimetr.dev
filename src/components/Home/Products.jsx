import Link from 'next/link'
import { SectionTitle } from '../SectionTitle'
import { Container } from '../Container'
import { ProductoCard } from '../ProductoCard'
import { productosDelErp } from '@/lib/erp'

export const Products = async ({ lang }) => {
    const productos = (await productosDelErp()).filter(p => p.destacado).slice(0, 4)
    if (!productos.length) return null
    const en = lang === 'en'
    return (
        <Container id="products" className="lg:max-w-[1200px] md:!min-h-0">
            <SectionTitle>{en ? 'Digital products' : 'Productos digitales'}</SectionTitle>
            <p className="text-dark-700 dark:text-dark-200">{en ? 'Software and apps I build with DEVMARK.' : 'Software y apps que construyo con DEVMARK.'}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {productos.map(p => <ProductoCard key={p.slug} producto={p} lang={lang} />)}
            </div>
            <Link href={`/${lang}/productos`} className="mt-8 font-semibold text-primary-600 dark:text-primary-400">{en ? 'See all products' : 'Ver todos los productos'} →</Link>
        </Container>
    )
}
