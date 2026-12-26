import { useState } from 'react'

function ItemCount({ stock, onAdd }) {
  const [quantity, setQuantity] = useState(1)

  return (
    <div className="agregar">
      <div className="contador" role="group" aria-label="Cantidad">
        <button
          type="button"
          onClick={() => setQuantity(quantity - 1)}
          disabled={quantity <= 1}
          aria-label="Restar uno"
        >
          −
        </button>
        <output>{quantity}</output>
        <button
          type="button"
          onClick={() => setQuantity(quantity + 1)}
          disabled={quantity >= stock}
          aria-label="Sumar uno"
        >
          +
        </button>
      </div>

      <button type="button" className="btn-lima" onClick={() => onAdd(quantity)}>
        Agregar al carrito
      </button>
    </div>
  )
}

export default ItemCount
