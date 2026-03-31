import { Routes, Route } from 'react-router-dom'
import { FavouritesProvider } from './context/FavouritesContext'
import Nav from './components/Nav'
import HomePage from './pages/HomePage'
import HistoryPage from './pages/HistoryPage'
import GalleryPage from './pages/GalleryPage'
import FavouritesPage from './pages/FavouritesPage'

export default function App() {
  return (
    <FavouritesProvider>
      <Nav />
      <Routes>
        <Route path="/"           element={<HomePage />} />
        <Route path="/history"    element={<HistoryPage />} />
        <Route path="/gallery"    element={<GalleryPage />} />
        <Route path="/favourites" element={<FavouritesPage />} />
      </Routes>
    </FavouritesProvider>
  )
}
