import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

interface Propiedades {
  children: ReactNode
  retraso?: number
}

export default function Aparecer({
  children,
  retraso = 0,
}: Propiedades) {
  const reducirMovimiento = useReducedMotion()

  return (
    <motion.div
      initial={
        reducirMovimiento
          ? false
          : { opacity: 0, y: 22 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once: true,
        amount: 'some',
      }}
      transition={{
        duration: reducirMovimiento ? 0 : 0.5,
        delay: reducirMovimiento ? 0 : retraso,
        ease: 'easeOut',
      }}
    >
      {children}
    </motion.div>
  )
}