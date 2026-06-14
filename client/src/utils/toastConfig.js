import toast from 'react-hot-toast'

// Custom toast styles
export const showSuccess = (message) => {
  toast.success(message, {
    duration: 3000,
    position: 'bottom-center',
    style: {
      background: 'rgba(34, 197, 94, 0.95)',
      color: '#fff',
      backdropFilter: 'blur(10px)',
      borderRadius: '12px',
      padding: '12px 24px',
      fontSize: '14px',
      fontWeight: '500',
    },
    iconTheme: {
      primary: '#fff',
      secondary: '#22C55E',
    },
  })
}

export const showError = (message) => {
  toast.error(message, {
    duration: 3000,
    position: 'bottom-center',
    style: {
      background: 'rgba(239, 68, 68, 0.95)',
      color: '#fff',
      backdropFilter: 'blur(10px)',
      borderRadius: '12px',
      padding: '12px 24px',
      fontSize: '14px',
      fontWeight: '500',
    },
    iconTheme: {
      primary: '#fff',
      secondary: '#EF4444',
    },
  })
}

export const showInfo = (message) => {
  toast(message, {
    duration: 3000,
    position: 'bottom-center',
    icon: 'ℹ️',
    style: {
      background: 'rgba(59, 130, 246, 0.95)',
      color: '#fff',
      backdropFilter: 'blur(10px)',
      borderRadius: '12px',
      padding: '12px 24px',
      fontSize: '14px',
      fontWeight: '500',
    },
  })
}

export const showLoading = (message) => {
  return toast.loading(message, {
    position: 'bottom-center',
    style: {
      background: 'rgba(0, 0, 0, 0.9)',
      color: '#fff',
      backdropFilter: 'blur(10px)',
      borderRadius: '12px',
      padding: '12px 24px',
      fontSize: '14px',
      fontWeight: '500',
    },
  })
}

export const dismissToast = (toastId) => {
  toast.dismiss(toastId)
}