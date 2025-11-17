import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import Button from '../components/common/Button'
import { FiAlertCircle } from 'react-icons/fi'

const NotFound = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
      <div className="text-center">
        <FiAlertCircle className="w-24 h-24 text-gray-400 dark:text-gray-600 mx-auto mb-6" />
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          {t('errors.404')}
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
          {t('errors.404Message')}
        </p>
        <Button
          variant="primary"
          onClick={() => navigate('/dashboard')}
        >
          {t('errors.goHome')}
        </Button>
      </div>
    </div>
  )
}

export default NotFound

