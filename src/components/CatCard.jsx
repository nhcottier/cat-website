import { useState } from 'react'
import { useFavouritesContext } from '../context/FavouritesContext'
import { useNameCat } from '../hooks/useNameCat'
import LoadingSpinner from './LoadingSpinner'
import './CatCard.css'

export default function CatCard({ cat, showSavedDate = false }) {
  const { isFavourited, toggleFavourite } = useFavouritesContext()
  const { getName, loading: naming, result: nameResult, error: nameError } = useNameCat()
  const [imgLoaded, setImgLoaded] = useState(false)

  const favourited = isFavourited(cat.id)

  const handleToggleFavourite = () => {
    toggleFavourite(
      cat,
      nameResult?.name ?? cat.aiName ?? null,
      nameResult?.personality ?? cat.aiPersonality ?? null
    )
  }

  const handleNameCat = () => {
    getName(cat.url)
  }

  const displayName = nameResult?.name ?? cat.aiName
  const displayPersonality = nameResult?.personality ?? cat.aiPersonality

  return (
    <article className="cat-card card">
      {/* Image */}
      <div className="cat-card__image-wrapper">
        {/* Shimmer skeleton shown while image loads */}
        {!imgLoaded && (
          <div className="cat-card__skeleton" aria-hidden="true" />
        )}

        <img
          src={cat.url}
          alt={displayName ? `${displayName} the cat` : 'A cat'}
          className={`cat-card__image${imgLoaded ? ' cat-card__image--loaded' : ''}`}
          onLoad={() => setImgLoaded(true)}
          loading="lazy"
        />

        {/* Hover overlay — buttons fade in on card hover */}
        <div className="cat-card__overlay">
          <div className="cat-card__overlay-actions">
            <button
              className="btn btn-orange cat-card__name-btn"
              onClick={handleNameCat}
              disabled={naming}
              title="Ask AI to name this cat"
            >
              {naming ? (
                <>
                  <LoadingSpinner />
                  <span>Thinking…</span>
                </>
              ) : (
                <>
                  <span>✨</span>
                  <span>{displayName ? 'Rename' : 'Name This Cat'}</span>
                </>
              )}
            </button>

            <button
              className={`cat-card__fav-btn${favourited ? ' cat-card__fav-btn--active' : ''}`}
              onClick={handleToggleFavourite}
              title={favourited ? 'Remove from favourites' : 'Add to favourites'}
              aria-label={favourited ? 'Remove from favourites' : 'Add to favourites'}
              aria-pressed={favourited}
            >
              {favourited ? '❤️' : '🤍'}
            </button>
          </div>
        </div>
      </div>

      {/* Breed tag — only present when Cat API returns breed data (breed filter active) */}
      {cat.breeds?.[0]?.name && (
        <div className="cat-card__breed-tag">
          {cat.breeds[0].name}
        </div>
      )}

      {/* AI name result */}
      {displayName && (
        <div className="cat-card__name-result">
          <p className="cat-card__ai-name">{displayName}</p>
          {displayPersonality && (
            <p className="cat-card__ai-personality">{displayPersonality}</p>
          )}
        </div>
      )}

      {/* Error state */}
      {nameError && (
        <p className="cat-card__error">Could not name this cat — try again.</p>
      )}

      {/* Saved date (shown in Favourites page) */}
      {showSavedDate && cat.savedAt && (
        <p className="cat-card__saved-date">
          Saved {new Date(cat.savedAt).toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          })}
        </p>
      )}
    </article>
  )
}
