import './Nosotros.css'

export default function Nosotros() {
  return (
    <section id="nosotros" className="seccion nosotros">
      <div className="contenedor nosotros-contenido">

        <div className="nosotros-imagen">
          <img
            src="/imagenes/blueht-icon.png"
            alt="Identidad de BlueHT"
            loading="lazy"
            width="240"
            height="240"
          />
        </div>

        <div className="nosotros-texto">
          <span className="etiqueta-seccion">
            Acerca del proyecto
          </span>

          <h2>Conoce BlueHT.</h2>

          <p>
            BlueHT nace como una iniciativa de investigación
            y desarrollo tecnológico orientada a explorar
            nuevas formas de gestionar eventos e interactuar
            con sus participantes.
          </p>

          <p>
            El proyecto reúne desarrollo de software,
            inteligencia artificial y robótica dentro
            de una propuesta integrada.
          </p>
        </div>

      </div>
    </section>
  )
}