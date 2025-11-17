import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useGetProductsQuery, useDeleteProductMutation } from '../../api/productsApi'
import { useAuth } from '../../hooks/useAuth'
import { debounce } from '../../utils/debounce'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Table from '../../components/ui/Table'
import Card from '../../components/ui/Card'
import Modal from '../../components/common/Modal'
import Alert from '../../components/common/Alert'
import { FiPlus, FiEdit, FiTrash2, FiEye } from 'react-icons/fi'
import { formatDate, formatCurrency } from '../../utils/helpers'
import { PRODUCT_CATEGORIES } from '../../utils/constants'

const ProductsList = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { isAdmin } = useAuth()
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [deleteModal, setDeleteModal] = useState(null)
  const [alert, setAlert] = useState(null)
  
  const { data, isLoading, refetch } = useGetProductsQuery({
    page,
    limit: 10,
    search,
    category: categoryFilter || undefined,
    minPrice: minPrice || undefined,
    maxPrice: maxPrice || undefined,
  })
  
  const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation()
  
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
      await deleteProduct(deleteModal.id).unwrap()
      setAlert({ type: 'success', message: t('products.deleteSuccess') })
      setDeleteModal(null)
      refetch()
    } catch (error) {
      setAlert({ type: 'error', message: error?.data?.message || 'Failed to delete product' })
    }
  }
  
  const hasFilters = search || categoryFilter || minPrice || maxPrice
  
  const columns = [
    {
      header: 'ID',
      accessor: 'id',
    },
    {
      header: t('products.name'),
      accessor: 'name',
    },
    {
      header: t('products.description'),
      accessor: 'description',
      render: (row) => (
        <span className="max-w-xs truncate block">{row.description}</span>
      ),
    },
    {
      header: t('products.price'),
      accessor: 'price',
      render: (row) => formatCurrency(row.price),
    },
    {
      header: t('products.category'),
      accessor: 'category',
    },
    {
      header: t('products.stock'),
      accessor: 'stock',
    },
    {
      header: t('products.createdAt'),
      accessor: 'createdAt',
      render: (row) => formatDate(row.createdAt),
    },
    {
      header: t('common.actions'),
      render: (row) => (
        <div className="flex items-center space-x-2">
          <button
            onClick={() => navigate(`/products/${row.id}`)}
            className="p-1.5 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded"
          >
            <FiEye className="w-4 h-4" />
          </button>
          {isAdmin && (
            <>
              <button
                onClick={() => navigate(`/products/${row.id}/edit`)}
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
            {t('products.list')}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            {t('products.title')}
          </p>
        </div>
        {isAdmin && (
          <Button
            variant="primary"
            onClick={() => navigate('/products/create')}
            className="mt-4 sm:mt-0"
          >
            <FiPlus className="w-4 h-4 mr-2" />
            {t('products.create')}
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
          <Input
            placeholder={t('common.search')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="lg:col-span-2"
          />
          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value)
              setPage(1)
            }}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">{t('products.allCategories')}</option>
            {PRODUCT_CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{t(`products.${cat.toLowerCase()}`)}</option>
            ))}
          </select>
          <Input
            type="number"
            placeholder={t('products.minPrice')}
            value={minPrice}
            onChange={(e) => {
              setMinPrice(e.target.value)
              setPage(1)
            }}
          />
          <Input
            type="number"
            placeholder={t('products.maxPrice')}
            value={maxPrice}
            onChange={(e) => {
              setMaxPrice(e.target.value)
              setPage(1)
            }}
          />
        </div>
        {hasFilters && (
          <div className="mb-4">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setSearch('')
                setCategoryFilter('')
                setMinPrice('')
                setMaxPrice('')
                setPage(1)
              }}
            >
              {t('common.clear')}
            </Button>
          </div>
        )}
        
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
          {t('products.deleteConfirm')}
        </p>
        {deleteModal && (
          <p className="mt-2 font-medium text-gray-900 dark:text-white">
            {deleteModal.name}
          </p>
        )}
      </Modal>
    </div>
  )
}

export default ProductsList

