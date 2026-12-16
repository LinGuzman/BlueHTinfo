import {
  UserRound,
  Monitor,
  BrainCircuit,
  Bot,
  ArrowRight,
} from 'lucide-react'

import './Funcionamiento.css'

const pasos = [
  {
    numero: '01',
    icono: UserRound,
    titulo: 'Organización',
    descripcion:
      'El organizador incorpora la información del evento.',
  },
  {
    numero: '02',
    icono: Monitor,
    titulo: 'Plataforma',
    descripcion:
      'El sistema organiza la información disponible.',
  },
  {
    numero: '03',
    icono: BrainCircuit,
    titulo: 'Inteligencia artificial',
    descripcion:
      'La IA interpreta la consulta utilizando el contexto disponible.',
  },
  {
    numero: '04',
    icono: Bot,
    titulo: 'Interacción',
    descripcion:
      'El asistente comunica una respuesta al participante.',
  },
]

export default function Funcionamiento() {
  return (
    <section id="funcionamiento" className="seccion fondo-blanco">
      <div className="contenedor">

        <div className="encabezado-seccion">
          <span className="etiqueta-seccion">
            El proceso
          </span>

          <h2>¿Cómo funciona BlueHT?</h2>

          <p>
            Flujo conceptual de la información,
            desde su organización hasta la interacción
            con los participantes.
          </p>
        </div>

        <div className="funcionamiento-pasos">
          {pasos.map((paso, indice) => {
            const Icono = paso.icono

            return (
              <article className="funcionamiento-paso" key={paso.numero}>

                <span className="funcionamiento-numero">
                  {paso.numero}
                </span>

                <div className="funcionamiento-icono">
                  <Icono size={32} strokeWidth={1.7} />
                </div>

                <h3>{paso.titulo}</h3>
                <p>{paso.descripcion}</p>

                {indice < pasos.length - 1 && (
                  <ArrowRight
                    className="funcionamiento-flecha"
                    size={23}
                    aria-hidden="true"
                  />
                )}
              </article>
            )
          })}
        </div>

      </div>
    </section>
  )
}