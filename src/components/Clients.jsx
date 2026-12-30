const chennaiClients = [
  { name: 'Visesham', type: 'Fine Dining' },
  { name: 'Haven Sampoorna', type: 'Fine Dining' },
  { name: 'Therkin Anjaraipetti', type: 'Fine Dining' },
  { name: 'Zaika Zest', type: 'Fine Dining' },
  { name: 'Aruvi Veg Restaurant', type: 'QSR' },
  { name: 'Shree Konar Vilas', type: 'QSR' },
  { name: 'The Lab', type: 'Cafe' },
  { name: 'Cream Story', type: 'Cafe' },
  { name: 'Odins Galley', type: 'Bars' },
  { name: 'Veggie Paradise', type: 'Cloud Kitchen' },
  { name: 'Haven Crafted Combos', type: 'Cloud Kitchen' },
]

const bangaloreClients = [
  { name: '153 Biere Street', type: 'Bars' },
]

export default function Clients() {
  return (
    <section className="chefs section-space">
      <div className="container">
        <p className="section-label reveal">Trusted by</p>
        <h2 className="section-title reveal">Clients</h2>

        <div className="clients-city-block reveal">
          <div className="clients-city-label">
            <span className="clients-city-dot" />
            Chennai
          </div>
          <div className="chef-grid clients-grid">
            {chennaiClients.map((c) => (
              <article key={c.name} className="chef reveal">
                <h3>{c.name}</h3>
                <p>{c.type}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="clients-city-block reveal" style={{ marginTop: '2.5rem' }}>
          <div className="clients-city-label">
            <span className="clients-city-dot" />
            Bangalore
          </div>
          <div className="chef-grid clients-grid">
            {bangaloreClients.map((c) => (
              <article key={c.name} className="chef reveal">
                <h3>{c.name}</h3>
                <p>{c.type}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
