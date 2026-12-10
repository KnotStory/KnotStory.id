export default function SectionHeading({ eyebrow, title, children, className = '' }) {
  return (
    <div data-reveal className={`max-w-2xl ${className}`}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="text-3xl font-bold leading-tight sm:text-5xl">{title}</h2>
      {children && <p className="mt-4 text-base text-plum/75 sm:text-lg">{children}</p>}
    </div>
  )
}
