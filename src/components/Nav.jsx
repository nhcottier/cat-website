import { NavLink } from 'react-router-dom'
import { useFavouritesContext } from '../context/FavouritesContext'
import './Nav.css'

export default function Nav() {
  const { favourites } = useFavouritesContext()

  return (
    <header className="nav">
      <div className="nav__inner container">
        <NavLink to="/" className="nav__logo">
          <span className="nav__logo-icon">🐾</span>
          <span className="nav__logo-text">Cat Lab</span>
        </NavLink>

        <nav className="nav__links" aria-label="Main navigation">
          <NavLink to="/" end className="nav__link">
            Home
          </NavLink>
          <NavLink to="/history" className="nav__link">
            History
          </NavLink>
          <NavLink to="/gallery" className="nav__link">
            Gallery
          </NavLink>
          <NavLink to="/favourites" className="nav__link nav__link--fav">
            <span>Favourites</span>
            {favourites.length > 0 && (
              <span className="nav__badge">{favourites.length}</span>
            )}
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
