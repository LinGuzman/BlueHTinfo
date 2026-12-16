import { Monitor, BrainCircuit, Bot } from 'lucide-react'
import './Solucion.css'

const soluciones = [
  {
    icono: Monitor,
    titulo: 'Gestión digital',
    descripcion:
      'Centralización de la información y administración de eventos mediante una plataforma web.',
  },
  {
    icono: BrainCircuit,
    titulo: 'Inteligencia artificial',
    descripcion:
      'Consultas conversacionales y asistencia contextualizada con información del evento.',
  },
  {
    icono: Bot,
    titulo: 'Robótica',
    descripcion:
      'Integración de un asistente físico como canal de interacción con los participantes.',
  },
]

export default function Solucion() {
  return (
    <section id="solucion" className="seccion solucion">
      <div className="contenedor">

        <div className="encabezado-seccion">
          <span className="etiqueta-seccion">
            Nuestro ecosistema
          </span>

          <h2>Tres tecnologías, una solución.</h2>

          <p>
            BlueHT propone conectar la gestión de eventos
            con nuevas formas de interacción tecnológica.
          </p>
        </div>

        <div className="solucion-tarjetas">
          {soluciones.map((elemento) => {
            const Icono = elemento.icono

            return (
              <article
                key={elemento.titulo}
                className="solucion-tarjeta"
              >
                <div className="solucion-icono">
                  <Icono size={30} strokeWidth={1.7} />
                </div>

                <h3>{elemento.titulo}</h3>
                <p>{elemento.descripcion}</p>
              </article>
            )
          })}
        </div>

      </div>
    </section>
  )
}