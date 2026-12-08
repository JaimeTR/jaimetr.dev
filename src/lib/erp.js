// Proyectos del portafolio: salen del ERP DEVMARK (sitio "jaimetr-dev"). La firma nunca llega al navegador.
// Si el ERP no responde, las paginas usan estructuras vacias seguras.
import { existsSync } from 'fs'
import { join } from 'path'

// Banco de portadas por tema ya curado en public/images/posts/{slug}.webp (del archivo historico de posts).
// Se prefiere sobre la imagen del ERP porque ya esta elegida segun el tema de cada articulo.
const POSTS_IMG_DIR = join(process.cwd(), 'public', 'images', 'posts')
function portadaDelPost(slug, imagenErp) {
  if (slug && existsSync(join(POSTS_IMG_DIR, `${slug}.webp`))) return `/images/posts/${slug}.webp`
  return imagenErp || '/images/bloggin.png'
}

const ETIQUETA = {
  webs: 'Webs',
  ecommerce: 'Ecommerce',
  software: 'Software a Medida',
  ia: 'Inteligencia Artificial',
  automatizacion: 'Automatizaciones',
  landing: 'Landing Pages',
  otros: 'Otros',
}

export async function erpGet(path) {
  const url = (process.env.ERP_API_URL || 'https://api.devmarkpe.com').replace(/\/$/, '')
  const firma = process.env.SITIO_SIGNING_SECRET
  const slug = process.env.SITIO_SLUG || 'jaimetr-dev'
  if (!url || !firma) return null
  try {
    const res = await fetch(`${url}/api/v1/publico/sitios/${slug}/${path}`, { headers: { 'x-sitio-signature': firma }, next: { revalidate: 600 }, signal: AbortSignal.timeout(5000) })
    if (!res.ok) return null
    return await res.json()
  } catch { return null }
}
export async function datosPersonalesDelErp() { return (await erpGet('personal')) || { perfil: {}, experiencia: [], habilidades: [] } }
export async function articulosDelErp(lang = 'es') {
  const articulos = (await erpGet(`articulos?idioma=${lang}`))?.articulos || []
  return articulos.map(a => ({ ...a, imagen: portadaDelPost(a.slug, a.imagen) }))
}
export async function articuloDelErp(slug) {
  const post = await erpGet(`articulos/${encodeURIComponent(slug)}`)
  return post ? { ...post, imagen: portadaDelPost(post.slug, post.imagen) } : post
}
export async function proyectosDelErp() {
  const data = await erpGet('portafolio')
  if (!data) return null
  try {
    const { proyectos = [] } = data
    return proyectos.map((p, i) => ({ id: p.id ?? i + 1, slug: p.slug, title: p.titulo, titleEn: p.tituloEn, description: p.descripcion, descriptionEn: p.descripcionEn, image_url: p.portada || p.imagen || '', category: ETIQUETA[p.categoria] ?? 'Otros', rubro: p.rubro ?? undefined, technologies: p.tecnologias ?? [], link_url: p.enlace ?? '', github_url: p.github ?? '', is_featured: p.destacado, is_visible: true, sort_order: p.orden }))
  } catch { return null }
}
export async function productosDelErp() { return (await erpGet('productos'))?.productos || [] }
