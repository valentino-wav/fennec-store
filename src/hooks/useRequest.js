import { useEffect, useState } from 'react'

// Ejecuta una consulta asíncrona y expone sus estados: carga, error y datos.
// "request" debe ser una función estable (definida fuera del componente);
// con null no se consulta nada.
export function useRequest(request, param) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState(null)

  useEffect(() => {
    if (!request) return

    // Si el usuario cambia de vista antes de que llegue la respuesta, se descarta.
    let active = true
    const finish = (outcome) => active && setResult({ request, param, attempt, ...outcome })

    request(param).then(
      (data) => finish({ data, error: false }),
      () => finish({ data: null, error: true }),
    )

    return () => {
      active = false
    }
  }, [request, param, attempt])

  // El resultado solo vale si corresponde a la consulta actual.
  const isCurrent =
    result?.request === request && result?.param === param && result?.attempt === attempt

  return {
    data: isCurrent ? result.data : null,
    error: isCurrent && result.error,
    loading: !isCurrent,
    retry: () => setAttempt(attempt + 1),
  }
}
