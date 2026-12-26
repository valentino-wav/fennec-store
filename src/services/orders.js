import {
  addDoc,
  collection,
  getDocsFromServer,
  query,
  serverTimestamp,
  where,
} from 'firebase/firestore'
import { db } from '../firebase/config'

const ordersRef = collection(db, 'orders')

// Guarda la orden y devuelve el ID que genera Firebase.
export async function createOrder({ user, buyer, items, total }) {
  const { id } = await addDoc(ordersRef, {
    userId: user.uid,
    userEmail: user.email,
    buyer,
    items: items.map(({ id, name, price, quantity }) => ({ id, name, price, quantity })),
    total,
    createdAt: serverTimestamp(),
  })
  return id
}

// Órdenes del usuario, de la más nueva a la más vieja. Se ordenan acá porque
// filtrar y ordenar en Firestore exigiría crear un índice.
export async function getOrdersByUser(userId) {
  const { docs } = await getDocsFromServer(query(ordersRef, where('userId', '==', userId)))
  return docs
    .map((snapshot) => ({
      id: snapshot.id,
      ...snapshot.data(),
      createdAt: snapshot.data().createdAt.toDate(),
    }))
    .sort((a, b) => b.createdAt - a.createdAt)
}
