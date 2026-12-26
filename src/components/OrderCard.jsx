import { formatDate } from '../utils/formatDate'
import { formatPrice } from '../utils/formatPrice'

function OrderCard({ order }) {
  const { id, createdAt, items, buyer, total } = order

  return (
    <li className="orden">
      <div className="orden-encabezado">
        <h3>{formatDate(createdAt)}</h3>
        <p>Orden {id}</p>
      </div>

      <ul className="orden-productos">
        {items.map((item) => (
          <li key={item.id} className="carrito-fila">
            <span>
              {item.quantity} × {item.name}
            </span>
            <span>{formatPrice(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>

      <p className="carrito-fila carrito-total">
        <span>Total</span>
        <span>{formatPrice(total)}</span>
      </p>
      <p className="orden-entrega">
        Entrega a {buyer.name}: {buyer.address}, {buyer.city} ({buyer.zip})
      </p>
    </li>
  )
}

export default OrderCard
