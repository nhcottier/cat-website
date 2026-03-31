import { Link } from 'react-router-dom'
import { useFavouritesContext } from '../context/FavouritesContext'
import CatCard from '../components/CatCard'
import './FavouritesPage.css'

export default function FavouritesPage() {
  const { favourites } = useFavouritesContext()

  return (
    <main className="page favourites-page">
      <div className="container">
        {/* Header */}
        <header className="favourites-page__header">
          <h1 className="page-title">My Favourites</h1>
          {favourites.length > 0 && (
            <p className="page-subtitle">
              {favourites.length} {favourites.length === 1 ? 'cat' : 'cats'} saved to your collection.
              Stored right in your browser — they'll be here when you come back.
            </p>
          )}
        </header>

        {/* Empty state */}
        {favourites.length === 0 && (
          <div className="empty-state">
            <div className="empty-state__icon">🤍</div>
            <h2 className="empty-state__title">No favourites yet</h2>
            <p className="empty-state__text">
              Head to the gallery, find cats you love, and tap the heart button.
              They'll all appear here.
            </p>
            <Link to="/gallery" className="btn btn-primary">
              Browse the Gallery
            </Link>
          </div>
        )}

        {/* Grid */}
        {favourites.length > 0 && (
          <div className="favourites-page__grid">
            {favourites.map((cat, i) => (
              <div
                key={cat.id}
                className="fade-in"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <CatCard cat={cat} showSavedDate />
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
