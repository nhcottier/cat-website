import { createContext, useContext } from 'react'
import { useFavourites } from '../hooks/useFavourites'

const FavouritesContext = createContext(null)

export function FavouritesProvider({ children }) {
  const value = useFavourites()
  return (
    <FavouritesContext.Provider value={value}>
      {children}
    </FavouritesContext.Provider>
  )
}

export function useFavouritesContext() {
  const ctx = useContext(FavouritesContext)
  if (!ctx) throw new Error('useFavouritesContext must be used within FavouritesProvider')
  return ctx
}
