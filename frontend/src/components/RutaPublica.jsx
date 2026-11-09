import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function RutaPublica() {
  const { usuario } = useAuth()
  return usuario ? <Navigate to="/mascotas" replace /> : <Outlet />
}