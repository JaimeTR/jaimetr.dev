export default function JsonLd() {
    const structuredData = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Person',
                '@id': 'https://jaimetr.dev/#jaime',
                name: 'Jaime Tarazona Rodriguez',
                url: 'https://jaimetr.dev',
                image: 'https://jaimetr.dev/images/Jaime_tarazona.webp',
                logo: 'https://jaimetr.dev/marca/jaimetr-isologo-web-512.png',
                jobTitle: 'Ingeniero de Sistemas | Full-Stack Developer',
                description: 'Ingeniero de Sistemas y Desarrollador FullStack con mas de 5 anos de experiencia en desarrollo web, aplicaciones y automatizaciones con IA.',
                sameAs: [
                    'https://www.linkedin.com/in/jaimetr/',
                    'https://github.com/JaimeTR',
                ],
                knowsAbout: [
                    'Desarrollo Web',
                    'React',
                    'Next.js',
                    'TypeScript',
                    'JavaScript',
                    'Node.js',
                    'WordPress',
                    'PHP',
                    'Laravel',
                    'Python',
                    'Inteligencia Artificial',
                    'Supabase',
                    'PostgreSQL',
                    'Docker',
                    'SEO Tecnico',
                ],
                alternateName: 'Jaime TR',
            },
            {
                '@type': 'WebSite',
                '@id': 'https://jaimetr.dev/#sitio',
                publisher: { '@id': 'https://jaimetr.dev/#jaime' },
                name: 'Jaime Tarazona Rodriguez - Portfolio',
                url: 'https://jaimetr.dev',
                description: 'Portfolio y blog de Jaime Tarazona Rodriguez. Ingeniero de Sistemas, Full-Stack Developer. Especializado en React, Next.js, WordPress e Inteligencia Artificial.',
                inLanguage: ['es', 'en'],
            },
        ],
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
    )
}
