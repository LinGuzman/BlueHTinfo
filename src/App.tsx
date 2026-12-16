import Cabecera from './componentes/Cabecera/Cabecera'
import PiePagina from './componentes/PiePagina/PiePagina'
import Aparecer from './componentes/Animacion/Aparecer'
import Navegacion from './componentes/Navegacion/Navegacion'

import useNavegacion from './hooks/useNavegacion'

import Inicio from './secciones/Inicio/Inicio'
import Presentacion from './secciones/Presentacion/Presentacion'
import Problematica from './secciones/Problematica/Problematica'
import Solucion from './secciones/Solucion/Solucion'
import Funcionalidades from './secciones/Funcionalidades/Funcionalidades'
import Funcionamiento from './secciones/Funcionamiento/Funcionamiento'
import InteligenciaArtificial from './secciones/InteligenciaArtificial/InteligenciaArtificial'
import Robotica from './secciones/Robotica/Robotica'
import Tecnologias from './secciones/Tecnologias/Tecnologias'
import Demostracion from './secciones/Demostracion/Demostracion'
import Nosotros from './secciones/Nosotros/Nosotros'
import PreguntasFrecuentes from './secciones/PreguntasFrecuentes/PreguntasFrecuentes'
import Contacto from './secciones/Contacto/Contacto'

import './estilos/informativas.css'

function App() {
  const {
    seccionActiva,
    progreso,
    mostrarRegreso,
  } = useNavegacion()

  return (
    <>
      <a className="saltar-contenido" href="#contenido-principal">
        Saltar al contenido principal
      </a>

      <Cabecera seccionActiva={seccionActiva} />

      <Navegacion
        progreso={progreso}
        mostrarRegreso={mostrarRegreso}
      />

      <main id="contenido-principal" tabIndex={-1}>
        <Inicio />

        <Aparecer>
          <Presentacion />
        </Aparecer>

        <Aparecer>
          <Problematica />
        </Aparecer>

        <Aparecer>
          <Solucion />
        </Aparecer>

        <Aparecer>
          <Funcionalidades />
        </Aparecer>

        <Aparecer>
          <Funcionamiento />
        </Aparecer>

        <Aparecer>
          <InteligenciaArtificial />
        </Aparecer>

        <Aparecer>
          <Robotica />
        </Aparecer>

        <Aparecer>
          <Tecnologias />
        </Aparecer>

        <Aparecer>
          <Demostracion />
        </Aparecer>

        <Aparecer>
          <Nosotros />
        </Aparecer>

        <Aparecer>
          <PreguntasFrecuentes />
        </Aparecer>

        <Aparecer>
          <Contacto />
        </Aparecer>
      </main>

      <PiePagina />
    </>
  )
}

export default App