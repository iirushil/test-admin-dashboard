import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useGetUsersQuery, useDeleteUserMutation } from '../../api/usersApi'
import { useAuth } from '../../hooks/useAuth'
import { debounce } from '../../utils/debounce'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Table from '../../components/ui/Table'
import Card from '../../components/ui/Card'
import Modal from '../../components/common/Modal'
import Alert from '../../components/common/Alert'
import { FiPlus, FiEdit, FiTrash2, FiEye } from 'react-icons/fi'
import { formatDate } from '../../utils/helpers'

const UsersList = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { isAdmin } = useAuth()
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('')
  const [deleteModal, setDeleteModal] = useState(null)
  const [alert, setAlert] = useState(null)
  
  const { data, isLoading, refetch } = useGetUsersQuery({
    page,
    limit: 10,
    search,
    role: roleFilter || undefined,
  })
  
  const [deleteUser, { isLoading: isDeleting }] = useDeleteUserMutation()
  
  // Debounced search
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const debouncedSetSearch = debounce((value) => {
    setDebouncedSearch(value)
    setPage(1)
  }, 300)
  
  useEffect(() => {
    debouncedSetSearch(search)
  }, [search])
  
  useEffect(() => {
    setSearch(debouncedSearch)
  }, [debouncedSearch])
  
  const handleDelete = async () => {
    if (!deleteModal) return
    try {
      await deleteUser(deleteModal.id).unwrap()
      setAlert({ type: 'success', message: t('users.deleteSuccess') })
      setDeleteModal(null)
      refetch()
    } catch (error) {
      setAlert({ type: 'error', message: error?.data?.message || 'Failed to delete user' })
    }
  }
  
  const columns = [
    {
      header: 'ID',
      accessor: 'id',
    },
    {
      header: t('users.name'),
      accessor: 'name',
    },
    {
      header: t('users.email'),
      accessor: 'email',
    },
    {
      header: t('users.role'),
      accessor: 'role',
      render: (row) => (
        <span className="capitalize px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 rounded text-xs font-medium">
          {row.role}
        </span>
      ),
    },
    {
      header: t('users.createdAt'),
      accessor: 'createdAt',
      render: (row) => formatDate(row.createdAt),
    },
    {
      header: t('common.actions'),
      render: (row) => (
        <div className="flex items-center space-x-2">
          <button
            onClick={() => navigate(`/users/${row.id}`)}
            className="p-1.5 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded"
          >
            <FiEye className="w-4 h-4" />
          </button>
          {isAdmin && (
            <>
              <button
                onClick={() => navigate(`/users/${row.id}/edit`)}
                className="p-1.5 text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 rounded"
              >
                <FiEdit className="w-4 h-4" />
              </button>
              <button
                onClick={() => setDeleteModal(row)}
                className="p-1.5 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
              >
                <FiTrash2 className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      ),
    },
  ]
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {t('users.list')}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            {t('users.title')}
          </p>
        </div>
        {isAdmin && (
          <Button
            variant="primary"
            onClick={() => navigate('/users/create')}
            className="mt-4 sm:mt-0"
          >
            <FiPlus className="w-4 h-4 mr-2" />
            {t('users.create')}
          </Button>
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
        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Input
            placeholder={t('common.search')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            value={roleFilter}
            onChange={(e) => {
              setRoleFilter(e.target.value)
              setPage(1)
            }}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">{t('users.allRoles')}</option>
            <option value="admin">{t('users.admin')}</option>
            <option value="user">{t('users.user')}</option>
          </select>
          {(search || roleFilter) && (
            <Button
              variant="secondary"
              onClick={() => {
                setSearch('')
                setRoleFilter('')
                setPage(1)
              }}
            >
              {t('common.clear')}
            </Button>
          )}
        </div>
        
        {/* Table */}
        <Table
          columns={columns}
          data={data?.data || []}
          isLoading={isLoading}
        />
        
        {/* Pagination */}
        {data && data.totalPages > 1 && (
          <div className="flex items-center justify-between mt-6">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Showing {((page - 1) * 10) + 1} to {Math.min(page * 10, data.total)} of {data.total} results
            </p>
            <div className="flex space-x-2">
              <Button
                variant="secondary"
                size="sm"
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
              >
                Previous
              </Button>
              <Button
                variant="secondary"
                size="sm"
                disabled={page >= data.totalPages}
                onClick={() => setPage(page + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </Card>
      
      {/* Delete Modal */}
      <Modal
        isOpen={!!deleteModal}
        onClose={() => setDeleteModal(null)}
        title={t('common.delete')}
        footer={
          <>
            <Button variant="secondary" onClick={() => setDeleteModal(null)}>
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
        {deleteModal && (
          <p className="mt-2 font-medium text-gray-900 dark:text-white">
            {deleteModal.name} ({deleteModal.email})
          </p>
        )}
      </Modal>
    </div>
  )
}

export default UsersList

