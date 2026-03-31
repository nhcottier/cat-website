import { useState } from 'react'
import { nameCat } from '../services/claudeApi'

export function useNameCat() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [result, setResult] = useState(null) // { name, personality }

  const getName = async (imageUrl) => {
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const data = await nameCat(imageUrl)
      setResult(data)
      return data
    } catch (err) {
      setError(err.message)
      return null
    } finally {
      setLoading(false)
    }
  }

  return { getName, loading, error, result }
}
