export default function BrandLogo({ className }: { className: string }) {
  return (
    <img
      src="/satbond-logo.png"
      width="1600"
      height="533"
      alt="SATBOND® — Instant Adhesive | Strong Hold | Professional Grade"
      className={`block h-auto rounded-md ${className}`}
    />
  )
}
