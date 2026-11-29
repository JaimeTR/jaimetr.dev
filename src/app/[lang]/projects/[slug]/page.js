import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FiArrowLeft, FiArrowRight, FiExternalLink, FiGithub } from 'react-icons/fi'
import { proyectosDelErp } from '@/lib/erp'
import ProjectCard, { dominioDe } from '@/components/portfolio/ProjectCard'
import OpenProject from './OpenProject'

export const revalidate = 600

export async function generateStaticParams() {
    return ((await proyectosDelErp()) || []).filter((project) => project.slug).flatMap((project) => ['es', 'en'].map((lang) => ({ lang, slug: project.slug })))
}

export async function generateMetadata({ params }) {
    const { lang, slug } = await params
    const project = ((await proyectosDelErp()) || []).find((item) => item.slug === slug)
    if (!project) return {}
    const title = lang === 'en' ? project.titleEn || project.title : project.title
    const description = lang === 'en' ? project.descriptionEn || project.description : project.description
    const ruta = (l) => `https://jaimetr.dev/${l}/${l === 'en' ? 'projects' : 'proyectos'}/${slug}`
    return { title: `${title} | Jaime Tarazona Rodriguez`, description, alternates: { canonical: ruta(lang), languages: { es: ruta('es'), en: ruta('en'), 'x-default': ruta('es') } }, openGraph: { title, description, type: 'article', images: project.image_url ? [{ url: project.image_url, alt: title }] : [] } }
}

export default async function ProjectDetail({ params }) {
    const { lang, slug } = await params
    const en = lang === 'en'
    const projects = ((await proyectosDelErp()) || []).filter((item) => item.slug).sort((a, b) => Number(b.is_featured) - Number(a.is_featured) || (a.sort_order ?? 999) - (b.sort_order ?? 999))
    const index = projects.findIndex((item) => item.slug === slug)
    if (index < 0) notFound()
    const project = projects[index]
    const tituloDe = (item) => (en ? item.titleEn || item.title : item.title)
    const title = tituloDe(project)
    const description = en ? project.descriptionEn || project.description : project.description
    const technologies = project.technologies || []
    const client = project.client || project.cliente
    const dominio = dominioDe(project.link_url)
    const base = `/${lang}/${en ? 'projects' : 'proyectos'}`
    const hrefFor = (item) => `${base}/${item.slug}`
    const previous = projects[index - 1]
    const next = projects[index + 1]
    const moreInCategory = projects.filter((item) => item.slug !== slug && item.category === project.category).slice(0, 3)

    const ficha = [
        [en ? 'Industry' : 'Rubro', project.rubro],
        [en ? 'Category' : 'Categoría', project.category],
        [en ? 'Client' : 'Cliente', client],
        [en ? 'Website' : 'Sitio', dominio && { href: project.link_url, texto: dominio }],
    ].filter(([, value]) => value)

    const jsonLd = { '@context': 'https://schema.org', '@type': 'CreativeWork', name: title, description, url: `https://jaimetr.dev${hrefFor(project)}`, inLanguage: lang, image: project.image_url || undefined, keywords: technologies.join(', ') || undefined, author: { '@id': 'https://jaimetr.dev/#jaime' } }

    return (
        <main className="pf-pagina">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <div className="inicio-wrap">
                <Link href={base} className="pf-volver">
                    <FiArrowLeft aria-hidden="true" />
                    {en ? 'All projects' : 'Todos los proyectos'}
                </Link>

                <section className="pf-hero" aria-labelledby="pf-titulo">
                    <div className="pf-hero__texto">
                        <div className="pf-hero__chips">
                            {project.category && <span className="inicio-chip">{project.category}</span>}
                            {project.rubro && <span className="inicio-chip">{project.rubro}</span>}
                            {project.is_featured && (
                                <span className="inicio-chip">
                                    <i className="inicio-punto" aria-hidden="true" />
                                    {en ? 'Featured' : 'Destacado'}
                                </span>
                            )}
                        </div>
                        <h1 id="pf-titulo" className="inicio-titulo pf-h1">
                            {title}
                        </h1>
                        {description && <p className="pf-hero__desc">{description}</p>}
                        {(project.link_url || project.github_url) && (
                            <div className="inicio-acciones pf-hero__acciones">
                                {project.link_url && <OpenProject url={project.link_url} lang={lang} label={en ? 'Preview the site' : 'Ver el sitio'} />}
                                {project.link_url && (
                                    <a href={project.link_url} target="_blank" rel="noopener noreferrer" className="inicio-btn inicio-btn--vidrio">
                                        <FiExternalLink aria-hidden="true" />
                                        {en ? 'Open in a new tab' : 'Abrir en otra pestaña'}
                                    </a>
                                )}
                                {project.github_url && (
                                    <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="inicio-btn inicio-btn--vidrio">
                                        <FiGithub aria-hidden="true" />
                                        GitHub
                                    </a>
                                )}
                            </div>
                        )}
                    </div>
                    <div className="pf-ventana">
                        <div className="pf-tarjeta__barra" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                            <span>{dominio || project.category}</span>
                        </div>
                        <div className="pf-ventana__img">
                            {project.image_url ? (
                                <Image src={project.image_url} alt={en ? `Screenshot of ${title}` : `Captura de ${title}`} fill priority sizes="(max-width: 1024px) 92vw, 640px" />
                            ) : (
                                <span className="pf-tarjeta__vacia" aria-hidden="true">
                                    {title.slice(0, 2).toUpperCase()}
                                </span>
                            )}
                        </div>
                    </div>
                </section>

                {(ficha.length > 0 || technologies.length > 0) && (
                    <section className="pf-ficha" aria-label={en ? 'Project details' : 'Ficha del proyecto'}>
                        {ficha.length > 0 && (
                            <dl className="pf-ficha__datos">
                                {ficha.map(([label, value]) => (
                                    <div key={label} className="pf-dato">
                                        <dt>{label}</dt>
                                        <dd>
                                            {typeof value === 'object' ? (
                                                <a href={value.href} target="_blank" rel="noopener noreferrer" className="pf-dato__enlace">
                                                    {value.texto}
                                                    <FiExternalLink aria-hidden="true" />
                                                </a>
                                            ) : (
                                                value
                                            )}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        )}
                        {technologies.length > 0 && (
                            <div className="pf-dato pf-dato--ancho">
                                <h2 className="pf-dato__titulo">{en ? 'Technologies' : 'Tecnologías'}</h2>
                                <ul className="pf-tags pf-tags--grandes">
                                    {technologies.map((t) => (
                                        <li key={t}>{t}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </section>
                )}

                {(previous || next) && (
                    <nav className="pf-vecinos" aria-label={en ? 'Project navigation' : 'Navegación de proyectos'}>
                        {previous ? (
                            <Link className="pf-vecino" href={hrefFor(previous)}>
                                <span className="pf-vecino__dir">
                                    <FiArrowLeft aria-hidden="true" />
                                    {en ? 'Previous project' : 'Proyecto anterior'}
                                </span>
                                <span className="pf-vecino__titulo">{tituloDe(previous)}</span>
                            </Link>
                        ) : (
                            <span />
                        )}
                        {next && (
                            <Link className="pf-vecino pf-vecino--sig" href={hrefFor(next)}>
                                <span className="pf-vecino__dir">
                                    {en ? 'Next project' : 'Siguiente proyecto'}
                                    <FiArrowRight aria-hidden="true" />
                                </span>
                                <span className="pf-vecino__titulo">{tituloDe(next)}</span>
                            </Link>
                        )}
                    </nav>
                )}

                {moreInCategory.length > 0 && (
                    <section className="pf-relacionados" aria-labelledby="pf-relacionados">
                        <h2 id="pf-relacionados" className="inicio-titulo pf-h2">
                            {en ? 'More ' : 'Más de '}
                            <em>{project.category}</em>
                        </h2>
                        <ul className="pf-grid">
                            {moreInCategory.map((item) => (
                                <li key={item.slug}>
                                    <ProjectCard project={item} lang={lang} href={hrefFor(item)} compacta />
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
            </div>
        </main>
    )
}
