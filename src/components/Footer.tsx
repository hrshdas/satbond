import { EnquiryLink } from "./WhatsApp"
import BrandLogo from "./BrandLogo"
import {
  SiteLink,
  productLinks,
  applicationLinks,
  companyLinks,
} from "./SiteLinks"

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
              href="mailto:info@satbond.in"
              className="inline-block py-2 font-semibold hover:text-brand-yellow"
            >
              info@satbond.in
            </a>
            <EnquiryLink className="flex min-h-11 w-fit flex-wrap items-center gap-x-2 text-sm hover:underline">
              <span className="font-semibold text-brand-yellow">WhatsApp</span>
              <span>+91 93105 40312</span>
            </EnquiryLink>
            <p className="text-sm text-white/80">Delhi, India</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {[
                ["Instagram", "https://www.instagram.com/satbondofficial/"],
                [
                  "YouTube",
                  "https://youtube.com/@satbondoffical?si=YQbKLmFfnepFEvRq",
                ],
              ].map(([label, url]) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/35 px-3 text-sm font-semibold transition-colors hover:border-brand-yellow hover:text-brand-yellow"
                >
                  {label}
                  <span aria-hidden="true">↗</span>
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
            href="mailto:info@satbond.in?subject=Request%20for%20privacy%2C%20terms%20and%20refund%20policies"
          >
            Request privacy, terms and refund policies by email
          </a>
        </div>
      </div>
    </footer>
  )
}
