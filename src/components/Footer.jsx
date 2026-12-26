import { Link } from 'react-router-dom'
import { categories } from '../utils/categories'

const year = new Date().getFullYear()

function Footer() {
  return (
    <footer className="site-footer">
      <p className="footer-marca">Fennec</p>

      <nav className="footer-nav" aria-label="Pie de página">
        <Link to="/">Inicio</Link>
        {categories.map((category) => (
          <Link key={category.id} to={`/category/${category.id}`}>
            {category.name}
          </Link>
        ))}
        <Link to="/profile">Mi perfil</Link>
      </nav>

      <p className="footer-copy">
        © {year} Fennec. Todos los derechos reservados.
      </p>
    </footer>
  )
}

export default Footer
