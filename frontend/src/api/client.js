export async function request(url, options) {
  const response = await fetch(url, options)

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`)
  }

  return response
}

export async function requestList(url, signal) {
  const response = await request(url, { signal, cache: 'no-store' })
  const data = await response.json()

  if (!Array.isArray(data)) {
    throw new Error('Expected a list in the response.')
  }

  return data
}