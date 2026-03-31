const BASE = 'https://api.thecatapi.com/v1/images/search'
const BREEDS_BASE = 'https://api.thecatapi.com/v1/breeds'

function getHeaders() {
  const key = import.meta.env.VITE_CAT_API_KEY
  return key ? { 'x-api-key': key } : {}
}

export async function fetchCats(limit = 12, page = 0, breedId = '') {
  const headers = getHeaders()
  let url = `${BASE}?limit=${limit}&page=${page}&order=RAND`
  if (breedId) url += `&breed_ids=${breedId}`

  const res = await fetch(url, { headers })
  if (!res.ok) throw new Error(`Cat API error: ${res.status}`)

  const images = await res.json()
  // Filter out GIFs — Claude vision handles them inconsistently
  return images.filter((img) => !img.url.toLowerCase().endsWith('.gif'))
}

export async function fetchBreeds() {
  const headers = getHeaders()
  const res = await fetch(BREEDS_BASE, { headers })
  if (!res.ok) throw new Error(`Breeds API error: ${res.status}`)
  return res.json()
}
