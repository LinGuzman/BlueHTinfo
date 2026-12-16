import { ArrowUp } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import './Navegacion.css'

interface Propiedades {
  progreso: number
  mostrarRegreso: boolean
}

export default function Navegacion({
  progreso,
  mostrarRegreso,
}: Propiedades) {
  const reducirMovimiento = useReducedMotion()

  function regresarInicio() {
    window.scrollTo({
      top: 0,
      behavior: reducirMovimiento ? 'instant' : 'smooth',
    })
  }

  return (
    <>
      <div className="progreso-pagina" aria-hidden="true">
        <div
          className="progreso-pagina-barra"
          style={{ transform: `scaleX(${progreso / 100})` }}
        />
      </div>

      <AnimatePresence>
        {mostrarRegreso && (
          <motion.button
            type="button"
            className="regresar-inicio"
            aria-label="Regresar al inicio"
            title="Regresar al inicio"
            onClick={regresarInicio}
            initial={
              reducirMovimiento
                ? false
                : { opacity: 0, y: 15 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              reducirMovimiento
                ? { opacity: 0 }
                : { opacity: 0, y: 15 }
            }
            transition={{
              duration: reducirMovimiento ? 0 : 0.25,
            }}
          >
            <ArrowUp size={22} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}