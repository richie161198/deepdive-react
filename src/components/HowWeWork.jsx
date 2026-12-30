import { Link } from 'react-router-dom'

export default function HowWeWork() {
  return (
    <section id="how-we-work" className="cross-parallax section-space">
      <div className="cross-grid">
        <div
          className="cross-cell cross-image reveal"
          data-parallax
          data-speed="0.16"
          style={{ '--image-src': 'linear-gradient(rgba(0,0,0,0.18),rgba(0,0,0,0.55)), url(/123.jpeg)' }}
        />
        <article className="cross-cell cross-content reveal">
          <p className="section-label">How we work</p>
          <h3>Steps 1 &amp; 2</h3>
          <p><strong>Step 1: Growth Audit</strong> — We analyze your current Swiggy &amp; Zomato performance to identify gaps and opportunities.</p>
          <p><strong>Step 2: Strategy Building</strong> — We create a customized growth roadmap based on your cuisine, location, and competition.</p>
        </article>
        <article className="cross-cell cross-content reveal">
          <p className="section-label">How we work</p>
          <h3>Steps 3 &amp; 4</h3>
          <p><strong>Step 3: Optimization &amp; Execution</strong> — We optimize menus, listings, ads, and offers to improve performance.</p>
          <p><strong>Step 4: Scaling Revenue</strong> — We focus on increasing orders, bookings, repeat customers, and ROI.</p>
          <Link className="btn" to="/consultation">Get Free Growth Audit</Link>
        </article>
        <div
          className="cross-cell cross-image reveal"
          data-parallax
          data-speed="0.2"
          style={{ '--image-src': 'linear-gradient(rgba(0,0,0,0.2),rgba(0,0,0,0.6)), url(/46.jpg)' }}
        />
      </div>
    </section>
  )
}
