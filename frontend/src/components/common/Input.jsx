import { useId } from 'react'

export default function Input({ label, error, multiline = false, ...props }) {
  const id = useId()
  const Field = multiline ? 'textarea' : 'input'

  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-[#FFFFFF]">{label}</label>
      <Field
        id={id}
        rows={multiline ? 5 : undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full rounded-xl border bg-[#0B1630] px-4 py-2.5 text-[#FFFFFF] focus:outline-2 focus:outline-[#2168FF] ${error ? 'border-[#F87171]' : 'border-[#1D2E55]'}`}
        {...props}
      />
      {error && <p id={`${id}-error`} className="mt-1 text-sm text-[#F87171]">{error}</p>}
    </div>
  )
}