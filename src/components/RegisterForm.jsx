import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getAuthError } from '../utils/authErrors'
import FormField from './FormField'
import Loader from './Loader'

const MIN_PASSWORD_LENGTH = 6

function validate({ email, password, confirmation }) {
  if (!email || !password || !confirmation) return 'Completá todos los campos.'
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `La contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres.`
  }
  if (password !== confirmation) return 'Las contraseñas no coinciden.'
  return ''
}

function RegisterForm() {
  const { user, loading, register } = useAuth()
  const { state } = useLocation()
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const from = state?.from ?? '/'

  if (loading) return <Loader text="Validando sesión..." />
  if (user) return <Navigate to={from} replace />

  const handleSubmit = async (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const email = data.get('email').trim()
    const password = data.get('password')

    const problem = validate({ email, password, confirmation: data.get('confirmation') })
    setError(problem)
    if (problem) return

    setSubmitting(true)
    try {
      await register(email, password)
    } catch (authError) {
      setError(getAuthError(authError))
      setSubmitting(false)
    }
  }

  return (
    <section className="vista vista-angosta">
      <h1 className="vista-titulo">Crear cuenta</h1>

      <form className="formulario" onSubmit={handleSubmit} noValidate>
        <FormField label="Email" name="email" type="email" autoComplete="email" />
        <FormField
          label={`Contraseña (mínimo ${MIN_PASSWORD_LENGTH} caracteres)`}
          name="password"
          type="password"
          autoComplete="new-password"
        />
        <FormField
          label="Repetí la contraseña"
          name="confirmation"
          type="password"
          autoComplete="new-password"
        />
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn-lima" disabled={submitting}>
          {submitting ? 'Creando cuenta...' : 'Crear cuenta'}
        </button>
      </form>

      <p className="form-alternativa">
        ¿Ya tenés cuenta?{' '}
        <Link to="/login" state={{ from }}>
          Iniciá sesión
        </Link>
      </p>
    </section>
  )
}

export default RegisterForm
