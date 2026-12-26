import { Link, useParams } from 'react-router-dom'
import { useRequest } from '../hooks/useRequest'
import { getProducts, getProductsByCategory } from '../services/products'
import { categories } from '../utils/categories'
import Hero from './Hero'
import ItemList from './ItemList'
import Loader from './Loader'
import Message from './Message'

function ItemListContainer() {
  const { categoryId } = useParams()
  const category = categories.find(({ id }) => id === categoryId)
  const isUnknownCategory = Boolean(categoryId) && !category

  const fetchProducts = categoryId ? getProductsByCategory : getProducts
  const {
    data: products,
    error,
    loading,
    retry,
  } = useRequest(isUnknownCategory ? null : fetchProducts, categoryId)

  if (isUnknownCategory) {
    return (
      <Message title="Categoría no encontrada" text="No tenemos una categoría con ese nombre.">
        <Link to="/" className="btn-lima">
          Ver todos los productos
        </Link>
      </Message>
    )
  }

  const renderContent = () => {
    if (loading) return <Loader text="Cargando productos..." />

    if (error) {
      return (
        <Message
          as="h2"
          title="No pudimos cargar los productos"
          text="Revisá tu conexión a internet e intentá de nuevo."
        >
          <button type="button" className="btn-lima" onClick={retry}>
            Reintentar
          </button>
        </Message>
      )
    }

    if (products.length === 0) {
      return (
        <Message
          as="h2"
          title="Todavía no hay productos"
          text="Estamos por sumar novedades. Mientras tanto, mirá el resto del catálogo."
        >
          {category && (
            <Link to="/" className="btn-lima">
              Ver todos los productos
            </Link>
          )}
        </Message>
      )
    }

    return <ItemList products={products} />
  }

  return (
    <>
      {!category && <Hero />}
      <section className="vista" id="productos">
        {category ? (
          <h1 className="vista-titulo">{category.name}</h1>
        ) : (
          <h2 className="vista-titulo">Todos los productos</h2>
        )}
        {renderContent()}
      </section>
    </>
  )
}

export default ItemListContainer
