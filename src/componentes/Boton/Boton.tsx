import type { ReactNode } from 'react'
import './Boton.css'

interface Propiedades {
  href: string
  children: ReactNode
  variante?: 'primario' | 'secundario'
}

export default function Boton({
  href,
  children,
  variante = 'primario',
}: Propiedades) {
  return (
    <a
      href={href}
      className={`boton boton-${variante}`}
    >
      {children}
    </a>
  )
}