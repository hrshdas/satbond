import { useState, useEffect, useRef } from 'react'
import { useInView } from '../hooks/useInView'
import { V7Pack } from './HeroPack'

const STEPS = [
  {
    id: '01',
    verb: 'APPLY',
    title: 'Apply',
    description: 'Apply a small amount of SATBOND to one surface. One drop is all you need for most applications.',
    detail: 'Less is more. The precision nozzle ensures clean, controlled application with zero excess — saving product and keeping surfaces clean.',
    image: 'https://images.unsplash.com/photo-1659930087003-2d64e33181f7?w=900&h=640&fit=crop&auto=format',
  },
  {
    id: '02',
    verb: 'ALIGN',
    title: 'Align',
    description: 'Bring surfaces together and align them precisely before the adhesive fully cures.',
    detail: 'Positioning matters. SATBOND provides a brief window for perfect alignment before the ionic polymerization locks the bond in place.',
    image: 'https://images.unsplash.com/photo-1544164560-adac3045edb2?w=900&h=640&fit=crop&auto=format',
  },
  {
    id: '03',
    verb: 'BOND',
    title: 'Bond',
    description: 'Get an instant, strong and durable bond within seconds. No clamping. No waiting.',
    detail: 'The cure is permanent and molecular. SATBOND bonds form at the polymer chain level — delivering full tensile strength in under 60 seconds.',
    image: 'https://images.unsplash.com/photo-1666634157070-6fd830fb5672?w=900&h=640&fit=crop&auto=format',
  },
]

export default function HowItWorks() {
  const [active, setActive] = useState(0)
  const [isDesktop, setIsDesktop] = useState(typeof window !== 'undefined' ? window.innerWidth >= 1024 && window.innerHeight >= 840 : true)
  const userInteractedRef = useRef<number>(0)
  const sectionRef = useRef<HTMLElement>(null)
  const { ref, inView } = useInView()

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024 && window.innerHeight >= 840)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Combined ref setter for scroll tracking & reveal hook
  const setCombinedRef = (node: HTMLElement | null) => {
    (sectionRef as React.MutableRefObject<HTMLElement | null>).current = node
    ;(ref as React.MutableRefObject<HTMLElement | null>).current = node
  }

  // Scroll-driven sticky navigation for the 3 steps
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || !isDesktop) return

      const rect = sectionRef.current.getBoundingClientRect()
      const windowHeight = window.innerHeight
      const trackHeight = rect.height - windowHeight

      if (trackHeight <= 0) return

      const scrolled = -rect.top
      const progress = Math.min(Math.max(scrolled / trackHeight, 0), 0.999)

      if (Date.now() - userInteractedRef.current > 500) {
        const targetIdx = Math.floor(progress * STEPS.length)
        if (targetIdx !== active && targetIdx >= 0 && targetIdx < STEPS.length) {
          setActive(targetIdx)
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [active, isDesktop])

  const handleSelect = (idx: number) => {
    userInteractedRef.current = Date.now()
    setActive(idx)

    // Smooth scroll to the step position inside the sticky track
    if (sectionRef.current && isDesktop) {
      const rect = sectionRef.current.getBoundingClientRect()
      const scrollTop = window.scrollY || document.documentElement.scrollTop
      const sectionTop = rect.top + scrollTop
      const trackHeight = rect.height - window.innerHeight
      const targetScroll = sectionTop + (idx / STEPS.length) * trackHeight + 10

      window.scrollTo({
        top: targetScroll,
        behavior: 'auto',
      })
    }
  }

  const step = STEPS[active]

  return (
    <section
      id="how-it-works"
      ref={setCombinedRef}
      style={{ position: 'relative', height: isDesktop ? '180vh' : 'auto', background: '#ffffff' }}
    >
      {/* Sticky viewport frame that locks in place while scrolling through steps */}
      <div
        style={{
          position: isDesktop ? 'sticky' : 'relative',
          top: isDesktop ? '0px' : 'auto',
          height: isDesktop ? '100vh' : 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: isDesktop ? '4.5rem 0 0' : 'var(--section-space) 0',
        }}
      >
        <div className="site-shell">

          {/* Header */}
          <div className={`reveal ${inView ? 'in-view' : ''}`} style={{ marginBottom: '2.5rem' }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="yellow-bar" />
              <span className="eyebrow">Process</span>
            </div>
            <h2 className="heading-section" style={{ fontSize: 'var(--section-title)', color: 'var(--color-navy)' }}>
              THREE STEPS. ONE STRONG BOND.
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isDesktop ? '1fr 1.5fr' : 'minmax(0, 1fr)',
              gap: isDesktop ? '3.5rem' : '2rem',
              alignItems: 'center',
            }}
            className={`reveal ${inView ? 'in-view' : ''}`}
          >

            {/* Steps list with smooth animated progress bar */}
            <div style={{ position: 'relative' }}>
              {STEPS.map((s, i) => (
                <div
                  key={s.id}
                  className="process-step"
                  role="button"
                  tabIndex={0}
                  aria-pressed={active === i}
                  onKeyDown={event => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      handleSelect(i)
                    }
                  }}
                  data-complete={i <= active}
                  onClick={() => handleSelect(i)}
                  style={{
                    position: 'relative',
                    borderTop: '1px solid rgba(3,59,159,0.08)',
                    padding: 'clamp(1rem, 2vw, 1.5rem) 0 clamp(1rem, 2vw, 1.5rem) 1rem',
                    cursor: 'pointer',
                    opacity: (i === active || !isDesktop) ? 1 : 0.45,
                    transition: 'opacity 0.4s ease',
                  }}
                  onMouseEnter={e => {
                    if (i !== active && isDesktop) e.currentTarget.style.opacity = '0.75'
                  }}
                  onMouseLeave={e => {
                    if (i !== active && isDesktop) e.currentTarget.style.opacity = '0.45'
                  }}
                >
                  <div style={{ display: 'flex', gap: 'clamp(0.625rem, 1.5vw, 1.25rem)', alignItems: 'flex-start' }}>
                    {/* Step number */}
                    <span
                      style={{
                        fontFamily: 'Manrope, sans-serif',
                        fontWeight: 900,
                        fontSize: 'clamp(28px, 4vw, 44px)',
                        width: '1.4em',
                        fontVariantNumeric: 'tabular-nums',
                        lineHeight: 1,
                        letterSpacing: '-0.04em',
                        color: i === active ? 'var(--color-brand-yellow)' : 'var(--color-navy)',
                        transition: 'color 0.35s ease, transform 0.35s ease',
                        transform: i === active ? 'scale(1.08)' : 'scale(1)',
                        flexShrink: 0,
                      }}
                    >
                      {s.id}
                    </span>

                    <div style={{ width: '100%' }}>
                      <h3
                        style={{
                          fontFamily: 'Manrope, sans-serif',
                          fontWeight: 800,
                          fontSize: '1.25rem',
                          color: 'var(--color-navy)',
                          letterSpacing: '-0.02em',
                          marginBottom: '0.35rem',
                          transition: 'color 0.3s ease',
                        }}
                      >
                        {s.verb}
                      </h3>
                      <p style={{ fontSize: '0.84375rem', color: '#667085', lineHeight: 1.65 }}>
                        {s.description}
                      </p>

                      {/* Smoothly expanded detail accordion */}
                      <div
                        style={{
                          overflow: 'hidden',
                          display: 'grid',
                          gridTemplateRows: (i === active || !isDesktop) ? '1fr' : '0fr',
                          opacity: (i === active || !isDesktop) ? 1 : 0,
                          transform: (i === active || !isDesktop) ? 'translateY(0)' : 'translateY(-6px)',
                          transition: 'grid-template-rows 0.45s cubic-bezier(0.16,1,0.3,1), opacity 0.4s ease, transform 0.4s ease',
                        }}
                      >
                        <div className="overflow-hidden">
                        <div
                          style={{
                            marginTop: '0.75rem',
                            borderLeft: '3px solid var(--color-brand-yellow)',
                            paddingLeft: '0.875rem',
                            fontSize: '0.8125rem',
                            color: '#101828',
                            lineHeight: 1.65,
                            background: 'rgba(253,210,4,0.06)',
                            padding: '0.65rem 0.875rem',
                            borderRadius: '0 4px 4px 0',
                          }}
                        >
                          {s.detail}
                        </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {/* Bottom border */}
              <div style={{ borderTop: '1px solid rgba(3,59,159,0.08)' }} />
            </div>

            {/* Visual section with cross-fade image transition */}
            <div
              style={{
                position: 'relative',
                borderRadius: '6px',
                overflow: 'hidden',
                background: '#F6F7F8',
                aspectRatio: '4/3',
                maxHeight: '440px',
                boxShadow: '0 16px 40px rgba(3,59,159,0.1)',
              }}
            >
              {/* Cross-fading background images */}
              {STEPS.map((s, i) => (
                <img loading="lazy" onError={event => { event.currentTarget.hidden = true }}
                  key={s.id}
                  src={s.image}
                  alt={s.title}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    opacity: i === active ? 1 : 0,
                    transform: i === active ? 'scale(1.02)' : 'scale(1.06)',
                    transition: 'opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)',
                  }}
                />
              ))}

              {/* Gradient overlay */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(3,38,107,0.82) 0%, rgba(3,38,107,0.12) 60%)',
                }}
              />

              {/* Product Bottle Badge Overlay */}
              <div
                style={{
                  position: 'absolute',
                  top: '1.25rem',
                  left: '1.25rem',
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(12px)',
                  borderRadius: '8px',
                  padding: '0.5rem 0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                  zIndex: 2,
                }}
              >
                <V7Pack width={34} />
                <div>
                  <div style={{ fontSize: '0.625rem', fontWeight: 800, color: 'var(--color-navy)', fontFamily: 'Manrope, sans-serif' }}>
                    SATBOND V7
                  </div>
                  <div style={{ fontSize: '0.5625rem', color: '#667085', fontWeight: 500 }}>
                    Instant Adhesive
                  </div>
                </div>
              </div>

              {/* Large number watermark */}
              <div
                key={`watermark-${step.id}`}
                style={{
                  position: 'absolute',
                  bottom: '1rem',
                  left: '1.5rem',
                  fontFamily: 'Manrope, sans-serif',
                  fontWeight: 900,
                  fontSize: '96px',
                  lineHeight: 1,
                  color: 'rgba(255,255,255,0.14)',
                  letterSpacing: '-0.05em',
                  userSelect: 'none',
                  animation: 'fadeInUp 0.5s ease both',
                }}
              >
                {step.id}
              </div>

              {/* Step label */}
              <div
                key={`label-${step.id}`}
                style={{
                  position: 'absolute',
                  bottom: '1.5rem',
                  right: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-end',
                  gap: '0.2em',
                  animation: 'fadeInUp 0.5s ease both',
                  zIndex: 2,
                }}
              >
                <span style={{ fontSize: '0.5625rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif' }}>
                  Step {step.id}
                </span>
                <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: '1.125rem', color: 'var(--color-brand-yellow)', letterSpacing: '-0.01em' }}>
                  {step.verb}
                </span>
              </div>

              {/* Step dots */}
              <div
                style={{
                  position: 'absolute',
                  top: '1.25rem',
                  right: '0.75rem',
                  height: '64px',
                  alignItems: 'center',
                  display: 'flex',
                  gap: '2px',
                  zIndex: 2,
                }}
              >
                {STEPS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelect(i)}
                    aria-label={`Show step ${i + 1}`}
                    aria-pressed={active === i}
                    className="step-dot"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
