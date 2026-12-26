// Aviso reutilizable: vacíos, errores y páginas inexistentes.
// "children" recibe las acciones (links o botones) y "as" el nivel del título.
function Message({ title, text, children, as: Title = 'h1' }) {
  return (
    <div className="mensaje" role="status">
      <Title className="mensaje-titulo">{title}</Title>
      {text && <p className="mensaje-texto">{text}</p>}
      {children && <div className="mensaje-acciones">{children}</div>}
    </div>
  )
}

export default Message
