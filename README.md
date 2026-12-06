# 🐾 Sistema de Gestión de Mascotas

Aplicación web para llevar el control de la **vacunación, los tratamientos y el calendario de cuidados** de tus mascotas, accesible desde cualquier navegador y sin instalar nada.

Proyecto intermodular de 2.º de Desarrollo de Aplicaciones Web (DAW, modalidad online).

- **Aplicación:** https://tfg-gestion-veterinaria.vercel.app
- **API:** [URL de la API en Render]

> El plan gratuito de Render suspende el servicio tras un rato sin uso, por lo que la primera petición puede tardar cerca de un minuto en responder.

## Funcionalidades

- Registro e inicio de sesión de usuarios con autenticación JWT.
- Gestión de mascotas: alta, consulta, edición y baja.
- Historial de vacunación con fecha de aplicación y próxima dosis. Si hay próxima dosis, se crea automáticamente un evento en el calendario.
- Tratamientos médicos, comidas especiales u otros, con fechas de inicio y fin y estado «En curso» o «Finalizado».
- Calendario con operaciones completas (crear, ver, editar, eliminar y completar eventos), con cuadrícula mensual en escritorio y agenda en móvil, y listado de próximos eventos.
- Cada usuario solo puede acceder a sus propios datos.
- Diseño adaptable (mobile first) y medidas de accesibilidad con WCAG 2.1 AA como referencia.

## Tecnologías

| Capa | Tecnologías |
|---|---|
| Backend | Node.js 22, Express 4, Mongoose 8, JWT, bcrypt, dotenv, cors |
| Base de datos | MongoDB Atlas |
| Frontend | React 19, Vite, React Router 7, Context API, CSS propio (BEM) |
| Despliegue | Vercel (frontend), Render (API) |

## Arquitectura

Arquitectura cliente-servidor de tres capas: una SPA en React consume una API REST en Express que persiste los datos en MongoDB.

```
Cliente (React + Vite)  ──HTTP + JWT──▶  API (Node + Express)  ──Mongoose──▶  MongoDB Atlas
```

El proyecto es un monorepo con npm workspaces:

```
.
├── backend/
│   └── src/
│       ├── api/
│       │   ├── controllers/
│       │   ├── models/
│       │   └── routes/
│       ├── config/
│       ├── middlewares/
│       └── utils/
├── frontend/
│   └── src/
│       ├── api/          # cliente HTTP y llamadas a la API
│       ├── components/
│       ├── context/
│       ├── hooks/
│       ├── pages/
│       ├── styles/       # CSS separado por páginas
│       └── utils/
└── package.json          # scripts del monorepo
```

## Requisitos previos

- Node.js 22 o superior y npm
- Git
- Una base de datos MongoDB (por ejemplo, un clúster gratuito de MongoDB Atlas)

## Instalación y arranque

```bash
git clone https://github.com/davidvanoverbeek/TFG-GestionVeterinaria.git
cd TFG-GestionVeterinaria
npm install
```

Crea el archivo `backend/.env` a partir de `backend/.env.example` (ver variables más abajo) y arranca ambas partes a la vez:

```bash
npm run dev
```

- Cliente: http://localhost:5173
- API: http://localhost:8080

En desarrollo, Vite redirige al servidor las peticiones que empiezan por `/api`.

## Variables de entorno (`backend/.env`)

| Variable | Descripción | Ejemplo |
|---|---|---|
| `PORT` | Puerto de la API | `8080` |
| `MONGO_URI` | Cadena de conexión a MongoDB | `mongodb+srv://usuario:clave@cluster.mongodb.net/mascotas` |
| `JWT_SECRET` | Secreto con el que se firman los tokens | cadena larga y aleatoria |

El archivo `.env` no se sube al repositorio.

## Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Arranca la API y el cliente en paralelo |
| `npm run build --workspace=frontend` | Genera la versión de producción del cliente en `frontend/dist` |
| `npm start --workspace=gestion-mascotas` | Arranca solo la API |

## API REST

Todas las rutas cuelgan de `/api`. Salvo el registro y el inicio de sesión, requieren la cabecera `Authorization: Bearer <token>`.

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/api/usuarios/registro` | Crea una cuenta |
| POST | `/api/usuarios/login` | Inicia sesión y devuelve un token |
| GET | `/api/usuarios/perfil` | Datos del usuario |
| GET, POST | `/api/mascotas` | Lista y crea mascotas |
| GET, PUT, DELETE | `/api/mascotas/:id` | Consulta, edita o elimina una mascota |
| GET, POST | `/api/vacunas` | Lista (filtra con `?mascota=<id>`) y crea vacunas |
| GET, PUT, DELETE | `/api/vacunas/:id` | Consulta, edita o elimina una vacuna |
| GET, POST | `/api/tratamientos` | Lista (filtra con `?mascota=<id>`) y crea tratamientos |
| GET, PUT, DELETE | `/api/tratamientos/:id` | Consulta, edita o elimina un tratamiento |
| GET, POST | `/api/eventos` | Lista y crea eventos |
| GET | `/api/eventos/proximos` | Eventos futuros no completados |
| GET, PUT, DELETE | `/api/eventos/:id` | Consulta, edita o elimina un evento |

## Seguridad

- Contraseñas cifradas con bcrypt; nunca se devuelven al cliente.
- Autenticación con JWT de 7 días de caducidad.
- Control de propiedad en el servidor: cada operación sobre vacunas, tratamientos y eventos comprueba que la mascota pertenece al usuario del token.
- Borrado en cascada: al eliminar una mascota se eliminan sus vacunas, tratamientos y eventos.

## Despliegue

- **Frontend (Vercel):** directorio raíz `frontend`, comando `npm run build`, salida `dist`. El archivo `frontend/vercel.json` reenvía las peticiones `/api` a la API y redirige el resto a `index.html` para el enrutado de React.
- **API (Render):** servicio web de Node.js con las variables de entorno configuradas en el panel.
- **Base de datos:** MongoDB Atlas, con el acceso de red abierto por no disponer Render de IP fija en su plan gratuito.

## Limitaciones y trabajo futuro

- El token se guarda en `localStorage`; una cookie `httpOnly` sería más segura.
- Sin límite de intentos de inicio de sesión ni cabeceras Helmet.
- Sin pruebas automáticas ni notificaciones por correo.
- Al editar o eliminar una vacuna, el evento generado a partir de ella no se actualiza.

## Autor

David Antonio van Overbeek Crusells · Tutora: Susana Roldán Parra