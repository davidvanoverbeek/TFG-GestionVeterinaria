export const DIAS = ['L', 'M', 'X', 'J', 'V', 'S', 'D']

export const TIPOS_EVENTO = [
  { valor: 'vacuna', texto: 'Vacuna', letra: 'V' },
  { valor: 'tratamiento', texto: 'Tratamiento', letra: 'T' },
  { valor: 'revision', texto: 'Revisión', letra: 'R' },
  { valor: 'otro', texto: 'Otro', letra: 'O' },
]

export const infoTipo = (valor) =>
  TIPOS_EVENTO.find((t) => t.valor === valor) ?? TIPOS_EVENTO[3]

// Día del evento tal como se guardó (YYYY-MM-DD)
export const claveEvento = (valor) => String(valor).slice(0, 10)

const pad = (n) => String(n).padStart(2, '0')

export const claveDeFecha = (d) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

// Semanas (lunes primero) que cubren el mes
export function semanasDelMes(año, mes) {
  const offset = (new Date(año, mes, 1).getDay() + 6) % 7
  const diasMes = new Date(año, mes + 1, 0).getDate()
  const total = Math.ceil((offset + diasMes) / 7)
  const semanas = []

  for (let s = 0; s < total; s++) {
    const semana = []
    for (let d = 0; d < 7; d++) {
      const f = new Date(año, mes, 1 - offset + s * 7 + d)
      semana.push({ clave: claveDeFecha(f), dia: f.getDate(), delMes: f.getMonth() === mes })
    }
    semanas.push(semana)
  }
  return semanas
}

const mayus = (t) => t.charAt(0).toUpperCase() + t.slice(1)

export const nombreMes = (año, mes) =>
  mayus(new Date(año, mes, 1).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' }))

export function etiquetaDia(clave) {
  const [a, m, d] = clave.split('-').map(Number)
  return mayus(
    new Date(a, m - 1, d).toLocaleDateString('es-ES', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    })
  )
}