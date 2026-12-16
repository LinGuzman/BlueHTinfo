import { useEffect, useState } from 'react'
import { gruposSecciones } from '../datos/navegacion'

export default function useNavegacion() {
  const [seccionActiva, setSeccionActiva] = useState('#inicio')
  const [progreso, setProgreso] = useState(0)
  const [mostrarRegreso, setMostrarRegreso] = useState(false)

  useEffect(() => {
    let cuadro = 0

    function actualizar() {
      const posicion = window.scrollY

      const alturaTotal =
        document.documentElement.scrollHeight - window.innerHeight

      const porcentaje =
        alturaTotal > 0
          ? Math.min(100, Math.max(0, posicion / alturaTotal * 100))
          : 0

      setProgreso(porcentaje)
      setMostrarRegreso(posicion > 500)

      const secciones = document.querySelectorAll<HTMLElement>(
        'main section[id]',
      )

      let activa = '#inicio'

      const cabecera = document.querySelector('.cabecera')
      const limite = (cabecera?.getBoundingClientRect().height ?? 80) + 40

      secciones.forEach((seccion) => {
        if (seccion.getBoundingClientRect().top <= limite) {
          activa = gruposSecciones[seccion.id] ?? `#${seccion.id}`
        }
      })

      if (alturaTotal > 0 && posicion >= alturaTotal - 5) {
        activa = '#contacto'
      }

      setSeccionActiva(activa)
    }

    function solicitarActualizacion() {
      cancelAnimationFrame(cuadro)
      cuadro = requestAnimationFrame(actualizar)
    }

    actualizar()

    window.addEventListener('scroll', solicitarActualizacion, {
      passive: true,
    })

    window.addEventListener('resize', solicitarActualizacion)

    const observador = new ResizeObserver(solicitarActualizacion)
    observador.observe(document.body)

    return () => {
      cancelAnimationFrame(cuadro)
      observador.disconnect()
      window.removeEventListener('scroll', solicitarActualizacion)
      window.removeEventListener('resize', solicitarActualizacion)
    }
  }, [])

  return {
    seccionActiva,
    progreso,
    mostrarRegreso,
  }
}