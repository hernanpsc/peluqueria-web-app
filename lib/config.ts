/**
 * Configuración central del sitio.
 * Editá estos valores o usá variables de entorno para personalizar el salón.
 *
 * Variables de entorno soportadas:
 *  - NEXT_PUBLIC_BOOKING_URL   -> URL del sistema de turnos Easy!Appointments
 *  - NEXT_PUBLIC_WHATSAPP      -> número de WhatsApp en formato internacional (sin +)
 *  - NEXT_PUBLIC_SITE_URL      -> URL pública del sitio (para SEO / metadata)
 */

export const SITE = {
  name: 'Lumière Studio',
  shortName: 'Lumière',
  tagline: 'Peluquería & Barbería Unisex',
  city: 'Buenos Aires',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://lumiere-studio.com.ar',
  phone: '+54 11 5555-1234',
  email: 'hola@lumiere-studio.com.ar',
  address: {
    street: 'Av. Santa Fe 2480, Recoleta',
    region: 'CABA',
    postalCode: 'C1123',
  },
  geo: {
    lat: -34.595,
    lng: -58.392,
  },
  hours: [
    { day: 'Lunes', value: 'Cerrado' },
    { day: 'Martes a Viernes', value: '09:00 – 20:00' },
    { day: 'Sábados', value: '09:00 – 18:00' },
    { day: 'Domingos', value: 'Cerrado' },
  ],
  social: {
    instagram: 'https://instagram.com/lumiere.studio',
    facebook: 'https://facebook.com/lumiere.studio',
  },
} as const

/** URL del sistema de reservas Easy!Appointments */
export const BOOKING_URL =
  process.env.NEXT_PUBLIC_BOOKING_URL ?? 'https://turnos.lumiere-studio.com.ar'

/**
 * Si querés embeber Easy!Appointments dentro de la web mediante un iframe en
 * lugar de redirigir, poné este flag en true. El iframe usa BOOKING_URL.
 */
export const USE_BOOKING_IFRAME = false

/** Número de WhatsApp (formato internacional sin "+") */
export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP ?? '5491155551234'

export const WHATSAPP_MESSAGE =
  'Hola! Me gustaría reservar un turno en Lumière Studio.'

export function whatsappLink(message: string = WHATSAPP_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const MAPS_QUERY = encodeURIComponent(
  `${SITE.name}, ${SITE.address.street}, ${SITE.city}`,
)
export const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`
export const MAPS_EMBED = `https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`
