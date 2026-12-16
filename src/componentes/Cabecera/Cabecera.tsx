import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { enlacesNavegacion } from '../../datos/navegacion'
import Boton from '../Boton/Boton'
import './Cabecera.css'

interface Propiedades {
  seccionActiva: string
}

export default function Cabecera({
  seccionActiva,
}: Propiedades) {
  const [menuAbierto, setMenuAbierto] = useState(false)

  useEffect(() => {
    if (!menuAbierto) return

    function cerrarConEscape(evento: KeyboardEvent) {
      if (evento.key === 'Escape') {
        setMenuAbierto(false)
        document.getElementById('boton-menu')?.focus()
      }
    }

    window.addEventListener('keydown', cerrarConEscape)

    return () => {
      window.removeEventListener('keydown', cerrarConEscape)
    }
  }, [menuAbierto])

  return (
    <header className="cabecera">
      <div className="contenedor cabecera-contenido">

        <a
          href="#inicio"
          className="cabecera-marca"
          aria-label="BlueHT - Inicio"
          onClick={() => setMenuAbierto(false)}
        >
          <img
            src="/imagenes/blueht-icon.png"
            alt=""
            width="45"
            height="45"
          />

          <span>BlueHT</span>
        </a>

        <nav
          id="navegacion-principal"
          aria-label="Navegación principal"
          className={`cabecera-menu ${menuAbierto ? 'abierto' : ''}`}
        >
          {enlacesNavegacion.map((enlace) => {
            const activa = seccionActiva === enlace.destino

            return (
              <a
                key={enlace.destino}
                href={enlace.destino}
                className={activa ? 'enlace-activo' : undefined}
                aria-current={activa ? 'location' : undefined}
                onClick={() => setMenuAbierto(false)}
              >
                {enlace.nombre}
              </a>
            )
          })}

          <a
            href="#contacto"
            className="cabecera-contacto-movil"
            aria-current={
              seccionActiva === '#contacto'
                ? 'location'
                : undefined
            }
            onClick={() => setMenuAbierto(false)}
          >
            Contacto
          </a>
        </nav>

        <div className="cabecera-accion">
          <Boton href="#contacto">Contacto</Boton>
        </div>

        <button
          id="boton-menu"
          type="button"
          className="cabecera-toggle"
          aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuAbierto}
          aria-controls="navegacion-principal"
          onClick={() => setMenuAbierto(!menuAbierto)}
        >
          {menuAbierto ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>
    </header>
  )
}