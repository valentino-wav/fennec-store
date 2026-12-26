import { Link } from 'react-router-dom'
import Message from './Message'

function NotFound() {
  return (
    <Message
      title="Página no encontrada"
      text="La dirección que abriste no existe o cambió de lugar."
    >
      <Link to="/" className="btn-lima">
        Volver al catálogo
      </Link>
    </Message>
  )
}

export default NotFound
