import { EnquiryLink } from "./WhatsApp"
import BrandLogo from "./BrandLogo"
import {
  SiteLink,
  productLinks,
  applicationLinks,
  companyLinks,
} from "./SiteLinks"

const socials = [
  {
    label: "Instagram",
    url: "https://www.instagram.com/satbondofficial/",
    icon: (
      <>
        <rect x="2.25" y="2.25" width="19.5" height="19.5" rx="5.7" fill="none" stroke="currentColor" strokeWidth="2.1" />
        <circle cx="12" cy="12" r="4.7" fill="none" stroke="currentColor" strokeWidth="2.1" />
        <circle cx="18" cy="6" r="1.35" />
      </>
    ),
  },
  {
    label: "Facebook",
    url: "https://www.facebook.com/share/1EU1ArqhZw/?mibextid=wwXIfr",
    icon: <path d="M23.5 12a11.5 11.5 0 1 0-13.3 11.36v-8.04H7.28V12h2.92V9.47c0-2.88 1.72-4.47 4.35-4.47 1.26 0 2.58.22 2.58.22v2.84h-1.45c-1.43 0-1.88.89-1.88 1.8V12H17l-.51 3.32H13.8v8.04A11.5 11.5 0 0 0 23.5 12Z" />,
  },
  {
    label: "YouTube",
    url: "https://youtube.com/@satbondoffical?si=YQbKLmFfnepFEvRq",
    icon: <path fillRule="evenodd" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8ZM9.6 8.4v7.2l6.3-3.6Z" />,
  },
]

const groups = {
  Products: productLinks,
  Applications: applicationLinks,
  Company: companyLinks,
}

export default function Footer() {
  return (
    <footer id="contact" className="bg-navy text-white">
      <div className="site-shell">
        <div className="grid grid-cols-2 gap-8 py-12 lg:grid-cols-5 lg:gap-12 lg:py-16">
          <div className="col-span-2">
            <a href="#home" aria-label="Back to top" className="inline-block">
              <BrandLogo className="mb-5 w-[254px] max-w-full" />
            </a>
            <p className="mb-6 max-w-[280px] text-sm leading-6 text-white/80">
              Professional-grade adhesives engineered for strong, reliable and
              precise bonding. Made in India.
            </p>
            <a
              href="mailto:customercaresatbond@gmail.com"
              className="inline-block max-w-full break-all py-2 text-sm font-semibold hover:text-brand-yellow"
            >
              customercaresatbond@gmail.com
            </a>
            <EnquiryLink className="flex min-h-11 w-fit flex-wrap items-center gap-x-2 text-sm hover:underline">
              <span className="font-semibold text-brand-yellow">WhatsApp</span>
              <span>+91 93105 40312</span>
            </EnquiryLink>
            <p className="text-sm text-white/80">Delhi, India</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {socials.map(({ label, url, icon }) => (
                <a
                  key={label}
                  href={url}
                  aria-label={label}
                  title={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon grid size-12 place-items-center rounded-full border border-white/35 bg-white/10 text-white"
                >
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    {icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>
          {Object.entries(groups).map(([title, links]) => (
            <nav key={title} aria-label={title}>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-[.16em] text-brand-yellow">
                {title}
              </h4>
              <ul>
                {links.map((item) => (
                  <li key={item.label}>
                    <SiteLink
                      item={item}
                      className="block py-2 text-sm text-white/85 hover:text-white hover:underline"
                    />
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-5 text-xs text-white/80">
          <p>© 2026 SATBOND. All Rights Reserved.</p>
          <a
            className="py-2 underline underline-offset-4 hover:text-white"
            href="mailto:customercaresatbond@gmail.com?subject=Request%20for%20privacy%2C%20terms%20and%20refund%20policies"
          >
            Request privacy, terms and refund policies by email
          </a>
        </div>
      </div>
    </footer>
  )
}
