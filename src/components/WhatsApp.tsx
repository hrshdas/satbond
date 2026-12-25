import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"

const number = "919310540312"
const url = (message: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`

export const dealerEnquiry = url(
  "Hello SATBOND, I’m interested in becoming a dealer. Could you share the requirements, minimum order quantity and next steps?",
)

export type Choice = { pack?: string; quantity: number }

export function productEnquiry(product: string, choice?: Choice) {
  if (!product) return url("Hello SATBOND, could you help me choose an adhesive and share pricing and availability?")
  const size = choice?.pack?.split(" · ")[0]
  const lines = [
    `Hello SATBOND, I’m interested in ${product}.`,
    size && `Pack size: ${size}`,
    choice && `Quantity: ${choice.quantity}`,
    size ? "Could you confirm availability, total price and delivery options?" : "Could you share the available pack sizes, prices and delivery options?",
  ]
  return url(lines.filter(Boolean).join("\n"))
}

export const EnquiryContext = createContext(productEnquiry(""))

export function useEnquiryLink(
  hero: string,
  product: string,
  selected: string,
  choices: Record<string, Choice>,
) {
  const [section, setSection] = useState("home")
  useEffect(() => {
    // Use the product being viewed, without letting offscreen carousels change the draft.
    const sections = Array.from(
      document.querySelectorAll("main > section, footer"),
    )
    function update() {
      const middle = window.innerHeight / 2
      const current = sections.find((el) => {
        const rect = el.getBoundingClientRect()
        return rect.top <= middle && rect.bottom > middle
      })
      setSection(current?.id ?? "")
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])
  if (section === "become-a-dealer") return dealerEnquiry
  const name = section === "shoe-grade" ? "Shoe Grade" :
    section === "products" ? product : section === "featured" ? hero : selected
  return productEnquiry(name, choices[name])
}

export function EnquiryLink({
  children,
  className,
  onClick,
}: {
  children: ReactNode
  className: string
  onClick?: () => void
}) {
  const href = useContext(EnquiryContext)
  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
    >
      {children}
    </a>
  )
}

export function FloatingWhatsApp() {
  useEffect(() => {
    const link = document.querySelector<HTMLAnchorElement>(".whatsapp-float")!
    let frame = 0
    function position() {
      frame = 0
      const size = link.offsetWidth
      const bottom = window.innerHeight - parseFloat(getComputedStyle(link).bottom)
      const left = link.offsetLeft
      let edge = bottom
      // Work upward from the default position so adjacent rows stay usable.
      const controls = document.querySelectorAll("main button, main a:not(.pack-stage), footer a")
      const rects = Array.from(controls, el => el.getBoundingClientRect())
        .filter(rect => rect.right > left - 6 && rect.top < bottom + 6 && rect.height < 150)
        .sort((a,b) => b.top-a.top)
      for (const rect of rects) {
        if (rect.bottom > edge - size - 6 && rect.top < edge + 6 && rect.top > size + 90)
          edge = rect.top - 8
      }
      link.style.translate = `0 ${edge-bottom}px`
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(position)
    }
    const observer = new ResizeObserver(schedule)
    observer.observe(document.body)
    window.addEventListener("scroll", schedule, {passive:true})
    window.addEventListener("resize", schedule)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [])
  return (
    <EnquiryLink className="whatsapp-float">
      <span className="sr-only">Chat with SATBOND on WhatsApp</span>
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M12 1a11 11 0 0 0-9.6 16.4L1 23l5.75-1.44A11 11 0 1 0 12 1Zm0 2a9 9 0 1 1-4.65 16.7l-.36-.21-3.2.81.82-3.1-.24-.4A9 9 0 0 1 12 3Z"
        />
        <path d="M8.5 6.9c-.45 0-.7.1-1 .45-.47.52-1.04 1.18-1.04 2.39 0 1.36 1.15 3 2.64 4.48 1.5 1.49 3.57 2.78 5.36 3.02 1.06.14 2.43-.49 2.8-1.36.22-.54.37-1.25.12-1.43l-2.6-1.26c-.29-.12-.46-.08-.68.2l-.98 1.17c-.15.19-.34.21-.61.1a8.7 8.7 0 0 1-3.33-2.95c-.14-.23-.12-.39.05-.56l.82-1.06c.15-.22.12-.44.03-.67L9.1 7.29c-.12-.32-.31-.39-.6-.39Z" />
      </svg>
    </EnquiryLink>
  )
}
