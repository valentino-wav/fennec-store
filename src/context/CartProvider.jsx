import { useEffect, useState } from 'react'
import { CartContext } from './CartContext'

const STORAGE_KEY = 'fennec-cart'

// Recupera el carrito guardado. Si no hay nada o está dañado, empieza vacío.
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Sin almacenamiento disponible, el carrito sigue funcionando en memoria.
    }
  }, [items])

  const getItemQuantity = (id) => items.find((item) => item.id === id)?.quantity ?? 0

  // Si el producto ya estaba, suma la cantidad sin superar nunca el stock.
  const addItem = ({ id, name, price, image, stock }, quantity) => {
    setItems((current) => {
      const previous = current.find((item) => item.id === id)
      const total = Math.min((previous?.quantity ?? 0) + quantity, stock)
      const updated = { id, name, price, image, stock, quantity: total }

      return previous
        ? current.map((item) => (item.id === id ? updated : item))
        : [...current, updated]
    })
  }

  const removeItem = (id) => setItems((current) => current.filter((item) => item.id !== id))

  // Actualiza precio y stock con los datos del servidor. Quita lo que ya no se
  // puede comprar y baja las cantidades que superan el stock.
  const syncItems = (products) => {
    setItems((current) =>
      current.flatMap((item) => {
        const product = products.find(({ id }) => id === item.id)
        if (!product || product.stock < 1) return []

        const { name, price, image, stock } = product
        return { ...item, name, price, image, stock, quantity: Math.min(item.quantity, stock) }
      }),
    )
  }

  const clearCart = () => setItems([])

  const totalQuantity = items.reduce((total, item) => total + item.quantity, 0)
  const totalPrice = items.reduce((total, item) => total + item.price * item.quantity, 0)

  return (
    <CartContext
      value={{
        items,
        totalQuantity,
        totalPrice,
        getItemQuantity,
        addItem,
        removeItem,
        syncItems,
        clearCart,
      }}
    >
      {children}
    </CartContext>
  )
}

export default CartProvider
