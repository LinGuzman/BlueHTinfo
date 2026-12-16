import { Monitor, BrainCircuit, Bot } from 'lucide-react'
import './Presentacion.css'

export default function Presentacion() {
  return (
    <section id="presentacion" className="seccion fondo-blanco">
      <div className="contenedor informativa-columnas">

        <div className="informativa-texto">
          <span className="etiqueta-seccion">
            Conoce BlueHT
          </span>

          <h2>Una nueva experiencia en eventos.</h2>

          <p>
            BlueHT es una propuesta tecnológica que busca
            integrar la gestión de eventos con herramientas
            de inteligencia artificial y robótica.
          </p>

          <p>
            Su propósito es facilitar el acceso a la
            información del evento y ofrecer nuevas
            alternativas de interacción entre los
            participantes y la tecnología.
          </p>
        </div>

        <div className="presentacion-diagrama">

          <div className="presentacion-centro">
            <img
              src="/imagenes/blueht-robot.png"
              alt="Prototipo robótico BlueHT"
              width="240"
              height="320"
              loading="lazy"
            />
            <strong>BlueHT</strong>
          </div>

          <div className="presentacion-elementos">
            <div>
              <Monitor size={25} />
              <span>Software</span>
            </div>

            <div>
              <BrainCircuit size={25} />
              <span>Inteligencia artificial</span>
            </div>

            <div>
              <Bot size={25} />
              <span>Robótica</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}