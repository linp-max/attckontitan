const API_BASE_URL = (import.meta.env.VITE_API_URL || 'https://attckontitan.onrender.com').replace(/\/+$/, '')

export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  })

  const responseText = await response.text()
  let data = null

  if (responseText) {
    try {
      data = JSON.parse(responseText)
    } catch {
      data = responseText
    }
  }

  if (!response.ok) {
    const message =
      typeof data === 'object' && data !== null
        ? data.message || data.error
        : data
    throw new Error(message || `Error HTTP ${response.status}`)
  }

  return data
}

export function getCollection(payload, resource) {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.data)) return payload.data
  if (Array.isArray(payload?.[resource])) return payload[resource]
  throw new Error(`La respuesta del endpoint /${resource} no contiene una lista válida.`)
}

export function getRecordId(record) {
  return record.idpublicacion ?? record.ideditorial ?? record.id ?? record.fabricante_id ?? record.articulo_id
}
