'use client'
import { useEffect, useRef } from 'react'
import { gsap, reducirMovimiento } from '@/components/fx/gsap'
import { duracion } from '@/components/fx/datos'

const FECHA = (ms, lang) => new Intl.DateTimeFormat(lang, { month: 'short', year: 'numeric' }).format(ms)

/**
 * Experiencia como linea de tiempo: un eje vertical con un punto por cargo (el cargo en curso late) y una tarjeta
 * por experiencia con periodo, cargo, empresa, descripcion y su barra de duracion sobre el eje de anos.
 */
export default function Pila({ items, ahora, lang }) {
    const es = lang === 'es'
    const raiz = useRef(null)
    const fechadas = items.filter((x) => x.inicio)
    const d0 = fechadas.length ? Date.UTC(new Date(Math.min(...fechadas.map((x) => x.inicio))).getUTCFullYear(), 0, 1) : 0
    const d1 = Date.UTC(new Date(ahora).getUTCFullYear() + 1, 0, 1)
    const a0 = new Date(d0).getUTCFullYear()
    const a1 = new Date(ahora).getUTCFullYear()
    const pct = (t) => ((t - d0) / (d1 - d0)) * 100

    useEffect(() => {
        if (reducirMovimiento()) return
        const ctx = gsap.context(() => {
            gsap.from('.exp-linea__progreso', { scaleY: 0, ease: 'none', scrollTrigger: { trigger: raiz.current, start: 'top 70%', end: 'bottom 70%', scrub: true } })
            gsap.utils.toArray('.exp-carta', raiz.current).forEach((carta) => {
                gsap.from(carta.querySelectorAll('.inicio-mini__barra'), { scaleX: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: carta, start: 'top 80%', once: true } })
            })
        }, raiz)
        return () => ctx.revert()
    }, [items])

    if (!items.length) return null

    return (
        <div className="exp-linea" ref={raiz}>
            <span className="exp-linea__eje" aria-hidden="true">
                <span className="exp-linea__progreso" />
            </span>
            <ol className="exp-lista">
                {items.map((x) => (
                    <li key={x.id} className={`exp-item inicio-rev${x.enCurso ? ' exp-item--actual' : ''}`}>
                        <span className="exp-item__punto" aria-hidden="true" />
                        <article className="exp-carta">
                            <div className="exp-carta__cab">
                                {(x.periodo || x.inicio) && (
                                    <p className="exp-carta__periodo">
                                        {x.periodo || `${FECHA(x.inicio, lang)} – ${x.enCurso ? (es ? 'hoy' : 'present') : FECHA(x.fin, lang)}`}
                                    </p>
                                )}
                                {x.enCurso && <span className="exp-carta__actual">{es ? 'Actual' : 'Current'}</span>}
                            </div>
                            <h3 className="inicio-titulo exp-carta__cargo">
                                {x.cargo.map((c) => (
                                    <span key={c} style={{ display: 'block' }}>
                                        {c}
                                    </span>
                                ))}
                            </h3>
                            {x.empresa.length > 0 && <p className="exp-carta__empresa">{x.empresa.join(' · ')}</p>}
                            {x.descripcion && <p className="exp-carta__desc">{x.descripcion}</p>}
                            {x.inicio && (
                                <div className="inicio-mini exp-carta__mini">
                                    <div className="inicio-mini__eje" aria-hidden="true">
                                        <div className="inicio-mini__barra" style={{ left: `${pct(x.inicio)}%`, width: `${Math.max(2, pct(x.fin) - pct(x.inicio))}%` }} />
                                    </div>
                                    <div className="inicio-mini__anos" aria-hidden="true">
                                        <span>{a0}</span>
                                        <span>{a1}</span>
                                    </div>
                                    <p className="inicio-mini__dur">
                                        {duracion(x.inicio, x.fin, lang)}
                                    </p>
                                </div>
                            )}
                        </article>
                    </li>
                ))}
            </ol>
        </div>
    )
}
