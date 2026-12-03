'use client'
import Link from 'next/link'
import { useLanguage } from '@/app/providers/LanguageProvider'
import { useState, useEffect } from 'react'
import { getProfile } from '@/lib/content'

export const Footer = () => {
    const { language } = useLanguage()
    const [profile, setProfile] = useState(null)

    useEffect(() => {
        fetchProfile()
    }, [])

    const fetchProfile = async () => {
        const { data, error } = await getProfile()
        if (!error && data) {
            setProfile(data)
        }
    }

    const defaultLinks = [
        { id: 'l1', url_es: '/es', url_en: '/en', label_es: 'Inicio', label_en: 'Home', visible: true },
        { id: 'l2', url_es: '/es#experience', url_en: '/en#experience', label_es: 'Experiencia', label_en: 'Experience', visible: true },
        { id: 'l3', url_es: '/es/proyectos', url_en: '/en/projects', label_es: 'Proyectos', label_en: 'Projects', visible: true }
    ]

    const links = profile?.footer_links || defaultLinks
    const textEs = profile?.footer_text_es || 'Portafolio'
    const textEn = profile?.footer_text_en || 'Portfolio'

    return (
        <footer id="contacto" className="container mx-auto px-2 lg:px-28 2xl:px-52 mt-14 mb-8">
            <div className="rounded-lg border-dark-100 dark:border-dark-700 shadow dark:shadow-dark-700 mx-auto max-w-screen-xl p-4 md:flex md:items-center md:justify-between ">
                <span className="text-sm text-gray-500 sm:text-center dark:text-gray-400">
                    <Link href={`/${language}`} className="hover:underline inline-flex items-center gap-2">
                        <img src="/marca/jaimetr-isologo-web.svg" alt="" width="28" height="28" />
                        {language === 'es' ? textEs : textEn}
                    </Link>
                </span>
                <ul className="flex flex-wrap items-center mt-3 text-sm font-medium text-gray-500 dark:text-gray-400 sm:mt-0">
                    {links.filter(l => l.visible !== false).map(link => (
                        <li key={link.id}>
                            <Link href={language === 'es' ? link.url_es : link.url_en} className="mr-4 hover:underline md:mr-6">
                                {language === 'es' ? link.label_es : link.label_en}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </footer>
    )
}
