const services = [
  {
    num: '1',
    title: 'Swiggy & Zomato Onboarding',
    items: ['Complete account setup & activation', 'Documentation & licensing support', 'Fast and hassle-free onboarding'],
  },
  {
    num: '2',
    title: 'Menu Optimization & Listing Management',
    items: ['Profit-focused menu engineering', 'High-conversion descriptions & layouts', 'Backend hygiene & error fixing'],
  },
  {
    num: '3',
    title: 'Delivery Sales Growth',
    items: ['Algorithm-based ranking improvement', 'CTR & conversion optimization', 'Monthly order scaling strategies'],
  },
  {
    num: '4',
    title: 'Dine-In Growth (Swiggy Dineout & Zomato Dining)',
    items: ['Increase table bookings', 'Improve visibility for dine-in', 'Drive walk-ins & higher bill value'],
  },
  {
    num: '5',
    title: 'Performance Ads (Swiggy & Zomato)',
    items: ['ROI-driven ad campaigns', 'Smart bidding & keyword strategy', 'Budget optimization for maximum returns'],
  },
  {
    num: '6',
    title: 'Food Photography & Influence Marketing',
    items: ['Professional photoshoots', 'High-conversion food visuals', 'Collaborations with food influencers'],
  },
  {
    num: '7',
    title: 'Instamart & Blinkit Dark Store Onboarding',
    items: ['Hassle-Free Onboarding', 'Quick Site Inspections', 'Optimized Commercials'],
  },
  {
    num: '8',
    title: 'Instamart & Blinkit Product Onboarding',
    items: ['Hassle-Free Product Onboarding', 'Document Auditing', 'Commercials Structuring'],
  },
]

export default function Services() {
  return (
    <section id="services" className="menu section-space">
      <div className="container">
        <p className="section-label reveal">What we deliver</p>
        <h2 className="section-title reveal">Our services</h2>
        <div className="services-grid">
          {services.map((s) => (
            <article key={s.num} className="service-card reveal">
              <h3>{s.num}. {s.title}</h3>
              <ul>
                {s.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
