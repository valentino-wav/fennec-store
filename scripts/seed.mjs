// Carga inicial de productos en Firestore. Se ejecuta una sola vez, con la base
// en modo de prueba:  npm run seed
// Usa ids fijos, así que repetirlo actualiza los productos en lugar de duplicarlos.
import { initializeApp } from 'firebase/app'
import { doc, getFirestore, writeBatch } from 'firebase/firestore'

const products = [
  {
    id: 'teclado-dune-96',
    name: 'Teclado Dune 96',
    category: 'teclados',
    price: 189900,
    stock: 8,
    description:
      'Teclado mecánico con pad numérico en formato compacto. Switches táctiles intercambiables, retroiluminación verde y teclas de PBT que no se gastan con el uso.',
  },
  {
    id: 'teclado-oasis-tkl',
    name: 'Teclado Oasis TKL',
    category: 'teclados',
    price: 142500,
    stock: 12,
    description:
      'Mecánico sin pad numérico, para tener más lugar para el mouse. Switches lineales silenciosos y cable USB-C desmontable.',
  },
  {
    id: 'teclado-mini-60',
    name: 'Teclado Mini 60',
    category: 'teclados',
    price: 98900,
    stock: 5,
    description:
      'Formato 60% inalámbrico para escritorios chicos o para llevar en la mochila. Se conecta por Bluetooth a tres dispositivos y la batería dura hasta 40 horas.',
  },
  {
    id: 'mouse-vulpes-pro',
    name: 'Mouse Vulpes Pro',
    category: 'mouses',
    price: 87500,
    stock: 10,
    description:
      'Mouse inalámbrico de 62 gramos con sensor óptico de 26.000 DPI. Forma simétrica y dos botones laterales programables.',
  },
  {
    id: 'mouse-panal',
    name: 'Mouse Panal',
    category: 'mouses',
    price: 45900,
    stock: 15,
    description:
      'Carcasa perforada ultraliviana y cable flexible que no tironea. Sensor de 12.000 DPI, ideal para sesiones largas de juego.',
  },
  {
    id: 'mouse-ergo',
    name: 'Mouse Ergo',
    category: 'mouses',
    price: 69900,
    stock: 6,
    description:
      'Diseño ergonómico para mano derecha, con apoyo para el pulgar. Clic silencioso y rueda de precisión para recorrer código y planillas.',
  },
  {
    id: 'auriculares-eco-7',
    name: 'Auriculares Eco 7',
    category: 'auriculares',
    price: 124900,
    stock: 7,
    description:
      'Auriculares gamer con sonido envolvente 7.1 y micrófono con reducción de ruido. Vincha con orejas de zorro Fennec y almohadillas de espuma viscoelástica.',
  },
  {
    id: 'auriculares-silencio',
    name: 'Auriculares Silencio',
    category: 'auriculares',
    price: 215000,
    stock: 4,
    description:
      'Inalámbricos con cancelación activa de ruido, pensados para concentrarse. Hasta 35 horas de batería y carga rápida por USB-C.',
  },
  {
    id: 'auriculares-buds',
    name: 'Auriculares Buds',
    category: 'auriculares',
    price: 64900,
    stock: 0,
    description:
      'In-ear Bluetooth con estuche de carga. Resistentes a salpicaduras y con micrófono doble para llamadas claras.',
  },
  {
    id: 'monitor-horizonte-27',
    name: 'Monitor Horizonte 27"',
    category: 'monitores',
    price: 429900,
    stock: 6,
    description:
      'Panel IPS de 27 pulgadas con resolución QHD y 165 Hz. Base regulable en altura y colores calibrados de fábrica.',
  },
  {
    id: 'monitor-duna-34',
    name: 'Monitor Duna 34" curvo',
    category: 'monitores',
    price: 789000,
    stock: 3,
    description:
      'Ultrawide curvo de 34 pulgadas para trabajar con varias ventanas a la vez. Resolución WQHD, 144 Hz y conexión USB-C con carga.',
  },
  {
    id: 'monitor-nomade-16',
    name: 'Monitor Nómade 16"',
    category: 'monitores',
    price: 259900,
    stock: 9,
    description:
      'Monitor portátil Full HD de 16 pulgadas que se alimenta con un solo cable USB-C. Incluye funda que funciona como soporte.',
  },
]

const app = initializeApp({
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
})
const db = getFirestore(app)
const batch = writeBatch(db)

for (const { id, ...product } of products) {
  batch.set(doc(db, 'products', id), { ...product, image: `/products/${id}.svg` })
}

try {
  await batch.commit()
  console.log(`Listo: ${products.length} productos cargados.`)
  process.exit(0)
} catch (error) {
  console.error('No se pudieron cargar los productos:', error.message)
  process.exit(1)
}
