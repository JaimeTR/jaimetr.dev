// Portadas del blog: ventana de editor con un fragmento de codigo del tema de cada articulo, en el estilo de JaimeTR.
// Uso: node scripts/portadas-blog.mjs <carpeta de salida>  -> un HTML 1200x800 por articulo (se pasa a WebP con un navegador
// sin cabeza y se guarda en public/images/posts/<slug>.webp; la version -en usa la misma imagen).
import { mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'

// slug: [archivo, lenguaje, codigo, color de acento]
const POSTS = {
  'arquitectura-monolitica-vs-microservicios': ['docker-compose.yml', 'yaml', `services:
  gateway:
    image: api-gateway
    ports: ["80:3000"]
  pedidos:
    image: svc-pedidos
  pagos:
    image: svc-pagos`, '#38bdf8'],
  'autenticacion-moderna-nextauth-jwt-oauth-y-magic-links': ['auth.ts', 'ts', `export const { auth, signIn } = NextAuth({
  providers: [
    Google,
    Resend({ from: "login@jaimetr.dev" }),
  ],
  session: { strategy: "jwt" },
})`, '#f472b6'],
  'caching-estrategico': ['cache.ts', 'ts', `const hit = await redis.get(key)
if (hit) return JSON.parse(hit)

const data = await db.query(sql)
await redis.set(key, JSON.stringify(data), {
  EX: 60 * 5,
})`, '#34d399'],
  'centrar-elementos-css': ['centrar.css', 'css', `.contenedor {
  display: grid;
  place-items: center;
  min-height: 100dvh;
}`, '#38bdf8'],
  'como-clonar-un-array-en-javascript': ['clonar.js', 'js', `const copia = [...original]
const otra = original.slice()
const profunda = structuredClone(original)

copia.push(4) // original intacto`, '#facc15'],
  'como-crear-un-spinner-con-css': ['spinner.css', 'css', `.spinner {
  width: 48px;
  aspect-ratio: 1;
  border: 5px solid #0ea5e9;
  border-top-color: transparent;
  border-radius: 50%;
  animation: girar 1s linear infinite;
}`, '#38bdf8'],
  'como-usar-el-optional-chaining-en-javascript': ['perfil.js', 'js', `const ciudad = usuario?.direccion?.ciudad
const total = pedido?.items?.length ?? 0

callback?.()`, '#facc15'],
  'conditional-render-in-react-js': ['Saludo.jsx', 'jsx', `export function Saludo({ usuario }) {
  if (!usuario) return <Login />
  return (
    <p>{usuario.esAdmin ? "Panel" : "Hola"}</p>
  )
}`, '#22d3ee'],
  'docker-y-containerizacion': ['Dockerfile', 'docker', `FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
CMD ["node", "server.js"]`, '#38bdf8'],
  'domina-el-arte-del-html-semantico': ['index.html', 'html', `<header>
  <nav aria-label="Principal">...</nav>
</header>
<main>
  <article>
    <h1>Titulo</h1>
  </article>
</main>`, '#fb923c'],
  'domina-el-null-safe-operator-en-php': ['Pedido.php', 'php', `$pais = $pedido?->cliente()?->direccion?->pais;

echo $pais ?? 'Sin pais';`, '#a78bfa'],
  'estrategias-de-caching-en-react-y-swr': ['useProductos.js', 'js', `const { data, isLoading } = useSWR(
  "/api/productos",
  fetcher,
  { revalidateOnFocus: false }
)`, '#22d3ee'],
  'event-handler-vs-addeventlistener': ['eventos.js', 'js', `boton.onclick = () => guardar()

boton.addEventListener("click", guardar, {
  once: true,
})`, '#facc15'],
  'graphql-vs-rest': ['query.graphql', 'graphql', `query Pedido($id: ID!) {
  pedido(id: $id) {
    total
    cliente { nombre }
  }
}`, '#f472b6'],
  'ia-conversacional-para-atencion-al-paciente-diseno-y-flujos': ['flujo.ts', 'ts', `const respuesta = await ia.chat({
  sistema: "Asistente de la clinica",
  mensajes: historial,
  herramientas: [agendarCita, verHorarios],
})`, '#34d399'],
  'inteligencia-artificial-en-desarrollo': ['resumen.ts', 'ts', `const { text } = await generateText({
  model: "claude-sonnet",
  prompt: \`Resume este ticket: \${ticket}\`,
})`, '#a78bfa'],
  'mejores-practicas-en-api-rest': ['rutas.http', 'http', `GET    /api/v1/clientes?page=2
POST   /api/v1/clientes
PATCH  /api/v1/clientes/42
DELETE /api/v1/clientes/42

HTTP/1.1 201 Created`, '#34d399'],
  'migracion-de-wordpress-a-headless-con-nextjs': ['page.tsx', 'tsx', `const res = await fetch(
  \`\${WP}/wp-json/wp/v2/posts?slug=\${slug}\`,
  { next: { revalidate: 600 } }
)
const [post] = await res.json()`, '#38bdf8'],
  'optimizacion-de-base-de-datos': ['indices.sql', 'sql', `CREATE INDEX idx_pedidos_cliente
  ON pedidos (cliente_id, creado_en DESC);

EXPLAIN ANALYZE
SELECT * FROM pedidos WHERE cliente_id = 42;`, '#34d399'],
  'optimizacion-de-core-web-vitals-en-nextjs': ['layout.tsx', 'tsx', `import { Inter } from "next/font/google"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
})`, '#22d3ee'],
  'optimizacion-de-imagenes-en-nextjs': ['Hero.tsx', 'tsx', `<Image
  src={portada}
  alt="Portada"
  fill
  priority
  sizes="(max-width: 768px) 100vw, 50vw"
/>`, '#22d3ee'],
  'optimizar-consultas-en-laravel': ['PedidoController.php', 'php', `$pedidos = Pedido::with('cliente', 'items')
    ->where('estado', 'pagado')
    ->latest()
    ->paginate(20);`, '#f87171'],
  'paginas-webs-en-tendencia-para-empresas-en-crecimiento': ['hero.css', 'css', `.hero {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: clamp(24px, 4vw, 64px);
  background: radial-gradient(#00a8e8, #031420);
}`, '#38bdf8'],
  'patron-mvc-en-laravel': ['web.php', 'php', `Route::get('/clientes', [ClienteController::class, 'index']);

public function index()
{
    return view('clientes.index', [
        'clientes' => Cliente::all(),
    ]);
}`, '#f87171'],
  'performance-en-react': ['Lista.jsx', 'jsx', `const filtrados = useMemo(
  () => items.filter(i => i.activo),
  [items]
)

export default memo(Lista)`, '#22d3ee'],
  'plan-de-contenidos-mensual-para-posicionar-servicios-ti': ['plan.md', 'md', `## Diciembre
- Semana 1: guia tecnica (SEO)
- Semana 2: caso de cliente
- Semana 3: comparativa
- Semana 4: preguntas frecuentes`, '#facc15'],
  'seo-tecnico-para-desarrolladores': ['robots.txt', 'txt', `User-agent: *
Allow: /
Disallow: /api/

Sitemap: https://jaimetr.dev/sitemap.xml`, '#34d399'],
  'seo-tecnico-para-nextjs-app-router': ['page.tsx', 'tsx', `export const metadata = {
  title: "Servicios | Jaime Tarazona",
  description: "Desarrollo web a medida",
  alternates: { canonical: "/es/servicios" },
}`, '#22d3ee'],
  'server-components-vs-client-components-en-nextjs-cuando-usar-cada-uno': ['Contador.tsx', 'tsx', `"use client"

export function Contador() {
  const [n, setN] = useState(0)
  return <button onClick={() => setN(n + 1)}>{n}</button>
}`, '#22d3ee'],
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
// resaltado minimo: comentarios, cadenas, palabras clave y numeros
const CLAVES = /\b(const|let|await|async|return|export|default|import|from|function|if|new|public|true|false|null|FROM|WORKDIR|COPY|RUN|CMD|CREATE|INDEX|ON|SELECT|WHERE|EXPLAIN|ANALYZE|query|GET|POST|PATCH|DELETE)\b/g
function resaltar(codigo) {
  return codigo.split('\n').map((linea) => {
    const partes = linea.split(/("[^"]*"|'[^']*'|`[^`]*`|(?:^|\s)\/\/.*$)/)
    return partes.map((p, i) => i % 2
      ? `<span class="${p.trim().startsWith('//') ? 'com' : 'str'}">${esc(p)}</span>`
      : esc(p).replace(CLAVES, '<span class="kw">$1</span>').replace(/\b(\d+)\b/g, '<span class="num">$1</span>')).join('')
  })
}

const salida = process.argv[2]
mkdirSync(salida, { recursive: true })
for (const [slug, [archivo, , codigo, acento]] of Object.entries(POSTS)) {
  const lineas = resaltar(codigo)
  writeFileSync(path.join(salida, `${slug}.html`), `<!doctype html><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:800px;overflow:hidden;position:relative;font-family:"Cascadia Code","Consolas",monospace;
  background:radial-gradient(700px 500px at 85% 10%,${acento}40,transparent 70%),radial-gradient(800px 600px at 0% 100%,#00a8e83a,transparent 70%),linear-gradient(150deg,#06243a,#031420 55%,#020b14)}
body::before{content:"";position:absolute;inset:0;background:radial-gradient(rgba(255,255,255,.14) 1px,transparent 1.6px) 0 0/26px 26px;-webkit-mask-image:linear-gradient(160deg,#000 10%,transparent 70%)}
body::after{content:"";position:absolute;right:-120px;bottom:-160px;width:520px;height:520px;border-radius:50%;border:1px solid ${acento}55;box-shadow:0 0 0 70px ${acento}10,0 0 0 140px ${acento}08}
body{display:flex;align-items:center;justify-content:center}
.ed{position:relative;min-width:860px;max-width:1110px;transform:perspective(1800px) rotateY(-7deg) rotateX(3deg);z-index:1;
  border-radius:18px;overflow:hidden;background:#0b1622ee;border:1px solid #ffffff1f;box-shadow:0 60px 100px -30px #000c,0 0 80px -20px ${acento}66}
.barra{height:56px;display:flex;align-items:center;gap:9px;padding:0 20px;background:#0f1e2c;border-bottom:1px solid #ffffff12}
.barra i{width:12px;height:12px;border-radius:50%;background:#ff5f57}.barra i+i{background:#febc2e}.barra i+i+i{background:#28c840}
.tab{margin-left:22px;padding:8px 18px;border-radius:8px 8px 0 0;background:#0b1622;color:#cfe8f7;font-size:19px;border-top:2px solid ${acento}}
pre{padding:34px 40px 40px 26px;font-size:31px;line-height:1.55;color:#e2edf5;counter-reset:l}
pre div{white-space:pre}pre div::before{counter-increment:l;content:counter(l);display:inline-block;width:58px;color:#4b6274;font-size:22px}
.kw{color:${acento}}.str{color:#7dd3fc}.com{color:#5d7486;font-style:italic}.num{color:#fda4af}
</style><div class="ed"><div class="barra"><i></i><i></i><i></i><span class="tab">${archivo}</span></div><pre>${lineas.map((l) => `<div>${l || ' '}</div>`).join('')}</pre></div>`)
}
console.log(Object.keys(POSTS).length)
