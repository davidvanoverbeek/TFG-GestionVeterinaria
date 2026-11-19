import { request } from './client'

<<<<<<< HEAD
=======
// Las respuestas pueden venir como array o como { clave: [...] }
>>>>>>> bf4d116 (feat: calendario)
export const lista = (datos, clave) =>
  Array.isArray(datos) ? datos : datos?.[clave] ?? []

export const mascotasApi = {
  obtener: (id) => request(`/mascotas/${id}`),
  actualizar: (id, body) => request(`/mascotas/${id}`, { method: 'PUT', body }),
  borrar: (id) => request(`/mascotas/${id}`, { method: 'DELETE' }),
}

export const vacunasApi = {
<<<<<<< HEAD
  listar: (mascotaId) => request(`/vacunas/mascota/${mascotaId}`),
=======
  listar: (mascotaId) => request(`/vacunas?mascota=${mascotaId}`),
>>>>>>> bf4d116 (feat: calendario)
  crear: (body) => request('/vacunas', { method: 'POST', body }),
  actualizar: (id, body) => request(`/vacunas/${id}`, { method: 'PUT', body }),
  borrar: (id) => request(`/vacunas/${id}`, { method: 'DELETE' }),
}

export const tratamientosApi = {
<<<<<<< HEAD
  listar: (mascotaId) => request(`/tratamientos/mascota/${mascotaId}`),
  crear: (body) => request('/tratamientos', { method: 'POST', body }),
  actualizar: (id, body) => request(`/tratamientos/${id}`, { method: 'PUT', body }),
  borrar: (id) => request(`/tratamientos/${id}`, { method: 'DELETE' }),
=======
  listar: (mascotaId) => request(`/tratamientos?mascota=${mascotaId}`),
  crear: (body) => request('/tratamientos', { method: 'POST', body }),
  actualizar: (id, body) => request(`/tratamientos/${id}`, { method: 'PUT', body }),
  borrar: (id) => request(`/tratamientos/${id}`, { method: 'DELETE' }),
}

export const eventosApi = {
  listar: () => request('/eventos'),
  proximos: () => request('/eventos/proximos'),
  crear: (body) => request('/eventos', { method: 'POST', body }),
  actualizar: (id, body) => request(`/eventos/${id}`, { method: 'PUT', body }),
  borrar: (id) => request(`/eventos/${id}`, { method: 'DELETE' }),
>>>>>>> bf4d116 (feat: calendario)
}