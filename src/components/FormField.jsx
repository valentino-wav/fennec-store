import { useId } from 'react'

// Campo de formulario con su etiqueta y su mensaje de error.
// El resto de las props (type, name, autoComplete...) va directo al input.
function FormField({ label, error, ...inputProps }) {
  const id = useId()

  return (
    <div className="form-grupo">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...inputProps}
      />
      {error && (
        <p id={`${id}-error`} className="form-error">
          {error}
        </p>
      )}
    </div>
  )
}

export default FormField
