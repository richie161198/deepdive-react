import { useState, useEffect, useCallback } from 'react'

const reviews = [
  { stars: 4, text: '"Excellent strategies and well versed expertise"', author: 'Arjun', role: 'Founder of Aruvi Veg Restaurant' },
  { stars: 5, text: '"The team understood our brand and delivered exactly what they promised."', author: 'Neha', role: 'Cloud Kitchen Owner' },
  { stars: 5, text: '"Professional support and clear growth strategy. Results were visible quickly."', author: 'Rahul', role: 'Restaurant Partner' },
]

export default function Reviews() {
  const [current, setCurrent] = useState(0)

  const go = useCallback((index) => {
    setCurrent((reviews.length + index) % reviews.length)
  }, [])

  useEffect(() => {
    const id = setInterval(() => setCurrent((c) => (c + 1) % reviews.length), 5000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="customer-reviews section-space">
      <div className="container reviews-wrap reveal">
        <h2 className="reviews-title">What Our Customers Say</h2>
        <div className="review-carousel">
          <button className="review-nav review-prev" type="button" aria-label="Previous review" onClick={() => go(current - 1)}>&#8249;</button>
          {reviews.map((r, i) => (
            <article key={i} className={`review-slide${current === i ? ' active' : ''}`}>
              <p className="review-stars" aria-label={`${r.stars} out of 5 stars`}>
                {'★'.repeat(r.stars)}{r.stars < 5 ? <span>{'★'.repeat(5 - r.stars)}</span> : null}
              </p>
              <blockquote>{r.text}</blockquote>
              <p className="review-author">{r.author}</p>
              <p className="review-role">{r.role}</p>
            </article>
          ))}
          <button className="review-nav review-next" type="button" aria-label="Next review" onClick={() => go(current + 1)}>&#8250;</button>
        </div>
        <div className="review-dots">
          {reviews.map((_, i) => (
            <button key={i} className={`review-dot${current === i ? ' active' : ''}`} onClick={() => go(i)} />
          ))}
        </div>
      </div>
    </section>
  )
}
