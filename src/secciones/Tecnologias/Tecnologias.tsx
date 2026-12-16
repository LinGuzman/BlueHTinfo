import './Tecnologias.css'

const tecnologias = [
  'Desarrollo web',
  'Inteligencia artificial',
  'Internet de las cosas',
  'Robótica',
  'Procesamiento del lenguaje natural',
  'Interacción por voz',
]

export default function Tecnologias() {
  return (
    <section id="tecnologia" className="seccion tecnologias">
      <div className="contenedor">

        <div className="encabezado-seccion">
          <span className="etiqueta-seccion">
            Tecnología e innovación
          </span>

          <h2>La tecnología detrás de BlueHT.</h2>

          <p>
            Diferentes disciplinas tecnológicas orientadas
            a una experiencia de interacción integrada.
          </p>
        </div>

        <div className="tecnologias-listado">
          {tecnologias.map((tecnologia) => (
            <div
              className="tecnologia-elemento"
              key={tecnologia}
            >
              {tecnologia}
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}