export default function About() {
  return (
    <section id="about" className="about section-space">
      <div className="container about-grid">
        <div className="about-content reveal">
          <p className="section-label">About us</p>
          <h2 className="section-title">The Art of Digital Growth</h2>
          <p>
            At Deep Dive Consulting (DDC), we believe that in the modern culinary landscape, a restaurant&apos;s digital storefront is as vital as its physical kitchen. We are a premier consultancy dedicated to generating profitable sales growth for hospitality brands within the Swiggy &amp; Zomato ecosystems.
          </p>
          <h3>Strategic Stewardship for Modern Hospitality</h3>
          <p>
            With over 5 years of specialised industry experience, Deep Dive Consulting sits at the intersection of analytical rigour and culinary passion. We don&apos;t simply &quot;manage accounts&quot;, we architect comprehensive growth strategies for Cafe, QSRs, Bars and Fine-dining establishments. Our mission is to transform your presence on Swiggy &amp; Zomato&apos;s respective Delivery &amp; Dine-in platforms into a high-performing engine for revenue.
          </p>
          <h3>The Deep Dive Promise</h3>
          <p>
            We understand that every brand has a unique story. Our role is to ensure that story is told effectively to the right audience, at the right time, with the right offer. At Deep Dive Consulting, we handle the complexities of aggregator algorithms and POC management, allowing you to return your focus to what you do best &quot;The Art of Hospitality&quot;
          </p>
        </div>
        <div className="about-media reveal">
          <div
            className="about-image-primary"
            data-parallax
            data-speed="0.12"
            style={{ '--image-src': 'linear-gradient(rgba(0,0,0,0.2),rgba(0,0,0,0.45)), url(/about.jpg)' }}
          />
        </div>
      </div>
    </section>
  )
}
