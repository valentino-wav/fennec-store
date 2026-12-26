import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { categories } from '../utils/categories'
import { formatPrice } from '../utils/formatPrice'
import ItemCount from './ItemCount'

function ItemDetail({ product }) {
  const { id, name, description, price, image, stock } = product
  const category = categories.find((item) => item.id === product.category)

  const { addItem, getItemQuantity } = useCart()
  const [lastAdded, setLastAdded] = useState(0)

  // Lo que ya está en el carrito también cuenta para el tope de stock.
  const inCart = getItemQuantity(id)
  const available = Math.max(stock - inCart, 0)

  const handleAdd = (quantity) => {
    addItem(product, quantity)
    setLastAdded(quantity)
  }

  return (
    <article className="vista detalle">
      <img src={image} alt={name} className="detalle-img" width="640" height="480" />

      <div>
        {category && (
          <Link to={`/category/${category.id}`} className="detalle-categoria">
            {category.name}
          </Link>
        )}
        <h1 className="detalle-titulo">{name}</h1>
        <p className="detalle-precio">{formatPrice(price)}</p>
        <p className="detalle-descripcion">{description}</p>
        <p className="detalle-stock">
          {stock > 0 ? `Stock disponible: ${stock}` : 'Sin stock por el momento'}
        </p>

        {/* La key reinicia la cantidad a 1 después de agregar */}
        {available > 0 && <ItemCount key={inCart} stock={available} onAdd={handleAdd} />}

        {inCart > 0 && (
          <div className="detalle-carrito">
            <p role="status">
              {lastAdded > 0 && `Agregaste ${lastAdded}. `}
              {available > 0
                ? `Tenés ${inCart} en el carrito.`
                : `Tenés ${inCart} en el carrito, todo el stock disponible.`}
            </p>
            <Link to="/cart" className="btn-borde">
              Ir al carrito
            </Link>
          </div>
        )}
      </div>
    </article>
  )
}

export default ItemDetail
