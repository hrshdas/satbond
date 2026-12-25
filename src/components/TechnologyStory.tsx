import { useInView } from '../hooks/useInView'
import { V7Pack } from './HeroPack'

const STAGES = [
  { label: 'Surface Contact', detail: 'Adhesive wets both surfaces at the molecular level, filling micro-pores.' },
  { label: 'Adhesive Layer', detail: 'Cyanoacrylate fills micro-gaps between surfaces, creating a continuous film.' },
  { label: 'Cure', detail: 'Moisture triggers ionic polymerization, forming a cross-linked polymer network.' },
  { label: 'Final Bond', detail: 'Full tensile strength achieved in under 60 seconds. Permanent at the molecular level.' },
]

/* Simplified bond diagram */
const BondDiagram = () => (
  <svg viewBox="0 0 420 320" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%' }}>
    {/* Surface A */}
    <rect x="18" y="16" width="384" height="64" rx="5" fill="var(--color-navy)"/>
    {/* Surface A texture */}
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => (
      <rect key={`ta${i}`} x={38 + i * 36} y="76" width="1.5" height="10" rx="0.75" fill="rgba(255,255,255,0.15)"/>
    ))}
    <text x="210" y="50" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="500" letterSpacing="2">SURFACE  A</text>

    {/* Bond layer label on left */}
    <line x1="15" y1="50" x2="15" y2="270" stroke="rgba(3,59,159,0.15)" strokeWidth="1" strokeDasharray="3 3"/>
    <text x="10" y="160" fill="#667085" fontSize="8" fontFamily="Inter, sans-serif" transform="rotate(-90 10 160)" textAnchor="middle" letterSpacing="1.5">BOND SYSTEM</text>

    {/* Adhesive layer */}
    <rect x="18" y="130" width="384" height="58" rx="3" fill="var(--color-brand-yellow)"/>
    {/* Adhesive texture: dots */}
    {[0,1,2,3,4,5,6,7,8].map(i =>
      [0,1].map(j => (
        <circle key={`dot${i}${j}`} cx={42 + i * 40} cy={150 + j * 18} r="2.5" fill="rgba(3,38,107,0.12)"/>
      ))
    )}
    <text x="210" y="163" textAnchor="middle" fill="var(--color-navy-deep)" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="700" letterSpacing="2">SATBOND  ADHESIVE  LAYER</text>

    {/* Connecting bond lines between surfaces and adhesive */}
    {[50, 90, 130, 170, 210, 250, 290, 330, 370].map((x, i) => (
      <g key={`bl${i}`}>
        <line x1={x} y1="80" x2={x} y2="130" stroke="var(--color-brand-yellow)" strokeWidth="1" opacity="0.45" strokeDasharray="3 2"/>
        <line x1={x} y1="188" x2={x} y2="240" stroke="var(--color-brand-yellow)" strokeWidth="1" opacity="0.45" strokeDasharray="3 2"/>
      </g>
    ))}

    {/* Surface B texture */}
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => (
      <rect key={`tb${i}`} x={38 + i * 36} y="240" width="1.5" height="10" rx="0.75" fill="rgba(255,255,255,0.15)"/>
    ))}
    {/* Surface B */}
    <rect x="18" y="240" width="384" height="64" rx="5" fill="var(--color-navy)"/>
    <text x="210" y="275" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="500" letterSpacing="2">SURFACE  B</text>

    {/* Annotation lines right side */}
    <line x1="402" y1="48" x2="416" y2="48" stroke="rgba(3,59,159,0.25)" strokeWidth="1"/>
    <line x1="402" y1="159" x2="416" y2="159" stroke="rgba(3,59,159,0.25)" strokeWidth="1"/>
    <line x1="402" y1="272" x2="416" y2="272" stroke="rgba(3,59,159,0.25)" strokeWidth="1"/>
  </svg>
)

export default function TechnologyStory() {
  const { ref, inView } = useInView()

  return (
    <section id="technology"
      ref={ref as React.RefObject<HTMLElement>}
      style={{ padding: 'var(--section-space) 0', background: '#ffffff' }}
    >
      <div className="site-shell">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left: Content */}
          <div className={`reveal ${inView ? 'in-view' : ''}`}>
            <div className="flex items-center gap-3 mb-5">
              <div className="yellow-bar" />
              <span className="eyebrow">Technology</span>
            </div>
            <h2 className="heading-section" style={{ fontSize: 'var(--section-title)', color: 'var(--color-navy)', marginBottom: '1.5rem' }}>
              THE SCIENCE<br />BEHIND THE<br />BOND.
            </h2>
            <p style={{ color: '#667085', lineHeight: 1.75, fontSize: '0.9375rem', marginBottom: '1.5rem' }}>
              SATBOND adhesives are engineered at the molecular level. Our cyanoacrylate formulations initiate ionic polymerization on contact with surface moisture — creating a polymer chain that physically links two surfaces with exceptional tensile strength.
            </p>
            <p style={{ color: '#667085', lineHeight: 1.75, fontSize: '0.9375rem', marginBottom: '2.5rem' }}>
              Every SATBOND product is formulated and tested specifically for Indian working conditions — high humidity, extreme temperature variation and demanding surface types.
            </p>

            {/* Process stages */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
              {STAGES.map((s, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    gap: '1rem',
                    alignItems: 'flex-start',
                    padding: '0.875rem 0',
                    borderBottom: '1px solid rgba(3,59,159,0.07)',
                  }}
                >
                  <div
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: 'var(--color-brand-yellow)',
                      flexShrink: 0,
                      marginTop: '5px',
                    }}
                  />
                  <div>
                    <div style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--color-navy)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '2px', fontFamily: 'Manrope, sans-serif' }}>
                      {s.label}
                    </div>
                    <div style={{ fontSize: '0.8125rem', color: '#667085', lineHeight: 1.6 }}>
                      {s.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Technical diagram */}
          <div
            className={`reveal ${inView ? 'in-view' : ''}`}
            style={{ transitionDelay: '0.15s' }}
          >
            <div
              style={{
                background: '#F6F7F8',
                borderRadius: '6px',
                padding: 'clamp(0.875rem, 3vw, 1.5rem)',
                border: '1px solid rgba(3,59,159,0.07)',
              }}
            >
              <BondDiagram />

              {/* Responsive Stats row */}
              <div
                className="grid grid-cols-2 items-start gap-x-4 gap-y-3 sm:grid-cols-[1.5fr_1fr_1fr] sm:divide-x sm:divide-navy/10 sm:gap-y-1 sm:[&>div]:row-span-2 sm:[&>div]:grid sm:[&>div]:grid-rows-subgrid"
                style={{
                  marginTop: '1.5rem',
                  paddingTop: '1.25rem',
                  borderTop: '1px solid rgba(3,59,159,0.08)',
                }}
              >
                <div className="col-span-2 sm:col-span-1">
                  <div style={{ fontSize: '0.5625rem', letterSpacing: '0.16em', color: '#667085', textTransform: 'uppercase', marginBottom: '3px' }}>Bond Mechanism</div>
                  <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--color-navy)', fontFamily: 'Manrope, sans-serif' }}>Cyanoacrylate Polymerization</div>
                </div>
                <div className="text-left sm:pl-2">
                  <div style={{ fontSize: '0.5625rem', letterSpacing: '0.16em', color: '#667085', textTransform: 'uppercase', marginBottom: '3px' }}>Tensile Strength</div>
                  <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--color-navy)', fontFamily: 'Manrope, sans-serif' }}>≥ 8 MPa</div>
                </div>
                <div className="text-left sm:pl-2">
                  <div style={{ fontSize: '0.5625rem', letterSpacing: '0.16em', color: '#667085', textTransform: 'uppercase', marginBottom: '3px' }}>Full Cure</div>
                  <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--color-navy)', fontFamily: 'Manrope, sans-serif' }}>≤ 60 Seconds</div>
                </div>
              </div>

              {/* V7 Bottle Product Banner */}
              <div
                style={{
                  marginTop: '1.25rem',
                  padding: '1rem clamp(0.625rem, 2vw, 1.25rem)',
                  background: 'white',
                  borderRadius: '4px',
                  border: '1px solid rgba(3,59,159,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                }}
              >
                <V7Pack width={56} />
                <div>
                  <div style={{ fontSize: '0.625rem', letterSpacing: '0.12em', color: 'var(--color-navy)', fontWeight: 800, textTransform: 'uppercase', fontFamily: 'Manrope, sans-serif' }}>
                    SATBOND V7 Multi Purpose
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#101828', fontWeight: 700, margin: '2px 0' }}>
                    Precision Nozzle & Instant Curing Formula
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
