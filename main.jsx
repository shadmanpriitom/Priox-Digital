import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const agencyEmail = 'hello@prioxdigital.com'
const whatsappNumber = '8801316826427'
const specialties = ['Ads', 'Website', 'AI Automation']

function whatsappLink(message = '') {
  const base = `https://wa.me/${whatsappNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'packages', label: 'Offers' },
  { id: 'consultation', label: 'Free consultation' },
  { id: 'contact', label: 'Contact' },
]

const services = [
  {
    id: 'facebook',
    title: 'Facebook Page Setup',
    description: 'A logo, cover photo, pinned post, and a content plan for your page.',
    keywords: 'social media branding package packages content plan',
    link: 'View packages',
    target: 'packages',
  },
  {
    id: 'ads',
    title: 'Meta Ads',
    description: 'Run promotions and ad campaigns on Facebook and Instagram.',
    keywords: 'advertising boost promotion paid social media marketing',
  },
  {
    id: 'web',
    title: 'Website Making',
    description: 'Give your business a place online to show what you do and how to reach you.',
    keywords: 'web design development site landing page',
  },
  {
    id: 'messages',
    title: 'Facebook & WhatsApp Automation',
    description: 'Set up automatic replies and flows for common customer messages.',
    keywords: 'ai automation messaging messenger chatbot workflows chat replies',
  },
  {
    id: 'sheets',
    title: 'Accounting Automation',
    description: 'Use Google Sheets to track income, expenses, and totals with less manual work.',
    keywords: 'accountant bookkeeping finance spreadsheet google sheet reporting',
  },
  {
    id: 'posters',
    title: 'Canva Product Posters & Templates',
    description: 'Promote your products with custom posters and editable Canva templates.',
    keywords: 'product poster design graphic design social graphics template canva',
  },
  {
    id: 'menus',
    title: 'Restaurant Menus & Offer Templates',
    description: 'Get a menu and reusable designs for specials, combos, and restaurant offers.',
    keywords: 'menu design food cafe restaurant offer template flyer',
  },
]

const promotionNote = 'The $10 USD promotion spend is paid separately.'
const packages = [
  {
    id: 'package-one',
    label: 'Offer 1',
    name: 'Facebook Business Page Setup',
    price: '499',
    features: ['Logo design', 'Cover photo', 'Pinned post', '10-item content plan'],
  },
  {
    id: 'package-two',
    label: 'Offer 2',
    name: 'Facebook Setup + Website',
    price: '2,499',
    features: ['Logo design', 'Cover photo', 'Pinned post', '30-day content plan', '$10 promotion', 'Website creation'],
    note: promotionNote,
  },
  {
    id: 'package-three',
    label: 'Offer 3',
    name: 'Business Growth Package',
    price: '4,999',
    features: [
      'Everything in Offer 2',
      '1 month of business monitoring',
      'Meta Ads management during that month',
      'Accounting automation in Google Sheets',
    ],
    note: promotionNote,
  },
]

function offerName({ label, name }) {
  return `${label} · ${name}`
}

function Wordmark() {
  return (
    <a className="wordmark" href="#home" aria-label="Priox Digital home">
      <span className="brand-mark" aria-hidden="true">P</span>
      <span>Priox Digital<span className="brand-period" aria-hidden="true">.</span></span>
    </a>
  )
}

function Header() {
  const [activeSection, setActiveSection] = useState('home')
  const header = useRef(null)

  useEffect(() => {
    const elements = sections.map(({ id }) => document.getElementById(id))
    let frame = 0

    function updateSection() {
      const threshold = header.current.offsetHeight + 72
      const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const visible = atBottom ? elements.at(-1) : elements.findLast((element) => element.getBoundingClientRect().top <= threshold)
      setActiveSection(visible?.id ?? 'home')
      frame = 0
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateSection)
    }

    updateSection()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [])

  function current(id) {
    return activeSection === id ? 'location' : undefined
  }

  return (
    <header className="site-header" ref={header}>
      <div className="header-inner">
        <Wordmark />
        <nav className="main-nav" aria-label="Main navigation">
          {sections.filter(({ id }) => id !== 'consultation').map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={current(id)}>{label}</a>
          ))}
        </nav>
        <a className="header-contact" href="#consultation" aria-current={current('consultation')}>Let’s talk</a>
      </div>
    </header>
  )
}

function CoinField() {
  const field = useRef(null)

  useEffect(() => {
    const pointerMotion = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')
    const hero = field.current.parentElement
    let frame = 0
    let offsetX = 0
    let offsetY = 0

    function draw() {
      field.current.style.setProperty('--drift-x', `${offsetX}px`)
      field.current.style.setProperty('--drift-y', `${offsetY}px`)
      frame = 0
    }

    function scheduleDraw() {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    function move(event) {
      if (!pointerMotion.matches) return
      const rect = hero.getBoundingClientRect()
      offsetX = ((event.clientX - rect.left) / rect.width - 0.5) * 24
      offsetY = ((event.clientY - rect.top) / rect.height - 0.5) * 20
      scheduleDraw()
    }

    function reset() {
      offsetX = 0
      offsetY = 0
      scheduleDraw()
    }

    hero.addEventListener('pointermove', move)
    hero.addEventListener('pointerleave', reset)
    pointerMotion.addEventListener('change', reset)
    return () => {
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', reset)
      pointerMotion.removeEventListener('change', reset)
      cancelAnimationFrame(frame)
    }
  }, [])

  const marks = [
    ['left', 'P'],
    ['lower-left', '✳'],
    ['right', 'D'],
    ['lower-right', 'P'],
  ]

  return (
    <div className="coin-field" ref={field} aria-hidden="true">
      {marks.map(([position, mark]) => (
        <div className={`coin-position coin-position--${position}`} key={position}>
          <div className="coin-float">
            <div className="coin">
              <div className="coin-face"><span>{mark}</span></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

function Hero({ input, setInput, onSearch }) {
  const [specialty, setSpecialty] = useState(0)
  const [motionPaused, setMotionPaused] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = (event) => setReduceMotion(event.matches)
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (motionPaused || reduceMotion) return
    const timer = window.setInterval(() => setSpecialty((index) => (index + 1) % specialties.length), 2600)
    return () => window.clearInterval(timer)
  }, [motionPaused, reduceMotion])

  function search(event) {
    event.preventDefault()
    onSearch(input)
  }

  return (
    <section className={motionPaused ? 'hero hero--paused' : 'hero'} id="home" aria-labelledby="hero-title">
      <CoinField />
      <div className="hero-inner">
        <p className="hero-label">Dhaka · Bangladesh — Working with Ambitious People</p>
        <h1 id="hero-title">
          We’re your partners in{' '}
          <span className="sr-only">Ads, Website, and AI Automation</span>
          <span className={`hero-specialty${reduceMotion ? ' hero-specialty--static' : ''}`} aria-hidden="true">
            <span key={reduceMotion ? 'static' : specialty}>
              {reduceMotion ? 'Ads, Website & AI Automation' : specialties[specialty]}
            </span>
          </span>
        </h1>
        {!reduceMotion && (
          <button
            className="text-button hero-motion"
            type="button"
            onClick={() => setMotionPaused((paused) => !paused)}
          >
            {motionPaused ? 'Resume animation' : 'Pause animation'}
          </button>
        )}
        <p className="hero-description">
          A Bangladesh-based agency built on a personal brand. Page setup, websites, AI automation, paid media, and full-stack marketing for ambitious businesses across Bangladesh.
        </p>
        <form className="hero-search" role="search" aria-label="Search services" onSubmit={search}>
          <label className="sr-only" htmlFor="service-search">Search Priox Digital services</label>
          <div className="search-field">
            <span className="search-icon" aria-hidden="true" />
            <input
              id="service-search"
              type="search"
              placeholder="Try “Facebook” or “automation”"
              value={input}
              onChange={(event) => setInput(event.target.value)}
            />
          </div>
          <button className="button" type="submit">Find a service</button>
        </form>
      </div>
    </section>
  )
}

function ServiceIcon({ type }) {
  return (
    <span className={`service-icon service-icon--${type}`} aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  )
}

function ServiceSection({ query, clearSearch, onSelect, heading }) {
  const terms = query.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []
  const matches = services.filter((service) => {
    const searchable = `${service.title} ${service.description} ${service.keywords}`.toLowerCase()
    return !query || (terms.length > 0 && terms.every((term) => searchable.includes(term)))
  })

  return (
    <section className="service-section section" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-intro">
          <h2 id="services-title" ref={heading} tabIndex={-1}>What we do.</h2>
          <p>Pick what your business needs.</p>
        </div>
        <div className="search-status" aria-live="polite" hidden={!query}>
          <p>{matches.length ? `${matches.length} ${matches.length === 1 ? 'match' : 'matches'}` : 'No matches'} for “{query}”</p>
          <button className="text-button" type="button" onClick={() => {
            clearSearch()
            heading.current.focus({ preventScroll: true })
          }}>Show all services</button>
        </div>
        {matches.length > 0 && (
          <div className="service-grid">
            {matches.map((service) => (
              <article className="service-card interactive-card" key={service.id}>
                <ServiceIcon type={service.id} />
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a
                  className="service-link"
                  href={`#${service.target ?? 'contact'}`}
                  aria-label={`${service.link ?? 'Enquire'} about ${service.title}`}
                  onClick={service.target ? undefined : () => onSelect(service.title)}
                >
                  {service.link ?? 'Enquire'}
                </a>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

function Packages({ onSelect }) {
  return (
    <section className="package-section section" id="packages" aria-labelledby="packages-title">
      <div className="container">
        <div className="section-intro">
          <h2 id="packages-title">Pick your offer.</h2>
          <p>Facebook setup, a website, or ongoing support.</p>
        </div>
        <div className="package-grid">
          {packages.map((offer) => (
            <article className="package-card interactive-card" key={offer.id}>
              <p className="offer-label">{offer.label}</p>
              <h3>{offer.name}</h3>
              <p className="price">{offer.price} <span>BDT</span></p>
              <ul className="feature-list">
                {offer.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
              <div className="package-bottom">
                {offer.note && <p className="price-note">{offer.note}</p>}
                <a
                  className="button"
                  href="#contact"
                  onClick={() => onSelect(offerName(offer))}
                >
                  Choose {offer.label}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Consultation() {
  const message = 'Hi Priox Digital, I’d like to book a free consultation. What times are available?'

  return (
    <section className="consultation-section section" id="consultation" aria-labelledby="consultation-title">
      <div className="container consultation-layout">
        <div>
          <h2 id="consultation-title">Book a free consultation.</h2>
          <p>Tell us about your business and what you want to improve. We’ll discuss which services could help.</p>
        </div>
        <div className="consultation-action">
          <a className="button" href={whatsappLink(message)}>Request a time on WhatsApp</a>
          <p>Share your preferred times so we can confirm one with you.</p>
        </div>
      </div>
    </section>
  )
}

function Contact({ service, setService }) {
  const [feedback, setFeedback] = useState('')

  function prepareEnquiry(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const email = fields.get('email').trim()
    const subject = service ? `Priox Digital enquiry: ${service}` : 'Priox Digital enquiry'
    const body = [
      'Hi Priox Digital,',
      '',
      fields.get('message').trim(),
      '',
      `From: ${fields.get('name').trim()}`,
      ...(email ? [`Email: ${email}`] : []),
      ...(service ? [`Service: ${service}`] : []),
    ].join('\r\n')

    if (event.nativeEvent.submitter?.value === 'whatsapp') {
      setFeedback('Send the prepared message in WhatsApp when you’re ready.')
      window.location.href = whatsappLink(body)
      return
    }

    setFeedback('Your email app can now open the draft. Send it there when you’re ready.')
    window.location.href = `mailto:${agencyEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <section className="contact-section section" id="contact" aria-labelledby="contact-title">
      <div className="container contact-layout">
        <div className="contact-intro">
          <h2 id="contact-title">Contact Priox Digital.</h2>
          <p>Tell us what you need and what you’d like it to do for your business.</p>
          <ul className="contact-links">
            <li><a href={whatsappLink()}>WhatsApp · {whatsappNumber.replace(/^880/, '0')}</a></li>
            <li><a href={`mailto:${agencyEmail}`}>{agencyEmail}</a></li>
            <li><a href="https://www.facebook.com/">Facebook (demo)</a></li>
            <li><a href="https://www.instagram.com/">Instagram (demo)</a></li>
          </ul>
        </div>
        <form className="contact-form" onSubmit={prepareEnquiry} onChange={() => setFeedback('')}>
          <div className="form-row">
            <label htmlFor="contact-name">
              Your name
              <input id="contact-name" name="name" autoComplete="name" required maxLength={120} />
            </label>
            <label htmlFor="contact-email">
              Your email (optional)
              <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} />
            </label>
          </div>
          <label htmlFor="contact-service">
            Service
            <select id="contact-service" name="service" value={service} onChange={(event) => setService(event.target.value)}>
              <option value="">Select a service (optional)</option>
              {services.map(({ id, title }) => <option key={id}>{title}</option>)}
              {packages.map((offer) => (
                <option key={offer.id}>{offerName(offer)}</option>
              ))}
            </select>
          </label>
          <label htmlFor="contact-message">
            What do you need?
            <textarea id="contact-message" name="message" rows={4} required maxLength={1200} />
          </label>
          <div className="form-actions">
            <button className="button" type="submit" value="whatsapp">Open WhatsApp draft</button>
            <button className="text-button" type="submit" value="email">Open email draft</button>
          </div>
          <p className="form-feedback" aria-live="polite" hidden={!feedback}>{feedback}</p>
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Wordmark />
        <nav aria-label="Footer navigation">
          {sections.slice(1).map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <a href="#home">Back to top</a>
      </div>
    </footer>
  )
}

function App() {
  const [searchInput, setSearchInput] = useState('')
  const [query, setQuery] = useState('')
  const [service, setService] = useState('')
  const serviceHeading = useRef(null)

  function search(value) {
    setQuery(value.trim())
    if (window.location.hash !== '#services') {
      window.history.pushState(null, '', '#services')
    }
    document.getElementById('services').scrollIntoView()
    serviceHeading.current.focus({ preventScroll: true })
  }

  function clearSearch() {
    setSearchInput('')
    setQuery('')
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero input={searchInput} setInput={setSearchInput} onSearch={search} />
        <ServiceSection query={query} clearSearch={clearSearch} onSelect={setService} heading={serviceHeading} />
        <Packages onSelect={setService} />
        <Consultation />
        <Contact service={service} setService={setService} />
      </main>
      <Footer />
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
