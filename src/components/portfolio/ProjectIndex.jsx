'use client'

import { useMemo, useState } from 'react'
import ProjectCard from './ProjectCard'

/** Galeria de proyectos: filtros en chips (con su cantidad) y cuadricula de tarjetas tipo ventana. */
export default function ProjectIndex({ proyectos = [], lang, limit, filtros = false }) {
    const [category, setCategory] = useState('')
    const en = lang === 'en'
    const categories = useMemo(() => {
        const cuenta = new Map()
        proyectos.forEach((p) => p.category && cuenta.set(p.category, (cuenta.get(p.category) || 0) + 1))
        // Primero las categorias con mas proyectos; "Otros" siempre al final.
        return [...cuenta].sort((a, b) => (a[0] === 'Otros') - (b[0] === 'Otros') || b[1] - a[1] || a[0].localeCompare(b[0]))
    }, [proyectos])
    const filtered = proyectos.filter((p) => !category || p.category === category)
    const visible = limit ? filtered.slice(0, limit) : filtered
    const hrefFor = (slug) => `/${lang}/${en ? 'projects' : 'proyectos'}/${slug}`

    return (
        <div>
            {filtros && categories.length > 1 && (
                <div className="pf-filtros" role="group" aria-label={en ? 'Filter projects by category' : 'Filtrar proyectos por categoría'}>
                    {[['', en ? 'All' : 'Todos', proyectos.length], ...categories.map(([nombre, n]) => [nombre, nombre, n])].map(([value, label, count]) => (
                        <button key={value || 'all'} type="button" aria-pressed={category === value} onClick={() => setCategory(value)} className="pf-filtro">
                            {label}
                            <span className="pf-filtro__n">{count}</span>
                        </button>
                    ))}
                </div>
            )}
            {visible.length ? (
                <ul className="pf-grid" aria-live="polite">
                    {visible.map((project) => (
                        <li key={project.slug}>
                            <ProjectCard project={project} lang={lang} href={hrefFor(project.slug)} />
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="pf-vacio">{en ? 'No projects in this category yet.' : 'Aún no hay proyectos en esta categoría.'}</p>
            )}
        </div>
    )
}
