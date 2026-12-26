function Loader({ text = 'Cargando...' }) {
  return (
    <div className="loader" role="status">
      <span className="loader-giro" aria-hidden="true" />
      <p>{text}</p>
    </div>
  )
}

export default Loader
