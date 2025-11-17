import { useParams, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useGetProductByIdQuery, useDeleteProductMutation } from '../../api/productsApi'
import { useAuth } from '../../hooks/useAuth'
import Button from '../../components/common/Button'
import Card from '../../components/ui/Card'
import Loader from '../../components/common/Loader'
import Modal from '../../components/common/Modal'
import Alert from '../../components/common/Alert'
import { useState } from 'react'
import { FiEdit, FiTrash2, FiArrowLeft } from 'react-icons/fi'
import { formatDate, formatCurrency } from '../../utils/helpers'

const ProductDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { isAdmin } = useAuth()
  const [deleteModal, setDeleteModal] = useState(false)
  const [alert, setAlert] = useState(null)
  
  const { data: product, isLoading, error } = useGetProductByIdQuery(id)
  const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation()
  
  const handleDelete = async () => {
    try {
      await deleteProduct(id).unwrap()
      setAlert({ type: 'success', message: t('products.deleteSuccess') })
      setTimeout(() => navigate('/products'), 1500)
    } catch (error) {
      setAlert({ type: 'error', message: error?.data?.message || 'Failed to delete product' })
    }
  }
  
  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <Loader size="lg" />
      </div>
    )
  }
  
  if (error || !product) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 dark:text-red-400">Product not found</p>
        <Button variant="primary" onClick={() => navigate('/products')} className="mt-4">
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
            onClick={() => navigate('/products')}
          >
            <FiArrowLeft className="w-4 h-4 mr-2" />
            {t('common.back')}
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              {t('products.details')}
            </h1>
          </div>
        </div>
        {isAdmin && (
          <div className="flex space-x-2">
            <Button
              variant="primary"
              onClick={() => navigate(`/products/${id}/edit`)}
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
                {t('products.name')}
              </label>
              <p className="mt-1 text-lg text-gray-900 dark:text-white">
                {product.name}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {t('products.price')}
              </label>
              <p className="mt-1 text-lg text-gray-900 dark:text-white">
                {formatCurrency(product.price)}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {t('products.category')}
              </label>
              <p className="mt-1 text-lg text-gray-900 dark:text-white">
                {product.category}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {t('products.stock')}
              </label>
              <p className="mt-1 text-lg text-gray-900 dark:text-white">
                {product.stock}
              </p>
            </div>
            <div className="md:col-span-2">
              <label className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {t('products.description')}
              </label>
              <p className="mt-1 text-lg text-gray-900 dark:text-white">
                {product.description}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {t('products.createdAt')}
              </label>
              <p className="mt-1 text-lg text-gray-900 dark:text-white">
                {formatDate(product.createdAt)}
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
          {t('products.deleteConfirm')}
        </p>
        <p className="mt-2 font-medium text-gray-900 dark:text-white">
          {product.name}
        </p>
      </Modal>
    </div>
  )
}

export default ProductDetails

