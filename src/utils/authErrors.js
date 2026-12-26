const wrongCredentials = 'El email o la contraseña no son correctos.'

const messages = {
  'auth/invalid-credential': wrongCredentials,
  'auth/user-not-found': wrongCredentials,
  'auth/wrong-password': wrongCredentials,
  'auth/email-already-in-use': 'Ya existe una cuenta con ese email. Probá iniciar sesión.',
  'auth/invalid-email': 'El email no tiene un formato válido.',
  'auth/weak-password': 'La contraseña es muy débil. Usá al menos 6 caracteres.',
  'auth/user-disabled': 'Esta cuenta está deshabilitada.',
  'auth/too-many-requests': 'Hubo demasiados intentos. Esperá unos minutos y probá de nuevo.',
  'auth/network-request-failed': 'No pudimos conectarnos. Revisá tu conexión a internet.',
}

export const getAuthError = ({ code }) =>
  messages[code] ?? 'No pudimos completar la operación. Intentá de nuevo en unos minutos.'
