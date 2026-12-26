import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Al cambiar de vista, vuelve al inicio de la página.
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return null
}

export default ScrollToTop
