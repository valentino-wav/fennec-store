import { Link, useParams } from 'react-router-dom'
import { useRequest } from '../hooks/useRequest'
import { getProductById } from '../services/products'
import ItemDetail from './ItemDetail'
import Loader from './Loader'
import Message from './Message'

function ItemDetailContainer() {
  const { itemId } = useParams()
  const { data: product, error, loading, retry } = useRequest(getProductById, itemId)

  if (loading) return <Loader text="Cargando producto..." />

  if (error) {
    return (
      <Message
        title="No pudimos cargar el producto"
        text="Revisá tu conexión a internet e intentá de nuevo."
      >
        <button type="button" className="btn-lima" onClick={retry}>
          Reintentar
        </button>
      </Message>
    )
  }

  if (!product) {
    return (
      <Message
        title="Producto no encontrado"
        text="Puede que ya no esté a la venta o que el enlace sea incorrecto."
      >
        <Link to="/" className="btn-lima">
          Ver todos los productos
        </Link>
      </Message>
    )
  }

  return <ItemDetail product={product} />
}

export default ItemDetailContainer
