import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Header from '../components/Header'
import Hero from '../components/Hero'
import About from '../components/About'
import Mission from '../components/Mission'
import WhyChooseUs from '../components/WhyChooseUs'
import ParallaxBanner from '../components/ParallaxBanner'
import DDCDifference from '../components/DDCDifference'
import Services from '../components/Services'
import HowWeWork from '../components/HowWeWork'
import Clients from '../components/Clients'
import FAQ from '../components/FAQ'
import CTA from '../components/CTA'
import Reviews from '../components/Reviews'
import Footer from '../components/Footer'
import { useReveal } from '../hooks/useReveal'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  const pageRef = useReveal()

  useEffect(() => {
    const items = [...document.querySelectorAll('[data-parallax]')]
    if (!items.length) return

    items.forEach((item) => {
      if (item.closest('.hero')) {
        item.style.setProperty('--parallax-offset', '0px')
        return
      }
      const speed = Number(item.dataset.speed || 0.15)
      const isCard = item.classList.contains('feature-card')
      const baseTravel = isCard ? 70 : 220
      const travel = baseTravel * (0.6 + speed * 3)
      const state = { offset: -travel }

      gsap.to(state, {
        offset: travel,
        ease: 'none',
        scrollTrigger: {
          trigger: item,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.15,
          invalidateOnRefresh: true,
        },
        onUpdate: () => {
          item.style.setProperty('--parallax-offset', `${state.offset.toFixed(2)}px`)
        },
      })
    })

    return () => ScrollTrigger.getAll().forEach((t) => t.kill())
  }, [])

  return (
    <div className="page-wrapper" ref={pageRef}>
      <div className="page-bg" />
      <Header />
      <main>
        <Hero />
        <About />
        <Mission />
        <WhyChooseUs />
        <ParallaxBanner image="657.jpeg" speed="0.18" />
        <DDCDifference />
        <Services />
        <HowWeWork />
        <Clients />
        <FAQ />
        <ParallaxBanner image="45.jpeg" speed="0.2" />
        <CTA />
        <Reviews />
      </main>
      <Footer />
    </div>
  )
}
