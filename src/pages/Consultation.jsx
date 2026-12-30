import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'

const fields = [
  { id: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { id: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { id: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
  { id: 'restaurant', label: 'Restaurant Name', type: 'text' },
  { id: 'city', label: 'City', type: 'text' },
  { id: 'platform', label: 'Current Role', type: 'text', placeholder: 'Owner / Manager / Marketing' },
]

function validate(id, value) {
  if (!value.trim()) return 'This field is required.'
  if (id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address.'
  if (id === 'phone' && !/^[+]?[0-9]{10,15}$/.test(value.replace(/\s+/g, ''))) return 'Enter a valid phone number (10-15 digits).'
  if (id === 'message' && value.trim().length < 20) return 'Message should be at least 20 characters.'
  return ''
}

export default function Consultation() {
  const navigate = useNavigate()
  const [values, setValues] = useState({ name: '', email: '', phone: '', restaurant: '', city: '', platform: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: validate(name, value) }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const newErrors = {}
    let hasError = false
    for (const key of Object.keys(values)) {
      const err = validate(key, values[key])
      if (err) { newErrors[key] = err; hasError = true }
    }
    setErrors(newErrors)
    if (hasError) return
    setSubmitted(true)
    setTimeout(() => navigate('/'), 1800)
  }

  return (
    <div className="consultation-page">
      <div className="page-bg" />
      <Header />
      <main className="consultation-main section-space">
        <section className="container consultation-wrap reveal visible">
          <p className="section-label">Consultation form</p>
          <h1 className="consultation-title">Book a consultation</h1>
          <p className="consultation-subtext">
            Share your details and our team will connect with you to plan your Swiggy and Zomato growth strategy.
          </p>
          <form className="consultation-form" onSubmit={handleSubmit} noValidate>
            <div className="consultation-grid">
              {fields.map((f) => (
                <div key={f.id} className="consultation-field">
                  <label htmlFor={f.id}>{f.label}</label>
                  <input
                    id={f.id}
                    name={f.id}
                    type={f.type}
                    autoComplete={f.autoComplete}
                    placeholder={f.placeholder}
                    value={values[f.id]}
                    onChange={handleChange}
                    className={errors[f.id] ? 'has-error' : ''}
                    aria-invalid={!!errors[f.id]}
                  />
                  {errors[f.id] && <p className="field-error">{errors[f.id]}</p>}
                </div>
              ))}
              <div className="consultation-field full">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell us a bit about your brand and your current growth goals."
                  value={values.message}
                  onChange={handleChange}
                  className={errors.message ? 'has-error' : ''}
                  aria-invalid={!!errors.message}
                />
                {errors.message && <p className="field-error">{errors.message}</p>}
              </div>
            </div>
            <div className="consultation-actions">
              <button className="btn consultation-submit" type="submit">Submit</button>
            </div>
          </form>
        </section>
      </main>

      {submitted && (
        <div className="success-modal open" role="alertdialog" aria-modal="true">
          <div className="success-modal-card">
            <p className="section-label">Form submitted</p>
            <h2>Thank you! Consultation request received.</h2>
            <p>Redirecting you to the homepage...</p>
          </div>
        </div>
      )}
    </div>
  )
}
