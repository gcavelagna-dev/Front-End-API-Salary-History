const BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api').replace(/\/$/, '')

export class ApiError extends Error {
  constructor(message, status, payload) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.payload = payload
  }
}

async function request(path, options = {}) {
  const { method = 'GET', body, query } = options

  const url = new URL(`${BASE_URL}${path}`)
  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        url.searchParams.set(key, value)
      }
    })
  }

  let response
  try {
    response = await fetch(url, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new ApiError('Unable to reach the API. Check that the server is running.', 0)
  }

  if (response.status === 204) return null

  const contentType = response.headers.get('content-type') || ''
  const payload = contentType.includes('application/json') ? await response.json().catch(() => null) : null

  if (!response.ok) {
    const message =
      (payload && (payload.message || payload.error || payload.detail)) ||
      `Request failed with status ${response.status}.`
    throw new ApiError(message, response.status, payload)
  }

  return payload
}

export const usersApi = {
  list: ({ page, search } = {}) => request('/users', { query: { page, search } }),
  groupedByRole: () => request('/users/grouped-by-role'),
  create: (payload) => request('/users', { method: 'POST', body: payload }),
  update: (id, payload) => request(`/users/${id}`, { method: 'PUT', body: payload }),
  remove: (id) => request(`/users/${id}`, { method: 'DELETE' }),
  applyWageRaise: (id, payload) => request(`/users/${id}/wage-raise`, { method: 'PUT', body: payload }),
  changeJobRole: (id, payload) => request(`/users/${id}/job-role`, { method: 'PATCH', body: payload }),
}
