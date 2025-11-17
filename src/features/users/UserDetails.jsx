import { useParams, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useGetUserByIdQuery, useDeleteUserMutation } from '../../api/usersApi'
import { useAuth } from '../../hooks/useAuth'
import Button from '../../components/common/Button'
import Card from '../../components/ui/Card'
import Loader from '../../components/common/Loader'
import Modal from '../../components/common/Modal'
import Alert from '../../components/common/Alert'
import { useState } from 'react'
import { FiEdit, FiTrash2, FiArrowLeft } from 'react-icons/fi'
import { formatDate } from '../../utils/helpers'

const UserDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { isAdmin } = useAuth()
  const [deleteModal, setDeleteModal] = useState(false)
  const [alert, setAlert] = useState(null)
  
  const { data: user, isLoading, error } = useGetUserByIdQuery(id)
  const [deleteUser, { isLoading: isDeleting }] = useDeleteUserMutation()
  
  const handleDelete = async () => {
    try {
      await deleteUser(id).unwrap()
      setAlert({ type: 'success', message: t('users.deleteSuccess') })
      setTimeout(() => navigate('/users'), 1500)
    } catch (error) {
      setAlert({ type: 'error', message: error?.data?.message || 'Failed to delete user' })
    }
  }
  
  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <Loader size="lg" />
      </div>
    )
  }
  
  if (error || !user) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 dark:text-red-400">User not found</p>
        <Button variant="primary" onClick={() => navigate('/users')} className="mt-4">
          {t('common.back')}
        </Button>
      </div>
    )
  }
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="secondary"
            onClick={() => navigate('/users')}
          >
            <FiArrowLeft className="w-4 h-4 mr-2" />
            {t('common.back')}
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              {t('users.details')}
            </h1>
          </div>
        </div>
        {isAdmin && (
          <div className="flex space-x-2">
            <Button
              variant="primary"
              onClick={() => navigate(`/users/${id}/edit`)}
            >
              <FiEdit className="w-4 h-4 mr-2" />
              {t('common.edit')}
            </Button>
            <Button
              variant="danger"
              onClick={() => setDeleteModal(true)}
            >
              <FiTrash2 className="w-4 h-4 mr-2" />
              {t('common.delete')}
            </Button>
          </div>
        )}
      </div>
      
      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert(null)}
        />
      )}
      
      <Card>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {t('users.name')}
              </label>
              <p className="mt-1 text-lg text-gray-900 dark:text-white">
                {user.name}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {t('users.email')}
              </label>
              <p className="mt-1 text-lg text-gray-900 dark:text-white">
                {user.email}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {t('users.role')}
              </label>
              <p className="mt-1">
                <span className="capitalize px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 rounded text-sm font-medium">
                  {user.role}
                </span>
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {t('users.createdAt')}
              </label>
              <p className="mt-1 text-lg text-gray-900 dark:text-white">
                {formatDate(user.createdAt)}
              </p>
            </div>
          </div>
        </div>
      </Card>
      
      {/* Delete Modal */}
      <Modal
        isOpen={deleteModal}
        onClose={() => setDeleteModal(false)}
        title={t('common.delete')}
        footer={
          <>
            <Button variant="secondary" onClick={() => setDeleteModal(false)}>
              {t('common.cancel')}
            </Button>
            <Button
              variant="danger"
              onClick={handleDelete}
              isLoading={isDeleting}
            >
              {t('common.delete')}
            </Button>
          </>
        }
      >
        <p className="text-gray-700 dark:text-gray-300">
          {t('users.deleteConfirm')}
        </p>
        <p className="mt-2 font-medium text-gray-900 dark:text-white">
          {user.name} ({user.email})
        </p>
      </Modal>
    </div>
  )
}

export default UserDetails

