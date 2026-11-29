import Image from 'next/image'
import Link from 'next/link'
import { FiArrowUpRight } from 'react-icons/fi'

/** Dominio sin "www." para la barra de la ventana; si no hay enlace, se muestra la categoria. */
export const dominioDe = (url) => {
    try {
        return new URL(url).hostname.replace(/^www\./, '')
    } catch {
        return ''
    }
}

/** Dos iniciales del titulo para la portada de un proyecto sin imagen. */
const iniciales = (texto = '') =>
    texto
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((p) => p[0])
        .join('')
        .toUpperCase()

/**
 * Tarjeta de proyecto con forma de ventana flotante (lenguaje V3): barra con tres puntos y dominio, portada,
 * rubro, titulo, descripcion corta y chips de tecnologias. Toda la tarjeta es un enlace al detalle.
 */
export default function ProjectCard({ project, lang, href, sizes = '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px', compacta = false }) {
    const en = lang === 'en'
    const titulo = en ? project.titleEn || project.title : project.title
    const descripcion = (en ? project.descriptionEn || project.description : project.description) || ''
    const tecnologias = (project.technologies || []).slice(0, 3)
    const resto = (project.technologies || []).length - tecnologias.length
    const dominio = dominioDe(project.link_url)

    return (
        <article className={`pf-tarjeta${compacta ? ' pf-tarjeta--compacta' : ''}`}>
            <Link href={href} className="pf-tarjeta__enlace">
                <div className="pf-tarjeta__barra" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <span>{dominio || project.category}</span>
                    {project.is_featured && <b className="pf-insignia">{en ? 'Featured' : 'Destacado'}</b>}
                </div>
                <div className="pf-tarjeta__img">
                    {project.image_url ? (
                        <Image src={project.image_url} alt={en ? `Screenshot of ${titulo}` : `Captura de ${titulo}`} fill sizes={sizes} />
                    ) : (
                        <span className="pf-tarjeta__vacia" aria-hidden="true">
                            {iniciales(titulo)}
                        </span>
                    )}
                </div>
                <div className="pf-tarjeta__cuerpo">
                    <p className="pf-tarjeta__rubro">{project.rubro || project.category}</p>
                    <h3 className="pf-tarjeta__titulo">{titulo}</h3>
                    {!compacta && descripcion && <p className="pf-tarjeta__desc">{descripcion}</p>}
                    {tecnologias.length > 0 && (
                        <ul className="pf-tags" aria-label={en ? 'Technologies' : 'Tecnologías'}>
                            {tecnologias.map((t) => (
                                <li key={t}>{t}</li>
                            ))}
                            {resto > 0 && <li className="pf-tags__mas">+{resto}</li>}
                        </ul>
                    )}
                    <span className="pf-tarjeta__ver">
                        {en ? 'View project' : 'Ver proyecto'}
                        <FiArrowUpRight aria-hidden="true" />
                    </span>
                </div>
            </Link>
        </article>
    )
}
