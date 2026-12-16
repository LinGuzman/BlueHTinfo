import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { preguntasFrecuentes } from '../../datos/preguntas'
import './PreguntasFrecuentes.css'

export default function PreguntasFrecuentes() {
  const [abierta, setAbierta] = useState<string | null>(
    preguntasFrecuentes[0].id,
  )

  const reducirMovimiento = useReducedMotion()

  function alternar(id: string) {
    setAbierta((actual) => actual === id ? null : id)
  }

  return (
    <section
      id="preguntas"
      className="seccion preguntas-frecuentes"
    >
      <div className="contenedor preguntas-contenido">

        <div className="encabezado-seccion">
          <span className="etiqueta-seccion">
            Resolvemos tus dudas
          </span>

          <h2>Preguntas frecuentes.</h2>

          <p>
            Conoce más sobre BlueHT, su propósito
            y los componentes del proyecto.
          </p>
        </div>

        <div className="preguntas-listado">

          {preguntasFrecuentes.map((elemento) => {
            const activa = abierta === elemento.id

            const idBoton = `pregunta-${elemento.id}`
            const idRespuesta = `respuesta-${elemento.id}`

            return (
              <article
                key={elemento.id}
                className={
                  `pregunta-item ${activa ? 'activa' : ''}`
                }
              >

                <h3>
                  <button
                    id={idBoton}
                    type="button"
                    className="pregunta-boton"
                    aria-expanded={activa}
                    aria-controls={idRespuesta}
                    onClick={() => alternar(elemento.id)}
                  >
                    <span>{elemento.pregunta}</span>

                    <span
                      className="pregunta-icono"
                      aria-hidden="true"
                    >
                      {activa
                        ? <Minus size={20} />
                        : <Plus size={20} />}
                    </span>
                  </button>
                </h3>

                <motion.div
                  id={idRespuesta}
                  role="region"
                  aria-labelledby={idBoton}
                  aria-hidden={!activa}
                  className="pregunta-respuesta"
                  initial={false}
                  animate={{
                    height: activa ? 'auto' : 0,
                    opacity: activa ? 1 : 0,
                  }}
                  transition={{
                    duration: reducirMovimiento ? 0 : 0.25,
                    ease: 'easeInOut',
                  }}
                >
                  <p>{elemento.respuesta}</p>
                </motion.div>

              </article>
            )
          })}

        </div>

      </div>
    </section>
  )
}