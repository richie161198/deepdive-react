const faqs = [
  {
    q: 'What Does Deep Dive Consulting do for Swiggy & Zomato Growth?',
    a: "Deep Dive Consulting is a specialized agency dedicated to scaling your restaurant's delivery orders and dine-in bookings. We fine-tune every aspect of your aggregator presence by optimizing listings, menus, pricing, targeted ads, and promotional offers across Swiggy, Zomato Delivery and Dining platforms. Our ultimate goal is to maximize your visibility and drive consistent, high-margin revenue growth.",
  },
  {
    q: 'How do you help restaurants grow delivery sales on Swiggy and Zomato?',
    a: 'We focus on sustainable revenue growth, not just temporary spikes from margin-killing discounts. We systematically boost your impressions, conversion rates, and repeat orders through strategic menu engineering, profile optimization, and smart in-app ad management.',
  },
  {
    q: 'Do you also provide dine-in sales growth for restaurants, Cafe, bars, and fine-dining outlets?',
    a: 'Absolutely. We specialize in driving footfall through Zomato Dining and Swiggy Dineout. Whether you run a casual cafe or a premium fine-dining venue, we tailor your online profile for dine-in discovery.',
  },
  {
    q: 'Which City Does Deep Dive Consulting Operate From?',
    a: 'We work with restaurants across Chennai (Tamil Nadu). Soon launching our respective offices in Mumbai, Bangalore, Pune, Hyderabad and other major Indian cities.',
  },
  {
    q: 'Is Your Swiggy and Zomato Consulting Customised for Each Restaurant?',
    a: 'Absolutely. Every restaurant receives a custom sales growth plan based on cuisine type, price point, location, competition, and platform data. We do not use generic templates.',
  },
  {
    q: 'How Soon Can we See Results after partnering with Deep Dive Consulting?',
    a: 'Most restaurants start seeing improved visibility and order growth within 2–4 weeks. Strong and consistent sales scaling typically happens within 60–90 days.',
  },
  {
    q: 'Do You Manage Swiggy and Zomato in-App Ads for better ROI?',
    a: 'Yes. We handle Swiggy and Zomato in-app ad strategy and optimization, focusing on ROI-driven growth, keyword placement, time-based bidding, and creative performance without unnecessary budget burn.',
  },
  {
    q: 'Can you help both New & Old Restaurant on Swiggy & Zomato?',
    a: 'Yes. We support new restaurant onboarding, relaunches, and existing outlets struggling with low orders, poor visibility, or stagnant sales.',
  },
  {
    q: 'Why Should Restaurants Choose Deep Dive Consulting Over Other Agencies?',
    a: 'Unlike generic agencies, Deep Dive Consulting works exclusively with restaurants. Our expertise lies only in Swiggy & Zomato delivery and dine-in sales growth, backed by proven results, industry experience, and execution-first strategies.',
  },
  {
    q: 'How do we Get started with Deep Dive Consulting?',
    a: 'Simply reach out to us for a sales growth audit. We analyze your Swiggy and Zomato performance and recommend a clear, actionable growth roadmap.',
  },
]

export default function FAQ() {
  return (
    <section id="faq" className="testimonial section-space">
      <div className="container testimonial-wrap reveal">
        <p className="section-label">FAQ</p>
        <h2 className="section-title">Common questions</h2>
        <div className="faq-list">
          {faqs.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
