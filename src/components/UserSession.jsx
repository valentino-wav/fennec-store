import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function UserSession() {
  const { user, loading, logout } = useAuth()

  // Evita mostrar "Ingresar" por un instante a quien ya tiene la sesión abierta.
  if (loading) return null

  if (!user) {
    return (
      <Link to="/login" className="btn-nav">
        Ingresar
      </Link>
    )
  }

  return (
    <div className="sesion">
      <Link
        to="/profile"
        className="sesion-perfil"
        title="Mi perfil"
        aria-label={`Mi perfil, ${user.email}`}
      >
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
        </svg>
        <span className="sesion-email">{user.email}</span>
      </Link>
      <button type="button" className="btn-nav" onClick={logout}>
        Salir
      </button>
    </div>
  )
}

export default UserSession
