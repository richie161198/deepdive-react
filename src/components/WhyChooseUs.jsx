const cards = [
  { title: 'Bespoke Strategies', desc: 'Every restaurant gets a customized growth plan.', img: '3.jpg' },
  { title: 'Aggregator-First Approach', desc: 'Designed specifically for Swiggy & Zomato success.', img: '4.jpg' },
  { title: 'Revenue-Focused Execution', desc: 'We focus on conversions, not vanity metrics.', img: '66.jpeg' },
  { title: 'Pan-India Expertise', desc: 'Proven experience across multiple cities & cuisines.', img: '77.jpeg' },
]

export default function WhyChooseUs() {
  return (
    <section className="feature-section section-space">
      <div className="container">
        <p className="section-label reveal feature-intro">Why choose us</p>
        <h2 className="section-title reveal feature-intro">Built for Swiggy &amp; Zomato Ecosystems</h2>
        <p className="feature-subtitle reveal">
          We act as your dedicated growth team, not a generic agency. Every restaurant receives a bespoke strategy based on their specific city, cuisine, and local competition.
        </p>
        <div className="feature-grid feature-grid-4">
          {cards.map((card) => (
            <article
              key={card.title}
              className="feature-card reveal"
              data-parallax
              data-speed="0.12"
              style={{ '--image-src': `linear-gradient(rgba(0,0,0,0.42),rgba(0,0,0,0.68)), url(/${card.img})` }}
            >
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
