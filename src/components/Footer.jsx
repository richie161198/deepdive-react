export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-hours-band">
        <div
          className="footer-hours-bg"
          data-parallax
          data-speed="0.12"
          style={{ '--image-src': 'linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.55)), url(/2.jpg)' }}
        />
        <div className="footer-hours-overlay" aria-hidden="true" />
        <div className="container footer-hours-grid">
          <div className="footer-hours-col footer-hours-left">
            <span className="footer-hours-days">Mon - Fri</span>
            <span className="footer-hours-time">11:00AM - 11:00PM</span>
          </div>
          <div className="footer-hours-col footer-hours-center">
            <p className="footer-we-are">We are</p>
            <h2 className="footer-open-title">Open</h2>
          </div>
          <div className="footer-hours-col footer-hours-right">
            <span className="footer-hours-days">Sat - Sun</span>
            <span className="footer-hours-time">11:00AM - 11:00PM</span>
          </div>
        </div>
      </div>
      <div className="footer-lower">
        <div className="container footer-lower-inner">
          <div className="footer-loc">
            <h3>Our Location</h3>
            <p>T.Nagar, Chennai - 600017</p>
            <p>+91 75501 04404</p>
            <p>info@deepdiveconsulting.co.in</p>
          </div>
          <div className="footer-brand-center">
            <div className="footer-icon-mark" aria-hidden="true">
              <img src="/sd.png" alt="Deep Dive Consulting logo" style={{ height: '48px', width: 'auto' }} />
            </div>
            <h2 className="footer-brand-name">Deep Dive Consulting</h2>
            <span className="footer-est">Data · Strategy · Growth</span>
          </div>
          <div className="footer-socials">
            <a href="https://www.instagram.com/deepdive_consulting?igsh=NDdrOTBwOXZib2ts" className="footer-social-link" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path fill="currentColor" d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5zm8.97 1.34a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.8A3.2 3.2 0 1 0 12 15.2 3.2 3.2 0 0 0 12 8.8z" />
              </svg>
            </a>
            <a href="https://wa.me/917550104404" className="footer-social-link" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
            </a>
            <a href="#" className="footer-social-link" aria-label="Facebook">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path fill="currentColor" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a href="#" className="footer-social-link" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path fill="currentColor" d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.11 20.45H3.56V9h3.55v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0z" />
              </svg>
            </a>
          </div>
        </div>
        <div className="container footer-legal">
          <p>&copy; 2025 Deep Dive Consulting. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
