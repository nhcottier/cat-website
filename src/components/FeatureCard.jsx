import { Link } from 'react-router-dom'
import './FeatureCard.css'

export default function FeatureCard({ icon, title, description, to, accent, className, style }) {
  return (
    <Link
      to={to}
      className={`feature-card card${className ? ` ${className}` : ''}`}
      style={{ '--accent': accent, ...style }}
    >
      <div className="feature-card__icon-wrap">
        <span className="feature-card__icon">{icon}</span>
      </div>
      <h3 className="feature-card__title">{title}</h3>
      <p className="feature-card__description">{description}</p>
      <span className="feature-card__arrow" aria-hidden="true">Explore →</span>
    </Link>
  )
}
