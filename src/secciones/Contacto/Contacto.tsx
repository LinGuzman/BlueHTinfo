import {
  Mail,
  MessageCircle,
  Globe,
  Video,
  ArrowUpRight,
  Clock,
  MapPin,
  Music2,
} from 'lucide-react'

import { contactoBlueHT } from '../../datos/contacto'
import './Contacto.css'

export default function Contacto() {
  const mensajeWhatsApp = encodeURIComponent(
    'Hola, me gustaría conocer más información sobre BlueHT.',
  )

  const canales = [
    {
      nombre: 'Correo electrónico',
      detalle: contactoBlueHT.correo,
      icono: Mail,
      enlace: contactoBlueHT.correo
        ? `mailto:${contactoBlueHT.correo}?subject=${encodeURIComponent('Consulta sobre BlueHT')}`
        : '',
    },
    {
      nombre: 'WhatsApp',
      detalle: contactoBlueHT.whatsapp,
      icono: MessageCircle,
      enlace: contactoBlueHT.whatsapp
        ? `https://wa.me/${contactoBlueHT.whatsapp.replace(/\D/g, '')}?text=${mensajeWhatsApp}`
        : '',
    },
    {
      nombre: 'LinkedIn',
      detalle: 'Perfil profesional',
      icono: Globe,
      enlace: contactoBlueHT.linkedin,
    },
    {
      nombre: 'Instagram',
      detalle: 'Síguenos en Instagram',
      icono: Globe,
      enlace: contactoBlueHT.instagram,
    },
    {
      nombre: 'Facebook',
      detalle: 'Síguenos en Facebook',
      icono: Globe,
      enlace: contactoBlueHT.facebook,
    },
    {
      nombre: 'TikTok',
      detalle: 'Videos y novedades',
      icono: Music2,
      enlace: contactoBlueHT.tiktok,
    },
    {
      nombre: 'YouTube',
      detalle: 'Demostraciones y videos',
      icono: Video,
      enlace: contactoBlueHT.youtube,
    },
  ].filter((canal) => canal.enlace.trim() !== '')

  return (
    <section id="contacto" className="seccion contacto">
      <div className="contenedor contacto-contenido">

        <div className="contacto-identidad">
          <img
            src="/imagenes/blueht-icon.png"
            alt="BlueHT"
            width="85"
            height="85"
            loading="lazy"
          />
        </div>

        <span className="etiqueta-seccion">
          Conecta con BlueHT
        </span>

        <h2>Construyendo nuevas experiencias.</h2>

        <p>
          Conoce nuestro proyecto, sus avances
          y las posibilidades de colaboración.
          Estamos disponibles para responder tus consultas
          sobre BlueHT.
        </p>

        {canales.length > 0 && (
          <div className="contacto-canales">

            {canales.map(({ nombre, detalle, icono: Icono, enlace }) => (
              <a
                key={nombre}
                href={enlace}
                className="contacto-canal"
                target={
                  enlace.startsWith('mailto:')
                    ? undefined
                    : '_blank'
                }
                rel={
                  enlace.startsWith('mailto:')
                    ? undefined
                    : 'noopener noreferrer'
                }
              >
                <div className="contacto-canal-icono">
                  <Icono size={25} strokeWidth={1.8} />
                </div>

                <div className="contacto-canal-texto">
                  <strong>{nombre}</strong>
                  <small>{detalle}</small>
                </div>

                <ArrowUpRight
                  className="contacto-flecha"
                  size={18}
                />
              </a>
            ))}

          </div>
        )}

        {(contactoBlueHT.horario || contactoBlueHT.ubicacion) && (
          <div className="contacto-informacion">

            {contactoBlueHT.horario && (
              <div className="contacto-dato">
                <Clock size={25} />

                <div>
                  <strong>Horario de atención</strong>
                  <span>{contactoBlueHT.horario}</span>
                  <small>{contactoBlueHT.zonaHoraria}</small>
                </div>
              </div>
            )}

            {contactoBlueHT.ubicacion && (
              <div className="contacto-dato">
                <MapPin size={25} />

                <div>
                  <strong>Ubicación</strong>
                  <span>{contactoBlueHT.ubicacion}</span>
                </div>
              </div>
            )}

          </div>
        )}

      </div>
    </section>
  )
}