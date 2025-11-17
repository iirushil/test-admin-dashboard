import { useTranslation } from 'react-i18next'
import Card from '../components/ui/Card'
import { FiGlobe, FiSun, FiMoon } from 'react-icons/fi'

const Settings = () => {
  const { t, i18n } = useTranslation()
  const isDark = document.documentElement.classList.contains('dark')
  
  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang)
    localStorage.setItem('language', lang)
  }
  
  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    } else {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    }
  }
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          {t('settings.title')}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          {t('settings.general')}
        </p>
      </div>
      
      <Card title={t('settings.language')}>
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <FiGlobe className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {t('settings.language')}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Choose your preferred language
              </p>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => changeLanguage('en')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  i18n.language === 'en'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                English
              </button>
              <button
                onClick={() => changeLanguage('es')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  i18n.language === 'es'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                Español
              </button>
            </div>
          </div>
        </div>
      </Card>
      
      <Card title={t('settings.theme')}>
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            {isDark ? (
              <FiMoon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            ) : (
              <FiSun className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            )}
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {t('settings.theme')}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {isDark ? t('settings.dark') : t('settings.light')}
              </p>
            </div>
            <button
              onClick={toggleTheme}
              className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              {isDark ? t('settings.light') : t('settings.dark')}
            </button>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default Settings

