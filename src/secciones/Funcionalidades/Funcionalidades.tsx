import {
  CalendarDays,
  Users,
  Database,
  Mic,
  MessageCircle,
  Bot,
} from 'lucide-react'

const funcionalidades = [
  {
    icono: CalendarDays,
    titulo: 'Gestión de eventos',
    descripcion:
      'Organización y administración de la información correspondiente a los eventos.',
  },
  {
    icono: Users,
    titulo: 'Gestión de participantes',
    descripcion:
      'Administración de los datos asociados a los asistentes.',
  },
  {
    icono: Database,
    titulo: 'Conocimiento del evento',
    descripcion:
      'Organización de información que pueda utilizarse como contexto para la asistencia.',
  },
  {
    icono: Mic,
    titulo: 'Interacción por voz',
    descripcion:
      'Una alternativa de comunicación mediante consultas habladas.',
  },
  {
    icono: MessageCircle,
    titulo: 'Asistencia conversacional',
    descripcion:
      'Interpretación de consultas y generación de respuestas relacionadas con el evento.',
  },
  {
    icono: Bot,
    titulo: 'Integración robótica',
    descripcion:
      'Interacción con un dispositivo físico integrado al ecosistema BlueHT.',
  },
]

export default function Funcionalidades() {
  return (
    <section id="funcionalidades" className="seccion fondo-celeste">
      <div className="contenedor">

        <div className="encabezado-seccion">
          <span className="etiqueta-seccion">
            Capacidades propuestas
          </span>

          <h2>¿Qué integra BlueHT?</h2>

          <p>
            Funcionalidades orientadas a la administración
            y asistencia tecnológica en eventos.
          </p>
        </div>

        <div className="informativa-tarjetas">
          {funcionalidades.map(({ icono: Icono, titulo, descripcion }) => (
            <article className="informativa-tarjeta" key={titulo}>
              <div className="informativa-icono">
                <Icono size={28} strokeWidth={1.7} />
              </div>

              <h3>{titulo}</h3>
              <p>{descripcion}</p>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}