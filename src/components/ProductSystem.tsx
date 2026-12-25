import { useState, useEffect, useRef } from "react"
import { useInView } from "../hooks/useInView"

import { PRODUCTS, imageUrl } from "../products"
import PackOptions, {type PackProps} from "./PackOptions"
import ProductGallery from "./ProductGallery"

export default function ProductSystem({
  onProduct,
  onSelect,
  ...packProps
}: PackProps & {
  onProduct: (name: string) => void
  onSelect: (name: string) => void
}) {
  const [activeIdx, setActiveIdx] = useState(0)
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined"
      ? window.innerWidth >= 1024 && window.innerHeight >= 960
      : true,
  )
  const userInteractedRef = useRef<number>(0)
  const sectionRef = useRef<HTMLElement>(null)
  const { ref, inView } = useInView()

  useEffect(() => {
    const handleResize = () =>
      setIsDesktop(window.innerWidth >= 1024 && window.innerHeight >= 960)
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const setCombinedRef = (node: HTMLElement | null) => {
    ;(sectionRef as React.MutableRefObject<HTMLElement | null>).current = node
    ;(ref as React.MutableRefObject<HTMLElement | null>).current = node
  }

  // Scroll-driven sticky product navigation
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
        const targetIdx = Math.floor(progress * PRODUCTS.length)
        if (
          targetIdx !== activeIdx &&
          targetIdx >= 0 &&
          targetIdx < PRODUCTS.length
        ) {
          setActiveIdx(targetIdx)
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [activeIdx, isDesktop])

  const handleSelect = (idx: number) => {
    userInteractedRef.current = Date.now()
    setActiveIdx(idx)
    onSelect(PRODUCTS[idx].name)

    // Smooth scroll to the corresponding position inside the sticky track
    if (sectionRef.current && isDesktop) {
      const rect = sectionRef.current.getBoundingClientRect()
      const scrollTop = window.scrollY || document.documentElement.scrollTop
      const sectionTop = rect.top + scrollTop
      const trackHeight = rect.height - window.innerHeight
      const targetScroll =
        sectionTop + (idx / PRODUCTS.length) * trackHeight + 10

      window.scrollTo({
        top: targetScroll,
        behavior: "auto",
      })
    }
  }

  const product = PRODUCTS[activeIdx]
  const size = packProps.choices[product.name]?.pack
  const packImage = (size && product.packImages?.[size]) || (product.primaryImage ?? product.images[0])[0]
  useEffect(() => onProduct(product.name), [product.name, onProduct])

  return (
    <section
      id="products"
      ref={setCombinedRef}
      className={isDesktop ? "relative h-[200vh]" : ""}
    >
      <div
        className={
          isDesktop
            ? "sticky top-0 flex h-screen items-center pt-16"
            : "py-[var(--section-space)]"
        }
      >
        <div className={`reveal ${inView ? "in-view" : ""} site-shell`}>
          <div className="mb-3 flex items-center gap-3">
            <div className="yellow-bar" />
            <span className="eyebrow">Product System</span>
          </div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2 className="heading-section text-[length:var(--section-title)] text-navy">
              ONE SYSTEM. EVERY BOND.
            </h2>
            <a
              href="#shoe-grade"
              className="text-sm font-semibold text-navy underline underline-offset-4"
            >
              Explore Shoe Grade ↓
            </a>
          </div>
          <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm">
            <div className="grid grid-cols-2 gap-px bg-slate-200 sm:grid-cols-3 xl:grid-cols-9">
              {PRODUCTS.map((p, i) => (
                <button
                  type="button"
                  key={p.tab}
                  id={"product-" + p.tab.replaceAll(" ", "-")}
                  aria-pressed={activeIdx === i}
                  onClick={() => handleSelect(i)}
                  className="last:col-span-2 sm:last:col-span-1 min-h-12 cursor-pointer bg-white px-2 py-3 text-xs font-semibold text-navy hover:bg-soft-bg aria-pressed:bg-navy aria-pressed:text-brand-yellow"
                >
                  {p.tab}
                </button>
              ))}
            </div>
            <div className="grid md:grid-cols-2">
              <ProductGallery
                key={packImage}
                name={product.name}
                pack={imageUrl(packImage)}
                photos={product.images.map(([file, label]) => ({
                  src: imageUrl(file),
                  label,
                }))}
              />
              <div
                className="product-enter flex flex-col justify-center gap-4 p-5 text-navy lg:p-6"
                key={product.tab + "-info"}
                aria-live="polite"
              >
                <h3 className="text-3xl font-extrabold tracking-tight lg:text-4xl">
                  {product.name}
                </h3>
                <p className="text-sm leading-6 text-dark-text">
                  {product.description}
                </p>
                <div>
                  <h4 className="mb-2 text-xs font-bold uppercase tracking-wider">
                    Applications
                  </h4>
                  <ul className="flex flex-wrap gap-2">
                    {product.uses.map((use) => (
                      <li
                        key={use}
                        className="rounded border border-navy/20 px-2 py-1 text-xs"
                      >
                        {use}
                      </li>
                    ))}
                  </ul>
                </div>
                {product.note && (
                  <p className="break-words text-xs leading-5 text-muted">
                    {product.note}
                  </p>
                )}
                <PackOptions name={product.name} packs={product.packs} {...packProps} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
