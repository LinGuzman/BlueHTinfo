import {
  Mic,
  Volume2,
  Wifi,
  CheckCircle2,
} from 'lucide-react'

import './Robotica.css'

export default function Robotica() {
  return (
    <section
      id="robotica"
      className="seccion fondo-blanco"
    >
      <div className="contenedor informativa-columnas">

        <div className="robotica-visual">

          <div className="robotica-anillo anillo-uno" />
          <div className="robotica-anillo anillo-dos" />

          <div className="robotica-centro">

            <img
              className="robotica-imagen"
              src="/imagenes/blueht-robot.png"
              alt="Representación del prototipo BlueHT"
              width="300"
              height="400"
              loading="lazy"
              decoding="async"
            />

          </div>

          <div className="robotica-elemento elemento-microfono">
            <Mic size={24} />
            <span>Entrada de voz</span>
          </div>

          <div className="robotica-elemento elemento-audio">
            <Volume2 size={24} />
            <span>Salida de audio</span>
          </div>

          <div className="robotica-elemento elemento-conexion">
            <Wifi size={24} />
            <span>Conectividad</span>
          </div>

          <span className="robotica-nota">
            Representación del prototipo BlueHT
          </span>

        </div>

        <div className="informativa-texto">

          <span className="etiqueta-seccion">
            Robótica e interacción
          </span>

          <h2>Conoce a BlueHT.</h2>

          <p>
            El componente robótico de BlueHT busca
            proporcionar un canal físico de interacción
            entre el sistema y los participantes del evento.
          </p>

          <ul className="informativa-lista">

            <li>
              <CheckCircle2 size={20} />
              Interacción mediante consultas por voz.
            </li>

            <li>
              <CheckCircle2 size={20} />
              Comunicación de respuestas mediante audio.
            </li>

            <li>
              <CheckCircle2 size={20} />
              Integración con los servicios del sistema.
            </li>

          </ul>

        </div>

      </div>
    </section>
  )
}