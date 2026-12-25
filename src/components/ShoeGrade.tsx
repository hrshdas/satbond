import PackOptions, {type PackProps} from "./PackOptions"
import ProductGallery from "./ProductGallery"

const slides = [
  [
    "product",
    "Overview",
    "SATBOND Shoe Grade instant adhesive beside a black and orange trainer",
  ],
  [
    "packaging",
    "Packaging",
    "Orange SATBOND box and white bottle with a precision nozzle",
  ],
  [
    "bonding",
    "Bonding points",
    "Shoe diagram showing the upper, side, sole, heel and insole attachment points",
  ],
  [
    "guide",
    "How to use",
    "Four illustrated steps for reattaching a loose sole",
  ],
]

const steps = [
  "Clean and dry both surfaces.",
  "Apply one drop of SATBOND to one surface.",
  "Press the two surfaces firmly together.",
  "Check that the bond is secure before use.",
]

export default function ShoeGrade(props:PackProps) {
  return (
    <section
      id="shoe-grade"
      aria-labelledby="shoe-title"
      className="bg-navy-deep text-white py-[var(--section-space)]"
    >
      <div className="site-shell grid items-center gap-10 md:grid-cols-2 lg:gap-20">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.2em] text-brand-yellow">
            One Drop Instant Adhesive
          </p>
          <h2
            id="shoe-title"
            className="mt-3 text-[length:var(--section-title)] font-extrabold tracking-tightest"
          >
            Shoe Grade
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-200">
            Made for footwear manufacturing and repair. Use it to fix uppers,
            attach side panels and heels, or bond soles and insoles.
          </p>
          <ul className="my-6 flex flex-wrap gap-2">
            {["High strength", "Extra clear", "Fast setting"].map((feature) => (
              <li
                key={feature}
                className="rounded border border-white/25 px-3 py-2 text-sm font-semibold"
              >
                {feature}
              </li>
            ))}
          </ul>
          <h3 className="border-t border-white/15 pt-6 text-xl font-bold">
            How to use
          </h3>
          <ol className="mt-4 space-y-3">
            {steps.map((step, index) => (
              <li key={step} className="flex gap-4 text-slate-200">
                <span
                  aria-hidden
                  className="font-display font-bold text-brand-yellow"
                >
                  0{index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-col gap-4">
            <PackOptions name="Shoe Grade" dark {...props} />
          </div>
        </div>
        <ProductGallery
          name="Shoe Grade"
          pack="/shoe-grade/packaging.png"
          photos={slides.map(([file, label, alt]) => ({
            src: `/shoe-grade/${file}.png`,
            label,
            alt,
          }))}
        />
      </div>
    </section>
  )
}
