const formatter = new Intl.DateTimeFormat('es-AR', { dateStyle: 'long', timeStyle: 'short' })

export const formatDate = (date) => formatter.format(date)
