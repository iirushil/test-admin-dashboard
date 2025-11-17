import { useTranslation } from 'react-i18next'
import { useAuth } from '../hooks/useAuth'
import { useGetUsersQuery } from '../api/usersApi'
import { useGetProductsQuery } from '../api/productsApi'
import Card from '../components/ui/Card'
import Loader from '../components/common/Loader'
import { FiUsers, FiPackage } from 'react-icons/fi'

const Dashboard = () => {
  const { t } = useTranslation()
  const { isAdmin } = useAuth()
  const { data: usersData, isLoading: usersLoading } = useGetUsersQuery({ page: 1, limit: 1 })
  const { data: productsData, isLoading: productsLoading } = useGetProductsQuery({ page: 1, limit: 1 })
  
  const stats = [
    {
      title: t('dashboard.totalUsers'),
      value: usersData?.total || 0,
      icon: FiUsers,
      color: 'bg-blue-500',
      visible: isAdmin,
    },
    {
      title: t('dashboard.totalProducts'),
      value: productsData?.total || 0,
      icon: FiPackage,
      color: 'bg-green-500',
      visible: true,
    },
  ]
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          {t('dashboard.title')}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          {t('dashboard.overview')}
        </p>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          if (!stat.visible) return null
          const Icon = stat.icon
          return (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  {usersLoading || productsLoading ? (
                    <Loader size="sm" className="mt-2" />
                  ) : (
                    <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                      {stat.value}
                    </p>
                  )}
                </div>
                <div className={`${stat.color} p-4 rounded-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
              </div>
            </Card>
          )
        })}
      </div>
      
      {/* Recent Activity */}
      <Card title={t('dashboard.recentActivity')}>
        <p className="text-gray-600 dark:text-gray-400">
          {t('dashboard.overview')}
        </p>
      </Card>
    </div>
  )
}

export default Dashboard

