import { Link } from 'react-router-dom'

function OrderConfirmation({ orderId }) {
  return (
    <section className="mensaje" role="status">
      <h1 className="mensaje-titulo">¡Gracias por tu compra!</h1>
      <p className="mensaje-texto">Registramos tu orden. Este es tu número de orden:</p>
      <p className="orden-id">{orderId}</p>
      <div className="mensaje-acciones">
        <Link to="/profile" className="btn-lima">
          Ver mis órdenes
        </Link>
        <Link to="/" className="btn-borde">
          Volver al catálogo
        </Link>
      </div>
    </section>
  )
}

export default OrderConfirmation
