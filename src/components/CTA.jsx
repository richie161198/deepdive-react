import { Link } from 'react-router-dom'

export default function CTA() {
  return (
    <section id="contact" className="hours section-space">
      <div className="container">
        <div className="hours-col reveal final-cta-block">
          <h3>Ready to Grow your Restaurant&apos;s Online Sale?</h3>
          <p>Join the Deep Dive Community Now!</p>
          <div className="hero-actions" style={{ marginTop: '1rem' }}>
            <Link className="btn btn-outline" to="/consultation">Contact Us Today</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
