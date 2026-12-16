import { useEffect, useRef, useState } from 'react'

import {
  Monitor,
  Bot,
  Cpu,
  Play,
  Image,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from 'lucide-react'

import {
  recursosMultimedia,
  type Categoria,
} from '../../datos/multimedia'

import './Demostracion.css'

type Filtro = 'todos' | Categoria

const categorias: {
  id: Filtro
  nombre: string
}[] = [
  { id: 'todos', nombre: 'Todos' },
  { id: 'plataforma', nombre: 'Plataforma' },
  { id: 'robot', nombre: 'Robot' },
  { id: 'componentes', nombre: 'Componentes' },
  { id: 'videos', nombre: 'Videos' },
]

const pendientes = [
  {
    icono: Monitor,
    titulo: 'Plataforma BlueHT',
    descripcion: 'Capturas de las interfaces del sistema.',
  },
  {
    icono: Bot,
    titulo: 'Prototipo robótico',
    descripcion: 'Fotografías del desarrollo físico.',
  },
  {
    icono: Cpu,
    titulo: 'Componentes tecnológicos',
    descripcion: 'Hardware e integración de dispositivos.',
  },
  {
    icono: Play,
    titulo: 'Demostraciones',
    descripcion: 'Videos del funcionamiento del proyecto.',
  },
]

export default function Demostracion() {
  const [filtro, setFiltro] = useState<Filtro>('todos')
  const [indice, setIndice] = useState<number | null>(null)

  const dialogo = useRef<HTMLDialogElement>(null)

  const elementos = recursosMultimedia.filter(
    (recurso) =>
      filtro === 'todos' || recurso.categoria === filtro,
  )

  const seleccionado =
    indice === null ? null : elementos[indice]

  const visorAbierto = seleccionado != null
  const cantidad = elementos.length

  function mover(direccion: number) {
    if (cantidad === 0) return

    setIndice((actual) => {
      if (actual === null) return null

      return (actual + direccion + cantidad) % cantidad
    })
  }

  useEffect(() => {
    const ventana = dialogo.current

    if (!ventana) return

    if (visorAbierto && !ventana.open) {
      ventana.showModal()
    } else if (!visorAbierto && ventana.open) {
      ventana.close()
    }
  }, [visorAbierto])

  useEffect(() => {
    if (!visorAbierto) return

    const anterior = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    function manejarTecla(evento: KeyboardEvent) {
      if (cantidad <= 1) return

      if (
        evento.target instanceof HTMLVideoElement
      ) {
        return
      }

      if (evento.key === 'ArrowRight') {
        evento.preventDefault()

        setIndice((actual) =>
          actual === null
            ? null
            : (actual + 1) % cantidad,
        )
      }

      if (evento.key === 'ArrowLeft') {
        evento.preventDefault()

        setIndice((actual) =>
          actual === null
            ? null
            : (actual - 1 + cantidad) % cantidad,
        )
      }
    }

    window.addEventListener('keydown', manejarTecla)

    return () => {
      document.body.style.overflow = anterior

      window.removeEventListener(
        'keydown',
        manejarTecla,
      )
    }
  }, [visorAbierto, cantidad])

  return (
    <section
      id="demostracion"
      className="seccion demostracion"
    >
      <div className="contenedor">

        <div className="encabezado-seccion">

          <span className="etiqueta-seccion">
            BlueHT en acción
          </span>

          <h2>Descubre nuestra tecnología.</h2>

          <p>
            Explora el desarrollo, los componentes
            y las demostraciones del proyecto.
          </p>

        </div>

        {recursosMultimedia.length > 0 ? (
          <>

            <div
              className="galeria-filtros"
              aria-label="Filtrar contenido multimedia"
            >
              {categorias.map((categoria) => (
                <button
                  key={categoria.id}
                  type="button"
                  aria-pressed={filtro === categoria.id}
                  className={
                    filtro === categoria.id
                      ? 'galeria-filtro activo'
                      : 'galeria-filtro'
                  }
                  onClick={() => {
                    setIndice(null)
                    setFiltro(categoria.id)
                  }}
                >
                  {categoria.nombre}
                </button>
              ))}
            </div>

            {elementos.length > 0 ? (
              <div className="galeria-cuadricula">

                {elementos.map((elemento, posicion) => (
                  <button
                    type="button"
                    key={elemento.id}
                    className="galeria-tarjeta"
                    aria-label={`Abrir ${elemento.titulo}`}
                    onClick={() => setIndice(posicion)}
                  >

                    <div className="galeria-portada">

                      {elemento.tipo === 'imagen' ? (
                        <img
                          src={elemento.ruta}
                          alt={elemento.titulo}
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div className="galeria-video-icono">
                          <Play size={48} />
                        </div>
                      )}

                      <span className="galeria-ampliar">
                        {elemento.tipo === 'imagen'
                          ? <Maximize2 size={18} />
                          : <Play size={18} />}
                      </span>

                    </div>

                    <div className="galeria-informacion">
                      <span>
                        {
                          categorias.find(
                            (categoria) =>
                              categoria.id === elemento.categoria,
                          )?.nombre
                        }
                      </span>

                      <h3>{elemento.titulo}</h3>
                    </div>

                  </button>
                ))}

              </div>
            ) : (
              <div className="galeria-vacia">
                <Image size={42} />
                <p>
                  Todavía no hay contenido en esta categoría.
                </p>
              </div>
            )}

          </>
        ) : (
          <div className="galeria-cuadricula">

            {pendientes.map(
              ({ icono: Icono, titulo, descripcion }) => (
                <article
                  className="galeria-tarjeta"
                  key={titulo}
                >

                  <div className="galeria-portada pendiente">
                    <Icono size={58} strokeWidth={1.4} />
                    <span>Próximamente</span>
                  </div>

                  <div className="galeria-informacion">
                    <h3>{titulo}</h3>
                    <p>{descripcion}</p>
                  </div>

                </article>
              ),
            )}

          </div>
        )}

      </div>

      <dialog
        ref={dialogo}
        className="galeria-visor"
        aria-labelledby="visor-titulo"
        onClose={() => setIndice(null)}
        onClick={(evento) => {
          if (evento.target === evento.currentTarget) {
            setIndice(null)
          }
        }}
      >

        {seleccionado && (
          <div className="visor-contenido">

            <div className="visor-cabecera">

              <div>
                <h3 id="visor-titulo">
                  {seleccionado.titulo}
                </h3>

                <span>
                  {(indice ?? 0) + 1} de {cantidad}
                </span>
              </div>

              <button
                type="button"
                className="visor-boton"
                aria-label="Cerrar visor"
                onClick={() => setIndice(null)}
                autoFocus
              >
                <X size={24} />
              </button>

            </div>

            <div className="visor-multimedia">

              {seleccionado.tipo === 'imagen' ? (
                <img
                  src={seleccionado.ruta}
                  alt={seleccionado.titulo}
                />
              ) : (
                <video
                  key={seleccionado.id}
                  src={seleccionado.ruta}
                  controls
                  playsInline
                  preload="metadata"
                >
                  Tu navegador no admite este video.
                </video>
              )}

            </div>

            {cantidad > 1 && (
              <div className="visor-navegacion">

                <button
                  type="button"
                  className="visor-boton"
                  aria-label="Recurso anterior"
                  onClick={() => mover(-1)}
                >
                  <ChevronLeft size={24} />
                </button>

                <button
                  type="button"
                  className="visor-boton"
                  aria-label="Recurso siguiente"
                  onClick={() => mover(1)}
                >
                  <ChevronRight size={24} />
                </button>

              </div>
            )}

          </div>
        )}

      </dialog>

    </section>
  )
}