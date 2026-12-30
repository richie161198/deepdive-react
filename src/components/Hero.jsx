import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const slides = [
  {
    heading: 'Driving Profitable Sales Growth on Swiggy & Zomato',
    sub: "We turn your restaurant's online presence into a powerful revenue engine across delivery & dine-in.",
  },
  {
    heading: 'Scale orders, bookings & ROI not vanity metrics',
    sub: "We turn your restaurant's online presence into a powerful revenue engine across delivery & dine-in.",
  },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (slides.length <= 1) return
    const id = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 6500)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="home" className="hero">
      {slides.map((slide, i) => (
        <div key={i} className={`hero-slide${current === i ? ' active' : ''}`}>
          <div className="hero-overlay" />
          <div className="container hero-content reveal visible">
            <p className="eyebrow">Deep Dive Consulting</p>
            <h1>{slide.heading}</h1>
            <p>{slide.sub}</p>
            <div className="hero-actions">
              <Link className="btn btn-outline" to="/consultation">Book a Consultation</Link>
            </div>
          </div>
        </div>
      ))}
      <div className="hero-dots" aria-hidden="true">
        {slides.map((_, i) => (
          <button key={i} className={`dot${current === i ? ' active' : ''}`} onClick={() => setCurrent(i)} />
        ))}
      </div>
    </section>
  )
}
