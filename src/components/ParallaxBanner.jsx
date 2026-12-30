export default function ParallaxBanner({ image, speed = '0.18' }) {
  return (
    <section className="parallax-banner">
      <div
        className="parallax-image"
        data-parallax
        data-speed={speed}
        style={{ '--image-src': `linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.55)), url(/${image})` }}
      />
    </section>
  )
}
