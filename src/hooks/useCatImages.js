import { useState, useEffect, useCallback } from 'react'
import { fetchCats } from '../services/catApi'

export function useCatImages(limit = 12, breedId = '') {
  const [images, setImages] = useState([])
  const [page, setPage] = useState(0)
  const [loading, setLoading] = useState(false)
  const [initialLoading, setInitialLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(
    async (pageNum) => {
      setLoading(true)
      setError(null)
      try {
        const newImages = await fetchCats(limit, pageNum, breedId)
        if (pageNum === 0) {
          setImages(newImages)
        } else {
          setImages((prev) => [...prev, ...newImages])
        }
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
        setInitialLoading(false)
      }
    },
    [limit, breedId]
  )

  // Re-run on mount and whenever breedId changes; reset page & show skeleton again
  useEffect(() => {
    setPage(0)
    setImages([])
    setInitialLoading(true)
    load(0)
  }, [load])

  const loadMore = useCallback(() => {
    const nextPage = page + 1
    setPage(nextPage)
    load(nextPage)
  }, [page, load])

  return { images, loading, initialLoading, error, loadMore }
}
