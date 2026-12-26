import { useState } from 'react'
import FormField from './FormField'

const fields = {
  name: { label: 'Nombre y apellido', autoComplete: 'name' },
  phone: { label: 'Teléfono', type: 'tel', autoComplete: 'tel' },
  address: { label: 'Dirección de entrega', autoComplete: 'street-address' },
  city: { label: 'Ciudad', autoComplete: 'address-level2' },
  zip: { label: 'Código postal', autoComplete: 'postal-code' },
}

function validate(buyer) {
  const errors = {}

  for (const name of Object.keys(fields)) {
    if (!buyer[name]) errors[name] = 'Completá este campo.'
  }
  if (buyer.phone && buyer.phone.replace(/\D/g, '').length < 8) {
    errors.phone = 'Ingresá un teléfono con al menos 8 números.'
  }

  return errors
}

function CheckoutForm({ onConfirm, submitting, error }) {
  const [errors, setErrors] = useState({})

  const handleSubmit = (event) => {
    event.preventDefault()

    const form = event.currentTarget
    const data = new FormData(form)
    const buyer = Object.fromEntries(
      Object.keys(fields).map((name) => [name, data.get(name).trim()]),
    )

    const problems = validate(buyer)
    setErrors(problems)

    const [firstInvalid] = Object.keys(problems)
    if (firstInvalid) {
      form.elements[firstInvalid].focus()
      return
    }

    onConfirm(buyer)
  }

  const renderField = (name) => <FormField name={name} error={errors[name]} {...fields[name]} />

  return (
    <form className="formulario" onSubmit={handleSubmit} noValidate>
      {renderField('name')}
      {renderField('phone')}
      {renderField('address')}
      <div className="form-fila">
        {renderField('city')}
        {renderField('zip')}
      </div>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="btn-lima" disabled={submitting}>
        {submitting ? 'Procesando compra...' : 'Confirmar compra'}
      </button>
    </form>
  )
}

export default CheckoutForm
