# Fennec Store

E-commerce de tecnología hecho con React, Firebase y Vite. Proyecto final del curso de React.

## Funcionalidades

- Catálogo y detalle de productos desde Cloud Firestore, con filtro por categoría.
- Carrito con control de stock, que se conserva al actualizar la página.
- Registro, inicio y cierre de sesión con Firebase Authentication.
- Checkout que muestra el login o el formulario de compra según la sesión.
- Órdenes guardadas en Firestore, con su ID como confirmación.
- Perfil con el historial de compras de cada usuario.

## Cómo ejecutarlo

1. Instalá las dependencias con `npm install`.
2. Copiá `.env.example` como `.env` y completá los datos de tu proyecto de Firebase.
3. Iniciá el servidor con `npm run dev`.

En Firebase hacen falta Authentication, con el método de correo y contraseña, y Firestore, con las reglas de `firestore.rules`.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Versión de producción en `dist/` |
| `npm run preview` | Sirve la versión de producción localmente |
| `npm run lint` | Revisión del código |
| `npm run seed` | Carga los productos iniciales. Requiere habilitar por un momento la escritura en `products` |

## Estructura

```
src/
  components/   vistas y componentes de la interfaz
  context/      estado global: sesión y carrito
  firebase/     conexión con Firebase
  hooks/        useRequest: carga, error y datos de cada consulta
  services/     consultas a Firestore: productos y órdenes
  styles/       SASS con la estética de Fennec
  utils/        formato de precios y fechas, categorías y mensajes de error
```
