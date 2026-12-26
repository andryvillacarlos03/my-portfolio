export default function Loader({ label = 'Loading' }) {
  return (
    <div role="status" className="flex items-center justify-center gap-3 py-10 text-sm text-[#A9B6D3]">
      <span className="h-5 w-5 rounded-full border-2 border-[#1D2E55] border-t-[#2168FF] motion-safe:animate-spin" />
      {label}
    </div>
  )
}