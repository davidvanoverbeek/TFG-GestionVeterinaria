   export default function RutaPublica() {
     const { usuario } = useAuth()
     return usuario ? <Navigate to="/mascotas" replace /> : <Outlet />
   }