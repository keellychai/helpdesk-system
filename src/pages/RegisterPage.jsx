import { Eye, EyeOff, Hash, Lock, Mail, User } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/layout/AuthLayout'
import Button from '../components/ui/Button'
import Input, { Select } from '../components/ui/Input'
import { useAuth } from '../context/AuthContext'
import { useNotification } from '../context/NotificationContext'
import { FACULTIES } from '../utils/constants'

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: '', studentId: '', faculty: '', department: '', email: '', password: '', confirmPassword: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const { addToast } = useNotification()
  const navigate = useNavigate()

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Full name is required'
    if (!form.studentId.trim()) e.studentId = 'Student ID is required'
    if (!form.faculty) e.faculty = 'Please select a faculty'
    if (!form.department.trim()) e.department = 'Department is required'
    if (!form.email) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email format'
    if (!form.password) e.password = 'Password is required'
    else if (form.password.length < 8) e.password = 'Password must be at least 8 characters'
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    setTimeout(() => {
      login(form.email)
      addToast({ title: 'Account created!', message: 'Welcome to UniDesk.', type: 'success' })
      navigate('/dashboard')
      setLoading(false)
    }, 1200)
  }

  return (
    <AuthLayout title="Create your account" subtitle="Register as a university student">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Full Name" icon={User} placeholder="John Doe" value={form.name} onChange={update('name')} error={errors.name} />
        <Input label="Student ID" icon={Hash} placeholder="2024001234" value={form.studentId} onChange={update('studentId')} error={errors.studentId} />
        <Select
          label="Faculty"
          value={form.faculty}
          onChange={update('faculty')}
          error={errors.faculty}
          options={[{ value: '', label: 'Select faculty' }, ...FACULTIES.map((f) => ({ value: f, label: f }))]}
        />
        <Input label="Department" placeholder="Computer Science" value={form.department} onChange={update('department')} error={errors.department} />
        <Input label="Email" type="email" icon={Mail} placeholder="you@student.university.edu" value={form.email} onChange={update('email')} error={errors.email} />
        <div className="relative">
          <Input label="Password" type={showPassword ? 'text' : 'password'} icon={Lock} value={form.password} onChange={update('password')} error={errors.password} />
          <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-[38px] text-slate-400">
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        <Input label="Confirm Password" type="password" icon={Lock} value={form.confirmPassword} onChange={update('confirmPassword')} error={errors.confirmPassword} />

        <Button type="submit" className="w-full" loading={loading}>Create Account</Button>

        <p className="text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-600 font-medium hover:underline">Sign In</Link>
        </p>
      </form>
    </AuthLayout>
  )
}
