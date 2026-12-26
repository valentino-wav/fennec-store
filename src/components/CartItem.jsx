import { Link } from 'react-router-dom'
import { formatPrice } from '../utils/formatPrice'

function CartItem({ item, onRemove }) {
  const { id, name, price, image, quantity } = item

  return (
    <li className="carrito-item">
      <img src={image} alt="" className="carrito-img" width="640" height="480" />

      <div className="carrito-datos">
        <h2>
          <Link to={`/item/${id}`}>{name}</Link>
        </h2>
        <p>Precio: {formatPrice(price)}</p>
        <p>Cantidad: {quantity}</p>
      </div>

      <div className="carrito-cierre">
        <p className="carrito-subtotal">{formatPrice(price * quantity)}</p>
        <button
          type="button"
          className="btn-texto"
          onClick={() => onRemove(id)}
          aria-label={`Eliminar ${name}`}
        >
          Eliminar
        </button>
      </div>
    </li>
  )
}

export default CartItem
