# FoodAdmin 🍽️

Aplicación web administrativa para una plataforma de domicilios de comida. Consume la API REST
[api_react_native](https://github.com/yeison-bf/api_react_native) y permite administrar productos,
categorías, países, usuarios y roles.

Hecha con **HTML5, CSS3 y JavaScript puro**, usando **Fetch API** y **Axios**. Axios y Bootstrap 5 se cargan por CDN
(también los iconos de Bootstrap). Es una sola página (`index.html`): el login, el dashboard y los módulos se muestran
y se esconden con JavaScript, así que nunca se recarga la página.

## Integrantes

| Aprendiz | Módulos |
|---|---|
| Carol Estefani Cárdenas Rodríguez | Autenticación, dashboard, configuración HTTP, categorías y productos |
| Josué Córdoba | Países, usuarios y roles |

Ficha: 3573463 · Instructor: Yeison

## URL de la API

La URL base está en `assets/js/config/api.js`:

```js
const API_URL = "http://localhost:3001/api"
```

Si la API está en otro puerto o desplegada, solo se cambia esa línea.

## Cómo ejecutarlo

1. Descargar y configurar la API (este repositorio NO tiene la API, solo la consume):
   ```bash
   git clone https://github.com/yeison-bf/api_react_native.git
   cd api_react_native
   npm install
   copy .env.example .env      (en Windows; en Mac/Linux es cp)
   npm run dev
   ```
   La API queda en `http://localhost:3001` y la documentación en `http://localhost:3001/api/docs`.
2. Abrir esta carpeta (`foodadmin`) en VS Code y abrir `index.html` con **Live Server**.
3. Iniciar sesión con el administrador: `admin@fooddelivery.com` (la contraseña es la de `ADMIN_PASSWORD` en el `.env` de la API).

> ⚠️ No ejecutar `npm run seed`: borra los datos de la base que comparte toda la ficha.

**Si la API dice `querySrv ECONNREFUSED`** (pasa con Node 24 en Windows, que no resuelve el DNS de MongoDB Atlas):
crear en la carpeta de la API un archivo `dns-fix.js` con
`require("dns").setServers(["8.8.8.8", "1.1.1.1"])` y arrancarla así (PowerShell):
```powershell
$env:NODE_OPTIONS="--require ./dns-fix.js"; npm run dev
```

## ¿Dónde se usa Fetch y dónde Axios?

| Módulo | Fetch | Axios | Archivo |
|---|---|---|---|
| Login | POST `/auth/login` | | `services/authService.js` |
| Perfil | | GET `/auth/profile` (con `.then .catch .finally`) | `services/authService.js` |
| Dashboard | | GET de productos, categorías, países y usuarios con `Promise.all()` | `modules/auth.js` |
| Categorías | GET, GET por id, POST, PUT, DELETE | | `services/categoryService.js` |
| Productos | GET (con filtros), GET por id | POST, PUT, DELETE | `services/productService.js` |
| Países | | GET, GET por id, POST, PUT, DELETE | `services/countryService.js` |
| Usuarios | POST, PUT, DELETE | GET, GET por id | `services/userService.js` |
| Roles | GET `/users/roles` | | `services/roleService.js` |

En los formularios de productos también se usa `Promise.all()` para traer países (Axios) y categorías (Fetch) al mismo tiempo.

## Cómo se maneja el token

- Al iniciar sesión se guarda el `token` y los datos del usuario en `localStorage` (la contraseña **no** se guarda).
- En las peticiones protegidas el token se manda en la cabecera: `Authorization: Bearer <token>` (función `obtenerHeaders()` en `config/api.js`).
- Si la API responde **401** (sin token o token vencido) se cierra la sesión y se muestra el login.
- Si responde **403** (el rol no tiene permiso) se muestra un aviso.

## Estados de la interfaz

- Spinner mientras se hace cada petición y fila de "Cargando..." en las tablas.
- Mensaje cuando no hay registros.
- Notificaciones de éxito y error (toasts de Bootstrap).
- Validación de los formularios antes de enviar.
- Confirmación antes de eliminar (modal de Bootstrap).
- Si la API no deja eliminar una categoría o un país porque tiene productos (409), se le avisa al usuario.
- Si la API está apagada se muestra "No hay conexión con el servidor".
- Las tablas se actualizan sin recargar la página. Los formularios de crear y editar son ventanas modales.

## Estructura

```
foodadmin/
├── index.html
├── assets/
│   ├── css/
│   │   ├── styles.css
│   │   └── responsive.css
│   ├── js/
│   │   ├── config/
│   │   │   └── api.js
│   │   ├── services/
│   │   │   ├── authService.js
│   │   │   ├── productService.js
│   │   │   ├── categoryService.js
│   │   │   ├── countryService.js
│   │   │   ├── userService.js
│   │   │   └── roleService.js
│   │   ├── modules/
│   │   │   ├── auth.js
│   │   │   ├── products.js
│   │   │   ├── categories.js
│   │   │   ├── countries.js
│   │   │   ├── users.js
│   │   │   └── roles.js
│   │   ├── components/
│   │   │   ├── sidebar.js
│   │   │   ├── navbar.js
│   │   │   └── notifications.js
│   │   └── app.js
│   └── images/
└── README.md
```

## Ramas

`main` · `develop` · `feature/auth` · `feature/products` · `feature/categories` · `feature/countries` · `feature/users-roles` · `release/1.0.0` · etiqueta `v1.0.0`
