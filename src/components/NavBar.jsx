import { Link, NavLink } from 'react-router-dom'
import logo from '../assets/img/fennec-logo.png'
import { categories } from '../utils/categories'
import CartWidget from './CartWidget'
import UserSession from './UserSession'

function NavBar() {
  return (
    <header className="site-header">
      <nav className="nav-principal" aria-label="Principal">
        <Link to="/" className="logo">
          <img src={logo} alt="Fennec Store, inicio" className="logo-img" />
        </Link>

        <ul className="menu">
          {categories.map((category) => (
            <li key={category.id}>
              <NavLink
                to={`/category/${category.id}`}
                className={({ isActive }) => (isActive ? 'activo' : undefined)}
              >
                {category.name}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="nav-acciones">
          <CartWidget />
          <UserSession />
        </div>
      </nav>
    </header>
  )
}

export default NavBar
