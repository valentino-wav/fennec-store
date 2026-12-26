import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/formatPrice'
import CartItem from './CartItem'
import Message from './Message'

function Cart() {
  const { items, totalQuantity, totalPrice, removeItem, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <Message title="Tu carrito está vacío" text="Elegí un producto del catálogo para empezar.">
        <Link to="/" className="btn-lima">
          Ver productos
        </Link>
      </Message>
    )
  }

  return (
    <section className="vista">
      <h1 className="vista-titulo">Tu carrito</h1>

      <div className="carrito">
        <ul className="carrito-lista">
          {items.map((item) => (
            <CartItem key={item.id} item={item} onRemove={removeItem} />
          ))}
        </ul>

        <aside className="carrito-resumen" aria-label="Resumen de la compra">
          <p className="carrito-fila">
            <span>Unidades</span>
            <span>{totalQuantity}</span>
          </p>
          <p className="carrito-fila carrito-total">
            <span>Total</span>
            <span>{formatPrice(totalPrice)}</span>
          </p>
          <Link to="/checkout" className="btn-lima">
            Finalizar compra
          </Link>
          <Link to="/" className="btn-borde">
            Seguir comprando
          </Link>
          <button type="button" className="btn-texto" onClick={clearCart}>
            Vaciar carrito
          </button>
        </aside>
      </div>
    </section>
  )
}

export default Cart
