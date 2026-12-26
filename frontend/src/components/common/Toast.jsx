export default function Toast({ message, type = 'success', onClose }) {
  if (!message) return null
  const color = type === 'error' ? 'text-[#F87171]' : 'text-[#4ADE80]'

  return (
    <div
      role={type === 'error' ? 'alert' : 'status'}
      className="fixed inset-x-4 bottom-4 z-50 flex items-center justify-between gap-4 rounded-xl border border-[#1D2E55] bg-[#0B1630] p-4 shadow-lg sm:left-auto sm:max-w-sm"
    >
      <p className={`text-sm font-medium ${color}`}>{message}</p>
      <button type="button" onClick={onClose} className="text-sm text-[#A9B6D3] hover:text-[#FFFFFF]">
        Close
      </button>
    </div>
  )
}