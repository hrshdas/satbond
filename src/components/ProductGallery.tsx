import { useState } from "react"
import HeroPack from "./HeroPack"

type Photo = { src: string; label: string; alt?: string }

export default function ProductGallery({
  name,
  pack,
  photos,
}: {
  name: string
  pack: string
  photos: Photo[]
}) {
  const [selected, setSelected] = useState(0)
  const items: Photo[] = [{ src: pack, label: "Product" }, ...photos]
  const current = items[selected]

  return (
    <div
      role="group"
      aria-label={name + " gallery"}
      className="@container flex min-w-0 flex-col justify-center gap-4 rounded-xl bg-soft-bg p-3 sm:p-5"
    >
      <a
        href={current.src}
        target="_blank"
        rel="noopener"
        aria-label={`Open original ${name} — ${current.label} in a new tab`}
        className="pack-stage relative isolate flex h-[clamp(260px,86vw,395px)] cursor-zoom-in items-center justify-center overflow-hidden rounded-lg"
      >
        {selected === 0 ? (
          <HeroPack src={pack} name={name} className="gallery-pack" />
        ) : (
          <img
            key={current.src}
            src={current.src}
            alt={current.alt ?? name + " — " + current.label}
            className="gallery-image size-full object-contain"
          />
        )}
      </a>
      <div className="flex items-stretch justify-center gap-1 @sm:gap-2">
        {items.map(({ src, label }, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
            className="flex min-w-0 max-w-24 flex-1 cursor-pointer flex-col items-center gap-1 rounded-lg border-2 border-transparent px-0.5 py-1.5 text-[10px] font-medium leading-tight text-navy hover:bg-white aria-pressed:border-brand-yellow aria-pressed:bg-white aria-pressed:shadow-sm @sm:text-xs"
          >
            {i === 0 ? (
              <HeroPack
                className="h-10 w-full"
                name={name}
                src={pack}
                active={false}
              />
            ) : (
              <img
                alt=""
                loading="lazy"
                className="h-10 w-full object-contain"
                src={src}
              />
            )}
            <span className="max-w-full text-balance">{label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
