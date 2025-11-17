import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useCreateUserMutation } from '../../api/usersApi'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Card from '../../components/ui/Card'
import Alert from '../../components/common/Alert'
import { FiArrowLeft } from 'react-icons/fi'

const CreateUser = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [createUser, { isLoading }] = useCreateUserMutation()
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'user',
  })
  const [errors, setErrors] = useState({})
  const [alert, setAlert] = useState(null)
  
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
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format'
    }
    if (!formData.role) {
      newErrors.role = 'Role is required'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    
    try {
      await createUser(formData).unwrap()
      setAlert({ type: 'success', message: t('users.createSuccess') })
      setTimeout(() => navigate('/users'), 1500)
    } catch (error) {
      setAlert({ type: 'error', message: error?.data?.message || 'Failed to create user' })
    }
  }
  
  return (
    <div className="space-y-6">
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
            {t('users.create')}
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
            label={t('users.name')}
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder={t('users.namePlaceholder')}
            error={errors.name}
            required
          />
          
          <Input
            label={t('users.email')}
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder={t('users.emailPlaceholder')}
            error={errors.email}
            required
          />
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {t('users.role')}
              <span className="text-red-500 ml-1">*</span>
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white ${
                errors.role ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-600'
              }`}
            >
              <option value="user">{t('users.user')}</option>
              <option value="admin">{t('users.admin')}</option>
            </select>
            {errors.role && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.role}</p>
            )}
          </div>
          
          <div className="flex justify-end space-x-3">
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate('/users')}
            >
              {t('common.cancel')}
            </Button>
            <Button
              type="submit"
              variant="primary"
              isLoading={isLoading}
            >
              {t('common.create')}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}

export default CreateUser

