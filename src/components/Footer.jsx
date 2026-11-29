'use client'
import Link from 'next/link'
import { FiArrowUp, FiArrowUpRight, FiDownload, FiGithub, FiInstagram, FiLinkedin, FiMail } from 'react-icons/fi'
import { SiTiktok } from 'react-icons/si'
import { useLanguage } from '@/app/providers/LanguageProvider'
import { oracion, partes, rutaArticulos, rutaProyectos } from '@/components/fx/datos'

const ICONOS = { LinkedIn: FiLinkedin, GitHub: FiGithub, TikTok: SiTiktok, Instagram: FiInstagram }

/** Las rutas del ERP pueden venir sin idioma ("/projects") o con "{lang}": aqui se dejan en el idioma de la pagina. */
function rutaLocal(url, lang) {
    const u = String(url || '').replace('{lang}', lang)
    if (!u.startsWith('/') || u.startsWith('//') || /^\/(es|en)(\/|$|#)/.test(u)) return u || `/${lang}`
    const limpia = u.replace(/^\/(projects|proyectos)(?=\/|$)/, rutaProyectos(lang)).replace(/^\/(posts|articulos)(?=\/|$)/, rutaArticulos(lang))
    return limpia.startsWith(`/${lang}`) ? limpia : `/${lang}${limpia === '/' ? '' : limpia}`
}

/**
 * Cierre global estilo portafolio: banda "Trabajemos juntos" y un pie en columnas (marca, navegacion, contacto,
 * redes) con una base de derechos y "volver arriba". Todo sale del perfil del ERP.
 */
export const Footer = ({ perfil }) => {
    const { language } = useLanguage()
    const es = language === 'es'
    const p = perfil || {}

    const correo = p.is_email_visible !== false ? p.email : null
    const cv = p.is_cv_visible !== false ? p.cv_url : null
    const redes = [
        p.is_linkedin_visible !== false && p.linkedin_url && { nombre: 'LinkedIn', url: p.linkedin_url },
        p.is_github_visible !== false && p.github_url && { nombre: 'GitHub', url: p.github_url },
        p.is_tiktok_visible !== false && p.tiktok_url && { nombre: 'TikTok', url: p.tiktok_url },
        p.is_instagram_visible === true && p.instagram_url && { nombre: 'Instagram', url: p.instagram_url },
    ].filter(Boolean)
    const etiquetaCv = oracion((es ? p.cv_btn_text_es : p.cv_btn_text_en) || (es ? 'Descargar CV' : 'Download CV'), language)
    const texto = (es ? p.footer_text_es : p.footer_text_en) || (es ? 'Portafolio de Jaime Tarazona' : "Jaime Tarazona's portfolio")
    const roles = partes(p[`role_description_${language}`])
    const disponibilidad = p[`availability_${language}`]

    const navegacion = [
        { texto: es ? 'Inicio' : 'Home', url: `/${language}` },
        { texto: es ? 'Experiencia' : 'Experience', url: `/${language}#experience` },
        { texto: es ? 'Proyectos' : 'Projects', url: rutaProyectos(language) },
        { texto: es ? 'Artículos' : 'Articles', url: rutaArticulos(language) },
    ]
    // Enlaces extra del perfil del ERP, sin repetir los que ya estan en la navegacion.
    const extras = (Array.isArray(p.footer_links) ? p.footer_links : [])
        .filter((l) => l.visible !== false)
        .map((l, i) => ({ id: l.id || i, texto: es ? l.label_es : l.label_en, url: rutaLocal(es ? l.url_es : l.url_en, language) }))
        .filter((l) => l.texto && !navegacion.some((n) => n.url === l.url))
    const enlaces = [...navegacion, ...extras]

    return (
        <footer id="contacto" className="pie">
            <div className="inicio-wrap">
                <div className="inicio-banda">
                    {disponibilidad && (
                        <span className="pie-banda__chip">
                            <i className="inicio-punto" aria-hidden="true" />
                            {disponibilidad}
                        </span>
                    )}
                    <h2 className="inicio-titulo">
                        {es ? 'Trabajemos ' : "Let's build "}
                        <em>{es ? 'juntos' : 'together'}</em>
                    </h2>
                    {correo && (
                        <a href={`mailto:${correo}`} className="inicio-banda__correo">
                            {correo}
                        </a>
                    )}
                    <div className="inicio-acciones" style={{ marginTop: '2rem' }}>
                        {correo && (
                            <a href={`mailto:${correo}`} className="inicio-btn inicio-btn--blanco">
                                <FiMail aria-hidden="true" />
                                {es ? 'Escríbeme' : 'Write to me'}
                            </a>
                        )}
                        {cv && (
                            <a href={cv} target="_blank" rel="noopener noreferrer" className="inicio-btn inicio-btn--vidrio">
                                <FiDownload aria-hidden="true" />
                                {etiquetaCv}
                            </a>
                        )}
                    </div>
                </div>

                <div className="pie-grid">
                    <div className="pie-marca">
                        <Link href={`/${language}`} aria-label="JAIMETR" className="pie-marca__logo">
                            <img src="/marca/jaimetr-isologo-web.svg" alt="" width="44" height="44" />
                            <span>Jaime Tarazona Rodriguez</span>
                        </Link>
                        {roles.length > 0 && <p className="pie-marca__roles">{roles.join(' · ')}</p>}
                        <p className="pie-marca__texto">{texto}</p>
                    </div>

                    <nav className="pie-col" aria-label={es ? 'Navegación del pie' : 'Footer navigation'}>
                        <h2 className="pie-col__titulo">{es ? 'Navegación' : 'Navigation'}</h2>
                        <ul>
                            {enlaces.map((l) => (
                                <li key={l.id ?? l.url}>
                                    <Link href={l.url}>{l.texto}</Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {(correo || cv) && (
                        <div className="pie-col">
                            <h2 className="pie-col__titulo">{es ? 'Contacto' : 'Contact'}</h2>
                            <ul>
                                {correo && (
                                    <li>
                                        <a href={`mailto:${correo}`} className="pie-col__correo">
                                            {correo}
                                        </a>
                                    </li>
                                )}
                                {cv && (
                                    <li>
                                        <a href={cv} target="_blank" rel="noopener noreferrer">
                                            {etiquetaCv}
                                        </a>
                                    </li>
                                )}
                            </ul>
                        </div>
                    )}

                    {redes.length > 0 && (
                        <div className="pie-col">
                            <h2 className="pie-col__titulo">{es ? 'Redes' : 'Social'}</h2>
                            <ul className="pie-redes">
                                {redes.map((r) => {
                                    const Icono = ICONOS[r.nombre]
                                    return (
                                        <li key={r.nombre}>
                                            <a href={r.url} target="_blank" rel="noopener noreferrer" className="pie-red">
                                                {Icono && <Icono aria-hidden="true" />}
                                                {r.nombre}
                                                <FiArrowUpRight aria-hidden="true" className="pie-red__flecha" />
                                            </a>
                                        </li>
                                    )
                                })}
                            </ul>
                        </div>
                    )}
                </div>

                <div className="pie-base">
                    <p>
                        © {new Date().getFullYear()} Jaime Tarazona Rodriguez
                    </p>
                    <a href="#top" className="pie-arriba" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }}>
                        {es ? 'Volver arriba' : 'Back to top'}
                        <FiArrowUp aria-hidden="true" />
                    </a>
                </div>
            </div>
        </footer>
    )
}
