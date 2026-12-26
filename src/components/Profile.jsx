import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useRequest } from '../hooks/useRequest'
import { getOrdersByUser } from '../services/orders'
import Loader from './Loader'
import LoginForm from './LoginForm'
import Message from './Message'
import OrderCard from './OrderCard'

function Profile() {
  const { user, loading: loadingSession } = useAuth()
  const { data: orders, error, loading, retry } = useRequest(user ? getOrdersByUser : null, user?.uid)

  if (loadingSession) return <Loader text="Validando sesión..." />
  if (!user) return <LoginForm intro="Ingresá para ver tu perfil y tus órdenes." />

  const renderOrders = () => {
    if (loading) return <Loader text="Cargando tus órdenes..." />

    if (error) {
      return (
        <Message
          as="h3"
          title="No pudimos cargar tus órdenes"
          text="Revisá tu conexión a internet e intentá de nuevo."
        >
          <button type="button" className="btn-lima" onClick={retry}>
            Reintentar
          </button>
        </Message>
      )
    }

    if (orders.length === 0) {
      return (
        <Message
          as="h3"
          title="Todavía no hiciste compras"
          text="Cuando completes una, la vas a encontrar acá."
        >
          <Link to="/" className="btn-lima">
            Ver productos
          </Link>
        </Message>
      )
    }

    return (
      <ul className="ordenes">
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </ul>
    )
  }

  return (
    <section className="vista perfil">
      <h1 className="vista-titulo">Mi perfil</h1>
      <p className="vista-intro">{user.email}</p>

      <h2 className="perfil-subtitulo">Mis órdenes</h2>
      {renderOrders()}
    </section>
  )
}

export default Profile
