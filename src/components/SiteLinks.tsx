import { useRef, useState } from "react"
import { PRODUCTS } from "../products"
import { APPS } from "./Applications"

type Destination = { label: string; href: string; tab?: string; keywords?: string }
export const productLinks: Destination[] = [
  ...PRODUCTS.map((p) => ({
    label: p.tab,
    href: "#products",
    tab: "product-" + p.tab.replaceAll(" ", "-"),
    keywords: [p.name, p.description, ...p.uses, ...(p.packs ?? [])].join(" "),
  })),
  {
    label: "Shoe Grade",
    href: "#shoe-grade",
    keywords: "footwear shoes soles heels",
  },
]
export const applicationLinks: Destination[] = APPS.map((app) => ({
  label: app.label,
  href: "#applications",
  tab: "application-" + app.id,
  keywords: app.description,
}))
export const companyLinks: Destination[] = [
  { label: "About Us", href: "#about" },
  { label: "Technology", href: "#technology" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Become a Dealer", href: "#become-a-dealer" },
  { label: "Contact", href: "#contact", keywords: "email enquiry WhatsApp Instagram Facebook YouTube" },
]
const destinations = [
  ...productLinks,
  ...applicationLinks,
  ...companyLinks,
  { label: "Catalogue", href: "#catalogue", keywords: "download pdf preview" },
]

export function SiteLink({
  item,
  onSelect,
  className,
}: {
  item: Destination
  onSelect?: () => void
  className: string
}) {
  return (
    <a
      className={className}
      href={item.href}
      onClick={(event) => {
        if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey)
          return
        onSelect?.()
        if (!item.tab) return
        const tab = document.getElementById(item.tab)
        const section = document.querySelector(item.href)
        if (!tab || !section) return
        event.preventDefault()
        tab.focus({ preventScroll: true })
        tab.click()
        if (
          section.firstElementChild &&
          getComputedStyle(section.firstElementChild).position !== "sticky"
        )
          section.scrollIntoView()
      }}
    >
      {item.label}
    </a>
  )
}

export function SiteSearch({ closeMenu }: { closeMenu: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState("")
  const terms = query.trim().toLowerCase().split(/\s+/)
  const results = destinations.filter((item) =>
    terms.every((t) =>
      (item.label + " " + (item.keywords ?? "")).toLowerCase().includes(t),
    ),
  )
  const close = () => dialog.current?.close()
  return (
    <>
      <button
        type="button"
        aria-label="Search"
        aria-haspopup="dialog"
        className="flex size-11 cursor-pointer items-center justify-center rounded-full text-navy hover:bg-soft-bg"
        onClick={() => {
          closeMenu()
          setQuery("")
          dialog.current?.showModal()
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <circle cx="8" cy="8" r="6" />
          <path d="m13 13 5 5" />
        </svg>
      </button>
      <dialog
        ref={dialog}
        aria-label="Search SATBOND"
        className="m-auto w-[min(92vw,540px)] rounded-2xl bg-white p-5 text-navy shadow-xl backdrop:bg-black/50"
        onClick={(e) => {
          if (e.target === dialog.current) close()
        }}
        onClose={() => setQuery("")}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault()
            dialog.current?.querySelector("a")?.click()
          }}
          className="flex items-center gap-2"
        >
          <input
            autoFocus
            type="search"
            aria-label="Search products and applications"
            placeholder="Search products, materials or pages"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="min-w-0 flex-1 rounded-lg border border-slate-300 p-3 text-base"
          />
          <button
            type="button"
            onClick={close}
            aria-label="Close search"
            className="size-11 cursor-pointer text-2xl"
          >
            ×
          </button>
        </form>
        <div className="mt-3 max-h-[50dvh] overflow-y-auto overscroll-contain">
          {results.map((item) => (
            <SiteLink
              key={item.label}
              item={item}
              onSelect={close}
              className="block border-b border-slate-100 p-3 text-sm font-medium hover:bg-soft-bg"
            />
          ))}
          {!results.length && (
            <p role="status" className="p-3 text-sm">
              No matches. Try a material like wood or a product like V7.
            </p>
          )}
        </div>
      </dialog>
    </>
  )
}
