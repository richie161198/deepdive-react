const items = [
  'Protecting Your Margins: We scale your sales through strategic positioning, completely avoiding wasteful ad spend and unsustainable deep discounts.',
  'Algorithm-Driven Growth: Listing optimization, smart pricing, and strategic offer structuring built around real customer behavior.',
  "Bottom-Line Focus: We focus entirely on improving your conversion rates, boosting average order values, and building a base of repeat customers. We don't chase vanity metrics like impressions, we chase revenue.",
  'Your Internal Team: We operate as an extension of your own sales team, offering the dedicated focus that generic marketing agencies simply cannot provide.',
]

export default function DDCDifference() {
  return (
    <section className="ddc-difference section-space">
      <div className="container">
        <p className="section-label reveal">The DDC difference</p>
        <h2 className="section-title reveal">Margins, partnership &amp; revenue</h2>
        <div className="difference-grid reveal">
          <ul className="difference-list">
            {items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          <div className="difference-logo">
            <img src="/sd.png" alt="Deep Dive Consulting logo" />
          </div>
        </div>
      </div>
    </section>
  )
}
