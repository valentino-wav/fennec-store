import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { createOrder } from '../services/orders'
import { getProductById } from '../services/products'
import { formatPrice } from '../utils/formatPrice'
import CheckoutForm from './CheckoutForm'
import Loader from './Loader'
import LoginForm from './LoginForm'
import Message from './Message'
import OrderConfirmation from './OrderConfirmation'

function Checkout() {
  const { user, loading } = useAuth()
  const { items, totalQuantity, totalPrice, syncItems, clearCart } = useCart()
  const [orderId, setOrderId] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  // El estado se actualiza recién en el próximo render; la ref bloquea al instante
  // y evita órdenes duplicadas si se hace doble clic.
  const isProcessing = useRef(false)

  // Va primero: después de comprar, el carrito está vacío.
  if (orderId) return <OrderConfirmation orderId={orderId} />

  if (loading) return <Loader text="Validando sesión..." />

  if (items.length === 0) {
    return (
      <Message
        title="Tu carrito está vacío"
        text={error || 'Agregá al menos un producto para finalizar la compra.'}
      >
        <Link to="/" className="btn-lima">
          Ver productos
        </Link>
      </Message>
    )
  }

  if (!user) {
    return <LoginForm intro="Ingresá para finalizar la compra. Tu carrito queda guardado." />
  }

  const handleConfirm = async (buyer) => {
    if (isProcessing.current) return
    isProcessing.current = true
    setError('')
    setSubmitting(true)

    try {
      // El carrito pudo quedar desactualizado: se compara con el catálogo.
      const products = await Promise.all(items.map(({ id }) => getProductById(id)))
      const outdated = items.filter((item, index) => {
        const product = products[index]
        return !product || product.price !== item.price || product.stock < item.quantity
      })

      if (outdated.length > 0) {
        syncItems(products.filter(Boolean))
        const names = outdated.map(({ name }) => name).join(', ')
        setError(`Cambió el precio o el stock de: ${names}. Actualizamos tu carrito, revisalo.`)
        return
      }

      const id = await createOrder({ user, buyer, items, total: totalPrice })
      setOrderId(id)
      clearCart()
    } catch {
      setError('No pudimos registrar la orden. Tu carrito sigue guardado, intentá de nuevo.')
    } finally {
      isProcessing.current = false
      setSubmitting(false)
    }
  }

  return (
    <section className="vista">
      <h1 className="vista-titulo">Finalizar compra</h1>

      <div className="carrito">
        <CheckoutForm onConfirm={handleConfirm} submitting={submitting} error={error} />

        <aside className="carrito-resumen" aria-label="Resumen de la compra">
          <ul className="checkout-productos">
            {items.map(({ id, name, price, quantity }) => (
              <li key={id} className="carrito-fila">
                <span>
                  {quantity} × {name}
                </span>
                <span>{formatPrice(price * quantity)}</span>
              </li>
            ))}
          </ul>
          <p className="carrito-fila">
            <span>Unidades</span>
            <span>{totalQuantity}</span>
          </p>
          <p className="carrito-fila carrito-total">
            <span>Total</span>
            <span>{formatPrice(totalPrice)}</span>
          </p>
          <Link to="/cart" className="btn-borde">
            Volver al carrito
          </Link>
        </aside>
      </div>
    </section>
  )
}

export default Checkout
