const variants = {
  primary: 'bg-[#2168FF] text-white hover:bg-[#1A55D6]',
  secondary: 'border border-[#1D2E55] bg-[#0B1630] text-[#FFFFFF] hover:border-[#2168FF]',
}

// Use as={Link} to="/..." when it should be a link
export default function Button({ as: Tag = 'button', variant = 'primary', className = '', ...props }) {
  return (
    <Tag
      {...(Tag === 'button' && { type: 'button' })}
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2168FF] disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    />
  )
}