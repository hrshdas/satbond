import BrandLogo from "./BrandLogo"
import "./catalogue.css"
import { useImperativeHandle, useRef, useState, type Ref } from "react"
import { useInView } from "../hooks/useInView"

const pages = [
  "Cover",
  "Product and size guide",
  "Instant adhesives",
  "Gel glue and wood repair",
  "Footwear and workshop sprays",
  "Nail Glue",
]
const pageUrl = (index: number) => `/catalogue/page-${index + 1}.jpg`

function Download({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href="/satbond-catalogue.pdf"
      download="SATBOND-Product-Catalogue-2026.pdf"
      className={
        compact
          ? "flex items-center gap-2 rounded-lg bg-brand-yellow px-3 py-3 text-xs font-bold text-navy"
          : "btn-primary"
      }
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M8 1v9m-4-4 4 4 4-4M2 13h12"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {compact ? "Download PDF" : "Download Catalogue"}
    </a>
  )
}

export type CatalogueHandle = { preview: () => void }

export default function Catalogue({ ref: handle }: { ref: Ref<CatalogueHandle> }) {
  const { ref, inView } = useInView()
  const dialog = useRef<HTMLDialogElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const touch = useRef(0)
  const [open, setOpen] = useState(false)
  const [page, setPage] = useState(0)
  const [zoom, setZoom] = useState(false)
  const [from, setFrom] = useState<number | null>(null)

  useImperativeHandle(handle, () => ({ preview }))

  function preview() {
    setPage(0)
    setFrom(null)
    setZoom(false)
    setOpen(true)
    dialog.current?.showModal()
  }
  function turn(delta: number) {
    const next = page + delta
    if (next < 0 || next >= pages.length) return
    if (!zoom && !window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      setFrom(page)
    setZoom(false)
    viewport.current?.scrollTo(0, 0)
    setPage(next)
  }

  return (
    <section
      id="catalogue"
      ref={ref as React.RefObject<HTMLElement>}
      className="bg-white py-[var(--section-space)]"
    >
      <div className="site-shell grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className={`reveal ${inView ? "in-view" : ""}`}>
          <div className="mb-5 flex items-center gap-3">
            <div className="yellow-bar" />
            <span className="eyebrow">Catalogue</span>
          </div>
          <h2 className="heading-section mb-5 text-[length:var(--section-title)] text-navy">
            EXPLORE THE
            <br />
            SATBOND
            <br />
            CATALOGUE.
          </h2>
          <p className="mb-8 max-w-md text-[15px] leading-7 text-muted">
            Compare all nine SATBOND products, including pack sizes,
            applications and listed prices.
          </p>
          <div className="flex flex-wrap gap-3">
            <button className="btn-ghost" onClick={preview}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <path d="M2 12Q12-4 22 12Q12 28 2 12Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              Preview Catalogue
            </button>
            <Download />
          </div>
          <p className="mt-4 text-xs text-slate-500">PDF · {pages.length} pages · 4.6 MB</p>
          <a
            href="#products"
            className="mt-5 inline-block text-sm font-semibold text-navy underline underline-offset-4"
          >
            View Products
          </a>
        </div>
        <div className={`reveal ${inView ? "in-view" : ""}`}>
          <button
            className="catalogue-cover mx-auto block w-[84%] max-w-[350px] cursor-zoom-in"
            onClick={preview}
            aria-label="Open catalogue preview"
          >
            <img
              src={pageUrl(0)}
              alt="SATBOND Product Catalogue 2026 cover"
              width="1237"
              height="1750"
              loading="lazy"
            />
          </button>
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-label="SATBOND catalogue preview"
        className="catalogue-dialog"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault()
            turn(e.key === "ArrowRight" ? 1 : -1)
          }
        }}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-2 px-3 py-2 sm:px-5">
            <BrandLogo className="min-w-0 w-[144px] sm:w-[180px]" />
            <div className="flex shrink-0 items-center gap-2">
              <Download compact />
              <button
                className="reader-control"
                aria-label="Close preview"
                onClick={() => dialog.current?.close()}
              >
                ×
              </button>
            </div>
          </div>
          <div
            ref={viewport}
            className="reader-viewport"
            data-zoom={zoom}
            onTouchStart={(e) => {
              touch.current = e.touches[0].clientX
            }}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - touch.current
              if (!zoom && Math.abs(dx) > 50) turn(dx < 0 ? 1 : -1)
            }}
          >
            {open && (
              <div className="reader-sheet">
                {pages.map((title, i) => (
                  <img
                    key={title}
                    src={pageUrl(i)}
                    alt={title}
                    draggable={false}
                    hidden={i !== (from === null ? page : Math.max(page, from))}
                  />
                ))}
                {from !== null && (
                  <div
                    key={page}
                    className={`turning-sheet ${
                      from > page ? "turn-back" : ""
                    }`}
                    aria-hidden="true"
                    onAnimationEnd={() => setFrom(null)}
                  >
                    <img
                      src={pageUrl(Math.min(page, from))}
                      alt=""
                      draggable={false}
                    />
                  </div>
                )}
              </div>
            )}
          </div>
          <div className="flex items-center justify-center gap-3 py-2 sm:gap-6">
            <button
              className="reader-control"
              aria-label="Previous page"
              disabled={page === 0}
              onClick={() => turn(-1)}
            >
              ‹
            </button>
            <span aria-live="polite" className="text-sm tabular-nums">
              Page {page + 1} of {pages.length}
            </span>
            <button
              className="reader-control"
              aria-label="Next page"
              disabled={page === pages.length - 1}
              onClick={() => turn(1)}
            >
              ›
            </button>
            <button
              className="reader-control"
              aria-label={zoom ? "Fit page" : "Zoom in"}
              onClick={() => {
                setFrom(null)
                setZoom(!zoom)
              }}
            >
              {zoom ? "−" : "+"}
            </button>
          </div>
        </div>
      </dialog>
    </section>
  )
}
