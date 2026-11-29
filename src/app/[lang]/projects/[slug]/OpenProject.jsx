'use client'
import { useState } from 'react'
import { FiEye } from 'react-icons/fi'
import ProjectViewer from '@/components/portfolio/ProjectViewer'

export default function OpenProject({ url, label, lang }) {
    const [open, setOpen] = useState(false)
    return (
        <>
            <button type="button" onClick={() => setOpen(true)} className="inicio-btn inicio-btn--pri">
                <FiEye aria-hidden="true" />
                {label}
            </button>
            {open && <ProjectViewer url={url} lang={lang} onClose={() => setOpen(false)} />}
        </>
    )
}
