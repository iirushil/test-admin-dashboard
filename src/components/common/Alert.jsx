import { useState, useEffect } from 'react'
import { FiX, FiCheckCircle, FiAlertCircle, FiInfo, FiAlertTriangle } from 'react-icons/fi'

const Alert = ({
  type = 'info',
  message,
  onClose,
  duration = 5000,
  className = '',
}) => {
  const [isVisible, setIsVisible] = useState(true)
  
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        setIsVisible(false)
        if (onClose) {
          setTimeout(onClose, 300) // Wait for fade out animation
        }
      }, duration)
      return () => clearTimeout(timer)
    }
  }, [duration, onClose])
  
  if (!isVisible) return null
  
  const types = {
    success: {
      bg: 'bg-green-50 dark:bg-green-900/20',
      border: 'border-green-200 dark:border-green-800',
      text: 'text-green-800 dark:text-green-200',
      icon: FiCheckCircle,
    },
    error: {
      bg: 'bg-red-50 dark:bg-red-900/20',
      border: 'border-red-200 dark:border-red-800',
      text: 'text-red-800 dark:text-red-200',
      icon: FiAlertCircle,
    },
    warning: {
      bg: 'bg-yellow-50 dark:bg-yellow-900/20',
      border: 'border-yellow-200 dark:border-yellow-800',
      text: 'text-yellow-800 dark:text-yellow-200',
      icon: FiAlertTriangle,
    },
    info: {
      bg: 'bg-blue-50 dark:bg-blue-900/20',
      border: 'border-blue-200 dark:border-blue-800',
      text: 'text-blue-800 dark:text-blue-200',
      icon: FiInfo,
    },
  }
  
  const config = types[type]
  const Icon = config.icon
  
  return (
    <div className={`
      ${config.bg} ${config.border} ${config.text}
      border rounded-lg p-4 flex items-start space-x-3
      transition-opacity duration-300
      ${className}
    `}>
      <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
      <div className="flex-1">
        <p className="text-sm font-medium">{message}</p>
      </div>
      {onClose && (
        <button
          onClick={() => {
            setIsVisible(false)
            setTimeout(onClose, 300)
          }}
          className="flex-shrink-0 text-current opacity-50 hover:opacity-100"
        >
          <FiX className="w-4 h-4" />
        </button>
      )}
    </div>
  )
}

export default Alert

