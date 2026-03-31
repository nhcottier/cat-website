import { useEffect, useRef, useState } from 'react'
import './TimelineItem.css'

export default function TimelineItem({ event, index }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const isLeft = index % 2 === 0

  return (
    <div
      ref={ref}
      className={`timeline-item${visible ? ' timeline-item--visible' : ''}${isLeft ? ' timeline-item--left' : ' timeline-item--right'}`}
      style={{ '--delay': `${index * 0.08}s` }}
    >
      {/* Year badge — always on the line */}
      <div className="timeline-item__year-badge">
        <span>{event.year}</span>
      </div>

      {/* Card */}
      <div className="timeline-item__card card">
        <div className="timeline-item__header">
          <span className="timeline-item__emoji">{event.emoji}</span>
          <div>
            <span className="timeline-item__era">{event.era}</span>
            <h3 className="timeline-item__title">{event.title}</h3>
          </div>
        </div>
        <p className="timeline-item__description">{event.description}</p>
        <div className="timeline-item__funfact">
          <span className="timeline-item__funfact-label">Fun fact</span>
          <p>{event.funFact}</p>
        </div>
      </div>
    </div>
  )
}
