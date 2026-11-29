'use client'

import { useEffect, useRef, useState } from 'react'

interface ProjectViewerProps { url: string; lang: string; onClose: () => void }

export default function ProjectViewer({ url, lang, onClose }: ProjectViewerProps) {
  const [embeddable, setEmbeddable] = useState<boolean | null>(null)
  const [failed, setFailed] = useState(false)
  const english = lang === 'en'
  const dialog = useRef<HTMLDivElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab' || !dialog.current) return
      const focusable = [...dialog.current.querySelectorAll<HTMLElement>('a[href], button:not(:disabled)')]
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
    }
    document.addEventListener('keydown', onKeyDown)
    fetch(`/api/check-embeddable?url=${encodeURIComponent(url)}`).then(response => response.json()).then(data => {
      setEmbeddable(data.embeddable !== false)
    }).catch(() => setEmbeddable(true))
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [url, onClose])

  const dominio = (() => { try { return new URL(url).hostname.replace(/^www\./, '') } catch { return url } })()

  return <div className="pf-visor" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}>
    <div ref={dialog} role="dialog" aria-modal="true" aria-label={english ? 'Site preview' : 'Vista previa del sitio'} className="pf-visor__ventana">
      <div className="pf-visor__barra">
        <span className="pf-visor__puntos" aria-hidden="true"><i /><i /><i /></span>
        <p className="pf-visor__url">{dominio}</p>
        <div className="pf-visor__acciones">
          <a className="inicio-btn inicio-btn--vidrio inicio-btn--chico" href={url} target="_blank" rel="noopener noreferrer">{english ? 'Open in new tab' : 'Abrir en otra pestaña'}</a>
          <button ref={closeButton} type="button" onClick={onClose} className="inicio-btn inicio-btn--vidrio inicio-btn--chico" aria-label={english ? 'Close preview' : 'Cerrar la vista previa'}>{english ? 'Close' : 'Cerrar'}</button>
        </div>
      </div>
      <div className="pf-visor__cuerpo">
        {embeddable === null && <p className="pf-visor__aviso">{english ? 'Checking site preview…' : 'Comprobando la vista previa…'}</p>}
        {(embeddable === false || failed) && <div className="pf-visor__aviso"><p>{english ? 'This site does not allow an embedded preview.' : 'Este sitio no permite una vista previa integrada.'}</p><a className="inicio-btn inicio-btn--pri" href={url} target="_blank" rel="noopener noreferrer">{english ? 'Open the site' : 'Abrir el sitio'}</a></div>}
        {embeddable && !failed && <iframe src={url} title={english ? 'Project preview' : 'Vista previa del proyecto'} className="pf-visor__iframe" onError={() => setFailed(true)} sandbox="allow-same-origin allow-scripts allow-popups allow-forms" />}
      </div>
    </div>
  </div>
}
