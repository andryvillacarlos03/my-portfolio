export default function SectionHeading({ title, description }) {
  return (
    <div>
      <h2 className="text-3xl font-semibold tracking-tight text-[#FFFFFF] lg:text-4xl">{title}</h2>
      {description && <p className="mt-3 max-w-sm text-[#A9B6D3]">{description}</p>}
    </div>
  )
}