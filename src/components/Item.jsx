import { Link } from 'react-router-dom'
import { formatPrice } from '../utils/formatPrice'

function Item({ product }) {
  const { id, name, price, image, stock } = product

  return (
    <article className="producto-card">
      <img src={image} alt="" className="producto-img" width="640" height="480" />
      <div className="producto-info">
        <h3>
          {/* El link se extiende por CSS a toda la tarjeta */}
          <Link to={`/item/${id}`}>{name}</Link>
        </h3>
        <p className="producto-precio">{formatPrice(price)}</p>
        {stock === 0 && <p className="producto-agotado">Sin stock</p>}
      </div>
    </article>
  )
}

export default Item
