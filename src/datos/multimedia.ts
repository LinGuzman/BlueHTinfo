export type Categoria =
  | 'plataforma'
  | 'robot'
  | 'componentes'
  | 'videos'

export interface RecursoMultimedia {
  id: string
  titulo: string
  categoria: Categoria
  tipo: 'imagen' | 'video'
  ruta: string
}

const imagenes = import.meta.glob(
  '/public/imagenes/galeria/**/*.{png,jpg,jpeg,webp,avif,PNG,JPG,JPEG,WEBP,AVIF}',
  { eager: true, query: '?url', import: 'default' },
)

const videos = import.meta.glob(
  '/public/videos/demostraciones/*.{mp4,webm,MP4,WEBM}',
  { eager: true, query: '?url', import: 'default' },
)

function obtenerTitulo(ruta: string) {
  const archivo = ruta.split('/').pop() ?? ''

  const nombre = archivo
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')

  return nombre.charAt(0).toUpperCase() + nombre.slice(1)
}

function obtenerRuta(ruta: string) {
  return import.meta.env.BASE_URL
    + ruta.replace(/^\/public\//, '')
}

function obtenerCategoria(ruta: string): Categoria {
  if (ruta.includes('/plataforma/')) {
    return 'plataforma'
  }

  if (ruta.includes('/robot/')) {
    return 'robot'
  }

  return 'componentes'
}

export const recursosMultimedia: RecursoMultimedia[] = [
  {
    id: 'robot-blueht',
    titulo: 'Representación del prototipo BlueHT',
    categoria: 'robot',
    tipo: 'imagen',
    ruta: import.meta.env.BASE_URL + 'imagenes/blueht-robot.png',
  },
  ...Object.keys(imagenes).map((ruta): RecursoMultimedia => ({
    id: ruta,
    titulo: obtenerTitulo(ruta),
    categoria: obtenerCategoria(ruta),
    tipo: 'imagen',
    ruta: obtenerRuta(ruta),
  })),

  ...Object.keys(videos).map((ruta): RecursoMultimedia => ({
    id: ruta,
    titulo: obtenerTitulo(ruta),
    categoria: 'videos',
    tipo: 'video',
    ruta: obtenerRuta(ruta),
  })),
]