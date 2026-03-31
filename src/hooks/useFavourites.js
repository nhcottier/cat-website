import { useState, useEffect } from 'react'

const STORAGE_KEY = 'catlab_favourites'

export function useFavourites() {
  const [favourites, setFavourites] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites))
    } catch {
      // localStorage quota exceeded — silently ignore
    }
  }, [favourites])

  const isFavourited = (id) => favourites.some((f) => f.id === id)

  const toggleFavourite = (cat, aiName = null, aiPersonality = null) => {
    setFavourites((prev) => {
      if (prev.some((f) => f.id === cat.id)) {
        return prev.filter((f) => f.id !== cat.id)
      }
      return [
        ...prev,
        {
          id: cat.id,
          url: cat.url,
          width: cat.width,
          height: cat.height,
          savedAt: new Date().toISOString(),
          ...(aiName && { aiName }),
          ...(aiPersonality && { aiPersonality }),
        },
      ]
    })
  }

  return { favourites, isFavourited, toggleFavourite }
}
