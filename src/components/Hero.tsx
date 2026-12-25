import HeroPack from "./HeroPack"
import { useEffect, useRef, useState } from "react"
import { PRODUCTS, imageUrl } from "../products"

const slides = [
  ...PRODUCTS.map(({ name, images, primaryImage = images[0] }) => ({
    name,
    src: imageUrl(primaryImage[0]),
    alt: primaryImage[1],
  })),
  {
    name: "Shoe Grade",
    src: "/shoe-grade/packaging.png",
    alt: "Instant adhesive for footwear",
  },
]
const count = slides.length

function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      className={back ? "rotate-180" : ""}
    >
      <path d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  )
}

export default function Hero({ onSlide }: { onSlide: (name: string) => void }) {
  const [index, setIndex] = useState(0)
  const [requested, setRequested] = useState(0)
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )
  const [visible, setVisible] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const touch = useRef(0)
  const slide = slides[index]
  useEffect(() => onSlide(slide.name), [slide.name, onSlide])
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    )
    observer.observe(stage.current!)
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setPaused(motion.matches)
    motion.addEventListener("change", update)
    return () => {
      observer.disconnect()
      motion.removeEventListener("change", update)
    }
  }, [])
  useEffect(() => {
    if (paused || !visible || index !== requested) return
    const timer = window.setTimeout(
      () => setRequested((index + 1) % count),
      6000,
    )
    return () => window.clearTimeout(timer)
  }, [index, requested, visible, paused])
  useEffect(() => {
    if (requested === index) return
    let cancelled = false
    const image = new Image()
    image.src = slides[requested].src
    image
      .decode()
      .then(() => {
        if (!cancelled) setIndex(requested)
      })
      .catch(() => {
        if (!cancelled) setRequested(index)
      })
    return () => {
      cancelled = true
    }
  }, [requested, index])
  function move(delta: number) {
    setPaused(true)
    setRequested((i) => (i + delta + count) % count)
  }
  return (
    <section
      id="featured"
      aria-label="SATBOND professional adhesives"
      className="hero relative isolate overflow-hidden text-white"
    >
      <div className="site-shell grid items-center gap-6 pb-8 pt-24 md:grid-cols-2 md:gap-6 md:pb-16 md:pt-32 lg:gap-12 lg:pb-20 lg:pt-36">
        <div className="relative z-10 anim-fade-in-up">
          <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.18em] text-brand-yellow sm:text-xs">
            <span className="h-0.5 w-8 bg-brand-yellow" />
            Professional adhesives
          </div>
          <h1 className="hero-title mt-3 font-extrabold tracking-tightest sm:mt-7">
            <span className="block">Bond without</span>
            <span className="block text-brand-yellow">compromise.</span>
          </h1>
          <p className="mt-3 sm:mt-5 max-w-md text-sm leading-relaxed text-slate-300 sm:text-lg">
            Precision adhesives for furniture, footwear and industrial repairs.
            Find the right formula for your materials and finish.
          </p>
          <div className="mt-5 sm:mt-7 flex flex-wrap items-center gap-5 sm:gap-7">
            <a href="#products" className="btn-yellow">
              Explore Products <Arrow />
            </a>
            <a
              href="#become-a-dealer"
              className="nav-link py-2 text-sm font-semibold"
            >
              Become a Dealer
            </a>
          </div>
        </div>
        <div
          ref={stage}
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured products"
          className="relative mx-auto w-full max-w-[540px]"
        >
          <div
            className="hero-stage relative isolate flex touch-pan-y items-center justify-center"
            onTouchStart={(e) => {
              touch.current = e.touches[0].clientX
            }}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - touch.current
              if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1)
            }}
          >
            {slides.map(
              ({ name, src, alt }, i) =>
                (i === index ||
                  i === (index + 1) % count ||
                  i === (index + count - 1) % count) && (
                  <HeroPack
                    key={src}
                    src={src}
                    name={name + " — " + alt}
                    active={i === index}
                  />
                ),
            )}
          </div>
          <div className="relative mt-4 sm:mt-6 flex items-center justify-between gap-2 border-t border-white/20 pt-4">
            <div
              className="absolute -top-px left-0 h-0.5 bg-brand-yellow transition-[width] duration-700"
              style={{ width: ((index + 1) / count) * 100 + "%" }}
            />
            <div aria-live={paused ? "polite" : "off"}>
              <div className="text-[11px] font-semibold tracking-widest text-slate-400">
                <span className="text-brand-yellow">{String(index + 1).padStart(2, "0")}</span> / {String(count).padStart(2, "0")}
              </div>
              <div className="mt-1 grid grid-cols-1 font-display text-sm font-bold sm:text-lg">
                {/* Reserve the tallest caption at the current width and font size. */}
                {slides.map(({ name }) => (
                  <span
                    key={name}
                    aria-hidden={name !== slide.name}
                    className={`col-start-1 row-start-1 ${
                      name === slide.name ? "product-enter" : "invisible"
                    }`}
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
            <div className="hero-controls flex shrink-0 gap-1 sm:gap-2">
              <button aria-label="Previous product" onClick={() => move(-1)}>
                <Arrow back />
              </button>
              <button
                aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                onClick={() => setPaused(!paused)}
              >
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                >
                  <path
                    d={paused ? "M4 2L14 8 4 14Z" : "M3 2h3v12H3zm7 0h3v12h-3z"}
                  />
                </svg>
              </button>
              <button aria-label="Next product" onClick={() => move(1)}>
                <Arrow />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
