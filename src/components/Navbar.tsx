import { EnquiryLink } from "./WhatsApp"
import { SiteSearch } from "./SiteLinks"
import BrandLogo from "./BrandLogo"
import { useRef, useState } from "react"
import { useScrolled } from "../hooks/useScrolled"

const NAV_ITEMS = [
  "Products",
  "Applications",
  "Technology",
  "About",
  "Become a Dealer",
]

export default function Navbar({ onCatalogue }: { onCatalogue: () => void }) {
  const toggle = useRef<HTMLButtonElement>(null)
  const scrolled = useScrolled(40)
  const [open, setOpen] = useState(false)

  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled || open ? "rgba(255,255,255,0.98)" : "#ffffff",
        backdropFilter: "blur(16px)",
        boxShadow: scrolled || open ? "0 1px 12px rgba(3,59,159,0.08)" : "none",
        borderBottom:
          scrolled || open
            ? "1px solid rgba(3,59,159,0.08)"
            : "1px solid transparent",
      }}
    >
      <div className="site-shell">
        <div className="flex items-center justify-between h-16 lg:h-[72px]">
          {/* Logo */}
          <a
            href="#home"
            onClick={() => setOpen(false)}
            className="shrink-0"
            aria-label="SATBOND home"
          >
            <BrandLogo className="w-[168px] lg:w-[174px] xl:w-[196px]" />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-7">
            {NAV_ITEMS.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                className="nav-link text-sm font-medium"
                style={{ color: "#101828", fontFamily: "Inter, sans-serif" }}
              >
                {item}
              </a>
            ))}
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={onCatalogue}
              className="nav-link cursor-pointer text-sm font-medium text-dark-text"
            >
              Catalogue
            </button>
          </nav>

          {/* Right actions */}
          <div className="flex items-center lg:gap-2">
            <SiteSearch closeMenu={() => setOpen(false)} />
            <div className="hidden lg:block">
              <EnquiryLink className="btn-primary">Enquire Now</EnquiryLink>
            </div>

            {/* Mobile hamburger button */}
            <button
              ref={toggle}
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2.5 text-navy flex items-center justify-center rounded-md hover:bg-slate-100/60 transition-colors z-10"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label="Toggle navigation menu"
            >
              {open ? (
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="4" y1="6" x2="20" y2="6" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="18" x2="20" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      <div
        id="mobile-nav"
        inert={!open}
        className="lg:hidden"
        style={{
          overflowY: "auto",
          maxHeight: open ? "min(480px, calc(100dvh - 64px))" : "0",
          transition: "max-height 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
          background: "rgba(255,255,255,0.98)",
          backdropFilter: "blur(16px)",
          borderTop: open
            ? "1px solid rgba(3,59,159,0.08)"
            : "1px solid transparent",
        }}
      >
        <div className="site-shell py-5 space-y-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setOpen(false)}
              className="block py-3 text-base font-semibold text-navy hover:text-brand-yellow transition-colors border-b border-slate-100"
            >
              {item}
            </a>
          ))}
          <button
            type="button"
            aria-haspopup="dialog"
            className="block w-full cursor-pointer border-b border-slate-100 py-3 text-left text-base font-semibold text-navy"
            onClick={() => {
              toggle.current?.focus({ preventScroll: true })
              setOpen(false)
              onCatalogue()
            }}
          >
            Catalogue
          </button>
          <div className="pt-4">
            <EnquiryLink
              className="btn-primary w-full justify-center text-center py-3"
              onClick={() => setOpen(false)}
            >
              Enquire Now
            </EnquiryLink>
          </div>
        </div>
      </div>
    </header>
  )
}
