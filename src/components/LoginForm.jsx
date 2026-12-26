import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getAuthError } from '../utils/authErrors'
import FormField from './FormField'
import Loader from './Loader'

// Se usa en /login y también dentro del checkout.
function LoginForm({ intro }) {
  const { user, loading, login } = useAuth()
  const { pathname, state } = useLocation()
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  // Vista a la que se vuelve después de autenticarse.
  const from = pathname === '/login' ? (state?.from ?? '/') : pathname

  if (loading) return <Loader text="Validando sesión..." />
  if (user) return <Navigate to={from} replace />

  const handleSubmit = async (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const email = data.get('email').trim()
    const password = data.get('password')

    if (!email || !password) {
      setError('Completá tu email y tu contraseña.')
      return
    }

    setError('')
    setSubmitting(true)
    try {
      await login(email, password)
    } catch (authError) {
      setError(getAuthError(authError))
      setSubmitting(false)
    }
  }

  return (
    <section className="vista vista-angosta">
      <h1 className="vista-titulo">Iniciar sesión</h1>
      {intro && <p className="vista-intro">{intro}</p>}

      <form className="formulario" onSubmit={handleSubmit} noValidate>
        <FormField label="Email" name="email" type="email" autoComplete="email" />
        <FormField
          label="Contraseña"
          name="password"
          type="password"
          autoComplete="current-password"
        />
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn-lima" disabled={submitting}>
          {submitting ? 'Ingresando...' : 'Ingresar'}
        </button>
      </form>

      <p className="form-alternativa">
        ¿No tenés cuenta?{' '}
        <Link to="/register" state={{ from }}>
          Creá una
        </Link>
      </p>
    </section>
  )
}

export default LoginForm
