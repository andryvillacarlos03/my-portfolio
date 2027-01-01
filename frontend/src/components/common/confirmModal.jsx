import Swal from 'sweetalert2'

// Resolves to true only when the user confirms.
export default async function confirmModal({
  title = 'Are you sure?',
  text = '',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  danger = false,
} = {}) {
  const result = await Swal.fire({
    titleText: title, // plain text, never HTML
    text,
    icon: danger ? 'warning' : 'question',
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
    focusCancel: danger,
    reverseButtons: true,
    background: '#0B1630',
    color: '#FFFFFF',
    confirmButtonColor: danger ? '#B91C1C' : '#2563EB',
    cancelButtonColor: '#334155',
  })

  return result.isConfirmed
}