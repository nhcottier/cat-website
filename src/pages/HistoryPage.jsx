import { historyEvents, famousCats } from '../data/historyData'
import TimelineItem from '../components/TimelineItem'
import './HistoryPage.css'

export default function HistoryPage() {
  return (
    <main className="page history-page">
      <div className="container">
        {/* Page header */}
        <header className="history-page__header">
          <span className="history-page__eyebrow">10,000 Years of Cats</span>
          <h1 className="page-title">Cat History</h1>
          <p className="page-subtitle">
            From the first wildcats sneaking into grain stores in ancient Cyprus, to Nyan Cat
            selling for half a million dollars as an NFT — here's the remarkable journey of the
            world's favourite pet.
          </p>
        </header>

        {/* Timeline */}
        <section className="timeline" aria-label="Cat history timeline">
          {/* Center vertical line */}
          <div className="timeline__line" aria-hidden="true" />

          {historyEvents.map((event, index) => (
            <TimelineItem key={event.year} event={event} index={index} />
          ))}
        </section>

        {/* Famous Cats section */}
        <section className="famous-cats">
          <h2 className="section-heading famous-cats__title">Famous Cats</h2>
          <p className="famous-cats__subtitle">The legends of the internet and beyond</p>
          <div className="famous-cats__grid">
            {famousCats.map((cat) => (
              <div key={cat.name} className="famous-cat-card card">
                <span className="famous-cat-card__emoji">{cat.emoji}</span>
                <h3 className="famous-cat-card__name">{cat.name}</h3>
                {cat.realName !== cat.name && (
                  <span className="famous-cat-card__real">({cat.realName})</span>
                )}
                <p className="famous-cat-card__claim">{cat.claim}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
