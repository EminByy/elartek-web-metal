import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { homeServices } from '../data/site'
import Icon from '../components/Icon'

const slides = [
  {
    type: 'video',
    src: '/assets/video/slider-3a-metal.mp4',
    poster: '/assets/images/slider-3a-metal-poster.jpg',
  },
  {
    type: 'image',
    src: '/assets/images/slider-3a-metal.jpg',
  },
  {
    type: 'image',
    src: '/assets/images/slider-3a-metal-1.jpg',
  },
]

function HeroSlider() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % slides.length)
    }, 8000)
    return () => window.clearInterval(timer)
  }, [])

  const go = (direction) => {
    setActive((index) => (index + direction + slides.length) % slides.length)
  }

  return (
    <section className="hero" aria-label="Tanıtım">
      {slides.map((slide, index) => (
        <div key={slide.src} className={`hero__slide${index === active ? ' is-active' : ''}`}>
          {slide.type === 'video' ? (
            <video
              className="hero__media"
              src={slide.src}
              poster={slide.poster}
              autoPlay
              muted
              loop
              playsInline
            />
          ) : (
            <img className="hero__media" src={slide.src} alt="" />
          )}
        </div>
      ))}

      <button type="button" className="hero__arrow hero__arrow--prev" aria-label="Önceki slayt" onClick={() => go(-1)}>
        <Icon name="chevron-left" size={26} />
      </button>
      <button type="button" className="hero__arrow hero__arrow--next" aria-label="Sonraki slayt" onClick={() => go(1)}>
        <Icon name="chevron-right" size={26} />
      </button>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <HeroSlider />

      <section className="home-services">
        <div className="container home-services__grid">
          {homeServices.map((service) => (
            <Link key={service.to} to={service.to} className="service-card">
              <div className="service-card__content">
                <h3>{service.title}</h3>
              </div>
              <div className="service-card__image">
                <img src={service.image} alt={service.title} loading="lazy" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="intro">
        <div className="container intro__grid">
          <div className="intro__content">
            <span className="eyebrow">3A Lazer</span>
            <h1>Lazer Kesim, Büküm, Kaynak</h1>
            <p>
              Lazer kesim hizmetlerimizde, en karmaşık ve detaylı projelerde dahi yüksek hassasiyetle çalışarak
              beklentilerinizi karşılıyoruz. Çelik, paslanmaz çelik, alüminyum ve daha birçok malzeme üzerinde
              gerçekleştirdiğimiz kesim işlemlerinde, hem hızlı hem de ekonomik çözümler sunuyoruz.
            </p>
            <Link to="/hakkimizda" className="btn btn--primary">
              <span>Hakkımızda</span>
              <Icon name="arrow-right" size={15} />
            </Link>
          </div>

          <div className="intro__media">
            <video
              src="/assets/video/Video-Cover.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="3A Lazer üretim videosu"
            />
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="home-cta__overlay" />
        <div className="container home-cta__inner">
          <h2 className="home-cta__title">
            <span className="home-cta__highlight">Lazer Kesim ve Büküm</span>
          </h2>
          <h2 className="home-cta__subtitle">Yüksek Hız ve Hassasiyet</h2>
          <p>Üretim zamanı ve fiyatlar için bize ulaşın.</p>
          <Link to="/iletisim" className="btn btn--light">
            İletişim
          </Link>
        </div>
      </section>
    </>
  )
}
