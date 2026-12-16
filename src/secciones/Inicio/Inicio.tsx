import { ArrowRight, Sparkles, Bot, BrainCircuit, Monitor } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import Boton from '../../componentes/Boton/Boton'
import './Inicio.css'

export default function Inicio() {
  const reducirMovimiento = useReducedMotion()

  return (
    <section id="inicio" className="inicio">
      <div className="contenedor inicio-contenido">

        <motion.div
          className="inicio-texto"
          initial={reducirMovimiento ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducirMovimiento ? 0 : 0.6 }}
        >
          <div className="inicio-etiqueta">
            <Sparkles size={15} />
            Innovación para eventos
          </div>

          <h1>
            Tecnología que conecta.
            <span>Inteligencia que transforma.</span>
          </h1>

          <p>
            Una propuesta tecnológica que integra gestión de
            eventos, inteligencia artificial y robótica para
            transformar la experiencia de los participantes.
          </p>

          <div className="inicio-botones">
            <Boton href="#solucion">
              Descubrir BlueHT
              <ArrowRight size={18} />
            </Boton>

            <Boton href="#tecnologia" variante="secundario">
              Nuestra tecnología
            </Boton>
          </div>
        </motion.div>

        <motion.div
          className="inicio-visual"
          initial={reducirMovimiento ? false : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reducirMovimiento ? 0 : 0.7 }}
        >
          <div className="inicio-circulo circulo-uno" />
          <div className="inicio-circulo circulo-dos" />
          <div className="inicio-circulo circulo-tres" />

          <img
            className="inicio-logo"
            src="/imagenes/blueht-robot.png"
            alt="Prototipo robótico BlueHT"
            width="330"
            height="440"
            fetchPriority="high"
          />

          <div className="inicio-tarjeta tarjeta-ia">
            <BrainCircuit size={23} />
            <span>Inteligencia artificial</span>
          </div>

          <div className="inicio-tarjeta tarjeta-gestion">
            <Monitor size={23} />
            <span>Gestión digital</span>
          </div>

          <div className="inicio-tarjeta tarjeta-robot">
            <Bot size={23} />
            <span>Robótica</span>
          </div>

        </motion.div>

      </div>
    </section>
  )
}