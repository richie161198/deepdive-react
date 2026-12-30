import { useEffect } from 'react'

export function useParallax() {
  useEffect(() => {
    const items = [...document.querySelectorAll('[data-parallax]')]
    if (!items.length) return

    if (window.gsap && window.ScrollTrigger) return

    let ticking = false
    const SPEED_MULT = 1.9
    const MAX_OFFSET = 200

    function apply() {
      const viewportCenter = window.innerHeight / 2
      items.forEach((item) => {
        if (item.closest('.hero')) {
          item.style.setProperty('--parallax-offset', '0px')
          return
        }
        const speed = Number(item.dataset.speed || 0.15) * SPEED_MULT
        const isCard = item.classList.contains('feature-card')
        const max = isCard ? 70 : MAX_OFFSET
        const rect = item.getBoundingClientRect()
        const center = rect.top + rect.height / 2
        const offset = Math.max(-max, Math.min(max, -(center - viewportCenter) * speed))
        item.style.setProperty('--parallax-offset', `${offset.toFixed(2)}px`)
      })
      ticking = false
    }

    function queue() {
      if (!ticking) {
        requestAnimationFrame(apply)
        ticking = true
      }
    }

    queue()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [])
}
