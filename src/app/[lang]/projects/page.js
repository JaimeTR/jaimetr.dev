import ProjectIndex from '@/components/portfolio/ProjectIndex'
import { proyectosDelErp } from '@/lib/erp'

export async function generateMetadata({ params }) {
    const { lang } = await params
    const english = lang === 'en'
    const title = english ? 'Work' : 'Proyectos'
    const description = english ? 'Selected web development, custom software and AI projects.' : 'Proyectos seleccionados de desarrollo web, software a medida e inteligencia artificial.'
    return { title: `${title} | Jaime Tarazona Rodriguez`, description, alternates: { canonical: `https://jaimetr.dev/${lang}/${english ? 'projects' : 'proyectos'}`, languages: { es: 'https://jaimetr.dev/es/proyectos', en: 'https://jaimetr.dev/en/projects', 'x-default': 'https://jaimetr.dev/es/proyectos' } }, openGraph: { title, description, type: 'website' } }
}

export default async function ProjectsPage({ params }) {
    const { lang } = await params
    const en = lang === 'en'
    const projects = ((await proyectosDelErp()) || []).filter((p) => p.is_visible !== false && p.slug).sort((a, b) => Number(b.is_featured) - Number(a.is_featured) || (a.sort_order ?? 999) - (b.sort_order ?? 999))
    const categorias = new Set(projects.map((p) => p.category).filter(Boolean)).size
    const tecnologias = new Set(projects.flatMap((p) => p.technologies || [])).size
    const cifras = [
        [projects.length, en ? 'projects' : 'proyectos'],
        [categorias, en ? 'categories' : 'categorías'],
        [tecnologias, en ? 'technologies' : 'tecnologías'],
    ].filter(([n]) => n > 0)

    return (
        <main className="pf-pagina">
            <div className="inicio-wrap">
                <header className="pf-cab">
                    <span className="inicio-chip">
                        <i className="inicio-punto" aria-hidden="true" />
                        {en ? 'Portfolio' : 'Portafolio'}
                    </span>
                    <h1 className="inicio-titulo pf-h1">
                        {en ? 'Selected ' : 'Proyectos '}
                        <em>{en ? 'work' : 'seleccionados'}</em>
                    </h1>
                    <p className="pf-sub">
                        {en
                            ? 'Websites, online stores, custom software and AI automations. Each project shows its industry and the technologies behind it.'
                            : 'Sitios web, tiendas en línea, software a medida y automatizaciones con IA. Cada proyecto muestra su rubro y las tecnologías con las que se hizo.'}
                    </p>
                    {cifras.length > 0 && (
                        <dl className="pf-cifras">
                            {cifras.map(([n, etiqueta]) => (
                                <div key={etiqueta}>
                                    <dt>{etiqueta}</dt>
                                    <dd>{n}</dd>
                                </div>
                            ))}
                        </dl>
                    )}
                </header>
                <ProjectIndex proyectos={projects} lang={lang} filtros />
            </div>
        </main>
    )
}
