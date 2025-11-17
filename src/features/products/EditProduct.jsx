import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useGetProductByIdQuery, useUpdateProductMutation } from '../../api/productsApi'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Card from '../../components/ui/Card'
import Alert from '../../components/common/Alert'
import Loader from '../../components/common/Loader'
import { FiArrowLeft } from 'react-icons/fi'
import { PRODUCT_CATEGORIES } from '../../utils/constants'

const EditProduct = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { data: product, isLoading: isLoadingProduct } = useGetProductByIdQuery(id)
  const [updateProduct, { isLoading }] = useUpdateProductMutation()
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    stock: '',
  })
  const [errors, setErrors] = useState({})
  const [alert, setAlert] = useState(null)
  
  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || '',
        description: product.description || '',
        price: product.price?.toString() || '',
        category: product.category || '',
        stock: product.stock?.toString() || '',
      })
    }
  }, [product])
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: '',
      })
    }
  }
  
  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required'
    }
    if (!formData.price || parseFloat(formData.price) <= 0) {
      newErrors.price = 'Valid price is required'
    }
    if (!formData.category) {
      newErrors.category = 'Category is required'
    }
    if (!formData.stock || parseInt(formData.stock) < 0) {
      newErrors.stock = 'Valid stock quantity is required'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    
    try {
      await updateProduct({ id, ...formData }).unwrap()
      setAlert({ type: 'success', message: t('products.updateSuccess') })
      setTimeout(() => navigate('/products'), 1500)
    } catch (error) {
      setAlert({ type: 'error', message: error?.data?.message || 'Failed to update product' })
    }
  }
  
  if (isLoadingProduct) {
    return (
      <div className="flex justify-center items-center py-12">
        <Loader size="lg" />
      </div>
    )
  }
  
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Button
          variant="secondary"
          onClick={() => navigate(`/products/${id}`)}
        >
          <FiArrowLeft className="w-4 h-4 mr-2" />
          {t('common.back')}
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {t('products.edit')}
          </h1>
        </div>
      </div>
      
      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert(null)}
        />
      )}
      
      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label={t('products.name')}
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder={t('products.namePlaceholder')}
            error={errors.name}
            required
          />
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {t('products.description')}
              <span className="text-red-500 ml-1">*</span>
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder={t('products.descriptionPlaceholder')}
              rows={4}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white ${
                errors.description ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-600'
              }`}
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.description}</p>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label={t('products.price')}
              type="number"
              step="0.01"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder={t('products.pricePlaceholder')}
              error={errors.price}
              required
            />
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {t('products.category')}
                <span className="text-red-500 ml-1">*</span>
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white ${
                  errors.category ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
              >
                <option value="">{t('products.categoryPlaceholder')}</option>
                {PRODUCT_CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{t(`products.${cat.toLowerCase()}`)}</option>
                ))}
              </select>
              {errors.category && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.category}</p>
              )}
            </div>
            
            <Input
              label={t('products.stock')}
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              placeholder={t('products.stockPlaceholder')}
              error={errors.stock}
              required
            />
          </div>
          
          <div className="flex justify-end space-x-3">
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate(`/products/${id}`)}
            >
              {t('common.cancel')}
            </Button>
            <Button
              type="submit"
              variant="primary"
              isLoading={isLoading}
            >
              {t('common.save')}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}

export default EditProduct

