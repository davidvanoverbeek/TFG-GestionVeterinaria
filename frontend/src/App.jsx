import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import RutaProtegida from './components/RutaProtegida';
import RutaPublica from './components/RutaPublica';
import Login from './pages/Login';
import Registro from './pages/Registro';
import Mascotas from './pages/Mascotas';
import FichaMascota from './pages/FichaMascota';
import Calendario from './pages/Calendario';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route element={<RutaPublica />}>
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
        </Route>

        <Route element={<RutaProtegida />}>
          <Route path="/mascotas" element={<Mascotas />} />
          <Route path="/mascotas/:id" element={<FichaMascota />} />
          <Route path="/calendario" element={<Calendario />} />
        </Route>

        <Route path="/" element={<Navigate to="/mascotas" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}