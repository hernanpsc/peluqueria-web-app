export type NavLink = {
  href: string
  label: string
}

export const navLinks: NavLink[] = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#galeria', label: 'Galería' },
  { href: '#transformaciones', label: 'Antes y Después' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#faq', label: 'FAQ' },
  { href: '#ubicacion', label: 'Ubicación' },
]

export type Service = {
  name: string
  description: string
  price?: string
  image: string
}

export const services: Service[] = [
  {
    name: 'Corte Femenino',
    description: 'Diseño de corte a medida según tu rostro y estilo de vida.',
    price: 'desde $9.500',
    image: '/services/corte-femenino.png',
  },
  {
    name: 'Corte Masculino',
    description: 'Cortes modernos y clásicos con terminación de precisión.',
    price: 'desde $7.000',
    image: '/services/corte-masculino.png',
  },
  {
    name: 'Lavado',
    description: 'Lavado profesional con masaje capilar relajante.',
    price: 'desde $3.000',
    image: '/services/lavado.png',
  },
  {
    name: 'Peinado',
    description: 'Peinados para el día a día o para ocasiones especiales.',
    price: 'desde $6.500',
    image: '/services/peinado.png',
  },
  {
    name: 'Brushing',
    description: 'Brushing con volumen, movimiento y brillo duradero.',
    price: 'desde $6.000',
    image: '/services/peinado.png',
  },
  {
    name: 'Coloración',
    description: 'Color profesional, cobertura de canas y tonos a tu gusto.',
    price: 'desde $14.000',
    image: '/services/coloracion.png',
  },
  {
    name: 'Mechas',
    description: 'Iluminá tu look con mechas dimensionales y naturales.',
    price: 'desde $18.000',
    image: '/services/balayage.png',
  },
  {
    name: 'Balayage',
    description: 'Degradé sutil y luminoso pintado a mano.',
    price: 'desde $22.000',
    image: '/services/balayage.png',
  },
  {
    name: 'Alisado',
    description: 'Alisado de keratina para un pelo sano, lacio y manejable.',
    price: 'desde $25.000',
    image: '/services/alisado.png',
  },
  {
    name: 'Tratamientos Capilares',
    description: 'Reparación profunda para devolverle vida a tu cabello.',
    price: 'desde $8.000',
    image: '/services/tratamiento.png',
  },
  {
    name: 'Nutrición Capilar',
    description: 'Hidratación intensiva con activos premium.',
    price: 'desde $9.000',
    image: '/services/tratamiento.png',
  },
  {
    name: 'Barbería',
    description: 'Corte y arreglo masculino con estilo y carácter.',
    price: 'desde $7.500',
    image: '/services/barberia.png',
  },
  {
    name: 'Perfilado de Barba',
    description: 'Diseño, perfilado y cuidado de la barba con toalla caliente.',
    price: 'desde $5.000',
    image: '/services/barberia.png',
  },
  {
    name: 'Eventos y Peinados Especiales',
    description: 'Recogidos y peinados de gala para tu gran día.',
    price: 'a consultar',
    image: '/services/eventos.png',
  },
]

export type GalleryItem = {
  src: string
  category: string
  alt: string
}

export const galleryCategories = [
  'Todos',
  'Mujer',
  'Hombre',
  'Coloración',
  'Mechas',
  'Balayage',
  'Alisados',
  'Barbería',
  'Eventos',
] as const

export const galleryItems: GalleryItem[] = [
  { src: '/gallery/mujer-1.png', category: 'Mujer', alt: 'Corte y peinado femenino moderno' },
  { src: '/gallery/balayage-1.png', category: 'Balayage', alt: 'Balayage caramelo en cabello largo' },
  { src: '/gallery/hombre-1.png', category: 'Hombre', alt: 'Corte masculino con fade y barba' },
  { src: '/gallery/coloracion-1.png', category: 'Coloración', alt: 'Coloración cobriza intensa' },
  { src: '/gallery/eventos-1.png', category: 'Eventos', alt: 'Recogido para evento especial' },
  { src: '/gallery/mechas-1.png', category: 'Mechas', alt: 'Mechas rubias dimensionales' },
  { src: '/gallery/barberia-1.png', category: 'Barbería', alt: 'Afeitado y arreglo de barba' },
  { src: '/gallery/alisado-1.png', category: 'Alisados', alt: 'Alisado con brillo espejo' },
  { src: '/services/coloracion.png', category: 'Coloración', alt: 'Aplicación de color con foils' },
  { src: '/services/balayage.png', category: 'Balayage', alt: 'Balayage rubio sun-kissed' },
  { src: '/services/corte-femenino.png', category: 'Mujer', alt: 'Corte femenino con brillo' },
  { src: '/services/eventos.png', category: 'Eventos', alt: 'Peinado de gala con trenzas' },
]

export type BeforeAfter = {
  title: string
  description: string
  before: string
  after: string
}

export const beforeAfter: BeforeAfter[] = [
  {
    title: 'Cambio de Color',
    description: 'De un castaño apagado a un chocolate intenso y luminoso.',
    before: '/before-after/color-before.png',
    after: '/before-after/color-after.png',
  },
  {
    title: 'Balayage',
    description: 'Iluminación natural pintada a mano para más dimensión.',
    before: '/before-after/balayage-before.png',
    after: '/before-after/balayage-after.png',
  },
  {
    title: 'Alisado',
    description: 'Domamos el frizz con un alisado de keratina sano y duradero.',
    before: '/before-after/alisado-before.png',
    after: '/before-after/alisado-after.png',
  },
  {
    title: 'Cambio de Look Completo',
    description: 'Corte y arreglo de barba para una transformación total.',
    before: '/before-after/look-before.png',
    after: '/before-after/look-after.png',
  },
]

export type Testimonial = {
  name: string
  role: string
  text: string
  rating: number
}

export const testimonials: Testimonial[] = [
  {
    name: 'Martina Ríos',
    role: 'Cliente desde 2021',
    text: 'El mejor balayage que me hice en mi vida. El equipo es súper profesional y el lugar es hermoso. Salí feliz.',
    rating: 5,
  },
  {
    name: 'Lucas Fernández',
    role: 'Cliente frecuente',
    text: 'Voy siempre por el corte y el arreglo de barba. Atención impecable y el resultado siempre es de diez.',
    rating: 5,
  },
  {
    name: 'Carolina Méndez',
    role: 'Novia 2024',
    text: 'Me peinaron para mi casamiento y fue todo perfecto. Entendieron exactamente lo que quería.',
    rating: 5,
  },
  {
    name: 'Diego Sosa',
    role: 'Cliente nuevo',
    text: 'Reservé el turno online en dos minutos y me atendieron puntual. Quedé muy conforme con el corte.',
    rating: 5,
  },
  {
    name: 'Valentina Pérez',
    role: 'Cliente desde 2022',
    text: 'El alisado me duró muchísimo y el pelo me quedó sanísimo. Recomiendo el salón totalmente.',
    rating: 5,
  },
  {
    name: 'Sofía Gutiérrez',
    role: 'Cliente frecuente',
    text: 'Ambiente relajado, café rico y profesionales que saben de color. Mi lugar de confianza.',
    rating: 5,
  },
]

export type Faq = {
  question: string
  answer: string
}

export const faqs: Faq[] = [
  {
    question: '¿Trabajan con turno?',
    answer:
      'Sí, trabajamos con turnos previos para garantizar una atención personalizada y sin esperas. Podés reservar online en segundos desde nuestra web.',
  },
  {
    question: '¿Aceptan tarjetas?',
    answer:
      'Aceptamos efectivo, transferencia, tarjetas de débito y crédito, y billeteras virtuales. Consultá por promociones bancarias vigentes.',
  },
  {
    question: '¿Atienden hombres y mujeres?',
    answer:
      'Somos un salón unisex. Atendemos a hombres y mujeres con servicios de peluquería, color y barbería especializada.',
  },
  {
    question: '¿Realizan coloraciones?',
    answer:
      'Sí. Hacemos coloración completa, cobertura de canas, mechas, balayage y técnicas de iluminación con productos premium.',
  },
  {
    question: '¿Cuánto dura un alisado?',
    answer:
      'Según el tipo de cabello, un alisado de keratina puede durar entre 3 y 5 meses. Te asesoramos sobre el cuidado para prolongar el resultado.',
  },
  {
    question: '¿D��nde están ubicados?',
    answer:
      'Estamos en Av. Santa Fe 2480, Recoleta, CABA. Contamos con fácil acceso en transporte público y estacionamiento cercano.',
  },
]
