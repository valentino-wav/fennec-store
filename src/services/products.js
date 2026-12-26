import {
  collection,
  doc,
  getDocFromServer,
  getDocsFromServer,
  query,
  where,
} from 'firebase/firestore'
import { db } from '../firebase/config'

// Se consulta siempre al servidor: sin conexión, Firestore devuelve un error
// en lugar de una lista vacía.
const productsRef = collection(db, 'products')

const toProduct = (snapshot) => ({ id: snapshot.id, ...snapshot.data() })

export async function getProducts() {
  const { docs } = await getDocsFromServer(productsRef)
  return docs.map(toProduct)
}

export async function getProductsByCategory(categoryId) {
  const { docs } = await getDocsFromServer(query(productsRef, where('category', '==', categoryId)))
  return docs.map(toProduct)
}

// Devuelve null si el producto no existe.
export async function getProductById(id) {
  const snapshot = await getDocFromServer(doc(productsRef, id))
  return snapshot.exists() ? toProduct(snapshot) : null
}
