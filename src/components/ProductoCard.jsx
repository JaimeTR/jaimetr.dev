import Image from 'next/image'
import Link from 'next/link'

const ESTADOS = { es: { disponible: 'Disponible', beta: 'Beta', proximamente: 'Próximamente' }, en: { disponible: 'Available', beta: 'Beta', proximamente: 'Coming soon' } }

export const EstadoProducto = ({ estado, lang }) => (
    <span className="rounded-full border border-primary-500/40 bg-primary-500/10 px-3 py-1 text-xs font-semibold text-primary-700 dark:text-primary-300">
        {(ESTADOS[lang] || ESTADOS.es)[estado] || estado}
    </span>
)

export const ProductoCard = ({ producto: p, lang }) => (
    <Link href={`/${lang}/productos/${p.slug}`} className="group flex flex-col overflow-hidden rounded-2xl border border-dark-200 bg-white/70 transition-colors hover:border-primary-500 dark:border-dark-800 dark:bg-dark-900/60">
        {p.portada && (
            <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={p.portada} alt={p.nombre} fill sizes="(max-width: 640px) 100vw, 560px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
        )}
        <div className="flex flex-1 flex-col gap-2 p-5">
            <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-bold text-dark-900 dark:text-dark-50">
                    {p.logoNombre && p.logoNombreOscuro ? (
                        <>
                            <Image src={p.logoNombre} alt={p.nombre} width={320} height={120} className="h-12 w-auto object-contain object-left dark:hidden" />
                            <Image src={p.logoNombreOscuro} alt={p.nombre} width={320} height={120} className="hidden h-12 w-auto object-contain object-left dark:block" />
                        </>
                    ) : p.nombre}
                </h3>
                <EstadoProducto estado={p.estado} lang={lang} />
            </div>
            <p className="text-dark-600 dark:text-dark-300">{(lang === 'en' && p.esloganEn) || p.eslogan}</p>
        </div>
    </Link>
)
