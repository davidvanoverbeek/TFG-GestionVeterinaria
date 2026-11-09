import { request } from './client'

export const lista = (datos, clave) =>
  Array.isArray(datos) ? datos : datos?.[clave] ?? []

export const mascotasApi = {
  obtener: (id) => request(`/mascotas/${id}`),
  actualizar: (id, body) => request(`/mascotas/${id}`, { method: 'PUT', body }),
  borrar: (id) => request(`/mascotas/${id}`, { method: 'DELETE' }),
}

export const vacunasApi = {
  listar: (mascotaId) => request(`/vacunas/mascota/${mascotaId}`),
  crear: (body) => request('/vacunas', { method: 'POST', body }),
  actualizar: (id, body) => request(`/vacunas/${id}`, { method: 'PUT', body }),
  borrar: (id) => request(`/vacunas/${id}`, { method: 'DELETE' }),
}

export const tratamientosApi = {
  listar: (mascotaId) => request(`/tratamientos/mascota/${mascotaId}`),
  crear: (body) => request('/tratamientos', { method: 'POST', body }),
  actualizar: (id, body) => request(`/tratamientos/${id}`, { method: 'PUT', body }),
  borrar: (id) => request(`/tratamientos/${id}`, { method: 'DELETE' }),
}