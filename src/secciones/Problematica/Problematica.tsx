import { MessagesSquare, Files, Clock } from 'lucide-react'

const problemas = [
  {
    icono: MessagesSquare,
    titulo: 'Consultas repetitivas',
    descripcion:
      'Los participantes pueden necesitar información frecuente sobre horarios, actividades y organización del evento.',
  },
  {
    icono: Files,
    titulo: 'Información dispersa',
    descripcion:
      'La información puede encontrarse distribuida entre diferentes documentos, plataformas y canales de comunicación.',
  },
  {
    icono: Clock,
    titulo: 'Disponibilidad de atención',
    descripcion:
      'La atención presencial depende de la disponibilidad del personal encargado de orientar a los asistentes.',
  },
]

export default function Problematica() {
  return (
    <section id="problematica" className="seccion fondo-gris">
      <div className="contenedor">

        <div className="encabezado-seccion">
          <span className="etiqueta-seccion">
            El desafío
          </span>

          <h2>¿Qué buscamos resolver?</h2>

          <p>
            Identificamos oportunidades para mejorar
            el acceso a la información durante los eventos.
          </p>
        </div>

        <div className="informativa-tarjetas">
          {problemas.map(({ icono: Icono, titulo, descripcion }) => (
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