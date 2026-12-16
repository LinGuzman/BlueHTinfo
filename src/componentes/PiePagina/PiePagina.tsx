import { enlacesNavegacion } from '../../datos/navegacion'
import './PiePagina.css'

const anioActual = new Date().getFullYear()

export default function PiePagina() {
  return (
    <footer className="pie-pagina">
      <div className="contenedor">

        <div className="pie-contenido">

          <div className="pie-identidad">
            <a href="#inicio" className="pie-marca">
              <img
                src="/imagenes/blueht-icon.png"
                alt=""
                width="42"
                height="42"
                loading="lazy"
              />
              <span>BlueHT</span>
            </a>

            <p>
              Tecnología, inteligencia artificial y robótica.
            </p>
          </div>

          <nav
            className="pie-enlaces"
            aria-label="Navegación del pie de página"
          >
            {enlacesNavegacion.map((enlace) => (
              <a
                key={enlace.destino}
                href={enlace.destino}
              >
                {enlace.nombre}
              </a>
            ))}

            <a href="#contacto">Contacto</a>
          </nav>

        </div>

        <div className="pie-inferior">
          <span>
            © {anioActual} BlueHT.
          </span>

          <span>
            Investigación y desarrollo tecnológico.
          </span>
        </div>

      </div>
    </footer>
  )
}