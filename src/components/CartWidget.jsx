import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function CartWidget() {
  const { totalQuantity } = useCart()

  return (
    <Link to="/cart" className="cart-widget" aria-label={`Ver carrito, unidades: ${totalQuantity}`}>
      <svg
        viewBox="0 0 24 24"
        width="26"
        height="26"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="9" cy="20" r="1.5" />
        <circle cx="18" cy="20" r="1.5" />
        <path d="M2 3h3l2.7 12.2a1 1 0 0 0 1 .8h9.1a1 1 0 0 0 1-.8L21 7H6" />
      </svg>
      {totalQuantity > 0 && <span className="cart-cantidad">{totalQuantity}</span>}
    </Link>
  )
}

export default CartWidget
