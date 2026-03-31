import { useState, useEffect } from 'react'
import { useCatImages } from '../hooks/useCatImages'
import { fetchBreeds } from '../services/catApi'
import CatCard from '../components/CatCard'
import LoadingSpinner from '../components/LoadingSpinner'
import './GalleryPage.css'

const HAS_CAT_API_KEY = Boolean(import.meta.env.VITE_CAT_API_KEY)

export default function GalleryPage() {
  // Breed filter state
  const [breeds, setBreeds] = useState([])
  const [breedsLoading, setBreedsLoading] = useState(true)
  const [breedsError, setBreedsError] = useState(null)
  const [selectedBreed, setSelectedBreed] = useState('')

  // Fetch the full breed list once on mount
  useEffect(() => {
    let cancelled = false
    setBreedsLoading(true)
    fetchBreeds()
      .then((data) => {
        if (!cancelled) {
          // Sort alphabetically by name for a tidy dropdown
          setBreeds(data.sort((a, b) => a.name.localeCompare(b.name)))
        }
      })
      .catch((err) => {
        if (!cancelled) setBreedsError(err.message)
      })
      .finally(() => {
        if (!cancelled) setBreedsLoading(false)
      })
    return () => { cancelled = true }
  }, [])

  const { images, loading, initialLoading, error, loadMore } = useCatImages(12, selectedBreed)

  const selectedBreedName = breeds.find((b) => b.id === selectedBreed)?.name ?? ''

  return (
    <main className="page gallery-page">
      <div className="container">
        {/* Header */}
        <header className="gallery-page__header">
          <h1 className="page-title">Cat Gallery</h1>
          <p className="page-subtitle">
            Live cat photos from The Cat API. Hit "Name This Cat" to let AI dream up
            a personality, and heart the ones you love.
          </p>
          {!HAS_CAT_API_KEY && (
            <p className="api-notice" style={{ marginTop: '1rem' }}>
              <span>💡</span>
              Add a free Cat API key to your .env to load 12 cats at a time
            </p>
          )}
        </header>

        {/* Breed filter */}
        {!breedsError && (
          <div className="gallery-page__filter">
            <label htmlFor="breed-select" className="gallery-page__filter-label">
              Filter by breed
            </label>
            <div className="gallery-page__select-wrapper">
              <select
                id="breed-select"
                className={`gallery-page__select${selectedBreed ? ' gallery-page__select--active' : ''}`}
                value={selectedBreed}
                onChange={(e) => setSelectedBreed(e.target.value)}
                disabled={breedsLoading}
              >
                <option value="">
                  {breedsLoading ? 'Loading breeds…' : 'All breeds'}
                </option>
                {breeds.map((breed) => (
                  <option key={breed.id} value={breed.id}>
                    {breed.name}
                  </option>
                ))}
              </select>
              {/* Chevron icon rendered via CSS — no extra DOM needed beyond the wrapper */}
            </div>
            {selectedBreed && (
              <button
                className="gallery-page__filter-clear"
                onClick={() => setSelectedBreed('')}
                title="Clear breed filter"
              >
                Clear
              </button>
            )}
          </div>
        )}

        {/* Initial loading skeleton */}
        {initialLoading && (
          <div className="gallery-page__skeleton-grid">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="gallery-page__skeleton-card" aria-hidden="true">
                <div className="gallery-page__skeleton-image" />
                <div className="gallery-page__skeleton-body">
                  <div className="gallery-page__skeleton-line gallery-page__skeleton-line--wide" />
                  <div className="gallery-page__skeleton-line gallery-page__skeleton-line--narrow" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error state */}
        {error && !initialLoading && (
          <div className="empty-state">
            <div className="empty-state__icon">😿</div>
            <h2 className="empty-state__title">Something went wrong</h2>
            <p className="empty-state__text">{error}</p>
          </div>
        )}

        {/* Zero results for selected breed */}
        {!initialLoading && !error && images.length === 0 && selectedBreed && (
          <div className="empty-state">
            <div className="empty-state__icon">🔍</div>
            <h2 className="empty-state__title">No cats found for {selectedBreedName}</h2>
            <p className="empty-state__text">
              The Cat API doesn't have any tagged photos for this breed yet.
            </p>
            <button
              className="btn btn-secondary"
              style={{ marginTop: '1rem' }}
              onClick={() => setSelectedBreed('')}
            >
              Show all cats
            </button>
          </div>
        )}

        {/* Grid */}
        {!initialLoading && images.length > 0 && (
          <>
            <div className="gallery-page__grid">
              {images.map((cat, i) => (
                <div
                  key={`${cat.id}-${i}`}
                  className="gallery-page__card-wrapper fade-in"
                  style={{ animationDelay: `${(i % 12) * 0.05}s` }}
                >
                  <CatCard cat={cat} />
                </div>
              ))}
            </div>

            {/* Load more */}
            <div className="gallery-page__load-more">
              <button
                className="btn btn-primary gallery-page__load-btn"
                onClick={loadMore}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <LoadingSpinner />
                    <span>Loading cats…</span>
                  </>
                ) : (
                  <>
                    <span>🐾</span>
                    <span>Load More Cats</span>
                  </>
                )}
              </button>
              <p className="gallery-page__count">
                {images.length} cat{images.length !== 1 ? 's' : ''} loaded
                {selectedBreedName ? ` · ${selectedBreedName}` : ''}
              </p>
            </div>
          </>
        )}
      </div>
    </main>
  )
}
