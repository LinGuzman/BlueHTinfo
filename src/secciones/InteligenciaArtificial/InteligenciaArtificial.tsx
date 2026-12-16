import { CheckCircle2, Bot, UserRound } from 'lucide-react'
import './InteligenciaArtificial.css'

export default function InteligenciaArtificial() {
  return (
    <section id="inteligencia-artificial" className="seccion fondo-gris">
      <div className="contenedor informativa-columnas">

        <div className="informativa-texto">
          <span className="etiqueta-seccion">
            Inteligencia artificial
          </span>

          <h2>Información mediante conversaciones.</h2>

          <p>
            BlueHT propone utilizar inteligencia artificial
            para interpretar consultas y facilitar el acceso
            a información relacionada con el evento.
          </p>

          <ul className="informativa-lista">
            <li>
              <CheckCircle2 size={20} />
              Interpretación de consultas en lenguaje natural.
            </li>

            <li>
              <CheckCircle2 size={20} />
              Respuestas basadas en el contexto disponible.
            </li>

            <li>
              <CheckCircle2 size={20} />
              Interacción mediante interfaces conversacionales.
            </li>
          </ul>
        </div>

        <div className="ia-conversacion">

          <div className="ia-cabecera">
            <img
              src="/imagenes/blueht-icon.png"
              alt=""
              width="38"
              height="38"
              loading="lazy"
            />

            <div>
              <strong>Asistente BlueHT</strong>
              <small>Ejemplo ilustrativo</small>
            </div>
          </div>

          <div className="ia-mensajes">

            <div className="ia-mensaje usuario">
              <div className="ia-burbuja">
                Hola, ¿a qué hora comienza la conferencia?
              </div>

              <UserRound size={23} />
            </div>

            <div className="ia-mensaje asistente">
              <Bot size={25} />

              <div className="ia-burbuja">
                ¡Hola! Según el programa de este ejemplo,
                la conferencia comienza a las 10:00 a. m.
              </div>
            </div>

            <div className="ia-mensaje usuario">
              <div className="ia-burbuja">
                ¿Dónde será?
              </div>

              <UserRound size={23} />
            </div>

            <div className="ia-mensaje asistente">
              <Bot size={25} />

              <div className="ia-burbuja">
                En el auditorio principal del evento.
              </div>
            </div>

          </div>

          <div className="ia-aviso">
            Conversación simulada con fines informativos.
          </div>

        </div>

      </div>
    </section>
  )
}